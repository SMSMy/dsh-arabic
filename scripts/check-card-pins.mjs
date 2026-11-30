/**
 * check-card-pins.mjs — does the shipped app still build the question card the way the layer assumes?
 *
 * The composer's question card is the one surface where text takes a direction
 * without moving a control: its question lives inside the card's own
 * `<header>`/`<footer>` (so those tags must not read as shell landmarks), and
 * each option is a flex `<button>` whose label and description are `<span>`
 * cells (so those cells must be recognized as blockified text blocks). Both are
 * contracts with DSH internals, and both fail silently — the card then reads
 * exactly as it does without this plugin, which is how it shipped broken.
 *
 * The facts are read by shape, never by a literal line: the build renames every
 * CSS module class and puts the hash on either side of the key depending on the
 * release (.wnLwla_option on 0.2.2-rc.5, .Mbwy4a_option on 0.2.3-alpha.2), and the
 * compiled JSX may quote a landmark tag with any quote. Pinning the literal text
 * made this check fail on an app whose card was still exactly right, which is the
 * kind of false alarm that gets a release gate ignored. So a class is looked up as
 * a `.<hash>_<key>{` / `.<key>_<hash>_<n>{` rule and a landmark as a quoted tag.
 *
 * It cannot run in CI (no DSH install there), so it is a release step — see
 * docs/releasing.md — while the shapes it protects are asserted in
 * tests/verify-rtl.mjs.
 *
 * Usage: node scripts/check-card-pins.mjs <path-to-app.asar | unpacked-package-dir> [--pins other.json]
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { asarFiles, readAsarFile } from './lib/asar.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const archive = args.find((a) => !a.startsWith('--'))
const pinsArg = args.indexOf('--pins')
const pinsPath = pinsArg === -1 ? join(ROOT, 'data', 'card-pins.json') : args[pinsArg + 1]

if (!archive) {
  console.error('usage: node scripts/check-card-pins.mjs <path-to-app.asar | unpacked-package-dir> [--pins other.json]')
  process.exit(2)
}

const pins = JSON.parse(readFileSync(pinsPath, 'utf8'))
const indexSource = readFileSync(join(ROOT, 'index.js'), 'utf8')
const failures = []
let passes = 0

const pass = (label, detail) => { passes++; console.log(`PASS  ${label}${detail ? `  (${detail})` : ''}`) }
const fail = (label, detail) => { failures.push(label); console.log(`FAIL  ${label}  — ${detail}`) }

/* An installed app.asar, or an unpacked published package: a release with no
   desktop build has no archive to check, and the file it ships is the same one.
   The directory form prefixes every path with the package name so the pinned
   module suffix matches in both layouts. */
const isDirectory = statSync(archive).isDirectory()
const files = isDirectory
  ? (() => {
      const walk = (dir, prefix = '') =>
        readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
          const rel = prefix ? `${prefix}/${entry.name}` : entry.name
          return entry.isDirectory() ? walk(join(dir, entry.name), rel) : [rel]
        })
      const manifest = join(archive, 'package.json')
      const root = existsSync(manifest) ? `${JSON.parse(readFileSync(manifest, 'utf8')).name}/` : ''
      return walk(archive).map((rel) => root + rel)
    })()
  : await asarFiles(archive)

const readServed = async (path) =>
  isDirectory
    ? readFileSync(join(archive, path.replace(/^@[^/]+\/[^/]+\//, '')))
    : readAsarFile(archive, path)

const modulePath = files.find((file) => file.endsWith(pins.module))
if (!modulePath) {
  fail('the question-card module ships', `${pins.module} not found in the archive`)
  console.log('')
  console.log(`0 passed, ${failures.length} failed — update data/card-pins.json against the app you are packaging for`)
  process.exit(1)
}
const bundle = (await readServed(modulePath)).toString('utf8')

/* 1. the frame still carries the marker the layer keys on. Matched as the bare
      attribute name: the spacing and quoting around it differ per build. */
bundle.includes(pins.frame.attribute)
  ? pass('the card frame still carries its marker', pins.frame.attribute)
  : fail('the card frame still carries its marker', `${pins.frame.attribute} is gone: the card's own <header> would read as shell chrome again`)

/* 2. the card still draws its own header and footer, which is why the exemption
      exists. A compiled tag is a quoted string, whichever quote the build chose. */
for (const tag of pins.landmarks.tags) {
  const quoted = new RegExp(`[\`"']${tag}[\`"']`).test(bundle)
  quoted
    ? pass(`the card still builds its own <${tag}>`, 'a quoted tag string is present')
    : fail(`the card still builds its own <${tag}>`, `no quoted ${JSON.stringify(tag)} in the bundle: re-check whether index.js still needs the exemption`)
}

/* 3. the option row is still a flex row, so its label and description cells are
      blockified text blocks rather than inline runs. The class name is looked up
      by key and by either hash position; every rule for that class is read,
      because a class can carry more than one rule and only one holds the flex. */
const rulesFor = (key) => {
  const patterns = [
    new RegExp(`\\.([A-Za-z0-9]+_${key})\\{([^}]*)\\}`, 'g'),
    new RegExp(`\\.(_${key}_[A-Za-z0-9-]+_\\d+)\\{([^}]*)\\}`, 'g')
  ]
  const rules = []
  for (const re of patterns) {
    for (const match of bundle.matchAll(re)) rules.push({ name: match[1], body: match[2] })
  }
  return rules
}
const missingCells = pins.cells.classes.filter((key) => rulesFor(key).length === 0)
missingCells.length
  ? fail('the option markup still names its cells', `no .<hash>_<key> rule for: ${missingCells.join(', ')}`)
  : pass('the option markup still names its cells', pins.cells.classes.join(' '))

for (const key of pins.cells.flex) {
  const rules = rulesFor(key)
  if (!rules.length) continue
  const flexRule = rules.find((rule) => rule.body.includes(pins.cells.hint))
  flexRule
    ? pass(`the option ${key} is still a flex container`, `${pins.cells.hint} in .${flexRule.name}`)
    : fail(`the option ${key} is still a flex container`, `no ${pins.cells.hint} rule for .${rules[0].name}: the cells would stay inline and lose their direction`)
}

/* 4. this plugin still carries every half of the contract. */
const wanted = [
  ['the layer still exempts the card through its marker', pins.plugin.marker],
  ['the layer still probes for a blockified cell', pins.plugin.probe],
  ['the walk still prefers a real candidate', pins.plugin.isBlockCandidate]
]
for (const [label, needle] of wanted) {
  indexSource.includes(needle)
    ? pass(label, needle)
    : fail(label, `${needle} is missing from index.js`)
}

const metaPath = files.find((file) => file.endsWith(`${pins.app.package}/package.json`))
if (metaPath) {
  const meta = JSON.parse((await readServed(metaPath)).toString('utf8'))
  console.log(`note  ${meta.name} ${meta.version} in this archive (pins verified against ${pins.app.version})`)
}

console.log('')
if (failures.length) {
  console.log(`${passes} passed, ${failures.length} failed — re-verify against the app and update data/card-pins.json`)
  process.exit(1)
}
console.log(`${passes} passed, 0 failed — the card still answers to the layer's contract`)
