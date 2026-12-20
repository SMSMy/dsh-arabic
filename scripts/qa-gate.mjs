/**
 * qa-gate.mjs — the style guide's QA Gate (section 9) over the shipped Arabic pack.
 *
 * It is the machine check behind the editorial rules: banned colloquial terms,
 * bureaucratic Arabic, typography, Arabic comma separators, numbered-plural
 * placeholders, {placeholder} parity with English, and byte-for-byte sync of the
 * nine preview namespaces and the common/settings.locale pair.
 *
 * Run: node scripts/qa-gate.mjs
 */

import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { placeholders } from './lib/placeholders.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const en = JSON.parse(readFileSync(join(ROOT, 'data', 'en-catalog.json'), 'utf8'))
const ar = JSON.parse(readFileSync(join(ROOT, 'locales', 'ar.json'), 'utf8'))

const flat = {}
for (const [ns, dict] of Object.entries(ar)) for (const [k, v] of Object.entries(dict)) flat[`${ns}#${k}`] = v

let total = 0
let missing = 0
const placeholderBad = []

/* Terms rejected by the owner's review, the unified glossary, and the style guide. */
const banned = [
  ['blacklist', /بلاقن|موديل|توكن|كاش|فروقات|الدردشة|دردشات|دردشة|التبعيات|الخرج|التطابقة|مُحقَن|بُنَى|جلسة الابن|غير قيد التشغيل|تُحتفظ ب|سُبق|هذا النشر|رد نداء|المجلد الحاوي/gu],
  ['bureaucratic', /يقوم ب|يتم |بواسطة|الخاص ب|الخاصة ب|بشكل |يرجى|حاول مرة أخرى|لم تتم/gu],
  ['grammar-and-terms', /التزام|شجرة العمل|أشجار العمل|مفهرسة|الفتحات|المصنع|حلّ السلسلة|تظليل الصيغة|إبراز الكود النحوي|عمق التعاقب|فك الترميز|دفع الفرع قسريًا|المرحّل|مضيف الكود|طلب النظام|الشيفرة|محرف|المهام الآلية|مهمة آلية|مهام آلية|~\{years\}سن|المخَرج|الناتج المتوقع|علامة تبويب|المدخلات المخفية/gu],
  ['final-polish', /خُطّي|(?<![\u0621-\u064A])خرج(?![\u0621-\u064A])/gu],
]

for (const [ns, dict] of Object.entries(en)) {
  for (const [k, e] of Object.entries(dict)) {
    total++
    const v = ar[ns]?.[k]
    if (typeof e === 'string' && e.trim() && (typeof v !== 'string' || !v.trim())) { missing++; continue }
    if (typeof e === 'string' && v !== undefined && placeholders(e) !== placeholders(v)) placeholderBad.push(`${ns}#${k}`)
  }
}

const findings = []
for (const [name, re] of banned) {
  let hits = 0
  for (const [id, v] of Object.entries(flat)) {
    let matches = v.match(re)
    // «خرج» in the process-status key is the verb "exited", not the output noun.
    if (name === 'final-polish' && id === 'conversation#detail.status.exited') matches = matches?.filter((m) => m !== 'خرج') ?? null
    if (!matches || !matches.length) continue
    hits += matches.length
    for (const m of new Set(matches)) findings.push(`${name}: ${id}  [${m}]  ${JSON.stringify(v.slice(0, 140))}`)
  }
  console.log(`banned[${name}]`.padEnd(22), hits)
}

const oneKeys = Object.entries(flat).filter(([id]) => id.endsWith('.one'))
const oneWithMin = oneKeys.filter(([, v]) => / من /.test(v))
const quotes = Object.entries(flat).filter(([, v]) => /[“”"]/.test(v))
const dots = Object.entries(flat).filter(([, v]) => /\.\.\./.test(v))
const tanwinAfterAlif = Object.entries(flat).filter(([, v]) => /ا\u064B/.test(v))
const gluedPrefixes = Object.entries(flat).filter(([, v]) => /[لبك]ـ[A-Za-z{]/.test(v))

const separatorKeys = Object.keys(flat).filter((id) => /separator/i.test(id))
const separatorBad = separatorKeys.filter((id) => {
  if (id.endsWith('#featureSeparator')) return flat[id] !== '، '
  if (id.endsWith('#listSeparator') || id.endsWith('#riskSeparator')) return !/^[،»]/.test(flat[id])
  return false
})

const PREVIEW = ['documentHtml', 'documentMarkdown', 'sidebarCodePreview', 'sidebarDocumentPreview', 'sidebarExcel', 'sidebarImage', 'sidebarOffice', 'sidebarPdf', 'sidebarSourcePreview']
const previewKeys = Object.keys(flat).filter((id) => id.startsWith('documentHtml#')).map((id) => id.split('#')[1]).sort()
const previewDiff = previewKeys.filter((k) => new Set(PREVIEW.map((ns) => ar[ns]?.[k])).size !== 1)
const baseKeys = Object.keys(ar.common || {}).sort()
const baseDiff = baseKeys.filter((k) => ar.common[k] !== ar['settings.locale']?.[k])

for (const [label, rows] of [
  ['missing translations', missing ? [`${missing} missing key(s)`] : []],
  ['placeholder parity', placeholderBad],
  ['.one containing « من »', oneWithMin.map(([id]) => id)],
  ['double quotes', quotes.map(([id]) => id)],
  ['ASCII ellipsis', dots.map(([id]) => id)],
  ['tanween after alif', tanwinAfterAlif.map(([id]) => id)],
  ['glued لـ/بـ/كـ prefix', gluedPrefixes.map(([id]) => id)],
  ['separator punctuation', separatorBad],
  ['preview namespaces out of sync', previewDiff],
  ['common/settings.locale out of sync', baseDiff],
]) {
  if (rows.length) findings.push(`${label}: ${rows.join(', ')}`)
}

const summary = {
  namespaces: Object.keys(ar).length,
  keys: total,
  missing,
  placeholderMismatch: placeholderBad.length,
  oneKeys: oneKeys.length,
  oneWithMin: oneWithMin.length,
  quotes: quotes.length,
  ellipsis3: dots.length,
  tanwinAfterAlif: tanwinAfterAlif.length,
  gluedPrefixes: gluedPrefixes.length,
  separatorKeys: separatorKeys.length,
  separatorBad: separatorBad.length,
  previewNamespaces: PREVIEW.length,
  previewKeys: previewKeys.length,
  previewDiff: previewDiff.length,
  commonKeys: baseKeys.length,
  commonLocaleDiff: baseDiff.length,
}
console.log(JSON.stringify(summary, null, 2))

if (findings.length) {
  console.error(`\nQA Gate: FAIL — ${findings.length} finding(s):`)
  for (const f of findings.slice(0, 60)) console.error('  ' + f)
  process.exit(1)
}
console.log(`\nQA Gate: PASS — 0 findings across ${total.toLocaleString('en-US')} keys in ${summary.namespaces} namespaces`)
