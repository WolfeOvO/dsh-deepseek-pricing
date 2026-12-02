/**
 * Parser for the official DeepSeek API pricing page in Markdown form.
 *
 * DeepSeek publishes a machine-friendly `.md` twin of every docs page, and the
 * pricing page's Markdown tables carry the whole model matrix. Parsing that
 * source (instead of the rendered HTML) keeps the sync independent of
 * Docusaurus classes and lets the plugin follow official price changes without
 * a release.
 */

const SEPARATOR = /^\s*:?-{2,}:?\s*$/
const MODEL_HEADER = /^(?:model|模型)(?:\s+name|名称)?$/i

/** Strip inline Markdown/HTML from one table cell. */
function cleanCell(value) {
  return String(value ?? '')
    .replace(/<br\s*\/?>/gi, ' / ')
    .replace(/<[^>]*>/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<((?:https?:)\/\/[^>]+)>/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/** Parse one pipe-table row into clean cells. */
function splitRow(line) {
  let text = line.trim()
  if (text.startsWith('|')) text = text.slice(1)
  if (text.endsWith('|')) text = text.slice(0, -1)
  return text.split('|').map(cleanCell)
}

/** Read the first Markdown table in a block of lines. */
function firstTable(lines) {
  let start = -1
  for (let index = 0; index < lines.length; index += 1) {
    if (/^\s*\|/.test(lines[index])) {
      start = index
      break
    }
  }
  if (start < 0) return null
  const raw = []
  for (let index = start; index < lines.length; index += 1) {
    const line = lines[index]
    if (!/^\s*\|/.test(line)) break
    raw.push(line)
  }
  if (raw.length < 2) return null
  const parsed = raw.map(splitRow)
  const body = parsed.filter((row, index) => index > 0 && !row.every((cell) => SEPARATOR.test(cell)))
  if (parsed[0] === undefined || body.length === 0) return null
  return { headers: parsed[0], rows: body }
}

/** Split the document into H1 plus H2/H3 sections. */
function readSections(markdown) {
  const lines = markdown.replace(/\r\n?/g, '\n').split('\n')
  const sections = []
  let title = ''
  let current = { title: '', lines: [] }
  for (const line of lines) {
    const h1 = /^#\s+(.+?)\s*$/.exec(line)
    if (h1 !== null && title === '') {
      title = cleanCell(h1[1])
      continue
    }
    const h2 = /^##\s+(.+?)\s*$/.exec(line)
    if (h2 !== null) {
      if (current.title !== '' || current.lines.some((item) => item.trim() !== '')) sections.push(current)
      current = { title: cleanCell(h2[1]), lines: [] }
      continue
    }
    current.lines.push(line)
  }
  if (current.title !== '' || current.lines.some((item) => item.trim() !== '')) sections.push(current)
  return { title, sections }
}

/** Model price kind and localized display label. */
function priceLabel(kind, lang) {
  if (kind === 'cacheHit') return lang === 'zh' ? '缓存命中输入' : 'Cache-hit input'
  if (kind === 'cacheMiss') return lang === 'zh' ? '缓存未命中输入' : 'Cache-miss input'
  if (kind === 'output') return lang === 'zh' ? '输出' : 'Output'
  return lang === 'zh' ? '模型调用' : 'Model usage'
}

/** Classify one PRICING row from the model table. */
function priceKind(cell) {
  if (/cache\s*hit|缓存命中/i.test(cell)) return 'cacheHit'
  if (/cache\s*miss|缓存未命中/i.test(cell)) return 'cacheMiss'
  if (/output|输出/i.test(cell)) return 'output'
  return null
}

/** Classify the peak/off-peak tier of one PRICING row. */
function priceTier(cell) {
  if (/off[\s-]*peak|空闲/i.test(cell)) return 'offPeak'
  if (/peak|高峰/i.test(cell)) return 'peak'
  return null
}

/** Remove a trailing footnote marker such as `(1)` from a model column name. */
function modelName(value) {
  return cleanCell(value).replace(/\s*\(\d+\)\s*$/, '')
}

/** Find a named row in the model matrix. */
function findRow(rows, pattern) {
  return rows.find((row) => pattern.test(cleanCell(row[0]))) ?? null
}

/**
 * Parse the official pricing Markdown.
 *
 * @param {string} markdown - contents of the official pricing `.md` page.
 * @param {{lang?: 'zh'|'en', sourceUrl?: string, pageUrl?: string, capturedAt?: string}} [options]
 * @returns {object} JSON-serializable pricing snapshot.
 */
export function parsePricingMarkdown(markdown, options = {}) {
  if (typeof markdown !== 'string' || markdown.trim() === '') throw new Error('pricing markdown is empty')
  const lang = options.lang === 'zh' ? 'zh' : 'en'
  const { title, sections } = readSections(markdown)
  const modelSection = sections.find((section) => /model\s+details|模型细节/i.test(section.title)) ?? null
  if (modelSection === null) throw new Error('official pricing page is missing the model-details section')
  const table = firstTable(modelSection.lines)
  if (table === null) throw new Error('official pricing page is missing the model table')

  const header = table.headers
  if (header.length < 4 || !MODEL_HEADER.test(cleanCell(header[0]))) {
    throw new Error('official model table has an unexpected header')
  }
  const modelCount = header.length - 3
  const names = header.slice(3).map(modelName)
  const models = names.map((name, index) => ({
    id: name,
    name,
    version: null,
    context: null,
    maxOutput: null,
    thinking: null,
    concurrency: null,
    features: [],
    prices: {
      cacheHit: { offPeak: null, peak: null },
      cacheMiss: { offPeak: null, peak: null },
      output: { offPeak: null, peak: null },
    },
    index,
  }))

  /** Model cells for one row, aligned to the model columns. */
  const cellsFor = (row) => {
    const start = Math.max(3, row.length - modelCount)
    return Array.from({ length: modelCount }, (_, index) => cleanCell(row[start + index] ?? ''))
  }

  for (const row of table.rows) {
    const head = cleanCell(row[0])
    if (/^(features?|功能)$/i.test(head)) {
      const label = cleanCell(row[1] ?? '')
      if (label === '') continue
      const values = cellsFor(row)
      for (const model of models) model.features.push({ label, value: values[model.index] })
      continue
    }

    if (/^(pricing|价格)/i.test(head)) {
      const kind = priceKind(cleanCell(row[1] ?? ''))
      const tier = priceTier(cleanCell(row[2] ?? ''))
      if (kind === null || tier === null) continue
      const values = cellsFor(row)
      for (const model of models) {
        if (values[model.index] !== '') model.prices[kind][tier] = values[model.index]
      }
      continue
    }

    const values = cellsFor(row)
    if (models.length === 0) continue
    if (/^(model\s+version|模型版本)$/i.test(head)) {
      for (const model of models) model.version = values[model.index] || null
    } else if (/^(context\s+length|上下文长度)$/i.test(head)) {
      for (const model of models) model.context = values[model.index] || null
    } else if (/^(max(?:imum)?\s+output|输出长度)$/i.test(head)) {
      for (const model of models) model.maxOutput = values[model.index] || null
    } else if (/^(thinking\s+mode|思考模式)$/i.test(head)) {
      for (const model of models) model.thinking = values[model.index] || null
    } else if (/^(concurrency\s+limit|并发限制)/i.test(head)) {
      for (const model of models) model.concurrency = values[model.index] || null
    }
  }

  for (const model of models) {
    model.priceLabels = {
      cacheHit: priceLabel('cacheHit', lang),
      cacheMiss: priceLabel('cacheMiss', lang),
      output: priceLabel('output', lang),
    }
  }

  const notes = []
  for (const line of markdown.replace(/\r\n?/g, '\n').split('\n')) {
    const match = /^\((\d+)\)\s+(.+?)\s*$/.exec(line)
    if (match !== null) {
      const text = cleanCell(match[2])
      if (text !== '') notes.push({ marker: `(${match[1]})`, text })
    }
  }

  const serviceSections = []
  for (const section of sections) {
    if (section === modelSection) continue
    if (/deduction|扣费|billing\s+rules/i.test(section.title)) continue
    const serviceTable = firstTable(section.lines)
    if (serviceTable === null) continue
    serviceSections.push({
      title: section.title,
      headers: serviceTable.headers,
      rows: serviceTable.rows.map((row) => row.map((cell) => cleanCell(cell))),
    })
  }

  return {
    lang,
    fetchedAt: options.capturedAt ?? new Date().toISOString(),
    checkedAt: new Date().toISOString(),
    title: title || (lang === 'zh' ? '模型 & 价格' : 'Models & Pricing'),
    sourceUrl: options.sourceUrl ?? (lang === 'zh'
      ? 'https://api-docs.deepseek.com/zh-cn/quick_start/pricing.md'
      : 'https://api-docs.deepseek.com/quick_start/pricing.md'),
    pageUrl: options.pageUrl ?? (lang === 'zh'
      ? 'https://api-docs.deepseek.com/zh-cn/quick_start/pricing/'
      : 'https://api-docs.deepseek.com/quick_start/pricing/'),
    models,
    notes,
    sections: serviceSections,
  }
}

export default parsePricingMarkdown
