/**
 * Parser tests against a miniature page that mirrors the real DeepSeek docs
 * structure: one model-details table with pricing rows, a features row, notes,
 * and a second service-pricing table.
 */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { parsePricingMarkdown } from '../lib/parse.js'

const root = dirname(dirname(fileURLToPath(import.meta.url)))

const FIXTURE = `# Models & Pricing

## Model Details

| MODEL | PRICING | TIER | deepseek-v4-flash | deepseek-v4-pro |
| --- | --- | --- | --- | --- |
| Model Version | | | DeepSeek-V4-Flash-1017 | DeepSeek-V4-Pro-0813 |
| Context Length | | | 1M | 1M |
| Max Output | | | 384K | 384K |
| Thinking Mode | | | Supported | Supported |
| Concurrency Limit | | | 2500 | 500 |
| Features | JSON Output | | Supported | Supported |
| Features | Tool Calls | | Supported | Supported |
| PRICING | Cache Hit | Off-peak | 0.02 | 0.15 |
| PRICING | Cache Hit | Peak | 0.04 | 0.30 |
| PRICING | Cache Miss | Off-peak | 1 | 4.5 |
| PRICING | Cache Miss | Peak | 2 | 9 |
| PRICING | Output | Off-peak | 4 | 13.5 |
| PRICING | Output | Peak | 8 | 27 |

(1) Prices are per one million tokens.

## Other API Pricing

| ITEM | UNIT | OFF-PEAK | PEAK |
| --- | --- | --- | --- |
| Web Search | Per 1,000 calls | 1 | 2 |
`

test('parses the model matrix into normalized models', () => {
  const snapshot = parsePricingMarkdown(FIXTURE, {
    lang: 'en',
    capturedAt: '2026-12-02T00:00:00.000Z',
  })

  assert.equal(snapshot.lang, 'en')
  assert.equal(snapshot.title, 'Models & Pricing')
  assert.equal(snapshot.fetchedAt, '2026-12-02T00:00:00.000Z')
  assert.deepEqual(snapshot.models.map((model) => model.id), ['deepseek-v4-flash', 'deepseek-v4-pro'])

  const [flash, pro] = snapshot.models
  assert.equal(flash.version, 'DeepSeek-V4-Flash-1017')
  assert.equal(flash.context, '1M')
  assert.equal(flash.maxOutput, '384K')
  assert.equal(flash.thinking, 'Supported')
  assert.equal(flash.concurrency, '2500')
  assert.deepEqual(flash.features, [
    { label: 'JSON Output', value: 'Supported' },
    { label: 'Tool Calls', value: 'Supported' },
  ])

  assert.deepEqual(flash.prices, {
    cacheHit: { offPeak: '0.02', peak: '0.04' },
    cacheMiss: { offPeak: '1', peak: '2' },
    output: { offPeak: '4', peak: '8' },
  })
  assert.deepEqual(pro.prices.output, { offPeak: '13.5', peak: '27' })
  assert.deepEqual(flash.priceLabels, {
    cacheHit: 'Cache-hit input',
    cacheMiss: 'Cache-miss input',
    output: 'Output',
  })
})

test('keeps footnotes and follows the requested locale', () => {
  const english = parsePricingMarkdown(FIXTURE, { lang: 'en' })
  assert.deepEqual(english.notes, [
    { marker: '(1)', text: 'Prices are per one million tokens.' },
  ])

  const chinese = parsePricingMarkdown(FIXTURE, { lang: 'zh' })
  assert.equal(chinese.lang, 'zh')
  assert.equal(chinese.models[0].priceLabels.cacheHit, '缓存命中输入')
  assert.equal(chinese.models[0].priceLabels.output, '输出')
})

test('collects the remaining service pricing tables', () => {
  const snapshot = parsePricingMarkdown(FIXTURE)
  const section = snapshot.sections.find((item) => item.title === 'Other API Pricing')
  assert.ok(section !== undefined)
  assert.deepEqual(section.headers, ['ITEM', 'UNIT', 'OFF-PEAK', 'PEAK'])
  assert.deepEqual(section.rows, [['Web Search', 'Per 1,000 calls', '1', '2']])
})

test('rejects input without the model table', () => {
  assert.throws(() => parsePricingMarkdown(''), /empty/)
  assert.throws(() => parsePricingMarkdown('# Notes\n\nNothing here'), /model-details/)
  assert.throws(
    () => parsePricingMarkdown('## Model Details\n\n| NAME | PRICING | TIER | model-a |\n| --- | --- | --- | --- |\n| PRICING | Output | Peak | 1 |'),
    /unexpected header/,
  )
})

test('the packaged fallback snapshot keeps the same shape', async () => {
  const { FALLBACK, FALLBACK_CAPTURED_AT } = await import('../lib/fallback.js')
  assert.match(FALLBACK_CAPTURED_AT, /^\d{4}-\d{2}-\d{2}T/)

  for (const lang of ['zh', 'en']) {
    const snapshot = FALLBACK[lang]
    assert.equal(snapshot.lang, lang)
    assert.ok(snapshot.models.length >= 2, `${lang} snapshot lists models`)
    for (const model of snapshot.models) {
      assert.ok(model.id.length > 0)
      for (const kind of ['cacheHit', 'cacheMiss', 'output']) {
        assert.ok(model.prices[kind], `${model.id} carries ${kind} prices`)
        assert.ok(model.prices[kind].offPeak !== null && model.prices[kind].peak !== null)
      }
    }
  }
})

test('package manifest points at the shipped files', () => {
  const manifest = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'))
  assert.equal(manifest.name, 'dsh-deepseek-pricing')
  assert.equal(manifest.type, 'module')
  assert.equal(manifest.dsh.bundle.patch, './cordis.patch.yml')
  assert.equal(manifest.dsh.client.platform, 'web')
  for (const file of ['lib', 'scripts', 'cordis.patch.yml', 'README.md', 'LICENSE']) {
    assert.ok(manifest.files.includes(file), `${file} ships with the package`)
  }
})
