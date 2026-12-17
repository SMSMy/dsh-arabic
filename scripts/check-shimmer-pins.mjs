/**
 * check-shimmer-pins.mjs — does the shipped frontend still carry the activity layers as pinned?
 *
 * The activity mirror is CSS aimed at another package's DOM, and the frontend build
 * renames every CSS module class: what the source calls `.sweep` reaches the browser
 * as `_sweep_1rdzk_34` through 0.2.2-rc.5, and as `_5MqLya_sweep` from 0.2.3-alpha.2,
 * where the stylesheet is installed from the frontend bundle at mount instead of
 * being served as a static `.css`. From 0.3.0-rc.1 the primitives package is its own
 * plugin package again and the module CSS travels in
 * `@deepseek-ai/dsh-client-ui-primitives/lib/client.js`, installed at mount by the
 * module system. A full class name is therefore rebuilt on every build and cannot be
 * pinned; the layer stem (`_sweep`) is the stable contract, and this check asks
 * whether the shipped assets still carry it at all. A rename does not break any
 * build — it silently stops the mirror, which is exactly what happened between
 * 0.2.7 and 0.3.0. The stylesheet, the script and the primitives client bundle are
 * all read: whichever one carries the module CSS is the one that answers.
 *
 * The module source (`dsh-client-ui-primitives/lib/TextShimmer.module.css`) is checked
 * too when the archive still ships it as its own package, which covers the layout
 * through 0.2.0-rc.2. From 0.2.1-rc.1 that package is compiled into the frontend assets
 * and no longer ships as a directory, so its absence is reported and is not a failure
 * by itself: the served assets above are the real claim. An archive with neither asset
 * is always a failure.
 *
 * It cannot run in CI (no DSH install there), so it is a release step — see
 * docs/releasing.md — while the shapes it protects are asserted in tests/verify-rtl.mjs.
 *
 * Usage: node scripts/check-shimmer-pins.mjs <path-to-app.asar | unpacked-package-dir> [--pins other.json]
 */

import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { asarFiles, readAsarFile } from './lib/asar.mjs'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const args = process.argv.slice(2)
const archive = args.find((a) => !a.startsWith('--'))
const pinsArg = args.indexOf('--pins')
const pinsPath = pinsArg === -1 ? join(ROOT, 'data', 'shimmer-pins.json') : args[pinsArg + 1]

if (!archive) {
  console.error('usage: node scripts/check-shimmer-pins.mjs <path-to-app.asar> [--pins other.json]')
  process.exit(2)
}

const pins = JSON.parse(readFileSync(pinsPath, 'utf8'))
const indexSource = readFileSync(join(ROOT, 'index.js'), 'utf8')
const failures = []
let passes = 0

const pass = (label, detail) => { passes++; console.log(`PASS  ${label}${detail ? `  (${detail})` : ''}`) }
const fail = (label, detail) => { failures.push(label); console.log(`FAIL  ${label}  — ${detail}`) }
const note = (text) => console.log(`note  ${text}`)

/* Minified CSS differs from the source in whitespace and in a dropped leading zero
   (`animation-delay: 0.3s` → `animation-delay:.3s`); neither is a contract change. */
const flat = (text) => text.replace(/\s+/g, '').replace(/:\./g, ':0.')

const files = await (async () => {
  /* An installed app.asar, or an unpacked published package: a release with no
     desktop build has no archive to check, and the assets it serves are the same
     files. The directory form prefixes every path with the package name so the
     `pins.served.dir` suffix (`@scope/name/dist/assets/`) matches in both. */
  if (!statSync(archive).isDirectory()) return asarFiles(archive)
  const walk = (dir, prefix = '') =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const rel = prefix ? `${prefix}/${entry.name}` : entry.name
      return entry.isDirectory() ? walk(join(dir, entry.name), rel) : [rel]
    })
  const manifest = join(archive, 'package.json')
  const root = existsSync(manifest) ? `${JSON.parse(readFileSync(manifest, 'utf8')).name}/` : ''
  return walk(archive).map((rel) => root + rel)
})()

