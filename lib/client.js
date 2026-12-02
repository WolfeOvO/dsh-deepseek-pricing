window.__ModuleLoader__.load({
  id: 'dsh-deepseek-pricing',
  factory: (require) => {
    var module = { exports: {} }
    var exports = module.exports

    const React = require('react')
    const { createElement: h, useCallback, useEffect, useState } = React

    const NS = 'deepseekPricing'
    const VIEW_ID = 'pricing'
    const ENDPOINT = '/dsh-deepseek-pricing/pricing.json'
    const OFFICIAL = {
      zh: 'https://api-docs.deepseek.com/zh-cn/quick_start/pricing/',
      en: 'https://api-docs.deepseek.com/quick_start/pricing/',
    }

    const zh = {
      'view.label': '定价',
      'hero.kicker': '官方定价',
      'hero.title': 'DeepSeek 定价',
      'hero.subtitle': '按百万 tokens 计费。价格由插件从 DeepSeek API 官方定价页同步。',
      'hero.updated': '同步于 {time}',
      'hero.currencyCny': '人民币 CNY',
      'hero.currencyUsd': '美元 USD',
      'status.live': '已同步官网',
      'status.syncing': '正在同步',
      'status.stale': '显示上次数据',
      'action.refresh': '刷新',
      'action.refreshing': '同步中…',
      'action.retry': '重试',
      'action.official': '查看官网',
      'section.models.kicker': 'MODEL PRICING',
      'section.models.title': '模型价格',
      'section.models.note': '单位：每百万 tokens',
      'section.services.title': '其他 API 价格',
      'section.services.subtitle': '搜索、文件解析与语音等按量计费项目。',
      'section.notes.title': '计费说明',
      'model.context': '上下文',
      'model.item': '计费项',
      'model.offPeak': '空闲时段',
      'model.peak': '高峰时段',
      'model.unit': '每百万 tokens',
      'model.concurrency': '并发',
      'model.maxOutput': '最大输出',
      'model.capabilities': '能力',
      'model.official': '官方模型',
      'model.priceTable': '{model} 官方价格',
      'model.cacheHit': '缓存命中输入',
      'model.cacheMiss': '缓存未命中输入',
      'model.output': '输出',
      'model.capability.support': '支持',
      'model.capability.unsupported': '不支持',
      'model.capability.partial': '部分支持',
      'session.kicker': '费用估算',
      'session.title': '本次会话费用',
      'session.subtitle': '按本会话实际 token 用量与当前模型的 DeepSeek 官方单价计算。',
      'session.badge': '官方价估算',
      'session.totalLabel': '按当前时段估算',
      'session.totalLabelExact': '按请求时段计算',
      'session.exactNote': '已按每次请求发生的时间拆分高峰与空闲单价。',
      'session.peakPart': '高峰部分 {value}',
      'session.offPeakPart': '空闲部分 {value}',
      'session.tier.byRequest': '已按请求时间拆分',
      'session.currentPeak': '当前为高峰时段',
      'session.currentOffPeak': '当前为空闲时段',
      'session.peakTotal': '全部按高峰 {value}',
      'session.offPeakTotal': '全部按空闲 {value}',
      'session.rangeNote': '会话跨越高低峰时，实际费用会落在两者之间。',
      'session.model': '模型',
      'session.mapped': '按 {model} 官方价',
      'session.turns': '{turns} 轮 · {steps} 步',
      'session.usage': '本会话 Token 用量',
      'session.cacheHit': '缓存命中输入',
      'session.cacheMiss': '缓存未命中输入',
      'session.cacheWrite': '缓存写入',
      'session.output': '输出',
      'session.totalTokens': '总计',
      'session.cacheHitRate': '缓存命中率 {rate}',
      'session.noUsage': '本会话尚无 token 用量。',
      'session.unmatched': '当前模型不在官网价目表中，无法按官方价计算。',
      'session.priceMissing': '官网价目表中缺少该模型的完整价格。',
      'session.providerNote': '当前提供方为 {provider}，以下按 DeepSeek 官方价估算，实际账单以提供方为准。',
      'session.officialNote': '按 DeepSeek 官方价计算。',
      'session.tier.peak': '高峰',
      'session.tier.offPeak': '空闲',
      'session.tier.current': '当前时段：{tier}',
      'session.holidayNote': '高峰时段：周一至周五 09:00–12:00、14:00–18:00（北京时间，不含法定节假日）。',
      'session.tokensUnit': '{value} tok',
      'footer.source': '数据来源：DeepSeek API Docs',
      'footer.updated': '官网数据时间：{time}',
      'footer.disclaimer': '价格可能调整，请以官网为准。',
      'alert.stale.title': '官网暂时不可达',
      'alert.snapshot.title': '正在使用离线快照',
      'alert.stale.body': '以下为上次成功同步的数据，价格可能不是最新。',
      'alert.snapshot.body': '无法连接官方定价页，以下为安装时保存的官方价格。',
      'alert.reason.timeout': '官网响应超时。',
      'alert.reason.network': '无法连接 DeepSeek API 官方定价页。',
      'alert.reason.parse': '官网数据格式发生变化，插件暂时无法解析。',
      'state.loading': '正在读取官网价格…',
      'state.error.title': '无法读取官方价格',
      'state.error.body': '插件已尝试访问 DeepSeek API 官方定价页，但没有拿到可用数据。',
      'state.error.detail': '错误详情',
      'time.justNow': '刚刚',
      'time.minutes': '{count} 分钟前',
      'time.hours': '{count} 小时前',
      'time.days': '{count} 天前',
      'time.unknown': '未知',
    }

    const en = {
      'view.label': 'Pricing',
      'hero.kicker': 'OFFICIAL PRICING',
      'hero.title': 'DeepSeek pricing',
      'hero.subtitle': 'Billed per million tokens. Prices are synced from the official DeepSeek API pricing page.',
      'hero.updated': 'Synced {time}',
      'hero.currencyCny': 'CNY',
      'hero.currencyUsd': 'USD',
      'status.live': 'Synced with official',
      'status.syncing': 'Syncing',
      'status.stale': 'Showing previous data',
      'action.refresh': 'Refresh',
      'action.refreshing': 'Syncing…',
      'action.retry': 'Retry',
      'action.official': 'View official',
      'section.models.kicker': 'MODEL PRICING',
      'section.models.title': 'Model pricing',
      'section.models.note': 'Per 1M tokens',
      'section.services.title': 'Other API pricing',
      'section.services.subtitle': 'Metered search, file parsing, speech, and related services.',
      'section.notes.title': 'Billing notes',
      'model.context': 'Context',
      'model.item': 'Item',
      'model.offPeak': 'Off-peak',
      'model.peak': 'Peak',
      'model.unit': 'per 1M tokens',
      'model.concurrency': 'Concurrency',
      'model.maxOutput': 'Max output',
      'model.capabilities': 'Capabilities',
      'model.official': 'Official model',
      'model.priceTable': '{model} official pricing',
      'model.cacheHit': 'Cache-hit input',
      'model.cacheMiss': 'Cache-miss input',
      'model.output': 'Output',
      'model.capability.support': 'Supported',
      'model.capability.unsupported': 'Not supported',
      'model.capability.partial': 'Partial',
      'session.kicker': 'COST ESTIMATE',
      'session.title': 'This session’s cost',
      'session.subtitle': 'Calculated from this session’s actual token usage at the official DeepSeek unit price for the current model.',
      'session.badge': 'Official-price estimate',
      'session.totalLabel': 'Estimated at the current rate',
      'session.totalLabelExact': 'Priced by request time',
      'session.exactNote': 'Peak and off-peak prices were applied using each request’s timestamp.',
      'session.peakPart': 'Peak portion {value}',
      'session.offPeakPart': 'Off-peak portion {value}',
      'session.tier.byRequest': 'Split by request time',
      'session.currentPeak': 'Currently peak',
      'session.currentOffPeak': 'Currently off-peak',
      'session.peakTotal': 'All at peak {value}',
      'session.offPeakTotal': 'All at off-peak {value}',
      'session.rangeNote': 'A session spanning both tiers falls between these totals.',
      'session.model': 'Model',
      'session.mapped': 'Priced as {model}',
      'session.turns': '{turns} turns · {steps} steps',
      'session.usage': 'This session’s token usage',
      'session.cacheHit': 'Cache-hit input',
      'session.cacheMiss': 'Cache-miss input',
      'session.cacheWrite': 'Cache write',
      'session.output': 'Output',
      'session.totalTokens': 'Total',
      'session.cacheHitRate': 'Cache-hit rate {rate}',
      'session.noUsage': 'This session has no token usage yet.',
      'session.unmatched': 'The current model is not in the official price table, so official pricing cannot be applied.',
      'session.priceMissing': 'The official price table is missing a complete price for this model.',
      'session.providerNote': 'Provider: {provider}. The amount below is an estimate at official DeepSeek prices; the provider’s bill is authoritative.',
      'session.officialNote': 'Calculated at official DeepSeek prices.',
      'session.tier.peak': 'peak',
      'session.tier.offPeak': 'off-peak',
      'session.tier.current': 'Current rate: {tier}',
      'session.holidayNote': 'Peak hours: Monday–Friday 09:00–12:00 and 14:00–18:00 Beijing time, excluding Chinese public holidays.',
      'session.tokensUnit': '{value} tok',
      'footer.source': 'Source: DeepSeek API Docs',
      'footer.updated': 'Official data: {time}',
      'footer.disclaimer': 'Prices may change; always refer to the official page.',
      'alert.stale.title': 'Official page is unreachable',
      'alert.snapshot.title': 'Using the offline snapshot',
      'alert.stale.body': 'Showing the last successful sync; prices may be out of date.',
      'alert.snapshot.body': 'The official pricing page could not be reached. These are the official prices captured at install time.',
      'alert.reason.timeout': 'The official page timed out.',
      'alert.reason.network': 'Could not reach the DeepSeek API pricing page.',
      'alert.reason.parse': 'The official page changed format and could not be parsed.',
      'state.loading': 'Reading official prices…',
      'state.error.title': 'Could not read official prices',
      'state.error.body': 'The plugin tried the DeepSeek API pricing page but did not receive usable data.',
      'state.error.detail': 'Error detail',
      'time.justNow': 'just now',
      'time.minutes': '{count} min ago',
      'time.hours': '{count} hr ago',
      'time.days': '{count} d ago',
      'time.unknown': 'unknown',
    }

    const CSS_TAG = 'dsh-deepseek-pricing/Pricing.css'
    const css = `
.dsp-root {
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font: var(--dsw-font-xxs-12);
  font-variant-numeric: tabular-nums;
}

.dsp-scroll {
  box-sizing: border-box;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  padding: 32px 30px calc(var(--dsh-composer-height, 152px) + 30px);
  scrollbar-gutter: stable;
}

.dsp-scroll:focus-visible {
  outline: 1px solid var(--dsw-alias-brand-primary);
  outline-offset: -1px;
}

.dsp-page {
  box-sizing: border-box;
  width: 100%;
  max-width: 1120px;
  margin: 0 auto;
}

.dsp-hero {
  position: relative;
  padding: 1px 2px 22px;
}

.dsp-hero::after {
  content: "";
  position: absolute;
  right: 2px;
  bottom: 0;
  left: 2px;
  height: 1px;
  background: linear-gradient(90deg, var(--dsw-alias-border-l2), transparent 76%);
}

.dsp-kicker-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
}

.dsp-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  font-weight: 600;
  letter-spacing: .1em;
  text-transform: uppercase;
}

.dsp-kicker-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 50%;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0;
}

.dsp-status {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  flex: none;
  min-height: 24px;
  padding: 3px 9px 3px 7px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font: var(--dsw-font-xxs-12);
  line-height: 16px;
}

.dsp-status-dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--dsw-alias-state-success-primary);
}

.dsp-status-syncing .dsp-status-dot {
  background: var(--dsw-alias-state-warn-primary);
  animation: dsp-pulse 1.6s ease-out infinite;
}

.dsp-status-stale .dsp-status-dot {
  background: var(--dsw-alias-state-warn-primary);
}

@keyframes dsp-pulse {
  0% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-warn-primary) 42%, transparent); }
  70% { box-shadow: 0 0 0 5px color-mix(in srgb, var(--dsw-alias-state-warn-primary) 0%, transparent); }
  100% { box-shadow: 0 0 0 0 color-mix(in srgb, var(--dsw-alias-state-warn-primary) 0%, transparent); }
}

.dsp-title-row {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 20px;
  margin-top: 18px;
}

.dsp-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-family: inherit;
  font-size: 32px;
  font-weight: 600;
  letter-spacing: -.035em;
  line-height: 1.15;
}

.dsp-subtitle {
  max-width: 660px;
  margin: 9px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  line-height: 1.65;
}

.dsp-actions {
  display: flex;
  flex: none;
  align-items: center;
  gap: 8px;
}

.dsp-button {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 8px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
}

.dsp-button:hover {
  background: var(--dsw-alias-bg-layer-2);
}

.dsp-button:focus-visible,
.dsp-link:focus-visible {
  outline: 1px solid var(--dsw-alias-brand-primary);
  outline-offset: 2px;
}

.dsp-button:disabled {
  opacity: .55;
  cursor: default;
}

.dsp-button-primary {
  border-color: transparent;
  background: var(--dsw-alias-label-primary);
  color: var(--dsw-alias-bg-base);
}

.dsp-button-primary:hover {
  background: var(--dsw-alias-label-primary);
  opacity: .88;
}

.dsp-icon {
  flex: none;
}

.dsp-spin {
  animation: dsp-spin 1s linear infinite;
}

@keyframes dsp-spin {
  to { transform: rotate(360deg); }
}

.dsp-meta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 15px;
}

.dsp-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 22px;
  padding: 2px 8px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 6px;
  background: var(--dsw-alias-bg-layer-1);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
}

.dsp-chip-quiet {
  color: var(--dsw-alias-label-tertiary);
  background: transparent;
}

.dsp-chip-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--dsw-alias-brand-primary);
}

.dsp-alert {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin: 0 0 18px;
  padding: 11px 13px;
  border: .5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 42%, var(--dsw-alias-border-l1));
  border-radius: 10px;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 7%, var(--dsw-alias-bg-layer-1));
}

.dsp-alert-mark {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 18px;
  height: 18px;
  flex: none;
  margin-top: 1px;
  border-radius: 50%;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 18%, transparent);
  color: var(--dsw-alias-state-warn-primary);
  font-size: 11px;
  font-weight: 700;
}

.dsp-alert-body {
  min-width: 0;
}

.dsp-alert-title {
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 600;
  line-height: 18px;
}

.dsp-alert-text {
  margin: 2px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}

.dsp-section {
  margin-top: 28px;
}

.dsp-section-head {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 16px;
  margin-bottom: 13px;
  padding: 0 2px;
}

.dsp-section-kicker {
  display: block;
  margin-bottom: 5px;
  color: var(--dsw-alias-label-tertiary);
  font: var(--dsw-font-xxxs-11);
  font-weight: 600;
  letter-spacing: .09em;
  text-transform: uppercase;
}

.dsp-section-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 18px;
  font-weight: 600;
  letter-spacing: -.015em;
  line-height: 1.3;
}

.dsp-section-note {
  flex: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 18px;
}

.dsp-section-subtitle {
  margin: 5px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
  line-height: 1.6;
}

.dsp-session-card {
  position: relative;
  overflow: hidden;
  margin-bottom: 28px;
  padding: 20px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
  background:
    radial-gradient(120% 100% at 100% 0%, color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent), transparent 56%),
    var(--dsw-alias-bg-layer-1);
}

.dsp-session-card::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--dsw-alias-brand-primary), var(--dsw-alias-state-success-primary) 48%, transparent 88%);
}

.dsp-session-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 24px;
}

.dsp-session-copy {
  min-width: 0;
}

.dsp-session-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -.02em;
  line-height: 1.3;
}

.dsp-session-subtitle {
  max-width: 560px;
  margin: 6px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.6;
}

.dsp-session-total {
  flex: none;
  min-width: 190px;
  text-align: right;
}

.dsp-session-total-label {
  display: block;
  color: var(--dsw-alias-label-tertiary);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1.4;
  text-transform: uppercase;
}

.dsp-session-total-empty {
  display: block;
  color: var(--dsw-alias-label-tertiary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 38px;
  font-weight: 500;
  line-height: 1.05;
}

.dsp-session-total-hint {
  display: block;
  margin-top: 5px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 1.45;
}

.dsp-money {
  display: inline-flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: 2px;
  max-width: 100%;
  color: var(--dsw-alias-label-primary);
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.dsp-money-symbol {
  color: var(--dsw-alias-label-secondary);
  font-size: 16px;
  font-weight: 500;
  line-height: 1;
}

.dsp-money-amount {
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 26px;
  font-weight: 600;
  letter-spacing: -.055em;
  line-height: 1.05;
}

.dsp-money-large .dsp-money-amount {
  font-size: 38px;
}

.dsp-money-large .dsp-money-symbol {
  font-size: 20px;
}

.dsp-session-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 12px;
}

.dsp-session-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
}

.dsp-session-metric {
  box-sizing: border-box;
  flex: 1 1 120px;
  min-width: 0;
  padding: 10px 11px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 9px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 64%, transparent);
}

.dsp-session-metric-label {
  display: block;
  overflow: hidden;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 1.4;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsp-session-metric-tokens {
  display: block;
  margin-top: 4px;
  overflow: hidden;
  color: var(--dsw-alias-label-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -.035em;
  line-height: 1.2;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.dsp-session-metric-cost {
  display: block;
  margin-top: 3px;
  color: var(--dsw-alias-label-secondary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  line-height: 1.3;
}

.dsp-session-bar {
  display: flex;
  height: 6px;
  margin-top: 14px;
  overflow: hidden;
  border-radius: 999px;
  background: var(--dsw-alias-bg-layer-2);
}

.dsp-session-bar-segment {
  flex-basis: 0;
  flex-shrink: 0;
  min-width: 2px;
}

.dsp-session-bar-hit { background: var(--dsw-alias-state-success-primary); }
.dsp-session-bar-miss { background: var(--dsw-alias-state-warn-primary); }
.dsp-session-bar-write { background: var(--dsw-alias-state-error-primary); }
.dsp-session-bar-output { background: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary)); }

.dsp-session-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  margin-top: 10px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 1.55;
}

.dsp-session-foot strong {
  color: var(--dsw-alias-label-secondary);
  font-weight: 500;
}

.dsp-session-note {
  margin: 8px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 1.55;
}

.dsp-session-warning {
  margin: 10px 0 0;
  padding: 8px 10px;
  border: .5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 38%, var(--dsw-alias-border-l1));
  border-radius: 7px;
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 7%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  line-height: 1.55;
}

.dsp-model-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.dsp-card {
  position: relative;
  display: flex;
  flex-direction: column;
  min-width: 0;
  overflow: hidden;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
}

.dsp-card::before {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg, var(--dsw-alias-brand-primary), color-mix(in srgb, var(--dsw-alias-brand-primary) 10%, transparent) 72%, transparent);
}

.dsp-card-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 14px;
  padding: 20px 20px 16px;
}

.dsp-model-title-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
}

.dsp-model-name {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 20px;
  font-weight: 600;
  letter-spacing: -.025em;
  line-height: 1.2;
  overflow-wrap: anywhere;
}

.dsp-model-tag {
  display: inline-flex;
  align-items: center;
  min-height: 18px;
  padding: 0 6px;
  border: .5px solid color-mix(in srgb, var(--dsw-alias-brand-primary) 30%, var(--dsw-alias-border-l1));
  border-radius: 4px;
  background: color-mix(in srgb, var(--dsw-alias-brand-primary) 7%, transparent);
  color: var(--dsw-alias-brand-primary);
  font-size: 10px;
  line-height: 16px;
  white-space: nowrap;
}

.dsp-model-version {
  margin: 6px 0 0;
  color: var(--dsw-alias-label-tertiary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  line-height: 1.5;
  overflow-wrap: anywhere;
}

.dsp-context {
  flex: none;
  text-align: right;
}

.dsp-context-value {
  display: block;
  color: var(--dsw-alias-label-primary);
  font-size: 19px;
  font-weight: 600;
  letter-spacing: -.03em;
  line-height: 1.15;
}

.dsp-context-label {
  display: block;
  margin-top: 3px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1.2;
  text-transform: uppercase;
}

.dsp-table-wrap {
  padding: 0 10px;
}

.dsp-price-table {
  width: 100%;
  table-layout: fixed;
  border-collapse: separate;
  border-spacing: 0;
}

.dsp-price-table th {
  padding: 8px 10px;
  border-top: .5px solid var(--dsw-alias-border-l1);
  border-bottom: .5px solid var(--dsw-alias-border-l1);
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 72%, transparent);
  color: var(--dsw-alias-label-tertiary);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .07em;
  line-height: 1.3;
  text-align: right;
  text-transform: uppercase;
}

.dsp-price-table th:first-child {
  width: 40%;
  border-radius: 8px 0 0 8px;
  text-align: left;
}

.dsp-price-table th:nth-child(2) { width: 30%; }
.dsp-price-table th:nth-child(3) { width: 30%; border-radius: 0 8px 8px 0; }

.dsp-price-table td {
  padding: 11px 10px;
  border-bottom: .5px solid var(--dsw-alias-border-l1);
  vertical-align: middle;
}

.dsp-price-table tbody tr:last-child td {
  border-bottom: 0;
}

.dsp-price-table td:first-child {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.45;
}

.dsp-price-table td:not(:first-child) {
  text-align: right;
}

.dsp-price {
  display: inline-flex;
  align-items: baseline;
  justify-content: flex-end;
  gap: 1px;
  max-width: 100%;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.dsp-price-symbol {
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  font-weight: 500;
}

.dsp-price-amount {
  color: var(--dsw-alias-label-primary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 21px;
  font-weight: 600;
  letter-spacing: -.045em;
  line-height: 1.1;
}

.dsp-price-suffix {
  margin-left: 1px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  font-weight: 500;
}

.dsp-price-empty {
  color: var(--dsw-alias-label-tertiary);
  font-size: 18px;
}

.dsp-specs {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  padding: 13px 20px 0;
}

.dsp-spec {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  min-height: 21px;
  padding: 2px 7px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 5px;
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  line-height: 16px;
}

.dsp-spec-label {
  color: var(--dsw-alias-label-tertiary);
}

.dsp-spec-value {
  color: var(--dsw-alias-label-primary);
  font-weight: 500;
}

.dsp-features {
  padding: 14px 20px 18px;
}

.dsp-features-label {
  margin-bottom: 7px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .08em;
  line-height: 1.2;
  text-transform: uppercase;
}

.dsp-feature-list {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.dsp-feature {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-height: 22px;
  padding: 2px 7px 2px 6px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 5px;
  background: color-mix(in srgb, var(--dsw-alias-bg-layer-2) 42%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 10px;
  line-height: 16px;
}

.dsp-feature-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 12px;
  height: 12px;
  flex: none;
  border-radius: 50%;
  font-size: 9px;
  font-weight: 700;
  line-height: 1;
}

.dsp-feature-yes .dsp-feature-icon {
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 15%, transparent);
  color: var(--dsw-alias-state-success-primary);
}

.dsp-feature-no {
  color: var(--dsw-alias-label-tertiary);
}

.dsp-feature-no .dsp-feature-icon {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 12%, transparent);
  color: var(--dsw-alias-state-error-primary);
}

.dsp-feature-partial .dsp-feature-icon {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 15%, transparent);
  color: var(--dsw-alias-state-warn-primary);
}

.dsp-unit-note {
  margin: 0;
  padding: 0 20px 15px;
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 1.5;
}

.dsp-services {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 14px;
}

.dsp-service-card {
  min-width: 0;
  padding: 16px 17px 14px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 12px;
  background: var(--dsw-alias-bg-layer-1);
}

.dsp-service-title {
  margin: 0 0 10px;
  color: var(--dsw-alias-label-primary);
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -.01em;
  line-height: 1.4;
}

.dsp-service-scroll {
  overflow-x: auto;
}

.dsp-service-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 11px;
}

.dsp-service-table th {
  padding: 0 0 7px;
  border-bottom: .5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-tertiary);
  font-size: 9px;
  font-weight: 600;
  letter-spacing: .06em;
  line-height: 1.3;
  text-align: left;
  text-transform: uppercase;
}

.dsp-service-table td {
  padding: 8px 0;
  border-bottom: .5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary);
  line-height: 1.5;
  vertical-align: top;
}

.dsp-service-table tbody tr:last-child td {
  border-bottom: 0;
  padding-bottom: 0;
}

.dsp-service-table th.dsp-service-rowhead {
  padding: 8px 0;
  border-bottom: .5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  font-weight: 400;
  letter-spacing: 0;
  line-height: 1.5;
  text-transform: none;
}

.dsp-service-table tbody tr:last-child th.dsp-service-rowhead {
  border-bottom: 0;
  padding-bottom: 0;
}

.dsp-service-table th:last-child,
.dsp-service-table td:last-child {
  padding-left: 10px;
  text-align: right;
  white-space: nowrap;
}

.dsp-service-table td:nth-child(2) {
  color: var(--dsw-alias-label-tertiary);
}

.dsp-service-table .dsp-price-amount {
  font-size: 15px;
}

.dsp-service-table .dsp-price-symbol,
.dsp-service-table .dsp-price-suffix {
  font-size: 9px;
}

.dsp-notes {
  padding-top: 18px;
  border-top: .5px solid var(--dsw-alias-border-l1);
}

.dsp-note-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.dsp-note {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 1.65;
}

.dsp-note-marker {
  flex: none;
  min-width: 20px;
  color: var(--dsw-alias-label-tertiary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  line-height: 1.8;
}

.dsp-note-text {
  min-width: 0;
  overflow-wrap: anywhere;
}

.dsp-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 7px 18px;
  margin-top: 26px;
  padding: 15px 2px 0;
  border-top: .5px solid var(--dsw-alias-border-l1);
  color: var(--dsw-alias-label-tertiary);
  font-size: 10px;
  line-height: 1.6;
}

.dsp-footer a {
  color: var(--dsw-alias-label-secondary);
  text-decoration: none;
  border-bottom: .5px solid var(--dsw-alias-border-l2);
}

.dsp-footer a:hover {
  color: var(--dsw-alias-label-primary);
}

.dsp-link {
  color: var(--dsw-alias-label-secondary);
  text-decoration: none;
  border-bottom: .5px solid var(--dsw-alias-border-l2);
}

.dsp-link:hover {
  color: var(--dsw-alias-label-primary);
}

.dsp-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-height: 260px;
  padding: 46px 26px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
  background: var(--dsw-alias-bg-layer-1);
  text-align: center;
}

.dsp-state-mark {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  margin-bottom: 13px;
  border: .5px solid var(--dsw-alias-border-l2);
  border-radius: 50%;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-secondary);
  font-size: 16px;
}

.dsp-state-title {
  margin: 0;
  color: var(--dsw-alias-label-primary);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
}

.dsp-state-body {
  max-width: 480px;
  margin: 7px 0 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.65;
}

.dsp-state-detail {
  max-width: 560px;
  margin: 9px 0 0;
  padding: 7px 9px;
  border-radius: 5px;
  background: var(--dsw-alias-bg-layer-2);
  color: var(--dsw-alias-label-tertiary);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 10px;
  line-height: 1.55;
  overflow-wrap: anywhere;
  text-align: left;
}

.dsp-state-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-top: 17px;
}

.dsp-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

.dsp-skeleton-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}

.dsp-skeleton-card {
  box-sizing: border-box;
  height: 360px;
  border: .5px solid var(--dsw-alias-border-l1);
  border-radius: 14px;
  background: linear-gradient(100deg, var(--dsw-alias-bg-layer-1) 28%, var(--dsw-alias-bg-layer-2) 48%, var(--dsw-alias-bg-layer-1) 68%);
  background-size: 220% 100%;
  animation: dsp-shimmer 1.5s ease-in-out infinite;
}

@keyframes dsp-shimmer {
  0% { background-position: 120% 0; }
  100% { background-position: -100% 0; }
}

@media (max-width: 880px) {
  .dsp-model-grid,
  .dsp-skeleton-grid {
    grid-template-columns: 1fr;
  }

  .dsp-title {
    font-size: 28px;
  }
}

@media (max-width: 620px) {
  .dsp-scroll {
    padding: 24px 16px calc(var(--dsh-composer-height, 152px) + 24px);
  }

  .dsp-kicker-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 10px;
  }

  .dsp-title-row {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .dsp-title {
    font-size: 26px;
  }

  .dsp-actions {
    width: 100%;
  }

  .dsp-actions .dsp-button {
    flex: 1;
  }

  .dsp-session-card {
    padding: 17px 16px;
  }

  .dsp-session-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 14px;
  }

  .dsp-session-total {
    min-width: 0;
    text-align: left;
  }

  .dsp-session-metric {
    flex-basis: calc(50% - 4px);
  }

  .dsp-session-metric:last-child:nth-child(odd) {
    flex-basis: 100%;
  }

  .dsp-money-large .dsp-money-amount {
    font-size: 32px;
  }

  .dsp-card-head {
    padding: 17px 16px 13px;
  }

  .dsp-model-name {
    font-size: 18px;
  }

  .dsp-table-wrap {
    padding: 0 6px;
  }

  .dsp-price-table th,
  .dsp-price-table td {
    padding-right: 7px;
    padding-left: 7px;
  }

  .dsp-price-amount {
    font-size: 19px;
  }

  .dsp-specs,
  .dsp-features {
    padding-right: 16px;
    padding-left: 16px;
  }

  .dsp-unit-note {
    padding-right: 16px;
    padding-left: 16px;
  }

  .dsp-section-head {
    align-items: flex-start;
    flex-direction: column;
    gap: 5px;
  }

  .dsp-section-title {
    font-size: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dsp-status-syncing .dsp-status-dot,
  .dsp-spin,
  .dsp-skeleton-card {
    animation: none;
  }
}
`

    if (typeof document !== 'undefined' && document.querySelector(`style[data-plugin-css=${JSON.stringify(CSS_TAG)}]`) === null) {
      const tag = document.createElement('style')
      tag.dataset.plugin = 'dsh-deepseek-pricing'
      tag.dataset.pluginCss = CSS_TAG
      tag.textContent = css
      document.head.appendChild(tag)
    }

    /** Locale service captured at registration, used to refresh the official language. */
    let localeFace = null

    /** Subscribe to the active DSH language without depending on the page shell. */
    function useLocaleActive() {
      const [active, setActive] = useState(() => localeFace?.getLocale().active ?? 'en')
      useEffect(() => {
        if (localeFace === null) return undefined
        const sync = () => setActive(localeFace.getLocale().active)
        sync()
        return localeFace.subscribe(sync)
      }, [])
      return active
    }

    /** Re-render relative timestamps without making the view fetch every second. */
    function useNow(interval = 30_000) {
      const [now, setNow] = useState(() => Date.now())
      useEffect(() => {
        const timer = setInterval(() => setNow(Date.now()), interval)
        return () => clearInterval(timer)
      }, [interval])
      return now
    }

    /** Relative time, localized through the plugin dictionary. */
    function relativeTime(t, iso, now) {
      const value = typeof iso === 'string' ? Date.parse(iso) : Number.NaN
      if (!Number.isFinite(value)) return t('time.unknown')
      const diff = Math.max(0, now - value)
      const minute = 60_000
      const hour = 60 * minute
      const day = 24 * hour
      if (diff < minute) return t('time.justNow')
      if (diff < hour) return t('time.minutes', { count: Math.floor(diff / minute) })
      if (diff < day) return t('time.hours', { count: Math.floor(diff / hour) })
      return t('time.days', { count: Math.floor(diff / day) })
    }

    /** Absolute timestamp for the footer. */
    function absoluteTime(iso, lang) {
      const value = typeof iso === 'string' ? Date.parse(iso) : Number.NaN
      if (!Number.isFinite(value)) return '—'
      try {
        return new Intl.DateTimeFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }).format(new Date(value))
      } catch {
        return new Date(value).toLocaleString()
      }
    }

    /** Whether the official snapshot is denominated in CNY or USD. */
    function currencyOf(data, lang) {
      if (data?.lang === 'zh' || (data === null && lang === 'zh')) return 'CNY'
      if (data?.lang === 'en') return 'USD'
      const sample = data?.models?.[0]?.prices?.cacheHit?.offPeak
      if (typeof sample === 'string' && sample.includes('元')) return 'CNY'
      if (typeof sample === 'string' && sample.includes('$')) return 'USD'
      return 'USD'
    }

    /** Official max-output cells often repeat the column label; keep the number only. */
    function displayMaxOutput(value) {
      return String(value ?? '').replace(/^(?:MAXIMUM|MAX)\s*:\s*/i, '').replace(/^最大\s*/, '')
    }

    /** Coerce an unknown projection value to a finite number. */
    function finite(value) {
      return typeof value === 'number' && Number.isFinite(value) ? value : 0
    }

    /** Compact token counts for the current interface language. */
    function compactTokens(value, lang) {
      const count = finite(value)
      try {
        return new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
          notation: 'compact',
          maximumFractionDigits: count >= 100_000_000 ? 2 : 1,
        }).format(count)
      } catch {
        return String(Math.round(count))
      }
    }

    /** Read one official price cell into amount plus currency. */
    function parseOfficialPrice(value) {
      const text = String(value ?? '').replace(/,/g, '').trim()
      if (text === '') return null
      const prefixed = /^([$¥€])\s*([\d.]+)$/.exec(text)
      if (prefixed !== null) {
        const amount = Number(prefixed[2])
        if (!Number.isFinite(amount)) return null
        return { amount, currency: prefixed[1] === '$' ? 'USD' : 'CNY' }
      }
      const suffixed = /^([\d.]+)\s*(元|美元)?$/.exec(text)
      if (suffixed !== null) {
        const amount = Number(suffixed[1])
        if (!Number.isFinite(amount)) return null
        return { amount, currency: suffixed[2] === '美元' ? 'USD' : 'CNY' }
      }
      return null
    }

    /** Format a session cost in the same currency as the official page. */
    function moneyText(amount, currency, lang) {
      const value = finite(amount)
      const digits = value > 0 && value < 0.01 ? 4 : 2
      let number
      try {
        number = new Intl.NumberFormat(lang === 'zh' ? 'zh-CN' : 'en-US', {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
        }).format(value)
      } catch {
        number = value.toFixed(digits)
      }
      return `${currency === 'CNY' ? '¥' : '$'}${number}`
    }

    /** Normalize the tokenUsage projection, whether it is raw totals or wrapped. */
    function normalizeUsage(value) {
      if (value === null || typeof value !== 'object') return null
      const source = value.totals !== null && typeof value.totals === 'object' ? value.totals : value
      return {
        cacheRead: finite(source.cacheReadTokens),
        cacheMiss: finite(source.uncachedInputTokens ?? source.inputTokens),
        cacheWrite: finite(source.cacheWriteTokens),
        output: finite(source.outputTokens),
      }
    }

    /** Map a provider model id to one of the official model columns. */
    function officialModelId(model) {
      const value = String(model ?? '').toLowerCase()
      if (value === '') return null
      if (value.includes('pro')) return 'deepseek-v4-pro'
      if (value.includes('flash')) return 'deepseek-flash'
      return null
    }

    /** Whether `now` falls inside the official weekday peak windows, Beijing time. */
    function isPeakAt(now) {
      try {
        const parts = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Shanghai',
          weekday: 'short',
          hour: '2-digit',
          minute: '2-digit',
          hourCycle: 'h23',
        }).formatToParts(new Date(now))
        const week = parts.find((part) => part.type === 'weekday')?.value
        const hour = Number(parts.find((part) => part.type === 'hour')?.value)
        const minute = Number(parts.find((part) => part.type === 'minute')?.value)
        if (week === 'Sat' || week === 'Sun' || !Number.isFinite(hour) || !Number.isFinite(minute)) return false
        const at = hour * 60 + minute
        return (at >= 9 * 60 && at < 12 * 60) || (at >= 14 * 60 && at < 18 * 60)
      } catch {
        return false
      }
    }

    /** Price one actual usage bucket at one official peak tier. */
    function costAtTier(model, tier, usage) {
      const hit = parseOfficialPrice(model?.prices?.cacheHit?.[tier])
      const miss = parseOfficialPrice(model?.prices?.cacheMiss?.[tier])
      const output = parseOfficialPrice(model?.prices?.output?.[tier])
      if (hit === null || miss === null || output === null) return null
      const hitCost = usage.cacheRead * hit.amount / 1_000_000
      const missCost = usage.cacheMiss * miss.amount / 1_000_000
      const writeCost = usage.cacheWrite * miss.amount / 1_000_000
      const outputCost = usage.output * output.amount / 1_000_000
      return {
        amount: hitCost + missCost + writeCost + outputCost,
        currency: hit.currency,
        hitCost,
        missCost,
        writeCost,
        outputCost,
      }
    }

    /** A zero-valued token bucket. */
    function zeroUsage() {
      return { cacheRead: 0, cacheMiss: 0, cacheWrite: 0, output: 0 }
    }

    /** Add one request usage into an accumulator in place. */
    function addUsage(target, source) {
      target.cacheRead += source.cacheRead
      target.cacheMiss += source.cacheMiss
      target.cacheWrite += source.cacheWrite
      target.output += source.output
      return target
    }

    /** Read one trajectory request's provider usage, if present. */
    function requestUsage(request) {
      const value = request?.usage
      if (value === null || typeof value !== 'object') return null
      const usage = {
        cacheRead: finite(value.cacheReadTokens),
        cacheMiss: finite(value.inputTokens ?? value.uncachedInputTokens),
        cacheWrite: finite(value.cacheWriteTokens),
        output: finite(value.outputTokens),
      }
      const total = usage.cacheRead + usage.cacheMiss + usage.cacheWrite + usage.output
      return total > 0 ? usage : null
    }

    /** Split actual trajectory request usage by each request's own start time. */
    function aggregateRequestUsage(trajectory) {
      const requests = Array.isArray(trajectory?.requests) ? trajectory.requests : null
      if (requests === null) return null
      const total = zeroUsage()
      const peak = zeroUsage()
      const offPeak = zeroUsage()
      let seen = false
      for (const request of requests) {
        const usage = requestUsage(request)
        if (usage === null) continue
        const at = finite(request?.startedAt) || finite(request?.completedAt)
        if (at <= 0) continue
        addUsage(total, usage)
        addUsage(isPeakAt(at) ? peak : offPeak, usage)
        seen = true
      }
      return seen ? { total, peak, offPeak } : null
    }

    /** Whether two token buckets are identical. */
    function sameUsage(left, right) {
      return left.cacheRead === right.cacheRead
        && left.cacheMiss === right.cacheMiss
        && left.cacheWrite === right.cacheWrite
        && left.output === right.output
    }

    /** Add two cost breakdowns when they share a currency. */
    function combineCosts(left, right) {
      if (left === null || right === null || left.currency !== right.currency) return null
      return {
        amount: left.amount + right.amount,
        currency: left.currency,
        hitCost: left.hitCost + right.hitCost,
        missCost: left.missCost + right.missCost,
        writeCost: left.writeCost + right.writeCost,
        outputCost: left.outputCost + right.outputCost,
      }
    }

    /** Currency amount rendered with a small symbol and a large monospace number. */
    function MoneyValue({ amount, currency, lang, large }) {
      const text = moneyText(amount, currency, lang)
      const symbol = currency === 'CNY' ? '¥' : '$'
      return h('span', { className: large ? 'dsp-money dsp-money-large' : 'dsp-money' },
        h('span', { className: 'dsp-money-symbol', 'aria-hidden': 'true' }, symbol),
        h('span', { className: 'dsp-money-amount' }, text.slice(1)),
      )
    }

    /** Actual current-session usage priced against the official model row. */
    function SessionCostCard({ usage, modelName, provider, officialModel, stats, data, now, lang, t, trajectory }) {
      if (usage === null) return null
      const totalTokens = usage.cacheRead + usage.cacheMiss + usage.cacheWrite + usage.output
      const inputTokens = usage.cacheRead + usage.cacheMiss + usage.cacheWrite
      const hitRate = inputTokens > 0 ? usage.cacheRead / inputTokens : 0
      const tier = isPeakAt(now) ? 'peak' : 'offPeak'
      const tierLabel = t(tier === 'peak' ? 'session.tier.peak' : 'session.tier.offPeak')
      const peak = officialModel !== null ? costAtTier(officialModel, 'peak', usage) : null
      const offPeak = officialModel !== null ? costAtTier(officialModel, 'offPeak', usage) : null
      const split = officialModel !== null ? aggregateRequestUsage(trajectory) : null
      const exact = split !== null && sameUsage(split.total, usage)
        ? (() => {
            const peakPart = costAtTier(officialModel, 'peak', split.peak)
            const offPeakPart = costAtTier(officialModel, 'offPeak', split.offPeak)
            const combined = combineCosts(peakPart, offPeakPart)
            return combined === null ? null : { peakPart, offPeakPart, combined }
          })()
        : null
      const current = exact !== null ? exact.combined : (tier === 'peak' ? peak : offPeak)
      const currentLabel = exact !== null ? t('session.totalLabelExact') : t('session.totalLabel')
      const currentHint = exact !== null ? t('session.tier.byRequest') : t('session.tier.current', { tier: tierLabel })
      const currency = current?.currency ?? (data?.lang === 'zh' ? 'CNY' : 'USD')
      const turns = finite(stats?.turns)
      const steps = finite(stats?.steps)
      const providerLabel = typeof provider === 'string' && provider !== '' ? provider : null
      const officialLabel = officialModel?.name ?? null
      const modelLabel = typeof modelName === 'string' && modelName !== '' ? modelName : '—'
      const isThirdParty = providerLabel !== null && !/^deepseek(?:$|-)/i.test(providerLabel)
      const baseNote = officialModel === null
        ? t('session.unmatched')
        : current === null
          ? t('session.priceMissing')
          : exact !== null
            ? t('session.exactNote')
            : isThirdParty
              ? t('session.providerNote', { provider: providerLabel })
              : t('session.officialNote')
      const note = exact !== null && isThirdParty
        ? `${baseNote} ${t('session.providerNote', { provider: providerLabel })}`
        : baseNote

      const rows = [
        { key: 'hit', label: t('session.cacheHit'), tokens: usage.cacheRead, cost: current?.hitCost, tone: 'hit' },
        { key: 'miss', label: t('session.cacheMiss'), tokens: usage.cacheMiss, cost: current?.missCost, tone: 'miss' },
        { key: 'write', label: t('session.cacheWrite'), tokens: usage.cacheWrite, cost: current?.writeCost, tone: 'write' },
        { key: 'output', label: t('session.output'), tokens: usage.output, cost: current?.outputCost, tone: 'output' },
      ].filter((row) => row.key !== 'write' || usage.cacheWrite > 0)

      const segments = rows.filter((row) => typeof row.cost === 'number' && row.cost > 0)
      const displayCurrent = current

      return h('section', { className: 'dsp-session-card', 'aria-labelledby': 'dsp-session-title' },
        h('div', { className: 'dsp-session-head' },
          h('div', { className: 'dsp-session-copy' },
            h('span', { className: 'dsp-section-kicker' }, t('session.kicker')),
            h('h2', { id: 'dsp-session-title', className: 'dsp-session-title' }, t('session.title')),
            h('p', { className: 'dsp-session-subtitle' }, t('session.subtitle')),
            h('div', { className: 'dsp-session-tags' },
              h('span', { className: 'dsp-chip' },
                h('span', { className: 'dsp-chip-dot', 'aria-hidden': 'true' }),
                modelLabel,
              ),
              providerLabel !== null
                ? h('span', { className: 'dsp-chip dsp-chip-quiet' }, providerLabel)
                : null,
              officialLabel !== null && officialLabel !== modelLabel
                ? h('span', { className: 'dsp-chip dsp-chip-quiet' }, t('session.mapped', { model: officialLabel }))
                : null,
              turns > 0 || steps > 0
                ? h('span', { className: 'dsp-chip dsp-chip-quiet' },
                    t('session.turns', { turns: String(turns), steps: String(steps) }),
                  )
                : null,
            ),
          ),
          h('div', { className: 'dsp-session-total' },
            h('span', { className: 'dsp-session-total-label' }, currentLabel),
            displayCurrent !== null
              ? h(MoneyValue, {
                  amount: displayCurrent.amount,
                  currency: displayCurrent.currency,
                  lang,
                  large: true,
                })
              : h('span', { className: 'dsp-session-total-empty', 'aria-hidden': 'true' }, '—'),
            h('span', { className: 'dsp-session-total-hint' }, currentHint),
          ),
        ),

        h('div', { className: 'dsp-session-grid', role: 'group', 'aria-label': t('session.usage') },
          rows.map((row) => h('div', { key: row.key, className: 'dsp-session-metric' },
            h('span', { className: 'dsp-session-metric-label', title: row.label }, row.label),
            h('span', { className: 'dsp-session-metric-tokens', title: `${Math.round(row.tokens)} tokens` },
              t('session.tokensUnit', { value: compactTokens(row.tokens, lang) }),
            ),
            h('span', { className: 'dsp-session-metric-cost' },
              typeof row.cost === 'number' ? moneyText(row.cost, currency, lang) : '—',
            ),
          )),
        ),

        segments.length > 0
          ? h('div', {
              className: 'dsp-session-bar',
              role: 'img',
              'aria-label': t('session.usage'),
            },
              segments.map((row) => h('span', {
                key: row.key,
                className: `dsp-session-bar-segment dsp-session-bar-${row.tone}`,
                style: { flexGrow: row.cost },
              })),
            )
          : null,

        h('div', { className: 'dsp-session-foot' },
          h('span', null,
            `${t('session.totalTokens')} ${t('session.tokensUnit', { value: compactTokens(totalTokens, lang) })}`,
          ),
          h('span', null,
            t('session.cacheHitRate', { rate: `${(hitRate * 100).toFixed(1)}%` }),
          ),
          exact !== null
            ? h('span', null, t('session.peakPart', {
                value: moneyText(exact.peakPart.amount, exact.peakPart.currency, lang),
              }))
            : peak !== null
              ? h('span', null, t('session.peakTotal', { value: moneyText(peak.amount, peak.currency, lang) }))
              : null,
          exact !== null
            ? h('span', null, t('session.offPeakPart', {
                value: moneyText(exact.offPeakPart.amount, exact.offPeakPart.currency, lang),
              }))
            : offPeak !== null
              ? h('span', null, t('session.offPeakTotal', { value: moneyText(offPeak.amount, offPeak.currency, lang) }))
              : null,
        ),

        totalTokens === 0
          ? h('p', { className: 'dsp-session-note' }, t('session.noUsage'))
          : null,
        exact === null && peak !== null && offPeak !== null && Math.abs(peak.amount - offPeak.amount) > 0.000001
          ? h('p', { className: 'dsp-session-note' }, t('session.rangeNote'))
          : null,
        officialModel === null || current === null
          ? h('p', { className: 'dsp-session-warning' }, note)
          : h('p', { className: 'dsp-session-note' }, note),
      )
    }

    /** Render one price string without losing the official currency shape. */
    function PriceValue({ value }) {
      const text = typeof value === 'string' ? value.trim() : ''
      if (text === '') return h('span', { className: 'dsp-price dsp-price-empty' }, '—')
      const prefixed = /^([$¥€])\s*(.+)$/.exec(text)
      if (prefixed !== null) {
        return h('span', { className: 'dsp-price' },
          h('span', { className: 'dsp-price-symbol' }, prefixed[1]),
          h('span', { className: 'dsp-price-amount' }, prefixed[2]),
        )
      }
      const suffixed = /^([\d.,]+)\s*(元|美元|USD|CNY)$/.exec(text)
      if (suffixed !== null) {
        return h('span', { className: 'dsp-price' },
          h('span', { className: 'dsp-price-amount' }, suffixed[1]),
          h('span', { className: 'dsp-price-suffix' }, suffixed[2]),
        )
      }
      return h('span', { className: 'dsp-price' },
        h('span', { className: 'dsp-price-amount' }, text),
      )
    }

    /** Price-shaped cells in the auxiliary tables. */
    function isPriceText(value) {
      return typeof value === 'string' && (/^[$¥€]/.test(value) || /(元|美元)$/.test(value))
    }

    /** Classify official feature values into supported / unsupported / partial. */
    function featureTone(value) {
      const text = String(value ?? '').trim().toLowerCase()
      if (/^(✓|√|支持|supported|yes|available)$/.test(text)) return 'yes'
      if (/not\s+supported|不支持|✕|×|^no$|unavailable/.test(text)) return 'no'
      if (/non-thinking|仅非思考|partial|部分|beta/.test(text)) return 'partial'
      return 'plain'
    }

    /** Human label for the feature tone. */
    function featureLabel(t, tone) {
      if (tone === 'yes') return t('model.capability.support')
      if (tone === 'no') return t('model.capability.unsupported')
      if (tone === 'partial') return t('model.capability.partial')
      return ''
    }

    /** Small refresh glyph. */
    function RefreshIcon({ spinning }) {
      return h('svg', {
        className: spinning ? 'dsp-icon dsp-spin' : 'dsp-icon',
        width: 13,
        height: 13,
        viewBox: '0 0 16 16',
        fill: 'none',
        'aria-hidden': 'true',
      },
        h('path', {
          d: 'M13.2 6.2A5.4 5.4 0 1 0 13.4 9',
          stroke: 'currentColor',
          'stroke-width': 1.3,
          'stroke-linecap': 'round',
        }),
        h('path', {
          d: 'M13.4 3.1v3.4H10',
          stroke: 'currentColor',
          'stroke-width': 1.3,
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
        }),
      )
    }

    /** Warning glyph. */
    function AlertMark() {
      return h('span', { className: 'dsp-alert-mark', 'aria-hidden': 'true' }, '!')
    }

    /** Map Host failures to a localized short reason. */
    function warningText(t, warning) {
      const text = typeof warning === 'string' ? warning : ''
      if (text === '') return t('alert.stale.body')
      if (/超时|timeout|abort/i.test(text)) return `${t('alert.reason.timeout')} ${text}`
      if (/无法连接|connect|fetch|network|ECONN/i.test(text)) return `${t('alert.reason.network')} ${text}`
      if (/解析|parse|format/i.test(text)) return `${t('alert.reason.parse')} ${text}`
      return text
    }

    /** Official data with a very small delay-free cache in React state. */
    function usePricingData(lang) {
      const [revision, setRevision] = useState(0)
      const [state, setState] = useState({ phase: 'loading', data: null, error: null })
      const refresh = useCallback(() => setRevision((value) => value + 1), [])

      useEffect(() => {
        const controller = new AbortController()
        let alive = true

        setState((previous) => {
          const keep = previous.data !== null && previous.data.lang === lang
          return {
            phase: keep ? 'refreshing' : 'loading',
            data: keep ? previous.data : null,
            error: null,
          }
        })

        const query = new URLSearchParams({ lang })
        if (revision > 0) query.set('refresh', '1')
        fetch(`${ENDPOINT}?${query.toString()}`, {
          method: 'GET',
          headers: { accept: 'application/json' },
          cache: 'no-store',
          signal: controller.signal,
        })
          .then(async (response) => {
            let body = null
            try {
              body = await response.json()
            } catch {
              body = null
            }
            if (!response.ok) {
              const message = body !== null && typeof body.message === 'string' ? body.message : `HTTP ${response.status}`
              throw new Error(message)
            }
            if (body === null || typeof body !== 'object' || !Array.isArray(body.models)) {
              throw new Error('Invalid pricing response')
            }
            return body
          })
          .then((data) => {
            if (!alive) return
            setState({ phase: 'ready', data, error: null })
          })
          .catch((error) => {
            if (!alive || error?.name === 'AbortError') return
            setState((previous) => ({
              phase: previous.data === null ? 'error' : 'stale',
              data: previous.data,
              error: error instanceof Error ? error.message : String(error),
            }))
          })

        return () => {
          alive = false
          controller.abort()
        }
      }, [lang, revision])

      useEffect(() => {
        const timer = setInterval(() => {
          if (typeof document === 'undefined' || document.visibilityState === 'visible') refresh()
        }, 10 * 60 * 1000)
        return () => clearInterval(timer)
      }, [refresh])

      return { ...state, refresh }
    }

    /** One model price card. */
    function ModelCard({ model, t }) {
      const prices = model?.prices !== null && typeof model?.prices === 'object' ? model.prices : {}
      const rows = [
        { key: 'cacheHit', fallback: t('model.cacheHit') },
        { key: 'cacheMiss', fallback: t('model.cacheMiss') },
        { key: 'output', fallback: t('model.output') },
      ].map((row) => ({
        key: row.key,
        label: model?.priceLabels?.[row.key] ?? row.fallback,
        offPeak: prices?.[row.key]?.offPeak ?? null,
        peak: prices?.[row.key]?.peak ?? null,
      }))
      const features = Array.isArray(model?.features) ? model.features : []

      return h('article', { className: 'dsp-card' },
        h('div', { className: 'dsp-card-head' },
          h('div', { style: { minWidth: 0 } },
            h('div', { className: 'dsp-model-title-row' },
              h('h2', { className: 'dsp-model-name' }, model?.name ?? '—'),
              h('span', { className: 'dsp-model-tag' }, t('model.official')),
            ),
            h('p', { className: 'dsp-model-version' }, model?.version ?? '—'),
          ),
          h('div', { className: 'dsp-context' },
            h('span', { className: 'dsp-context-value' }, model?.context ?? '—'),
            h('span', { className: 'dsp-context-label' }, t('model.context')),
          ),
        ),
        h('div', { className: 'dsp-table-wrap' },
          h('table', { className: 'dsp-price-table', 'aria-label': t('model.priceTable', { model: model?.name ?? '' }) },
            h('thead', null,
              h('tr', null,
                h('th', { scope: 'col' }, t('model.item')),
                h('th', { scope: 'col' }, t('model.offPeak')),
                h('th', { scope: 'col' }, t('model.peak')),
              ),
            ),
            h('tbody', null,
              rows.map((row) => h('tr', { key: row.key },
                h('td', null, row.label),
                h('td', null, h(PriceValue, { value: row.offPeak })),
                h('td', null, h(PriceValue, { value: row.peak })),
              )),
            ),
          ),
        ),
        h('div', { className: 'dsp-specs' },
          model?.maxOutput !== null && model?.maxOutput !== undefined
            ? h('span', { className: 'dsp-spec' },
                h('span', { className: 'dsp-spec-label' }, t('model.maxOutput')),
                h('span', { className: 'dsp-spec-value' }, displayMaxOutput(model.maxOutput)),
              )
            : null,
          model?.concurrency !== null && model?.concurrency !== undefined
            ? h('span', { className: 'dsp-spec' },
                h('span', { className: 'dsp-spec-label' }, t('model.concurrency')),
                h('span', { className: 'dsp-spec-value' }, model.concurrency),
              )
            : null,
        ),
        features.length > 0
          ? h('div', { className: 'dsp-features' },
              h('div', { className: 'dsp-features-label' }, t('model.capabilities')),
              h('div', { className: 'dsp-feature-list' },
                features.map((feature, index) => {
                  const tone = featureTone(feature.value)
                  const label = featureLabel(t, tone)
                  const icon = tone === 'yes' ? '✓' : tone === 'no' ? '×' : tone === 'partial' ? '~' : '·'
                  return h('span', {
                    key: `${feature.label}-${index}`,
                    className: `dsp-feature dsp-feature-${tone}`,
                    title: label === '' ? `${feature.label}: ${feature.value}` : `${feature.label}: ${feature.value} (${label})`,
                  },
                    h('span', { className: 'dsp-feature-icon', 'aria-hidden': 'true' }, icon),
                    h('span', null, feature.label),
                  )
                }),
              ),
            )
          : null,
        h('p', { className: 'dsp-unit-note' }, t('model.unit')),
      )
    }

    /** One auxiliary API pricing table from the official page. */
    function ServiceCard({ section }) {
      const headers = Array.isArray(section?.headers) ? section.headers : []
      const rows = Array.isArray(section?.rows) ? section.rows : []
      return h('article', { className: 'dsp-service-card' },
        h('h3', { className: 'dsp-service-title' }, section?.title ?? ''),
        h('div', { className: 'dsp-service-scroll' },
          h('table', { className: 'dsp-service-table' },
            h('thead', null,
              h('tr', null,
                headers.map((header, index) => h('th', {
                  key: `${header}-${index}`,
                  scope: 'col',
                }, header)),
              ),
            ),
            h('tbody', null,
              rows.map((row, rowIndex) => h('tr', { key: rowIndex },
                row.map((cell, cellIndex) => cellIndex === 0
                  ? h('th', { key: cellIndex, scope: 'row', className: 'dsp-service-rowhead' },
                      isPriceText(cell) ? h(PriceValue, { value: cell }) : cell)
                  : h('td', { key: cellIndex },
                      isPriceText(cell) ? h(PriceValue, { value: cell }) : cell),
              ))),
            ),
          ),
        ),
      )
    }

    /** Skeleton shown before the first official payload arrives. */
    function LoadingState({ t }) {
      return h('div', null,
        h('span', { className: 'dsp-visually-hidden', role: 'status' }, t('state.loading')),
        h('div', { className: 'dsp-skeleton-grid', 'aria-hidden': 'true' },
          h('div', { className: 'dsp-skeleton-card' }),
          h('div', { className: 'dsp-skeleton-card' }),
        ),
      )
    }

    /** No-data state, with the raw reason kept available for debugging. */
    function ErrorState({ t, error, onRetry, officialUrl, lang }) {
      return h('div', { className: 'dsp-state', role: 'alert' },
        h('div', { className: 'dsp-state-mark', 'aria-hidden': 'true' }, '!'),
        h('h2', { className: 'dsp-state-title' }, t('state.error.title')),
        h('p', { className: 'dsp-state-body' }, t('state.error.body')),
        error !== null && error !== undefined && error !== ''
          ? h('code', { className: 'dsp-state-detail' }, `${t('state.error.detail')}: ${error}`)
          : null,
        h('div', { className: 'dsp-state-actions' },
          h('button', { type: 'button', className: 'dsp-button dsp-button-primary', onClick: onRetry },
            h(RefreshIcon, { spinning: false }),
            t('action.retry'),
          ),
          h('a', {
            className: 'dsp-button',
            href: officialUrl || OFFICIAL[lang],
            target: '_blank',
            rel: 'noreferrer noopener',
          }, t('action.official'), h('span', { 'aria-hidden': 'true' }, '↗')),
        ),
      )
    }

    /** The Pricing tab body. */
    function PricingView(props) {
      const t = props.t
      const activeLocale = useLocaleActive()
      const lang = activeLocale.toLowerCase().startsWith('zh') ? 'zh' : 'en'
      const { phase, data, error, refresh } = usePricingData(lang)
      const now = useNow()
      const usage = normalizeUsage(props.useProjection('tokenUsage'))
      const modelValue = props.useProjection('modelSelection')
      const statsValue = props.useProjection('sessionStats')
      const trajectory = props.useTrajectory(snapshot => snapshot)
      const selection = modelValue !== null && typeof modelValue === 'object'
        ? (modelValue.pending ?? modelValue.lastUsed ?? modelValue)
        : null
      const currentModelName = typeof selection?.model === 'string' ? selection.model : null
      const currentProvider = typeof selection?.provider === 'string' ? selection.provider : null
      const stale = data !== null && (data.stale === true || phase === 'stale')
      const loading = phase === 'loading'
      const syncing = phase === 'loading' || phase === 'refreshing'
      const models = Array.isArray(data?.models) ? data.models : []
      const currentOfficialModel = models.find((model) => model.id === officialModelId(currentModelName)) ?? null
      const sections = Array.isArray(data?.sections) ? data.sections : []
      const notes = Array.isArray(data?.notes) ? data.notes : []
      const officialUrl = data?.pageUrl ?? OFFICIAL[lang]
      const currency = currencyOf(data, lang)
      const statusTone = stale ? 'stale' : syncing ? 'syncing' : 'live'
      const statusLabel = stale ? t('status.stale') : syncing ? t('status.syncing') : t('status.live')
      const freshnessAt = data !== null ? (data.stale === true ? data.fetchedAt : (data.checkedAt ?? data.fetchedAt)) : null
      const updatedText = freshnessAt !== null ? relativeTime(t, freshnessAt, now) : null
      const footerUpdated = data !== null ? absoluteTime(data.fetchedAt, lang) : '—'
      const snapshot = data?.source === 'snapshot'

      return h('div', { className: 'dsp-root', 'data-conversation-composer-overlay': '' },
        h('div', {
          className: 'dsp-scroll',
          role: 'region',
          'aria-label': t('hero.title'),
          tabIndex: 0,
        },
          h('div', { className: 'dsp-page' },
            h('div', { className: 'dsp-hero' },
              h('div', { className: 'dsp-kicker-row' },
                h('span', { className: 'dsp-kicker' },
                  h('span', { className: 'dsp-kicker-mark', 'aria-hidden': 'true' }, currency === 'CNY' ? '¥' : '$'),
                  t('hero.kicker'),
                ),
                h('span', { className: `dsp-status dsp-status-${statusTone}`, role: 'status' },
                  h('span', { className: 'dsp-status-dot', 'aria-hidden': 'true' }),
                  statusLabel,
                ),
              ),
              h('div', { className: 'dsp-title-row' },
                h('div', { style: { minWidth: 0 } },
                  h('h1', { className: 'dsp-title' }, t('hero.title')),
                  h('p', { className: 'dsp-subtitle' }, t('hero.subtitle')),
                ),
                h('div', { className: 'dsp-actions' },
                  h('button', {
                    type: 'button',
                    className: 'dsp-button',
                    onClick: refresh,
                    disabled: syncing,
                    title: t('action.refresh'),
                  },
                    h(RefreshIcon, { spinning: syncing }),
                    syncing ? t('action.refreshing') : t('action.refresh'),
                  ),
                  h('a', {
                    className: 'dsp-button dsp-button-primary',
                    href: officialUrl,
                    target: '_blank',
                    rel: 'noreferrer noopener',
                  }, t('action.official'), h('span', { 'aria-hidden': 'true' }, '↗')),
                ),
              ),
              h('div', { className: 'dsp-meta-row' },
                data !== null
                  ? h('span', { className: 'dsp-chip' },
                      h('span', { className: 'dsp-chip-dot', 'aria-hidden': 'true' }),
                      t('hero.updated', { time: updatedText }),
                    )
                  : h('span', { className: 'dsp-chip' }, t('status.syncing')),
                data !== null ? h('span', { className: 'dsp-chip' }, data.title) : null,
                h('span', { className: 'dsp-chip dsp-chip-quiet' },
                  currency === 'CNY' ? t('hero.currencyCny') : t('hero.currencyUsd')),
              ),
            ),

            stale
              ? h('div', { className: 'dsp-alert', role: 'status' },
                  h(AlertMark),
                  h('div', { className: 'dsp-alert-body' },
                    h('div', { className: 'dsp-alert-title' }, snapshot ? t('alert.snapshot.title') : t('alert.stale.title')),
                    h('p', { className: 'dsp-alert-text' },
                      snapshot ? t('alert.snapshot.body') : t('alert.stale.body'),
                      ' ',
                      warningText(t, data?.warning ?? error),
                    ),
                  ),
                )
              : null,

            loading
              ? h(LoadingState, { t })
              : data === null
                ? h(ErrorState, { t, error, onRetry: refresh, officialUrl, lang })
                : h('div', null,
                    h(SessionCostCard, {
                      usage,
                      modelName: currentModelName,
                      provider: currentProvider,
                      officialModel: currentOfficialModel,
                      stats: statsValue,
                      trajectory,
                      data,
                      now,
                      lang,
                      t,
                    }),

                    h('section', { className: 'dsp-section', 'aria-labelledby': 'dsp-models-title' },
                      h('div', { className: 'dsp-section-head' },
                        h('div', null,
                          h('span', { className: 'dsp-section-kicker' }, t('section.models.kicker')),
                          h('h2', { id: 'dsp-models-title', className: 'dsp-section-title' }, t('section.models.title')),
                        ),
                        h('span', { className: 'dsp-section-note' }, t('section.models.note')),
                      ),
                      h('div', { className: 'dsp-model-grid' },
                        models.map((model) => h(ModelCard, {
                          key: model.id ?? model.name,
                          model,
                          t,
                        })),
                      ),
                    ),

                    sections.length > 0
                      ? h('section', { className: 'dsp-section', 'aria-labelledby': 'dsp-services-title' },
                          h('div', { className: 'dsp-section-head' },
                            h('div', null,
                              h('h2', { id: 'dsp-services-title', className: 'dsp-section-title' }, t('section.services.title')),
                              h('p', { className: 'dsp-section-subtitle' }, t('section.services.subtitle')),
                            ),
                          ),
                          h('div', { className: 'dsp-services' },
                            sections.map((section, index) => h(ServiceCard, {
                              key: `${section.title}-${index}`,
                              section,
                            })),
                          ),
                        )
                      : null,

                    notes.length > 0
                      ? h('section', { className: 'dsp-section dsp-notes', 'aria-labelledby': 'dsp-notes-title' },
                          h('h2', { id: 'dsp-notes-title', className: 'dsp-section-title' }, t('section.notes.title')),
                          h('ol', { className: 'dsp-note-list' },
                            notes.map((note, index) => h('li', { key: `${note.marker}-${index}`, className: 'dsp-note' },
                              h('span', { className: 'dsp-note-marker', 'aria-hidden': 'true' }, note.marker),
                              h('span', { className: 'dsp-note-text' }, note.text),
                            )),
                          ),
                        )
                      : null,

                    h('div', { className: 'dsp-footer' },
                      h('span', null, t('footer.source')),
                      h('span', null,
                        t('footer.updated', { time: footerUpdated }),
                        ' ',
                        h('a', {
                          href: officialUrl,
                          target: '_blank',
                          rel: 'noreferrer noopener',
                        }, 'api-docs.deepseek.com'),
                      ),
                      h('span', null, t('footer.disclaimer')),
                    ),
                  ),
          ),
        ),
      )
    }

    /** Wire the official pricing view into the conversation roster. */
    function apply(ctx) {
      localeFace = ctx.locale
      ctx.effect(() => ctx.locale.register(NS, { zh, en }), 'deepseek-pricing: dictionaries')
      const t = ctx.locale.bind(NS)
      ctx.slots.inject('conversation.view', () => ctx.slots.register({
        name: 'conversation.view',
        id: VIEW_ID,
        order: 1,
        locale: NS,
        label: () => t('view.label'),
      }, PricingView))
    }

    exports.inject = ['slots', 'locale']
    exports.apply = apply
    return module.exports
  },
})
