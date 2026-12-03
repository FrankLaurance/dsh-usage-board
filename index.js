/**
 * Host half of the usage board.
 *
 * Registers one client-visible session projection that folds finalized assistant
 * usage from the durable session log. The Client panel reads the projected value
 * through `session.projections` and from session-list summaries; it never folds
 * the event log itself.
 *
 * The fold keeps three cuts of the same records: session totals, a per-day map
 * (Beijing calendar day), and a per-model map. Pricing is deterministic (it uses
 * the event's own timestamp and the embedded rate table), which keeps projection
 * rebuilds stable.
 */

import { priceUsage } from './pricing.js'

export const name = 'usage-board'
export const inject = ['sessionProjections']

const KEY = 'usageBoard'
// Version 3 adds per-day and per-model buckets. DSH discards older state and
// folds the journal again, which is safe because the fold is pure.
const STATE_VERSION = 3

const SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1000

const BUCKET_FIELDS = Object.freeze([
  'inputTokens',
  'outputTokens',
  'totalTokens',
  'cacheReadTokens',
  'cacheWriteTokens',
  'reasoningTokens',
  'calls',
  'costNanoCny',
  'pricedCalls',
  'unpricedCalls',
])

const TOP_FIELDS = Object.freeze([
  'startSeq',
  ...BUCKET_FIELDS,
  'updatedAt',
])

const VIEW_FIELDS = Object.freeze(
  TOP_FIELDS.filter(field => field !== 'startSeq'),
)

function isPlainObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function parseNumbers(value, fields, label) {
  if (!isPlainObject(value)) {
    throw new Error(`[usage-board] invalid ${label}: not an object`)
  }
  const parsed = {}
  for (const field of fields) {
    const number = value[field]
    if (typeof number !== 'number' || !Number.isFinite(number) || number < 0) {
      throw new Error(`[usage-board] invalid ${label} field: ${field}`)
    }
    parsed[field] = number
  }
  return parsed
}

function parseBucketMap(value, label) {
  if (!isPlainObject(value)) {
    throw new Error(`[usage-board] invalid ${label}: not an object`)
  }
  const keys = Object.keys(value)
  if (keys.length > 512) {
    throw new Error(`[usage-board] invalid ${label}: too many keys`)
  }
  const parsed = {}
  for (const key of keys) {
    if (key === '' || key.length > 96) {
      throw new Error(`[usage-board] invalid ${label} key`)
    }
    parsed[key] = parseNumbers(value[key], BUCKET_FIELDS, `${label}.${key}`)
  }
  return parsed
}

function schema(parse) {
  return {
    parse,
    safeParse(value) {
      try {
        return { success: true, data: parse(value) }
      } catch (error) {
        return { success: false, error }
      }
    },
  }
}

const stateSchema = schema(value => ({
  ...parseNumbers(value, TOP_FIELDS, 'state'),
  days: parseBucketMap(value.days, 'days'),
  models: parseBucketMap(value.models, 'models'),
}))
const viewSchema = schema(value => ({
  ...parseNumbers(value, VIEW_FIELDS, 'view'),
  days: parseBucketMap(value.days, 'days'),
  models: parseBucketMap(value.models, 'models'),
}))

function count(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? value
    : 0
}

function zeroBucket() {
  return {
    inputTokens: 0,
    outputTokens: 0,
    totalTokens: 0,
    cacheReadTokens: 0,
    cacheWriteTokens: 0,
    reasoningTokens: 0,
    calls: 0,
    costNanoCny: 0,
    pricedCalls: 0,
    unpricedCalls: 0,
  }
}

function zeroState(startSeq) {
  return {
    startSeq: Number.isSafeInteger(startSeq) && startSeq > 0 ? startSeq : 0,
    ...zeroBucket(),
    updatedAt: 0,
    days: {},
    models: {},
  }
}

function addBuckets(left, right) {
  const next = {}
  for (const field of BUCKET_FIELDS) next[field] = left[field] + right[field]
  return next
}

function pad(value) {
  return value < 10 ? `0${value}` : String(value)
}

/** Beijing calendar day, matching the price book's billing timezone. */
function dayKey(at) {
  if (typeof at !== 'number' || !Number.isFinite(at) || at <= 0) return 'unknown'
  const shifted = new Date(at + SHANGHAI_OFFSET_MS)
  return `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}`
}

function modelKey(event, priced) {
  if (priced !== null && typeof priced.model === 'string' && priced.model !== '') {
    return priced.model
  }
  const source = event.data?.message?.source
  const raw = source !== null && typeof source === 'object' ? source.model : undefined
  return typeof raw === 'string' && raw !== '' ? raw.slice(0, 96) : 'unknown'
}

function view(state) {
  return {
    ...parseNumbers(state, VIEW_FIELDS, 'view'),
    days: state.days,
    models: state.models,
  }
}

function foldUsage(state, event) {
  if (event?.type !== 'assistant/message') return state
  // A fork inherits its source prefix; only the fork's own turns belong to it.
  if (typeof event.seq === 'number' && event.seq < state.startSeq) return state
  const usage = event.data?.usage
  if (!isPlainObject(usage)) return state

  const inputTokens = count(usage.inputTokens)
  const outputTokens = count(usage.outputTokens)
  const cacheReadTokens = count(usage.cacheReadTokens)
  const cacheWriteTokens = count(usage.cacheWriteTokens)
  // Provider totals include cache traffic; the fallback must too, otherwise
  // cache-heavy sessions are undercounted.
  const totalTokens = Math.max(
    count(usage.totalTokens),
    inputTokens + outputTokens + cacheReadTokens + cacheWriteTokens,
  )
  const priced = priceUsage(event.data?.message?.source, usage, event.time)

  const delta = {
    inputTokens,
    outputTokens,
    totalTokens,
    cacheReadTokens,
    cacheWriteTokens,
    reasoningTokens: count(usage.reasoningTokens),
    calls: 1,
    costNanoCny: priced === null ? 0 : priced.costNanoCny,
    pricedCalls: priced === null ? 0 : 1,
    unpricedCalls: priced === null ? 1 : 0,
  }

  const at = typeof event.time === 'number' && Number.isFinite(event.time)
    ? event.time
    : 0
  const day = dayKey(at)
  const model = modelKey(event, priced)

  return {
    ...state,
    ...addBuckets(state, delta),
    updatedAt: at > 0 ? at : state.updatedAt,
    days: {
      ...state.days,
      [day]: addBuckets(state.days[day] ?? zeroBucket(), delta),
    },
    models: {
      ...state.models,
      [model]: addBuckets(state.models[model] ?? zeroBucket(), delta),
    },
  }
}

/**
 * Register the projection. Registration is owned by this plugin fiber, so
 * unloading the bundle removes the key from snapshots and list summaries.
 *
 * @param {object} ctx - Host Cordis context.
 */
export async function apply(ctx) {
  await ctx.sessionProjections.register({
    key: KEY,
    stateSchema,
    stateVersion: STATE_VERSION,
    init: (_header, inheritedEventCount) => zeroState(inheritedEventCount),
    apply: foldUsage,
    wire: {
      viewSchema,
      view,
    },
  })
}
