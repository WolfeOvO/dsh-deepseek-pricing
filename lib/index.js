/**
 * Host half of the DeepSeek pricing plugin.
 *
 * It owns the only network request in the package: read the official pricing
 * Markdown, parse it, cache it briefly, and expose the normalized snapshot at
 * a same-origin URL for the browser half. The browser never talks to
 * api-docs.deepseek.com directly (that origin sends no CORS headers).
 */
import { FALLBACK, FALLBACK_CAPTURED_AT } from './fallback.js'
import { parsePricingMarkdown } from './parse.js'

export const name = 'deepseek-pricing'

/** The route has one job, so it can ask for the Web carrier directly. */
export const inject = ['webServer']

const ROUTE = '/dsh-deepseek-pricing/pricing.json'
const TTL_MS = 10 * 60 * 1000
const FORCE_COOLDOWN_MS = 30 * 1000
const FETCH_TIMEOUT_MS = 15_000

const SOURCES = {
  zh: {
    markdown: 'https://api-docs.deepseek.com/zh-cn/quick_start/pricing.md',
    page: 'https://api-docs.deepseek.com/zh-cn/quick_start/pricing/',
  },
  en: {
    markdown: 'https://api-docs.deepseek.com/quick_start/pricing.md',
    page: 'https://api-docs.deepseek.com/quick_start/pricing/',
  },
}

/** Turn any thrown value into one short, user-safe line. */
function reasonOf(error) {
  if (error instanceof Error) {
    if (error.name === 'TimeoutError' || error.name === 'AbortError') return '官网响应超时'
    return error.message
  }
  return String(error)
}

/** Normalize the `lang` query parameter to the two published docs locales. */
function localeOf(request) {
  try {
    const url = new URL(request.url, 'http://dsh.local')
    return url.searchParams.get('lang')?.toLowerCase().startsWith('zh') === true ? 'zh' : 'en'
  } catch {
    return 'en'
  }
}

/** Whether a refresh request arrived inside the force-refresh cooldown. */
function wantsForce(request) {
  try {
    return new URL(request.url, 'http://dsh.local').searchParams.get('refresh') === '1'
  } catch {
    return false
  }
}

/** JSON response with no intermediary caching. */
function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'no-store',
      'x-content-type-options': 'nosniff',
    },
  })
}

/**
 * Create the route and its small in-memory cache.
 * @param {import('@deepseek-ai/cordis').Context} ctx - host plugin context.
 */
export function apply(ctx) {
  /** @type {Map<string, {snapshot: object, etag: string|null, checkedAt: number}>} */
  const cache = new Map()
  /** @type {Map<string, Promise<object>>} */
  const pending = new Map()

  async function readOfficial(lang) {
    const source = SOURCES[lang] ?? SOURCES.en
    const cached = cache.get(lang)
    const headers = {
      accept: 'text/markdown, text/plain;q=0.9, */*;q=0.8',
      'user-agent': 'dsh-deepseek-pricing/0.1 (+https://api-docs.deepseek.com/quick_start/pricing/)',
    }
    if (cached?.etag !== null && cached?.etag !== undefined) headers['if-none-match'] = cached.etag

    let response
    try {
      response = await fetch(source.markdown, {
        headers,
        redirect: 'follow',
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      })
    } catch (error) {
      throw new Error(`无法连接官网：${reasonOf(error)}`)
    }

    if (response.status === 304 && cached !== undefined) {
      return { ...cached.snapshot, checkedAt: new Date().toISOString(), stale: false, warning: null, source: 'official', etag: cached.etag }
    }
    if (!response.ok) throw new Error(`官网返回 HTTP ${response.status}`)

    let markdown
    try {
      markdown = await response.text()
    } catch (error) {
      throw new Error(`读取官网内容失败：${reasonOf(error)}`)
    }

    let parsed
    try {
      parsed = parsePricingMarkdown(markdown, {
        lang,
        sourceUrl: source.markdown,
        pageUrl: source.page,
      })
    } catch (error) {
      throw new Error(`官网数据格式无法解析：${reasonOf(error)}`)
    }
    if (parsed.models.length === 0) throw new Error('官网价格表中没有模型数据')

    return {
      ...parsed,
      stale: false,
      warning: null,
      source: 'official',
      etag: response.headers.get('etag'),
    }
  }

  async function refresh(lang) {
    const previous = cache.get(lang)
    try {
      const snapshot = await readOfficial(lang)
      const etag = snapshot.etag ?? null
      delete snapshot.etag
      cache.set(lang, { snapshot, etag, checkedAt: Date.now() })
      return snapshot
    } catch (error) {
      const warning = reasonOf(error)
      ctx.logger.warn(`[deepseek-pricing] official sync failed: ${warning}`)
      const now = new Date().toISOString()
      const snapshot = previous === undefined
        ? {
            ...FALLBACK[lang],
            checkedAt: now,
            stale: true,
            warning,
            source: 'snapshot',
            capturedAt: FALLBACK_CAPTURED_AT,
          }
        : {
            ...previous.snapshot,
            checkedAt: now,
            stale: true,
            warning,
            source: 'cache',
          }
      cache.set(lang, { snapshot, etag: previous?.etag ?? null, checkedAt: Date.now() })
      return snapshot
    }
  }

  async function getSnapshot(lang, force) {
    const cached = cache.get(lang)
    const age = cached === undefined ? Number.POSITIVE_INFINITY : Date.now() - cached.checkedAt
    if (cached !== undefined && age < TTL_MS && (!force || age < FORCE_COOLDOWN_MS)) {
      return cached.snapshot
    }
    const running = pending.get(lang)
    if (running !== undefined) return running
    const task = refresh(lang).finally(() => {
      pending.delete(lang)
    })
    pending.set(lang, task)
    return task
  }

  ctx.effect(() => ctx.webServer.register({
    kind: 'exact',
    path: ROUTE,
    resource: async (request) => {
      const lang = localeOf(request)
      try {
        const snapshot = await getSnapshot(lang, wantsForce(request))
        return json(snapshot)
      } catch (error) {
        return json({
          error: 'pricing-unavailable',
          message: reasonOf(error),
          lang,
        }, 502)
      }
    },
  }), 'deepseek-pricing: official data route')
}