const isDirectory = statSync(archive).isDirectory()
const readServed = async (path) =>
  isDirectory
    ? readFileSync(join(archive, path.replace(/^@[^/]+\/[^/]+\//, '')))
    : readAsarFile(archive, path)

const archiveMeta = async (suffix) => {
  const path = files.find((file) => file.endsWith(suffix))
  if (!path) return null
  return JSON.parse((await readServed(path)).toString('utf8'))
}

const appMeta = await archiveMeta(`${pins.app.package}/package.json`)
const appVersion = appMeta ? appMeta.version : 'an unknown version'

/* 1. the served assets are the source of truth: they are what the browser runs, and
      they exist in both layouts — module shipped separately, or compiled into the
      frontend. Since 0.2.3-alpha.2 the module CSS travels in the script (installed at
      mount), so a search reads both assets and accepts either one as the carrier. */
const servedAsset = (prefix, extension) =>
  files.find((file) =>
    file.includes(pins.served.dir) &&
    file.split('/').pop().startsWith(prefix) &&
    file.endsWith(extension))

const cssAsset = servedAsset(pins.served.css, '.css')
const jsAsset = servedAsset(pins.served.js, '.js')
if (!cssAsset) fail('the served stylesheet is present', `no ${pins.served.css}*.css under ${pins.served.dir}`)
if (!jsAsset) fail('the served script is present', `no ${pins.served.js}*.js under ${pins.served.dir}`)
const cssText = cssAsset ? (await readServed(cssAsset)).toString('utf8') : ''
const jsText = jsAsset ? (await readServed(jsAsset)).toString('utf8') : ''
/* From 0.3.0-rc.1 the primitives package is its own plugin package again and the
   TextShimmer module CSS travels in its client bundle, installed at mount. Gather
   those files too: whatever layout the archive has, the module CSS is in one of them. */
const moduleAssetPaths = files.filter((file) => {
  if (!file.includes('@deepseek-ai/dsh-client-ui-primitives/lib/') || !file.endsWith('.js') || file.endsWith('.map')) return false
  const base = file.split('/').pop()
  return base === 'client.js' || base.startsWith('client.')
})
let moduleText = ''
for (const file of moduleAssetPaths) moduleText += '\n' + (await readServed(file)).toString('utf8')
if (moduleAssetPaths.length) note(`the primitives client bundle carries the module CSS too (${moduleAssetPaths.length} file(s))`)
/* The stylesheet half of the checks follows the CSS wherever the build put it. */
const stylesText = cssText + '\n' + jsText + '\n' + moduleText

for (const [layer, stem] of Object.entries(pins.stems)) {
  const inCss = cssText.includes(stem)
  const inJs = jsText.includes(stem)
  const inModule = moduleText.includes(stem)
  const carriers = [inCss && 'stylesheet', inJs && 'script', inModule && 'primitives bundle'].filter(Boolean)
  carriers.length
    ? pass(`the shipped assets still carry the ${layer} stem`, `${stem} in the ${carriers.join(' + ')}`)
    : fail(`the shipped assets still carry the ${layer} stem`, `${stem} is in neither the stylesheet nor the script — a build renamed the layer and the mirror is dead`)
}

/* The stylesheet holds both the class rules and the keyframes; the script only
   holds the class map through 0.2.2-rc.5, and both of them from 0.2.3-alpha.2 on. */
const declaredKeyframes = new Set()
for (const text of [cssText, jsText, moduleText]) {
  for (const match of text.matchAll(/@keyframes\s+([A-Za-z0-9_-]+)/g)) declaredKeyframes.add(match[1])
}
for (const [layer, fragment] of Object.entries(pins.keyframes)) {
  const declared = [...declaredKeyframes].find((name) => name.includes(fragment))
  declared
    ? pass(`the shipped assets still declare the ${layer} keyframes`, declared)
    : fail(`the shipped assets still declare the ${layer} keyframes`, `no @keyframes carries ${fragment}; the assets declare ${[...declaredKeyframes].filter((name) => name.includes('row-shimmer')).join(', ') || 'no row-shimmer keyframes'}`)
}

/* 2. the tilt and the timing the mirror compensates for are still the app's. */
const flatStyles = flat(stylesText)
const flatPins = {
  mask: flat(pins.source.mask),
  duration: flat(pins.source.duration),
  delay: flat(pins.source.delay)
}
flatStyles.includes(flatPins.mask)
  ? pass('the shipped mask still tilts at the pinned angle', pins.source.mask)
  : fail('the shipped mask still tilts at the pinned angle', `${pins.source.mask} is not in the served assets`)
flatStyles.includes(flatPins.duration)
  ? pass("the shipped duration is still the app's", pins.source.duration)
  : fail("the shipped duration is still the app's", `${pins.source.duration} is not in the served assets`)
flatStyles.includes(flatPins.delay)
  ? pass("the shipped delay is still the app's", pins.source.delay)
  : fail("the shipped delay is still the app's", `${pins.source.delay} is not in the served assets`)
flatStyles.includes('steps(48')
  ? pass('the shipped animation is still stepped', 'steps(48…)')
  : fail('the shipped animation is still stepped', 'steps(48 is not in the served assets')

/* 3. the module source, when the archive still ships it separately (through 0.2.0-rc.2).
      From 0.2.1-rc.1 it is compiled into the frontend assets: say so plainly, and let
      the served checks above carry the verification instead of failing the assumption. */
const moduleAsset = files.find((file) =>
  file.endsWith(pins.source.module) || (pins.source.moduleAlt && file.endsWith(pins.source.moduleAlt)))
if (!moduleAsset) {
  note(`${pins.source.module} is not shipped separately — merged into ${pins.app.package} at ${appVersion}; the served assets above are the source of truth`)
} else {
  const moduleCss = (await readServed(moduleAsset)).toString('utf8')
  const flatModule = flat(moduleCss)
  const missing = pins.source.layers.filter((name) => !new RegExp(`\\${name}\\s*\\{`).test(moduleCss))
  missing.length
    ? fail('the module still defines every layer', `missing ${missing.join(', ')}`)
    : pass('the module still defines every layer', pins.source.layers.join(' '))
  flatModule.includes(flatPins.mask)
    ? pass('the source mask angle is the pinned one', pins.source.mask)
    : fail('the source mask angle is the pinned one', `${pins.source.mask} is gone from the module`)
  const timing = [pins.source.duration, pins.source.delay, pins.source.timing].filter((token) => !flatModule.includes(flat(token)))
  timing.length
    ? fail("duration, delay and timing are still the app's", `missing ${timing.join(' / ')}`)
    : pass("duration, delay and timing are still the app's", 'the mirror inherits all three')
}

/* 4. the mirror itself still targets those stems, at the mirrored angle. */
const sourceAngle = Number((pins.source.mask.match(/\((\d+)deg/) || [])[1])
const mirrorAngle = Number((pins.mirror.mask.match(/\((\d+)deg/) || [])[1])
if (!sourceAngle || !mirrorAngle) {
  fail('the pins carry both mask angles', 'source.mask or mirror.mask has no angle')
} else if (sourceAngle + mirrorAngle !== 180) {
  fail("the mirror angle is the supplement of the app's", `${sourceAngle} + ${mirrorAngle} != 180`)
} else if (!indexSource.includes(pins.mirror.mask)) {
  fail('index.js still tilts the mask to the mirrored angle', `${pins.mirror.mask} is not in index.js`)
} else {
  pass("the mirror angle is the supplement of the app's", `${sourceAngle} + ${mirrorAngle} = 180, and index.js carries it`)
}
for (const layer of pins.mirrored) {
  const stem = pins.stems[layer]
  if (!stem) {
    fail(`the pins name the ${layer} stem`, 'no stems entry')
    continue
  }
  const selector = `[class*="${stem}"]`
  indexSource.includes(selector)
    ? pass(`index.js matches the ${layer} layer by its stem`, selector)
    : fail(`index.js matches the ${layer} layer by its stem`, `${selector} is missing: the mirror would be dead in production`)
}

if (appMeta) {
  note(`${appMeta.name} ${appMeta.version} in this archive (pins verified against ${pins.app.version})`)
}

console.log('')
if (failures.length) {
  console.log(`${passes} passed, ${failures.length} failed — re-verify against the app and update data/shimmer-pins.json`)
  process.exit(1)
}
console.log(`${passes} passed, 0 failed — the mirror still names what the app renders`)
