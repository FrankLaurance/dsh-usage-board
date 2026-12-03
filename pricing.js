/**
 * DeepSeek price book for the usage board's money estimate.
 *
 * Rates are taken from the official "模型 & 价格" page
 * (https://api-docs.deepseek.com/zh-cn/quick_start/pricing, verified 2026-11-06):
 * peak-hour prices are exactly twice the idle-hour prices, and peak hours are
 * Beijing time Mon-Fri 09:00-12:00 and 14:00-18:00, excluding Chinese public
 * holidays. Prices are per million tokens in CNY.
 *
 * The page has no effective date and no older verified price history, so the
 * current rates are used for every request. This is an estimate for the panel,
 * not a billing record; the platform's usage page remains authoritative.
 */

/** Providers whose `usage` fields follow the uncached-input + cache-read split. */
const DEEPSEEK_PROVIDERS = new Set(['deepseek-official', 'deepseek'])

/** Model aliases still served by DeepSeek with the alias' own pricing. */
const MODEL_ALIASES = Object.freeze({
  'deepseek-v4-flash': 'deepseek-flash',
  'deepseek-v4-flash-vision-exp': 'deepseek-flash',
})

/**
 * Milli-yuan per million tokens. Keeping rates in thousandths of a yuan makes
 * the cost integral in nano-yuan: tokens * milliYuan === cost in nano-yuan,
 * because 1 milli-yuan / 1e6 tokens === 1e-9 yuan.
 */
const MODELS = Object.freeze({
  'deepseek-flash': Object.freeze({
    offpeak: Object.freeze({ input: 1000, cacheRead: 20, output: 4000 }),
    peak: Object.freeze({ input: 2000, cacheRead: 40, output: 8000 }),
  }),
  'deepseek-v4-pro': Object.freeze({
    offpeak: Object.freeze({ input: 4500, cacheRead: 150, output: 13500 }),
    peak: Object.freeze({ input: 9000, cacheRead: 300, output: 27000 }),
  }),
})

const PEAK_RANGES = Object.freeze([
  Object.freeze([9 * 60, 12 * 60]),
  Object.freeze([14 * 60, 18 * 60]),
])

/** Beijing time is a fixed offset without daylight saving. */
const SHANGHAI_OFFSET_MS = 8 * 60 * 60 * 1000

/**
 * Chinese statutory holidays for years with a verified State Council notice.
 * Only rest days are listed; make-up working weekends stay idle-priced under
 * DeepSeek's literal "Monday to Friday" rule.
 */
const HOLIDAYS = Object.freeze({
  2026: new Set([
    '2026-01-01', '2026-01-02', '2026-01-03',
    '2026-02-15', '2026-02-16', '2026-02-17', '2026-02-18', '2026-02-19',
    '2026-02-20', '2026-02-21', '2026-02-22', '2026-02-23',
    '2026-04-04', '2026-04-05', '2026-04-06',
    '2026-05-01', '2026-05-02', '2026-05-03', '2026-05-04', '2026-05-05',
    '2026-06-19', '2026-06-20', '2026-06-21',
    '2026-09-25', '2026-09-26', '2026-09-27',
    '2026-10-01', '2026-10-02', '2026-10-03', '2026-10-04', '2026-10-05',
    '2026-10-06', '2026-10-07',
  ]),
})

function pad(value) {
  return value < 10 ? `0${value}` : String(value)
}

function shanghaiParts(at) {
  const shifted = new Date(at + SHANGHAI_OFFSET_MS)
  return {
    year: shifted.getUTCFullYear(),
    date: `${shifted.getUTCFullYear()}-${pad(shifted.getUTCMonth() + 1)}-${pad(shifted.getUTCDate())}`,
    weekday: shifted.getUTCDay(),
    minutes: shifted.getUTCHours() * 60 + shifted.getUTCMinutes(),
  }
}

/**
 * Classify one request time as peak or idle.
 * @param {number} at - epoch milliseconds of the settled request.
 * @returns {{ band: 'peak' | 'offpeak', holidayCalendarMissing: boolean }}
 */
export function priceBand(at) {
  const parts = shanghaiParts(at)
  if (parts.weekday === 0 || parts.weekday === 6) {
    return { band: 'offpeak', holidayCalendarMissing: false }
  }
  const inWindow = PEAK_RANGES.some(
    ([start, end]) => parts.minutes >= start && parts.minutes < end,
  )
  if (!inWindow) return { band: 'offpeak', holidayCalendarMissing: false }
  const calendar = HOLIDAYS[parts.year]
  if (calendar === undefined) {
    return { band: 'peak', holidayCalendarMissing: true }
  }
  return {
    band: calendar.has(parts.date) ? 'offpeak' : 'peak',
    holidayCalendarMissing: false,
  }
}

function count(value) {
  return typeof value === 'number' && Number.isFinite(value) && value > 0
    ? value
    : 0
}

function resolveModel(model) {
  if (typeof model !== 'string' || model === '') return null
  const resolved = MODEL_ALIASES[model] ?? model
  return Object.prototype.hasOwnProperty.call(MODELS, resolved) ? resolved : null
}

/**
 * Price one settled assistant usage record.
 *
 * @param {{ provider?: string, model?: string } | null | undefined} route -
 *   the message source's provider and model.
 * @param {object | null | undefined} usage - provider-reported usage.
 * @param {number} at - epoch milliseconds; absent or invalid means unpriced.
 * @returns {{ costNanoCny: number, band: 'peak' | 'offpeak', model: string,
 *   holidayCalendarMissing: boolean } | null} null when the record cannot be
 *   priced, so callers can surface "unpriced" instead of a fake zero.
 */
export function priceUsage(route, usage, at) {
  if (route === null || typeof route !== 'object') return null
  if (!DEEPSEEK_PROVIDERS.has(route.provider)) return null
  const model = resolveModel(route.model)
  if (model === null) return null
  if (typeof at !== 'number' || !Number.isFinite(at) || at <= 0) return null
  if (usage === null || typeof usage !== 'object') return null

  const inputTokens = count(usage.inputTokens)
  const outputTokens = count(usage.outputTokens)
  const cacheReadTokens = count(usage.cacheReadTokens)
  const cacheWriteTokens = count(usage.cacheWriteTokens)
  // DeepSeek has no published cache-write rate; pricing it as zero would
  // silently undercount, so such a record stays unpriced.
  if (cacheWriteTokens > 0) return null

  const { band, holidayCalendarMissing } = priceBand(at)
  const rate = MODELS[model][band]
  const costNanoCny = inputTokens * rate.input
    + cacheReadTokens * rate.cacheRead
    + outputTokens * rate.output
  if (!Number.isSafeInteger(costNanoCny) || costNanoCny < 0) return null

  return { costNanoCny, band, model, holidayCalendarMissing }
}
