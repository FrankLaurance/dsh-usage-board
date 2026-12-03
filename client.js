window.__ModuleLoader__.load({
  id: '@local/usage-board',
  factory(require) {
    const React = require('react')
    const h = React.createElement

    const KEY = 'usageBoard'
    const CLIENT_VERSION = '0.3.0'
    const MAX_CONCURRENT_PROJECTION_READS = 3

    const EN = {
      nav: 'Usage',
      title: 'Usage & balance',
      subtitle: 'Account balance, token usage, daily model trends, and a monthly budget.',
      refresh: 'Refresh',
      refreshing: 'Refreshing…',
      retry: 'Retry',
      crashTitle: 'The usage panel could not render.',
      balanceTitle: 'Account balance',
      totalBalance: 'Total balance',
      rechargeBalance: 'Recharge',
      bonusBalance: 'Bonus',
      balanceLoading: 'Reading account balance…',
      balanceUnavailable: 'Balance is unavailable.',
      balanceFailed: 'The balance request failed.',
      accountFailed: 'Could not read the account.',
      signedOut: 'Not signed in',
      signedOutHint: 'Sign in to your DeepSeek account to show recharge and bonus balances.',
      platformUsage: 'Platform usage',
      topUp: 'Top up',
      updatedAt: 'Updated {time}',
      usageTitle: 'Token usage',
      usageSubtitle: 'Folded from assistant usage in local session logs. It may differ from platform billing.',
      usageScope: 'Includes child sessions; fork-inherited history is not counted twice.',
      totalTokens: 'Total tokens',
      inputTokens: 'Input',
      outputTokens: 'Output',
      cacheRead: 'Cache read',
      cacheRate: 'Cache hit',
      requests: 'Requests',
      sessions: 'Sessions',
      statisticsLoading: 'Counting local sessions…',
      statisticsProgress: '{done} / {total} sessions',
      sessionsTitle: 'Usage by session',
      sessionsEmpty: 'No token usage recorded yet.',
      sessionColumn: 'Session',
      tokensColumn: 'Tokens',
      ioColumn: 'Input / output',
      cacheColumn: 'Cache',
      requestsColumn: 'Requests',
      updatedColumn: 'Updated',
      costColumn: 'Amount',
      costTotal: 'Estimated amount',
      costHint: 'Estimated in CNY from local token counts at DeepSeek peak / idle prices. Not a bill.',
      costUnpriced: '{count} calls unpriced',
      subagent: 'Child',
      openSession: 'Open session',
      noValue: '—',
      budgetTitle: 'Budget & alerts',
      budgetMonthly: 'Monthly budget',
      budgetThreshold: 'Alert threshold',
      budgetSave: 'Save',
      budgetSaved: 'Saved',
      budgetClear: 'Clear',
      budgetUnset: 'Set a monthly budget to get an alert as spend approaches it.',
      budgetSpent: 'Spent this month',
      budgetRemaining: '{amount} left',
      budgetOver: 'Over budget by {amount}',
      budgetUsed: '{percent} of budget used',
      budgetToday: 'Today',
      budgetAverage: '7-day average',
      budgetProjected: 'Projected month end',
      budgetHint: 'Estimated from local token counts; the platform bill remains authoritative.',
      trendTitle: 'Daily cost',
      trendSubtitle: 'Last 14 days, Beijing time',
      trendEmpty: 'No usage in the last 14 days.',
      trendTotal: '14-day total',
      trendTooltip: '{date} · {cost} · {tokens} tokens',
      modelsTitle: 'By model',
      modelsEmpty: 'No model usage recorded yet.',
      modelColumn: 'Model',
      modelCalls: 'Calls',
      modelShare: 'Share',
      alertOver: 'This month is estimated at {cost}, over the {budget} budget.',
      alertNear: 'This month is estimated at {cost}, {percent} of the {budget} budget.',
    }

    const ZH = {
      nav: '用量',
      title: '用量与余额',
      subtitle: '查看 DeepSeek 账户余额、本机 Token 用量、每日/模型趋势和月度预算。',
      refresh: '刷新',
      refreshing: '刷新中…',
      retry: '重试',
      crashTitle: '用量面板渲染失败。',
      balanceTitle: '账户余额',
      totalBalance: '总余额',
      rechargeBalance: '充值余额',
      bonusBalance: '赠送余额',
      balanceLoading: '正在读取账户余额…',
      balanceUnavailable: '余额暂不可用。',
      balanceFailed: '余额读取失败。',
      accountFailed: '账户状态读取失败。',
      signedOut: '未登录',
      signedOutHint: '登录 DeepSeek 账户后可显示充值余额与赠送余额。',
      platformUsage: '平台用量明细',
      topUp: '充值',
      updatedAt: '更新于 {time}',
      usageTitle: 'Token 用量',
      usageSubtitle: '根据本机会话日志中的模型用量统计，可能与平台账单略有差异。',
      usageScope: '包含子会话；fork 继承的历史不会重复计算。',
      totalTokens: '总 Token',
      inputTokens: '输入',
      outputTokens: '输出',
      cacheRead: '缓存读取',
      cacheRate: '缓存命中',
      requests: '请求数',
      sessions: '会话数',
      statisticsLoading: '正在统计本地会话…',
      statisticsProgress: '正在统计 {done} / {total} 个会话',
      sessionsTitle: '各会话用量',
      sessionsEmpty: '暂无 Token 用量记录。',
      sessionColumn: '会话',
      tokensColumn: 'Token 总量',
      ioColumn: '输入 / 输出',
      cacheColumn: '缓存',
      requestsColumn: '请求',
      updatedColumn: '最后更新',
      costColumn: '金额',
      costTotal: '估算金额',
      costHint: '按 DeepSeek 官方人民币峰谷价与本地 Token 用量估算，仅供参考，以平台账单为准。',
      costUnpriced: '{count} 次调用未定价',
      subagent: '子会话',
      openSession: '打开会话',
      noValue: '—',
      budgetTitle: '预算与提醒',
      budgetMonthly: '月度预算',
      budgetThreshold: '提醒阈值',
      budgetSave: '保存',
      budgetSaved: '已保存',
      budgetClear: '清除',
      budgetUnset: '设置月度预算后，接近阈值时会在这里提醒。',
      budgetSpent: '本月已用',
      budgetRemaining: '剩余 {amount}',
      budgetOver: '已超支 {amount}',
      budgetUsed: '已用 {percent}',
      budgetToday: '今日',
      budgetAverage: '近 7 日均值',
      budgetProjected: '预计月底',
      budgetHint: '按本地 Token 用量估算，平台账单仍是最终依据。',
      trendTitle: '每日费用',
      trendSubtitle: '最近 14 天，北京时间',
      trendEmpty: '最近 14 天没有用量。',
      trendTotal: '14 天合计',
      trendTooltip: '{date} · {cost} · {tokens} tokens',
      modelsTitle: '按模型',
      modelsEmpty: '暂无模型用量记录。',
      modelColumn: '模型',
      modelCalls: '调用',
      modelShare: '占比',
      alertOver: '本月估算 {cost}，已超出 {budget} 预算。',
      alertNear: '本月估算 {cost}，已达预算 {budget} 的 {percent}。',
    }

    function numberOrZero(value) {
      return typeof value === 'number' && Number.isFinite(value) && value > 0
        ? value
        : 0
    }

    function formatNumber(value, locale) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
      try {
        return new Intl.NumberFormat(locale, { maximumFractionDigits: 0 }).format(value)
      } catch {
        return String(Math.round(value))
      }
    }

    function formatAmount(value, locale) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
      try {
        return new Intl.NumberFormat(locale, {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value)
      } catch {
        return value.toFixed(2)
      }
    }

    function formatPercent(value, locale) {
      if (typeof value !== 'number' || !Number.isFinite(value)) return '—'
      try {
        return new Intl.NumberFormat(locale, {
          style: 'percent',
          maximumFractionDigits: 1,
        }).format(value / 100)
      } catch {
        return `${value.toFixed(1)}%`
      }
    }

    const TIME_FORMATTERS = new Map()

    function formatTime(ms, locale) {
      if (typeof ms !== 'number' || !Number.isFinite(ms) || ms <= 0) return '—'
      try {
        const date = new Date(ms)
        if (Number.isNaN(date.getTime())) return '—'
        const sameDay = new Date().toDateString() === date.toDateString()
        const cacheKey = `${locale}:${sameDay ? 'time' : 'datetime'}`
        let formatter = TIME_FORMATTERS.get(cacheKey)
        if (formatter === undefined) {
          formatter = new Intl.DateTimeFormat(
            locale,
            sameDay
              ? { hour: '2-digit', minute: '2-digit' }
              : { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' },
          )
          TIME_FORMATTERS.set(cacheKey, formatter)
        }
        return formatter.format(date)
      } catch {
        return new Date(ms).toLocaleString()
      }
    }

    function formatCurrency(value, currency, locale) {
      const amount = Number(value)
      if (!Number.isFinite(amount)) return String(value)
      try {
        return new Intl.NumberFormat(locale, {
          style: 'currency',
          currency,
          currencyDisplay: 'narrowSymbol',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(amount)
      } catch {
        return `${currency} ${amount.toFixed(2)}`
      }
    }

    function formatCny(value, locale, maximumFractionDigits) {
      try {
        return new Intl.NumberFormat(locale, {
          style: 'currency',
          currency: 'CNY',
          currencyDisplay: 'narrowSymbol',
          minimumFractionDigits: 2,
          maximumFractionDigits,
        }).format(value)
      } catch {
        return `¥${value.toFixed(maximumFractionDigits)}`
      }
    }

    /**
     * Render an integer nano-yuan amount (tokens * milli-yuan rate).
     * Amounts below ¥0.0001 stay visible instead of rounding to zero.
     */
    function formatCost(nano, locale) {
      if (typeof nano !== 'number' || !Number.isFinite(nano) || nano < 0) return '—'
      const yuan = nano / 1e9
      if (yuan > 0 && yuan < 0.0001) return `< ${formatCny(0.0001, locale, 4)}`
      return formatCny(yuan, locale, 4)
    }

    const BUDGET_KEY = 'usage-board:budget:v1'
    const BEIJING_OFFSET_MS = 8 * 60 * 60 * 1000

    function emptyBucket() {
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

    function addBucket(left, right) {
      const next = emptyBucket()
      for (const field of Object.keys(next)) {
        next[field] = numberOrZero(left[field]) + numberOrZero(right[field])
      }
      return next
    }

    function beijingDateKey(at) {
      const shifted = new Date(at + BEIJING_OFFSET_MS)
      const month = shifted.getUTCMonth() + 1
      const day = shifted.getUTCDate()
      return `${shifted.getUTCFullYear()}-${month < 10 ? `0${month}` : month}-${day < 10 ? `0${day}` : day}`
    }

    function beijingTodayKey() {
      return beijingDateKey(Date.now())
    }

    function beijingMonthKey() {
      return beijingTodayKey().slice(0, 7)
    }

    function beijingDayOfMonth() {
      return Number(beijingTodayKey().slice(8, 10))
    }

    function beijingDaysInMonth() {
      const key = beijingTodayKey()
      const year = Number(key.slice(0, 4))
      const month = Number(key.slice(5, 7))
      return new Date(Date.UTC(year, month, 0)).getUTCDate()
    }

    function loadBudget() {
      try {
        const raw = window.localStorage.getItem(BUDGET_KEY)
        if (raw === null) return { monthly: 0, threshold: 80 }
        const value = JSON.parse(raw)
        const monthly = Number(value?.monthly)
        const threshold = Number(value?.threshold)
        return {
          monthly: Number.isFinite(monthly) && monthly > 0 ? monthly : 0,
          threshold: Number.isFinite(threshold) && threshold >= 1 && threshold <= 100
            ? threshold
            : 80,
        }
      } catch {
        return { monthly: 0, threshold: 80 }
      }
    }

    function saveBudget(value) {
      try {
        window.localStorage.setItem(BUDGET_KEY, JSON.stringify(value))
      } catch {
        // A blocked storage area keeps the budget for this page only.
      }
    }

    function buildDailySeries(days, count) {
      const byDate = new Map()
      for (const day of Array.isArray(days) ? days : []) {
        if (day !== null && typeof day === 'object' && typeof day.date === 'string') {
          byDate.set(day.date, day)
        }
      }
      const series = []
      const now = Date.now()
      for (let index = count - 1; index >= 0; index--) {
        const key = beijingDateKey(now - index * 86400000)
        const bucket = byDate.get(key)
        series.push({
          key,
          label: key.slice(5),
          costNanoCny: numberOrZero(bucket?.costNanoCny),
          totalTokens: numberOrZero(bucket?.totalTokens),
          calls: numberOrZero(bucket?.calls),
        })
      }
      return series
    }

    function formatBalance(value, currency, locale) {
      const amount = Number(value)
      if (!Number.isFinite(amount)) return String(value)
      if (amount > 0 && amount < 0.01) {
        return `< ${formatCurrency(0.01, currency, locale)}`
      }
      return formatCurrency(amount, currency, locale)
    }

    function groupWallets(primary, bonus) {
      const groups = new Map()
      const add = (wallet, kind) => {
        if (wallet === null || typeof wallet !== 'object') return
        const currency = typeof wallet.currency === 'string' ? wallet.currency : ''
        if (currency === '') return
        const amount = Number(wallet.balance)
        if (!Number.isFinite(amount)) return
        let group = groups.get(currency)
        if (group === undefined) {
          group = { currency, recharge: 0, bonus: 0, total: 0 }
          groups.set(currency, group)
        }
        group[kind] += amount
        group.total += amount
      }
      for (const wallet of Array.isArray(primary) ? primary : []) add(wallet, 'recharge')
      for (const wallet of Array.isArray(bonus) ? bonus : []) add(wallet, 'bonus')
      return [...groups.values()]
    }

    function accountClient(locale) {
      return {
        version: CLIENT_VERSION,
        locale,
        timezoneOffsetSeconds: -new Date().getTimezoneOffset() * 60,
      }
    }

    function extractUsage(value) {
      if (value === null || typeof value !== 'object') return null
      const values = value.values !== null && typeof value.values === 'object'
        ? value.values
        : value
      const usage = values[KEY]
      return usage !== null && typeof usage === 'object' ? usage : null
    }

    function pickUsage(row, fetched) {
      const fromList = extractUsage(row.projectionValues)
      const fromFetch = fetched[row.id]?.usage ?? null
      if (fromList === null) return fromFetch
      if (fromFetch === null) return fromList
      const listHasBuckets = fromList.days !== null && typeof fromList.days === 'object'
        && fromList.models !== null && typeof fromList.models === 'object'
      const fetchHasBuckets = fromFetch.days !== null && typeof fromFetch.days === 'object'
        && fromFetch.models !== null && typeof fromFetch.models === 'object'
      if (fetchHasBuckets !== listHasBuckets) {
        return fetchHasBuckets ? fromFetch : fromList
      }
      return numberOrZero(fromFetch.updatedAt) > numberOrZero(fromList.updatedAt)
        ? fromFetch
        : fromList
    }

    function cacheRateOf(usage) {
      const input = numberOrZero(usage.inputTokens)
      if (input === 0) return null
      return Math.min(100, (numberOrZero(usage.cacheReadTokens) / input) * 100)
    }

    function useLocaleSnapshot(ctx) {
      return React.useSyncExternalStore(
        React.useCallback(listener => ctx.locale.subscribe(listener), [ctx]),
        () => ctx.locale.getSnapshot(),
      )
    }

    function useSessionList(ctx) {
      return React.useSyncExternalStore(
        React.useCallback(listener => ctx.sessions.list.subscribe(listener), [ctx]),
        () => ctx.sessions.list.getSnapshot(),
      )
    }

    function useAccountBalance(ctx, locale, refreshKey) {
      const [state, setState] = React.useState({
        phase: 'loading',
        account: null,
        balance: null,
        error: null,
        at: 0,
      })

      React.useEffect(() => {
        let active = true
        setState(previous => ({ ...previous, phase: 'loading', error: null }))

        const run = async () => {
          try {
            const [accountResult, balanceResult] = await Promise.all([
              ctx.remote.account.getState(),
              ctx.remote.account.getBalance(accountClient(locale)),
            ])
            if (!active) return
            if (accountResult?.ok !== true) {
              throw new Error(accountResult?.error?.message || 'account state failed')
            }
            const account = accountResult.value
            if (balanceResult?.ok !== true) {
              if (account?.status === 'credential-stored') {
                throw new Error(balanceResult?.error?.message || 'balance failed')
              }
              setState({
                phase: 'ready',
                account,
                balance: null,
                error: null,
                at: Date.now(),
              })
              return
            }
            setState({
              phase: 'ready',
              account,
              balance: balanceResult.value,
              error: null,
              at: Date.now(),
            })
          } catch (error) {
            if (!active) return
            setState({
              phase: 'error',
              account: null,
              balance: null,
              error: error instanceof Error ? error.message : String(error),
              at: Date.now(),
            })
          }
        }

        void run()
        return () => {
          active = false
        }
      }, [ctx, locale, refreshKey])

      return state
    }

    function useUsageData(ctx, list, refreshKey) {
      const [fetched, setFetched] = React.useState({})
      const [progress, setProgress] = React.useState({ total: 0, done: 0 })
      const fetchedIds = React.useRef(new Set())
      const lastRefresh = React.useRef(refreshKey)
      const forceAll = React.useRef(false)

      const rows = React.useMemo(() => {
        const next = []
        for (const id of list.ids ?? []) {
          const row = list.byId?.[id]
          if (row !== undefined && row.blank !== true) next.push(row)
        }
        return next
      }, [list])

      const rowsRef = React.useRef(rows)
      rowsRef.current = rows
      const idsKey = rows.map(row => row.id).join('|')

      React.useEffect(() => {
        if (lastRefresh.current === refreshKey) return
        lastRefresh.current = refreshKey
        forceAll.current = true
        fetchedIds.current.clear()
        setFetched({})
        setProgress({ total: 0, done: 0 })
      }, [refreshKey])

      React.useEffect(() => {
        if (list.phase !== 'ready') return
        const targets = rowsRef.current.filter(row => {
          if (fetchedIds.current.has(row.id)) return false
          if (forceAll.current) return true
          const usage = extractUsage(row.projectionValues)
          if (usage === null) return true
          // A summary written by an older projection version carries totals but
          // no per-day / per-model buckets; fetch its current view instead.
          return numberOrZero(usage.calls) > 0
            && (usage.days === null || typeof usage.days !== 'object'
              || usage.models === null || typeof usage.models !== 'object')
        })
        forceAll.current = false

        if (targets.length === 0) {
          setProgress(previous => (previous.total === 0 ? previous : { total: 0, done: 0 }))
          return
        }

        let cancelled = false
        const controller = new AbortController()
        const inFlight = new Set()
        let cursor = 0
        let done = 0
        setProgress({ total: targets.length, done: 0 })

        const worker = async () => {
          while (!cancelled) {
            const index = cursor++
            if (index >= targets.length) return
            const row = targets[index]
            fetchedIds.current.add(row.id)
            inFlight.add(row.id)
            try {
              const result = await ctx.remote.session.projections(
                { sessionId: row.id },
                controller.signal,
              )
              if (cancelled) return
              const usage = result.ok ? extractUsage(result.value) : null
              setFetched(previous => ({
                ...previous,
                [row.id]: {
                  usage,
                  error: result.ok
                    ? (usage === null ? 'usage projection missing' : null)
                    : (result.error?.message || 'projection failed'),
                },
              }))
            } catch (error) {
              if (cancelled) return
              setFetched(previous => ({
                ...previous,
                [row.id]: {
                  usage: null,
                  error: error instanceof Error ? error.message : String(error),
                },
              }))
            } finally {
              inFlight.delete(row.id)
              if (!cancelled) {
                done += 1
                setProgress({ total: targets.length, done })
              }
            }
          }
        }

        const workerCount = Math.min(MAX_CONCURRENT_PROJECTION_READS, targets.length)
        for (let index = 0; index < workerCount; index++) void worker()

        return () => {
          cancelled = true
          controller.abort()
          for (const id of inFlight) fetchedIds.current.delete(id)
        }
      }, [ctx, list.phase, idsKey, refreshKey])

      const items = rows.map(row => ({
        row,
        usage: pickUsage(row, fetched),
        error: fetched[row.id]?.error ?? null,
      }))
      const withUsage = items.filter(
        item => item.usage !== null && numberOrZero(item.usage.calls) > 0,
      )
      const totals = {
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
      const dayTotals = new Map()
      const modelTotals = new Map()
      for (const item of withUsage) {
        const usage = item.usage
        totals.inputTokens += numberOrZero(usage.inputTokens)
        totals.outputTokens += numberOrZero(usage.outputTokens)
        totals.totalTokens += numberOrZero(usage.totalTokens)
        totals.cacheReadTokens += numberOrZero(usage.cacheReadTokens)
        totals.cacheWriteTokens += numberOrZero(usage.cacheWriteTokens)
        totals.reasoningTokens += numberOrZero(usage.reasoningTokens)
        totals.calls += numberOrZero(usage.calls)
        totals.costNanoCny += numberOrZero(usage.costNanoCny)
        totals.pricedCalls += numberOrZero(usage.pricedCalls)
        totals.unpricedCalls += numberOrZero(usage.unpricedCalls)

        const days = usage.days !== null && typeof usage.days === 'object' ? usage.days : {}
        for (const [key, bucket] of Object.entries(days)) {
          if (bucket === null || typeof bucket !== 'object') continue
          dayTotals.set(key, addBucket(dayTotals.get(key) ?? emptyBucket(), bucket))
        }
        const models = usage.models !== null && typeof usage.models === 'object' ? usage.models : {}
        for (const [key, bucket] of Object.entries(models)) {
          if (bucket === null || typeof bucket !== 'object') continue
          modelTotals.set(key, addBucket(modelTotals.get(key) ?? emptyBucket(), bucket))
        }
      }
      const days = [...dayTotals.entries()]
        .map(([date, bucket]) => ({ date, ...bucket }))
        .sort((left, right) => left.date.localeCompare(right.date))
      const models = [...modelTotals.entries()]
        .map(([model, bucket]) => ({ model, ...bucket }))
        .sort((left, right) =>
          numberOrZero(right.costNanoCny) - numberOrZero(left.costNanoCny)
          || numberOrZero(right.totalTokens) - numberOrZero(left.totalTokens))
      return { items, withUsage, totals, days, models, progress, rows }
    }

    function Stat({ label, value, hint }) {
      return h(
        'div',
        { className: 'ub-stat' },
        h('div', { className: 'ub-stat-value' }, value),
        h('div', { className: 'ub-stat-label' }, label),
        hint === undefined ? null : h('div', { className: 'ub-stat-hint' }, hint),
      )
    }

    function BalanceCard({ account, t, locale, onRetry, loading }) {
      const links = account.account?.links
      const balanceReady = account.balance?.status === 'ready'
      const groups = balanceReady
        ? groupWallets(account.balance.value, account.balance.bonusWallets)
        : []

      let body
      if (account.phase === 'loading' && account.account === null && account.balance === null) {
        body = h('div', { className: 'ub-muted ub-pulse' }, t('balanceLoading'))
      } else if (account.phase === 'error') {
        body = h(
          'div',
          null,
          h('div', { className: 'ub-error' }, t('accountFailed')),
          h('div', { className: 'ub-muted' }, account.error || ''),
          h(
            'button',
            { className: 'ub-button ub-retry', type: 'button', onClick: onRetry },
            t('retry'),
          ),
        )
      } else if (account.account?.status === 'signed-out') {
        body = h(
          'div',
          null,
          h('div', { className: 'ub-signedout' }, t('signedOut')),
          h('div', { className: 'ub-muted' }, t('signedOutHint')),
        )
      } else if (account.balance?.status === 'failed') {
        body = h(
          'div',
          null,
          h('div', { className: 'ub-error' }, t('balanceFailed')),
          h(
            'button',
            { className: 'ub-button ub-retry', type: 'button', onClick: onRetry },
            t('retry'),
          ),
        )
      } else if (groups.length > 0) {
        body = h(
          'div',
          { className: 'ub-balance-groups' },
          groups.map(group =>
            h(
              'div',
              { key: group.currency, className: 'ub-balance-group' },
              h('div', { className: 'ub-balance-total' }, formatBalance(group.total, group.currency, locale)),
              h('div', { className: 'ub-stat-label' }, t('totalBalance')),
              h(
                'div',
                { className: 'ub-wallet-row' },
                h('span', null, t('rechargeBalance')),
                h('span', { className: 'ub-num' }, formatBalance(group.recharge, group.currency, locale)),
              ),
              h(
                'div',
                { className: 'ub-wallet-row' },
                h('span', null, t('bonusBalance')),
                h('span', { className: 'ub-num' }, formatBalance(group.bonus, group.currency, locale)),
              ),
            ),
          ),
        )
      } else {
        body = h(
          'div',
          null,
          h(
            'div',
            { className: 'ub-balance-total' },
            balanceReady ? formatAmount(0, locale) : '—',
          ),
          h(
            'div',
            { className: 'ub-muted' },
            balanceReady ? t('totalBalance') : t('balanceUnavailable'),
          ),
          balanceReady
            ? null
            : h(
              'button',
              { className: 'ub-button ub-retry', type: 'button', onClick: onRetry },
              t('retry'),
            ),
        )
      }

      return h(
        'section',
        { className: 'ub-card' },
        h(
          'div',
          { className: 'ub-card-head' },
          h('h2', { className: 'ub-card-title' }, t('balanceTitle')),
          h(
            'span',
            { className: 'ub-muted' },
            loading && account.account !== null
              ? t('refreshing')
              : account.at > 0
                ? t('updatedAt', { time: formatTime(account.at, locale) })
                : '',
          ),
        ),
        body,
        links === undefined
          ? null
          : h(
            'div',
            { className: 'ub-links' },
            typeof links.usageUrl === 'string' && links.usageUrl !== ''
              ? h(
                'a',
                {
                  className: 'ub-button',
                  href: links.usageUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                },
                t('platformUsage'),
              )
              : null,
            typeof links.topUpUrl === 'string' && links.topUpUrl !== ''
              ? h(
                'a',
                {
                  className: 'ub-button',
                  href: links.topUpUrl,
                  target: '_blank',
                  rel: 'noopener noreferrer',
                },
                t('topUp'),
              )
              : null,
          ),
      )
    }

    function UsageSummary({ totals, cacheRate, itemCount, pending, progress, t, locale }) {
      const hasData = itemCount > 0
      const totalDisplay = hasData
        ? formatNumber(totals.totalTokens, locale)
        : pending
          ? '—'
          : '0'
      const hasCost = numberOrZero(totals.pricedCalls) > 0
      const costDisplay = hasCost ? formatCost(totals.costNanoCny, locale) : '—'
      const unpricedDisplay = numberOrZero(totals.unpricedCalls)

      const progressLabel = progress.total > 0
        ? t('statisticsProgress', { done: progress.done, total: progress.total })
        : t('statisticsLoading')

      return h(
        'section',
        { className: 'ub-card' },
        h(
          'div',
          { className: 'ub-card-head' },
          h('h2', { className: 'ub-card-title' }, t('usageTitle')),
          pending
            ? h('span', { className: 'ub-muted', 'aria-live': 'polite' }, progressLabel)
            : null,
        ),
        h('p', { className: 'ub-card-subtitle' }, t('usageSubtitle')),
        h(
          'div',
          { className: 'ub-usage-totals' },
          h(
            'div',
            { className: 'ub-usage-total' },
            h('div', { className: 'ub-balance-total' }, totalDisplay),
            h('div', { className: 'ub-stat-label' }, t('totalTokens')),
          ),
          h(
            'div',
            { className: 'ub-usage-total' },
            h('div', { className: 'ub-balance-total' }, costDisplay),
            h('div', { className: 'ub-stat-label' }, t('costTotal')),
            unpricedDisplay > 0
              ? h(
                'div',
                { className: 'ub-stat-hint' },
                t('costUnpriced', { count: formatNumber(unpricedDisplay, locale) }),
              )
              : null,
          ),
        ),
        h(
          'div',
          { className: 'ub-stats' },
          h(Stat, {
            label: t('inputTokens'),
            value: pending && !hasData ? '—' : formatNumber(totals.inputTokens, locale),
          }),
          h(Stat, {
            label: t('outputTokens'),
            value: pending && !hasData ? '—' : formatNumber(totals.outputTokens, locale),
          }),
          h(Stat, {
            label: t('cacheRate'),
            value: cacheRate === null ? '—' : formatPercent(cacheRate, locale),
            hint: pending && !hasData
              ? undefined
              : `${t('cacheRead')} ${formatNumber(totals.cacheReadTokens, locale)}`,
          }),
          h(Stat, {
            label: t('requests'),
            value: pending && !hasData ? '—' : formatNumber(totals.calls, locale),
          }),
          h(Stat, {
            label: t('sessions'),
            value: pending && !hasData ? '—' : formatNumber(itemCount, locale),
          }),
        ),
        pending
          ? h(
            'div',
            { className: 'ub-progress' },
            h(
              'div',
              { className: 'ub-progress-track' },
              h('div', {
                className: 'ub-progress-fill',
                style: {
                  width: `${progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 8}%`,
                },
              }),
            ),
            h('div', { className: 'ub-progress-label' }, progressLabel),
          )
          : null,
      )
    }

    function BudgetCard({ budget, monthCost, todayCost, averageCost, projectedCost, t, locale, onSave }) {
      const [monthly, setMonthly] = React.useState(budget.monthly > 0 ? String(budget.monthly) : '')
      const [threshold, setThreshold] = React.useState(String(budget.threshold))
      const [saved, setSaved] = React.useState(false)

      React.useEffect(() => {
        setMonthly(budget.monthly > 0 ? String(budget.monthly) : '')
        setThreshold(String(budget.threshold))
      }, [budget.monthly, budget.threshold])

      React.useEffect(() => {
        if (!saved) return undefined
        const timer = setTimeout(() => setSaved(false), 2000)
        return () => clearTimeout(timer)
      }, [saved])

      const submit = event => {
        event.preventDefault()
        const amount = Number(monthly)
        const percent = Number(threshold)
        onSave({
          monthly: Number.isFinite(amount) && amount > 0
            ? Math.round(amount * 100) / 100
            : 0,
          threshold: Number.isFinite(percent)
            ? Math.min(100, Math.max(1, Math.round(percent)))
            : 80,
        })
        setSaved(true)
      }

      const clear = () => {
        setMonthly('')
        onSave({ monthly: 0, threshold: budget.threshold })
        setSaved(true)
      }

      const hasBudget = budget.monthly > 0
      const ratio = hasBudget ? monthCost / (budget.monthly * 1e9) : 0
      const percent = Math.max(0, Math.min(100, ratio * 100))
      const over = hasBudget && ratio > 1
      const near = hasBudget && ratio <= 1 && percent >= budget.threshold
      const remaining = hasBudget ? budget.monthly - monthCost / 1e9 : 0

      return h(
        'section',
        { className: 'ub-card ub-budget' },
        h(
          'div',
          { className: 'ub-card-head' },
          h('h2', { className: 'ub-card-title' }, t('budgetTitle')),
          h('span', { className: 'ub-muted' }, saved ? t('budgetSaved') : ''),
        ),
        h(
          'div',
          { className: 'ub-budget-stats' },
          h(
            'div',
            null,
            h('div', { className: 'ub-balance-total' }, formatCost(monthCost, locale)),
            h('div', { className: 'ub-stat-label' }, t('budgetSpent')),
            hasBudget
              ? h('div', { className: `ub-stat-hint${over ? ' ub-warn' : ''}` },
                over
                  ? t('budgetOver', { amount: formatCny(Math.abs(remaining), locale, 2) })
                  : t('budgetRemaining', { amount: formatCny(Math.max(0, remaining), locale, 2) }))
              : null,
          ),
          h(Stat, { label: t('budgetToday'), value: formatCost(todayCost, locale) }),
          h(Stat, { label: t('budgetAverage'), value: formatCny(averageCost, locale, 2) }),
          h(Stat, { label: t('budgetProjected'), value: formatCny(projectedCost, locale, 2) }),
        ),
        hasBudget
          ? h(
            'div',
            { className: 'ub-budget-progress' },
            h(
              'div',
              { className: 'ub-budget-track' },
              h('div', {
                className: `ub-budget-fill${over ? ' ub-budget-over' : near ? ' ub-budget-near' : ''}`,
                style: { width: `${percent}%` },
              }),
              h('div', {
                className: 'ub-budget-marker',
                style: { left: `${budget.threshold}%` },
                title: `${budget.threshold}%`,
              }),
            ),
            h(
              'div',
              { className: 'ub-budget-caption' },
              h('span', { className: over ? 'ub-warn' : near ? 'ub-warn' : 'ub-muted' },
                t('budgetUsed', { percent: formatPercent(percent, locale) })),
              h('span', { className: 'ub-muted' },
                `${formatCny(budget.monthly, locale, 2)} · ${budget.threshold}%`),
            ),
          )
          : h('div', { className: 'ub-muted ub-budget-unset' }, t('budgetUnset')),
        h(
          'form',
          { className: 'ub-budget-form', onSubmit: submit },
          h(
            'label',
            { className: 'ub-field' },
            h('span', { className: 'ub-stat-label' }, t('budgetMonthly')),
            h('input', {
              className: 'ub-input',
              type: 'number',
              min: '0',
              step: '1',
              inputMode: 'decimal',
              value: monthly,
              placeholder: '50',
              onChange: event => setMonthly(event.target.value),
            }),
          ),
          h(
            'label',
            { className: 'ub-field' },
            h('span', { className: 'ub-stat-label' }, t('budgetThreshold')),
            h('input', {
              className: 'ub-input',
              type: 'number',
              min: '1',
              max: '100',
              step: '1',
              value: threshold,
              onChange: event => setThreshold(event.target.value),
            }),
          ),
          h('button', { type: 'submit', className: 'ub-button' }, t('budgetSave')),
          hasBudget
            ? h('button', { type: 'button', className: 'ub-button', onClick: clear }, t('budgetClear'))
            : null,
        ),
        h('div', { className: 'ub-note' }, t('budgetHint')),
      )
    }

    function DailyChart({ series, t, locale }) {
      const totalNano = series.reduce(
        (sum, day) => sum + numberOrZero(day.costNanoCny),
        0,
      )
      const max = Math.max(1, ...series.map(day => numberOrZero(day.costNanoCny)))
      return h(
        'section',
        { className: 'ub-card ub-trend' },
        h(
          'div',
          { className: 'ub-card-head' },
          h('h2', { className: 'ub-card-title' }, t('trendTitle')),
          h('span', { className: 'ub-muted' },
            `${t('trendTotal')} ${formatCost(totalNano, locale)}`),
        ),
        h('p', { className: 'ub-card-subtitle' }, t('trendSubtitle')),
        totalNano === 0
          ? h('div', { className: 'ub-empty' }, t('trendEmpty'))
          : h(
            'div',
            { className: 'ub-chart' },
            series.map(day => {
              const value = numberOrZero(day.costNanoCny)
              const height = value === 0 ? 2 : Math.max(6, Math.round((value / max) * 100))
              return h(
                'div',
                { key: day.key, className: 'ub-chart-col' },
                h(
                  'div',
                  { className: 'ub-chart-track' },
                  h('div', {
                    className: `ub-chart-bar${value === 0 ? ' ub-chart-bar-empty' : ''}`,
                    style: { height: `${height}%` },
                    title: t('trendTooltip', {
                      date: day.key,
                      cost: formatCost(value, locale),
                      tokens: formatNumber(day.totalTokens, locale),
                    }),
                  }),
                ),
                h('div', { className: 'ub-chart-label' }, day.label),
              )
            }),
          ),
      )
    }

    function ModelTable({ models, t, locale }) {
      const totalCost = models.reduce(
        (sum, model) => sum + numberOrZero(model.costNanoCny),
        0,
      )
      const totalTokens = models.reduce(
        (sum, model) => sum + numberOrZero(model.totalTokens),
        0,
      )
      const rows = models.slice(0, 12)

      return h(
        'section',
        { className: 'ub-card ub-models' },
        h(
          'div',
          { className: 'ub-card-head' },
          h('h2', { className: 'ub-card-title' }, t('modelsTitle')),
          h('span', { className: 'ub-muted' }, formatNumber(models.length, locale)),
        ),
        rows.length === 0
          ? h('div', { className: 'ub-empty' }, t('modelsEmpty'))
          : h(
            'div',
            { className: 'ub-table-wrap' },
            h(
              'table',
              { className: 'ub-table ub-model-table' },
              h('thead', null, h('tr', null,
                h('th', null, t('modelColumn')),
                h('th', { className: 'ub-align-right' }, t('modelCalls')),
                h('th', { className: 'ub-align-right' }, t('tokensColumn')),
                h('th', { className: 'ub-align-right' }, t('modelShare')),
                h('th', { className: 'ub-align-right' }, t('costColumn')),
              )),
              h('tbody', null, rows.map(model => {
                const share = totalCost > 0
                  ? (numberOrZero(model.costNanoCny) / totalCost) * 100
                  : totalTokens > 0
                    ? (numberOrZero(model.totalTokens) / totalTokens) * 100
                    : 0
                return h(
                  'tr',
                  { key: model.model },
                  h('td', null, h('span', { className: 'ub-model-name' }, model.model)),
                  h('td', { className: 'ub-align-right ub-muted' }, formatNumber(model.calls, locale)),
                  h('td', { className: 'ub-align-right ub-strong' }, formatNumber(model.totalTokens, locale)),
                  h('td', { className: 'ub-align-right ub-muted' }, formatPercent(share, locale)),
                  h('td', { className: 'ub-align-right ub-strong ub-cost' },
                    numberOrZero(model.pricedCalls) > 0 ? formatCost(model.costNanoCny, locale) : t('noValue')),
                )
              })),
            ),
          ),
      )
    }

    function SessionsTable({ items, t, locale, onOpen }) {
      const rows = items
        .slice()
        .sort((left, right) =>
          numberOrZero(right.usage.totalTokens) - numberOrZero(left.usage.totalTokens)
          || numberOrZero(right.usage.updatedAt) - numberOrZero(left.usage.updatedAt))

      let body
      if (rows.length === 0) {
        body = h('div', { className: 'ub-empty' }, t('sessionsEmpty'))
      } else {
        body = h(
          'div',
          { className: 'ub-table-wrap' },
          h(
            'table',
            { className: 'ub-table' },
            h(
              'thead',
              null,
              h(
                'tr',
                null,
                h('th', null, t('sessionColumn')),
                h('th', { className: 'ub-align-right' }, t('tokensColumn')),
                h('th', { className: 'ub-align-right' }, t('costColumn')),
                h('th', { className: 'ub-align-right' }, t('ioColumn')),
                h('th', { className: 'ub-align-right' }, t('cacheColumn')),
                h('th', { className: 'ub-align-right' }, t('requestsColumn')),
                h('th', { className: 'ub-align-right' }, t('updatedColumn')),
              ),
            ),
            h(
              'tbody',
              null,
              rows.map(item => {
                const row = item.row
                const usage = item.usage
                const rate = cacheRateOf(usage)
                const title = row.displayTitle || row.title || row.id
                const unpriced = numberOrZero(usage.unpricedCalls)
                const costTitle = unpriced > 0
                  ? `${t('costHint')} ${t('costUnpriced', { count: formatNumber(unpriced, locale) })}`
                  : t('costHint')
                return h(
                  'tr',
                  { key: row.id },
                  h(
                    'td',
                    null,
                    h(
                      'button',
                      {
                        type: 'button',
                        className: 'ub-session-button',
                        title: t('openSession'),
                        onClick: () => onOpen(row.id),
                      },
                      h('span', { className: 'ub-session-title' }, title),
                      row.origin === 'subagent'
                        ? h('span', { className: 'ub-badge' }, t('subagent'))
                        : null,
                    ),
                  ),
                  h('td', { className: 'ub-align-right ub-strong' }, formatNumber(usage.totalTokens, locale)),
                  h(
                    'td',
                    { className: 'ub-align-right ub-strong ub-cost', title: costTitle },
                    numberOrZero(usage.pricedCalls) > 0
                      ? formatCost(usage.costNanoCny, locale)
                      : t('noValue'),
                  ),
                  h(
                    'td',
                    { className: 'ub-align-right ub-muted' },
                    `${formatNumber(usage.inputTokens, locale)} / ${formatNumber(usage.outputTokens, locale)}`,
                  ),
                  h(
                    'td',
                    { className: 'ub-align-right' },
                    rate === null ? t('noValue') : formatPercent(rate, locale),
                  ),
                  h('td', { className: 'ub-align-right' }, formatNumber(usage.calls, locale)),
                  h(
                    'td',
                    { className: 'ub-align-right ub-muted' },
                    formatTime(numberOrZero(usage.updatedAt) || row.updatedAt, locale),
                  ),
                )
              }),
            ),
          ),
        )
      }

      return h(
        'section',
        { className: 'ub-card ub-sessions' },
        h(
          'div',
          { className: 'ub-card-head' },
          h('h2', { className: 'ub-card-title' }, t('sessionsTitle')),
          h('span', { className: 'ub-muted' }, formatNumber(rows.length, locale)),
        ),
        body,
        h('div', { className: 'ub-note' }, t('usageScope')),
        h('div', { className: 'ub-note' }, t('costHint')),
      )
    }

    class UsageBoundary extends React.Component {
      constructor(props) {
        super(props)
        this.state = { error: null }
        this.reset = this.reset.bind(this)
      }

      static getDerivedStateFromError(error) {
        return { error }
      }

      componentDidCatch(error) {
        console.error('[usage-board] panel crashed', error)
      }

      reset() {
        this.setState({ error: null })
      }

      render() {
        if (this.state.error !== null) {
          return h(
            'div',
            { className: 'ub-page' },
            h(
              'div',
              { className: 'ub-shell' },
              h(
                'div',
                { className: 'ub-card' },
                h('h2', { className: 'ub-card-title' }, this.props.t('crashTitle')),
                h('p', { className: 'ub-error' }, String(this.state.error?.message || this.state.error)),
                h(
                  'button',
                  { className: 'ub-button', type: 'button', onClick: this.reset },
                  this.props.t('retry'),
                ),
              ),
            ),
          )
        }
        return this.props.children
      }
    }

    function UsagePage({ ctx, t }) {
      const localeSnapshot = useLocaleSnapshot(ctx)
      const locale = typeof localeSnapshot?.active === 'string' && localeSnapshot.active !== ''
        ? localeSnapshot.active
        : 'en'
      const list = useSessionList(ctx)
      const [refreshKey, setRefreshKey] = React.useState(0)
      const [budget, setBudget] = React.useState(loadBudget)
      const account = useAccountBalance(ctx, locale, refreshKey)
      const data = useUsageData(ctx, list, refreshKey)

      const cacheRate = data.totals.inputTokens > 0
        ? Math.min(100, (data.totals.cacheReadTokens / data.totals.inputTokens) * 100)
        : null
      const pending = list.phase !== 'ready' || data.progress.done < data.progress.total
      const refreshing = account.phase === 'loading'

      const updateBudget = React.useCallback(next => {
        setBudget(next)
        saveBudget(next)
      }, [])

      const monthKey = beijingMonthKey()
      const todayKey = beijingTodayKey()
      const monthCost = data.days.reduce(
        (sum, day) => day.date.startsWith(monthKey) ? sum + numberOrZero(day.costNanoCny) : sum,
        0,
      )
      const todayCost = data.days.reduce(
        (sum, day) => day.date === todayKey ? sum + numberOrZero(day.costNanoCny) : sum,
        0,
      )
      const series = buildDailySeries(data.days, 14)
      const averageCost = series.slice(-7).reduce(
        (sum, day) => sum + numberOrZero(day.costNanoCny),
        0,
      ) / 7 / 1e9
      const dayOfMonth = beijingDayOfMonth()
      const daysInMonth = beijingDaysInMonth()
      const monthCostYuan = monthCost / 1e9
      const projectedCost = dayOfMonth >= 3
        ? (monthCostYuan / dayOfMonth) * daysInMonth
        : monthCostYuan

      const budgetAlert = budget.monthly > 0 && monthCostYuan > 0
        ? monthCostYuan > budget.monthly
          ? {
            tone: 'error',
            text: t('alertOver', {
              cost: formatCny(monthCostYuan, locale, 2),
              budget: formatCny(budget.monthly, locale, 2),
            }),
          }
          : monthCostYuan * 100 / budget.monthly >= budget.threshold
            ? {
              tone: 'warn',
              text: t('alertNear', {
                cost: formatCny(monthCostYuan, locale, 2),
                percent: formatPercent((monthCostYuan * 100) / budget.monthly, locale),
                budget: formatCny(budget.monthly, locale, 2),
              }),
            }
            : null
        : null

      const refresh = React.useCallback(() => {
        setRefreshKey(key => key + 1)
      }, [])

      const openSession = React.useCallback(sessionId => {
        try {
          ctx.layout.selectPanel(null)
          ctx.uiWorkspace.openSession(sessionId)
        } catch (error) {
          console.error('[usage-board] open session failed', error)
        }
      }, [ctx])

      return h(
        'div',
        { className: 'ub-page' },
        h(
          'div',
          { className: 'ub-shell' },
          h(
            'header',
            { className: 'ub-header' },
            h(
              'div',
              null,
              h(
                'div',
                { className: 'ub-title-row' },
                h('h1', { className: 'ub-title' }, t('title')),
                h('span', { className: 'ub-version' }, `v${CLIENT_VERSION}`),
              ),
              h('p', { className: 'ub-subtitle' }, t('subtitle')),
            ),
            h(
              'button',
              {
                className: 'ub-button ub-refresh',
                type: 'button',
                onClick: refresh,
                disabled: refreshing,
                'aria-busy': refreshing,
              },
              refreshing ? t('refreshing') : t('refresh'),
            ),
          ),
          budgetAlert === null
            ? null
            : h('div', { className: `ub-alert ub-alert-${budgetAlert.tone}` }, budgetAlert.text),
          h(BudgetCard, {
            budget,
            monthCost,
            todayCost,
            averageCost,
            projectedCost,
            t,
            locale,
            onSave: updateBudget,
          }),
          h(
            'div',
            { className: 'ub-charts' },
            h(DailyChart, { series, t, locale }),
            h(ModelTable, { models: data.models, t, locale }),
          ),
          h(
            'div',
            { className: 'ub-grid' },
            h(BalanceCard, {
              account,
              t,
              locale,
              onRetry: refresh,
              loading: refreshing,
            }),
            h(UsageSummary, {
              totals: data.totals,
              cacheRate,
              itemCount: data.withUsage.length,
              pending,
              progress: data.progress,
              t,
              locale,
            }),
          ),
          h(SessionsTable, {
            items: data.withUsage,
            t,
            locale,
            onOpen: openSession,
          }),
        ),
      )
    }

    const CSS = `
      .ub-page {
        box-sizing: border-box;
        height: 100%;
        min-height: 100%;
        overflow: auto;
        padding: calc(var(--dsh-frame-top-clearance, 0px) + 24px) 32px 48px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font-size: var(--dsh-content-font-size, 14px);
        line-height: 1.5;
      }
      .ub-shell {
        width: 100%;
        max-width: 1080px;
        margin: 0 auto;
      }
      .ub-header {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: 20px;
        margin-bottom: 20px;
      }
      .ub-title-row {
        display: flex;
        align-items: baseline;
        gap: 8px;
      }
      .ub-version {
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
        font-variant-numeric: tabular-nums;
      }
      .ub-title {
        margin: 0;
        font-size: 24px;
        line-height: 1.25;
        font-weight: 600;
        letter-spacing: -0.01em;
      }
      .ub-subtitle {
        margin: 6px 0 0;
        max-width: 680px;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
      }
      .ub-grid {
        display: grid;
        grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
        gap: 16px;
        align-items: stretch;
        margin-bottom: 16px;
      }
      .ub-card {
        box-sizing: border-box;
        min-width: 0;
        padding: 18px 20px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 12px;
        background: var(--dsw-alias-bg-layer-1);
      }
      .ub-card-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 14px;
      }
      .ub-card-title {
        margin: 0;
        font-size: 14px;
        font-weight: 600;
      }
      .ub-card-subtitle {
        margin: -8px 0 14px;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
      }
      .ub-muted {
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
      }
      .ub-error {
        color: var(--dsw-alias-state-error-primary);
        font-size: 13px;
      }
      .ub-note {
        margin-top: 12px;
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
      }
      .ub-note.ub-warn {
        color: var(--dsw-alias-state-warn-primary);
      }
      .ub-warn {
        color: var(--dsw-alias-state-warn-primary);
      }
      .ub-alert {
        margin-bottom: 16px;
        padding: 10px 14px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 10px;
        background: var(--dsw-alias-bg-layer-1);
        font-size: 13px;
      }
      .ub-alert-warn {
        border-color: var(--dsw-alias-state-warn-primary);
        color: var(--dsw-alias-state-warn-primary);
      }
      .ub-alert-error {
        border-color: var(--dsw-alias-state-error-primary);
        color: var(--dsw-alias-state-error-primary);
      }
      .ub-budget {
        margin-bottom: 16px;
      }
      .ub-budget-stats {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 12px 16px;
        margin-bottom: 14px;
      }
      .ub-budget-stats .ub-stat {
        padding-top: 0;
        border-top: 0;
      }
      .ub-budget-progress {
        margin-bottom: 4px;
      }
      .ub-budget-track {
        position: relative;
        height: 6px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--dsw-alias-bg-layer-2);
      }
      .ub-budget-fill {
        height: 100%;
        border-radius: 999px;
        background: var(--dsw-alias-brand-primary);
        transition: width 0.2s ease;
      }
      .ub-budget-near {
        background: var(--dsw-alias-state-warn-primary);
      }
      .ub-budget-over {
        background: var(--dsw-alias-state-error-primary);
      }
      .ub-budget-marker {
        position: absolute;
        top: -2px;
        bottom: -2px;
        width: 1px;
        background: var(--dsw-alias-label-secondary);
        opacity: 0.65;
      }
      .ub-budget-caption {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        margin-top: 6px;
        font-size: 11px;
      }
      .ub-budget-unset {
        margin: 2px 0 4px;
      }
      .ub-budget-form {
        display: flex;
        flex-wrap: wrap;
        align-items: flex-end;
        gap: 10px;
        margin-top: 14px;
        padding-top: 12px;
        border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .ub-field {
        display: flex;
        flex-direction: column;
        gap: 4px;
        min-width: 120px;
      }
      .ub-input {
        box-sizing: border-box;
        width: 120px;
        min-height: 30px;
        padding: 4px 8px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px;
        background: var(--dsw-alias-bg-base);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 12px;
      }
      .ub-input:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .ub-charts {
        display: grid;
        grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
        gap: 16px;
        align-items: stretch;
        margin-bottom: 16px;
      }
      .ub-charts > .ub-card {
        margin-bottom: 0;
      }
      .ub-chart {
        display: flex;
        align-items: flex-end;
        gap: 6px;
        height: 150px;
        padding-top: 8px;
      }
      .ub-chart-col {
        display: flex;
        flex: 1 1 0;
        flex-direction: column;
        min-width: 0;
        height: 100%;
      }
      .ub-chart-track {
        display: flex;
        flex: 1 1 auto;
        align-items: flex-end;
        justify-content: center;
        min-height: 0;
      }
      .ub-chart-bar {
        width: 100%;
        max-width: 26px;
        border-radius: 4px 4px 2px 2px;
        background: var(--dsw-alias-brand-primary);
        opacity: 0.82;
      }
      .ub-chart-bar:hover {
        opacity: 1;
      }
      .ub-chart-bar-empty {
        background: var(--dsw-alias-bg-layer-2);
        opacity: 1;
      }
      .ub-chart-label {
        margin-top: 6px;
        color: var(--dsw-alias-label-secondary);
        font-size: 9px;
        text-align: center;
        white-space: nowrap;
      }
      .ub-model-table {
        min-width: 420px;
      }
      .ub-model-name {
        font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
        font-size: 12px;
      }
      .ub-balance-groups {
        display: flex;
        flex-direction: column;
        gap: 16px;
      }
      .ub-balance-group + .ub-balance-group {
        padding-top: 14px;
        border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .ub-balance-total {
        font-size: 34px;
        line-height: 1.15;
        font-weight: 600;
        letter-spacing: -0.02em;
        font-variant-numeric: tabular-nums;
      }
      .ub-usage-totals {
        display: flex;
        flex-wrap: wrap;
        gap: 14px 40px;
        margin-bottom: 14px;
      }
      .ub-usage-total {
        min-width: 0;
      }
      .ub-wallet-row {
        display: flex;
        justify-content: space-between;
        gap: 16px;
        margin-top: 7px;
        padding-top: 7px;
        border-top: 1px solid var(--dsw-alias-border-l1);
        color: var(--dsw-alias-label-secondary);
        font-size: 12px;
      }
      .ub-signedout {
        margin-bottom: 4px;
        font-size: 18px;
        font-weight: 600;
      }
      .ub-links {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 16px;
      }
      .ub-button {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        min-height: 30px;
        padding: 5px 12px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 8px;
        background: var(--dsw-alias-bg-layer-1);
        color: var(--dsw-alias-label-primary);
        font: inherit;
        font-size: 12px;
        line-height: 1.4;
        text-decoration: none;
        cursor: pointer;
      }
      .ub-button:hover {
        background: var(--dsw-alias-bg-layer-2);
      }
      .ub-button:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .ub-button[disabled] {
        opacity: 0.5;
        cursor: default;
      }
      .ub-refresh {
        flex: none;
      }
      .ub-retry {
        margin-top: 10px;
      }
      .ub-stats {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 12px 16px;
      }
      .ub-stat {
        min-width: 0;
        padding-top: 8px;
        border-top: 1px solid var(--dsw-alias-border-l1);
      }
      .ub-stat-value {
        overflow-wrap: anywhere;
        font-size: 18px;
        font-weight: 600;
        line-height: 1.3;
        font-variant-numeric: tabular-nums;
      }
      .ub-stat-label {
        margin-top: 2px;
        color: var(--dsw-alias-label-secondary);
        font-size: 10px;
        letter-spacing: 0.08em;
        text-transform: uppercase;
      }
      .ub-stat-hint {
        margin-top: 2px;
        color: var(--dsw-alias-label-secondary);
        font-size: 10px;
      }
      .ub-progress {
        margin-top: 14px;
      }
      .ub-progress-track {
        height: 3px;
        overflow: hidden;
        border-radius: 999px;
        background: var(--dsw-alias-bg-layer-2);
      }
      .ub-progress-fill {
        height: 100%;
        border-radius: 999px;
        background: var(--dsw-alias-brand-primary);
        transition: width 0.2s ease;
      }
      .ub-progress-label {
        margin-top: 6px;
        color: var(--dsw-alias-label-secondary);
        font-size: 11px;
      }
      .ub-sessions {
        padding-bottom: 8px;
      }
      .ub-table-wrap {
        overflow-x: auto;
      }
      .ub-table {
        width: 100%;
        min-width: 780px;
        border-collapse: collapse;
        font-size: 13px;
      }
      .ub-table th {
        padding: 8px;
        border-bottom: 1px solid var(--dsw-alias-border-l1);
        color: var(--dsw-alias-label-secondary);
        font-size: 10px;
        font-weight: 500;
        letter-spacing: 0.08em;
        text-align: left;
        text-transform: uppercase;
        white-space: nowrap;
      }
      .ub-table td {
        padding: 10px 8px;
        border-top: 1px solid var(--dsw-alias-border-l1);
        vertical-align: middle;
      }
      .ub-table tbody tr:hover {
        background: var(--dsw-alias-bg-layer-2);
      }
      .ub-table .ub-align-right {
        text-align: right;
      }
      .ub-table .ub-strong {
        font-weight: 600;
        font-variant-numeric: tabular-nums;
      }
      .ub-table .ub-muted {
        color: var(--dsw-alias-label-secondary);
        font-variant-numeric: tabular-nums;
      }
      .ub-table .ub-cost {
        white-space: nowrap;
      }
      .ub-session-button {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 100%;
        margin: 0;
        padding: 0;
        border: 0;
        border-radius: 4px;
        background: none;
        color: inherit;
        font: inherit;
        text-align: left;
        cursor: pointer;
      }
      .ub-session-button:hover .ub-session-title {
        color: var(--dsw-alias-brand-primary);
        text-decoration: underline;
        text-underline-offset: 2px;
      }
      .ub-session-button:focus-visible {
        outline: 2px solid var(--dsw-alias-brand-primary);
        outline-offset: 2px;
      }
      .ub-session-title {
        overflow: hidden;
        font-weight: 500;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ub-badge {
        flex: none;
        padding: 0 6px;
        border: 1px solid var(--dsw-alias-border-l1);
        border-radius: 999px;
        color: var(--dsw-alias-label-secondary);
        font-size: 10px;
        line-height: 16px;
      }
      .ub-empty {
        padding: 28px 0;
        color: var(--dsw-alias-label-secondary);
        font-size: 13px;
        text-align: center;
      }
      .ub-pulse {
        animation: ub-pulse 1.4s ease-in-out infinite;
      }
      @keyframes ub-pulse {
        0%, 100% { opacity: 0.55; }
        50% { opacity: 1; }
      }
      @media (max-width: 860px) {
        .ub-grid {
          grid-template-columns: 1fr;
        }
        .ub-charts {
          grid-template-columns: 1fr;
        }
        .ub-budget-stats {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
      }
      @media (max-width: 640px) {
        .ub-page {
          padding: calc(var(--dsh-frame-top-clearance, 0px) + 16px) 16px 32px;
        }
        .ub-header {
          flex-direction: column;
          align-items: stretch;
        }
        .ub-stats {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }
        .ub-chart {
          gap: 3px;
        }
        .ub-budget-form {
          align-items: stretch;
        }
        .ub-field,
        .ub-input {
          width: 100%;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .ub-pulse {
          animation: none;
        }
        .ub-progress-fill {
          transition: none;
        }
      }
    `

    function UsageIcon(props) {
      const size = typeof props?.size === 'number' ? props.size : 16
      const active = props?.active === true
      return h(
        'svg',
        {
          width: size,
          height: size,
          viewBox: '0 0 16 16',
          fill: 'none',
          'aria-hidden': 'true',
          style: { display: 'block', opacity: active ? 1 : 0.9 },
        },
        h('path', {
          d: 'M2 13.25h12',
          stroke: 'currentColor',
          strokeWidth: 1.5,
          strokeLinecap: 'round',
        }),
        h('rect', { x: 3.25, y: 8.25, width: 2.5, height: 4, rx: 0.75, fill: 'currentColor' }),
        h('rect', { x: 6.75, y: 5.75, width: 2.5, height: 6.5, rx: 0.75, fill: 'currentColor' }),
        h('rect', { x: 10.25, y: 3.25, width: 2.5, height: 9, rx: 0.75, fill: 'currentColor' }),
      )
    }

    function apply(ctx) {
      ctx.effect(
        () => ctx.locale.register('usageBoard', 'en', EN),
        'usage-board: English dictionaries',
      )
      ctx.effect(
        () => ctx.locale.register('usageBoard', 'zh', ZH),
        'usage-board: Chinese dictionaries',
      )
      const t = ctx.locale.bind('usageBoard')

      ctx.effect(() => {
        const style = document.createElement('style')
        style.dataset.dshPlugin = 'usage-board'
        style.textContent = CSS
        document.head.appendChild(style)
        return () => {
          style.remove()
        }
      }, 'usage-board: styles')

      const Panel = () => h(UsageBoundary, { t }, h(UsagePage, { ctx, t }))

      ctx.slots.inject('sidebar.panellist', () => ctx.slots.register(
        {
          name: 'sidebar.panellist',
          id: 'usage-board',
          order: 20,
          label: () => t('nav'),
        },
        UsageIcon,
      ))

      ctx.slots.inject('main', () => ctx.slots.register(
        {
          name: 'main',
          key: 'usage-board',
        },
        Panel,
      ))
    }

    return {
      inject: [
        'slots',
        'locale',
        'sessions',
        'remote',
        'remote.account',
        'remote.session',
        'uiWorkspace',
        'layout',
      ],
      apply,
    }
  },
})
