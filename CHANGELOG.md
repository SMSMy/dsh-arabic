# Changelog

Every release below is published to npm through trusted publishing (OIDC) with a
provenance attestation, and every one carries the suite results it was cut from.

## 0.4.12 — 2026-12-27

Follows the DSH **0.4.0-rc.1** release: the official key set was re-extracted
from `master` (`a27af8b2726e`) and the Arabic pack is **83 namespaces /
5,762 strings at 100%**.

- **10 new strings translated**: session-detail search labels («التطابق») and
  the incomplete-history notice, subagent counts («وكيل فرعي واحد ({count})» /
  «وكلاء فرعيون ({count})»), the agent-team default-save warning, plugin
  recommendation toasts (dismiss, enable and install failures), and the
  workspace search metadata notice with its «المزيد» control. Two new `{count}`
  values are pinned, bringing `data/plural-pins.json` to 201.
- **4 reworded English strings updated**: `List agents` («عرض الوكلاء»),
  `Official plugin` («Plugin رسمي»), `Search sessions` as the workspace search
  placeholder («بحث في الجلسات»), and the models welcome notice that no longer
  names version 0.2.
- **7 retired keys removed** from the plugin-recommendations and workspace-search
  batches (already-selected, heading and scope lines, and the old search
  `hasMore` notice).
- **Runtime record:** `0.4.0-rc.1` is now the newest tested runtime (the installed
  desktop app); the extracted catalog comes from `master` at `a27af8b2726e`
  (26 December 2026). README counts, README.en, the local glossary count and the
  market metadata were updated with it.

Suites: `npm run check` exit 0 — 83/5,762 · consistency lint 0 · QA Gate PASS
(0 findings) · docs 0 mismatches · live-status 154/1/10 on record · bench 1034
style reads (baseline 1034) · browser 10/10 · peer OK (DSH 0.4.0-rc.1) ·
direction 67/67 · locale 33/33 · golden 45/45 · fonts 28/28.

## 0.4.11 — 2026-12-24

Follows the DSH **0.3.0-rc.5** desktop and **0.4.0-alpha.1** CLI releases: the
official key set was re-extracted from `master` (`e018ed8b99ec`) and the Arabic
pack is **83 namespaces / 5,759 strings at 100%**.

- **212 new strings translated** (117 reused from retired or unchanged entries):
  two namespaces join the pack — `codeViewer` (19 keys for the new in-file search
  and document viewer surface) and `worktreeUi` (91 keys moved out of `forgePanel`
  for the standalone worktree workflow). The rest cover failed PDF page notices
  (five strings shared by the eight preview namespaces), auxiliary model settings
  («النماذج المساعدة» alongside the primary model), multi-folder workspaces,
  session-panel folder rows, queue resume, and plugin-manager package errors.
- **21 reworded English strings updated**, including «إغلاق تفاصيل الصفحة» across
  the preview family, provider and platform errors, main-folder labels, and error
  strings that no longer carry `{reason}`.
- **335 retired keys removed**, including the whole `sidebarSourcePreview`
  namespace (82 keys; superseded by `codeViewer`) and 77 worktree keys moved to
  `worktreeUi`. Preview namespaces are now eight and stay in sync at 66 shared
  keys each.
- **Runtime record updated:** added `0.3.0-rc.5` (installed Desktop app,
  2026-12-24) and `0.4.0-alpha.1` (CLI, verified from its published npm
  packages); shimmer 15/15 and card 9/9 pass on the installed 0.3.0-rc.5 archive.
  The style QA Gate now tracks the eight current preview namespaces and the
  glossary gains `نموذج مساعد / نماذج مساعدة`; 199 `{count}` values are pinned.
- **Documentation refreshed:** README.md and README.en.md put Install directly
  after the intro, use the current 83 namespaces / 5,759 strings, list the new
  tested runtimes, document `scripts/qa-gate.mjs` and `data/plural-pins.json`,
  and tighten Arabic copy and typography; the market entry carries the new count.

Cut from: 83 namespaces / 5,759 strings at 100% · direction 67/67 · locale 33/33 ·
golden 45/45 · fonts 28/28 · 199 `{count}` values pinned · consistency lint 0 ·
QA Gate PASS (0 findings) · docs 0 mismatches · live-status 154/1/10 on record ·
bench 1034 style reads (baseline 1034) · browser 10/10 · peer OK (DSH
0.3.0-rc.5; CLI 0.4.0-alpha.1 recorded from published packages).

## 0.4.10 — 2026-12-20

A full quality pass over the Arabic pack from the owner's review and the unified
style guide: **82 namespaces / 5,882 strings at 100%**, re-read and corrected in
place in the translation chunks rather than by blind replacement.

- **Terminology now follows the unified glossary.** `Plugin` / `Plugins` replace
  the colloquial «بلاقن», «نموذج / نماذج» replace «موديل», `Token / Tokens`
  replace «توكن», and `Cache / Cache Hit / Cache Miss` replace «كاش» and the
  temporary-memory calques. Enable/Disable are separated as تفعيل/تعطيل from
  Run/Stop as تشغيل/إيقاف across settings, recommendations and sandbox controls.
- **Git and developer terms stay English inside sound Arabic prose:** Commit(s),
  Uncommitted, Branch(es), Base branch, Worktree(s), Rebase, Squash, Merge commit,
  Stage/Unstage/Staged/Unstaged, Index, HEAD, Checkout, Force Push, Remote, Fork
  point, Untracked, Diff, PR/MR, Thread(s), Issues, Lockfile, Snapshot, code host
  (مستضيف الكود), plus Proxy, Relay, Slots, Factory, Compiler, Callback,
  Serialize, Methods, Decoding, Wildcards, Bundle and LiveShare.
- **Arabic terminology unified:** المحادثة، مهام الأتمتة، الاعتماديات، المخرجات،
  التنصيب/بيئة التشغيل، التفاف الأسطر، تلوين الصياغة، عمق التداخل (Recursion)،
  تفريغ الكلام، متوقَّف الدعم (Deprecated)، إصدار تمهيدي (Prerelease)، أحدث إصدار،
  معدّل التدفق (Throughput)، تعريف بطاقة الرسوميات (Graphics Driver)، المجلد
  المحتوي، تبويب، حرف، تمييز كمقروء/كمُعايَن، عنصر، توجيه فوري (Steer)، الجولة
  (Turn)، ومضغوط/موجز (Compacted/Compact).
- **Semantic and grammar corrections**, including the onboarding purpose sentence,
  voice-input transcription wording, session-inspector filter help, shortcuts
  modifiers, Resize event details, Serialize wording, `DEEPSEEK_BASE_URL` hint,
  DeepSeek model labels, shared `currentMatch` and preview settings, plus
  agreement fixes for subagents, agent-team, sessions and deployment messages.
- **Counted nouns:** all 32 `.one` keys now use an explicit singular (e.g. جلسة
  واحدة / سطرًا واحدًا) with `{count}`/`{n}` kept as a parenthetical where the
  placeholder must survive; `.other` and every `{count}` label use either
  «{count} من [الجمع المعرّف]» or «[المعدود] ({count})». All 192 `{count}` values
  are pinned; the 17 `.one` keys with « من » are gone.
- **Bureaucratic Arabic removed:** 113 values rewritten away from تم/تمت/يتم +
  verbal noun, يقوم بـ, بواسطة, الخاص بـ, بشكل + adjective, يرجى and حاول مرة
  أخرى (while keeping the 13 «تم» labels that mean Done). Buttons, menus and
  toolbars use the verbal noun (نسخ، فتح، حفظ، السماح، الرفض، طيّ، توسيع، أرشفة).
- **Typography and persistence:** Arabic guillemets «…», ellipsis …, Arabic comma
  separators including `featureSeparator` (`، `), tanween before alif (أولًا),
  spaces after لـ/بـ/كـ before English or placeholders, and one set of time units
  (`{seconds} ث`, `{minutes}د {seconds}ث`, `~{years} سنة`, `ms`).
- **Sync:** the nine preview namespaces (82 keys each, 738 values) are identical
  byte-for-byte, as are `common` and `settings.locale` (42 keys each, 84 values);
  identical English strings carry one Arabic rendering (0 lint conflicts).
- **Durable QA Gate:** new `scripts/qa-gate.mjs` wired as `npm run qa-gate` and
  into `npm run check`; it enforces the banned-term lists, typography, separator
  punctuation, `.one` singular rule, `{placeholder}` parity and namespace sync.
  `data/glossary.yml` and `data/term-map.json` were rewritten/expanded to match
  the style guide, and README/CONTRIBUTING/AGENTS were brought to the same policy.
- **Terminal key follow-up:** `pluginManager#reasonUnaddressable` now reads
  «يتعذّر تمييز هذا العنصر بعينه في ملف تعديلات الإعدادات (Profile patch).»

Cut from: 82 namespaces / 5,882 strings at 100% · direction 67/67 · locale 33/33 ·
golden 45/45 · fonts 28/28 · 192 `{count}` values pinned · consistency lint 0 ·
QA Gate PASS (0 findings) · docs 0 mismatches · live-status 159/1/9 on record ·
bench 1034 style reads (baseline 1034) · browser 10/10 · peer OK (DSH 0.3.0-rc.4).

## 0.4.9 — 2026-12-20

The upstream sync is healthy again, and its first catch is translated: **82 namespaces /
5,882 strings at 100%**. The catalog has moved from the 0.3.0-rc.4 tag to `master`
(`9e7a0955`): 66 new keys, 25 retired keys and 30 reworded strings.

- **66 new strings in six namespaces**: execHost 28, pluginManager 22, connectors 6,
  settings.account 6, schedule.catalog 3, model 1 — the new "this machine" execHost
  labels, the unified plugin-manager navigation, the connectors import sources and the
  account greetings.
- **30 strings the source reworded were re-read**: execHost no longer calls the daemon
  the "execution-host daemon" ("the daemon", "the machine"); "Local machine" became
  "This machine"; the plugin manager's tabs shortened to Built-in / Experimental / My
  plugins; the PTC guide dropped its sentence about the workflow tool; "Off" in the
  reasoning levels now explains the optional API value. 25 keys the source removed were
  retired.
- **the scheduled Upstream sync can open its pull request again.** The repository now
  allows GitHub Actions to create pull requests, and `scripts/extract-catalog.mjs`
  retries a throttled GitHub API (`retry-after`, the "try again in Xs" hint,
  `x-ratelimit-reset`, 5xx backoff) and falls back to scanning `packages/` from the tree
  listing when code search stays 429 for the Actions token. The workflow opened PR #4
  with the catalog diff; the translation went in on that branch, CI went green on Node
  20/22/24 and the PR was squash-merged.
- 192 pinned `{count}` values after regenerating the pins (two new, two retired); the
  docs now say 5,882.

Cut from: 82 namespaces / 5,882 strings at 100% · direction 67 · locale 33 ·
golden 45 · fonts 28 · 192 `{count}` values pinned · consistency lint 0 findings ·
bench 1034 style reads (baseline 1034) · browser 10/10 · docs 0 mismatches ·
verify-fixes 14/14 · shimmer 15/15 and card 9/9 on the installed 0.3.0-rc.4 ·
peer OK.

## 0.4.8 — 2026-12-17

The pack follows DSH 0.3.0: **82 namespaces / 5,841 strings at 100%**, and the
settings row survives the primitives package moving its components under the
`./client` subpath.

- **the 0.3.0-rc.4 catalog is translated end to end.** The official key set grew from
  73 namespaces / 4,810 keys to 82 / 5,841: 1,181 new strings were translated and
  150 strings the source dropped were retired. Eleven namespaces are new — the
  largest being `cuaActions` (155), `imConnector` (135), `connectors` (131),
  `sidebarSourcePreview` (82), `slotInspector` (43), `sidechat` (42) and
  `desktopOffice` (35) — and `forgePanel` gains another 123 strings.
- **25 strings the source reworded were re-read** (one more was a casing change
  only): "Import into" is no longer "Workspace", "Advanced settings" replaced
  "Customized settings", "Nightly" became its own channel beside "Development",
  `xhigh` joined the reasoning levels, and the `forgePanel` links now say
  `{forge}` instead of "browser".
- **the settings row follows the primitives package to `./client`.** From 0.3.0-rc.1
  the package root of `@deepseek-ai/dsh-client-ui-primitives` is the host entry
  (`lib/index.js`, an empty `apply`) and no longer carries `Switch`; other plugins now
  require `@deepseek-ai/dsh-client-ui-primitives/client`. The client tries the new
  subpath first, falls back to the package root for older builds, and only accepts a
  module that actually exports `Switch`. Without this the row would have vanished
  silently while the language pack kept working. A test pins both layouts.
- **the shimmer module moved with its package.** From 0.3.0-rc.1 the CSS-module
  layer (`_0KdI3W_sweep`) travels in the primitives client bundle instead of the
  web-frontend assets; `check-shimmer-pins.mjs` reads both carriers and the
  primitives module source at its new path, and passes 15/15 on the installed
  `0.3.0-rc.4` archive.
- **the runtime record gains 0.3.0-rc.4** and the card pins record it too; the peer
  gate's future-prerelease fixture is derived from the newest recorded runtime.
- Two mixed-script status strings were recorded in `data/bidi-decisions.json` with
  their reason; 192 `{count}` values are pinned.

Cut from: 82 namespaces / 5,841 strings at 100% · direction 67 · locale 33 ·
golden 45 · fonts 28 · 192 `{count}` values pinned · consistency lint 0 findings ·
bench 1034 style reads (baseline 1034) · browser 10/10 · docs 0 mismatches ·
shimmer 15/15 and card 9/9 on the installed 0.3.0-rc.4 · verify-fixes 14/14 ·
peer pass.

## 0.4.7 — 2026-11-22

The pack now speaks for the whole interface: **73 namespaces / 4,810 strings,
100% translated.** The activity mirror survives the build that moved the
CSS-module hash, and the runtime record covers the 0.2.2 line and the audited
0.2.3 alpha.

- **the 0.2.3 catalog is translated end to end.** The official key set grew from
  60 namespaces / 3,307 keys to 73 / 4,810, so 1,877 new strings were translated
  and 374 strings the source dropped were retired from the chunks. Eighteen
  namespaces are new, the largest being `forgePanel` (577), `liveshare` (223),
  `stats` (177), `schedule.catalog` (103), `pluginMarket` (95), `pluginManager`
  (88), `cuaPermissions` (73) and `settings.models` (63).
- **30 strings that upstream reworded were re-read rather than left stale.** The
  English changed under an existing translation in 69 places; 30 of those changed
  meaning, not just capitalisation, and were rewritten — "reminder" became
  "automation task" (مهمة آلية), the agent-team surface became a task board
  (لوحة المهام), a schedule's "original session" became its linked session
  (الجلسة المرتبطة), and the three agent-preset guides were rewritten against
  their new text.
- **the published strings obey the shipped gate.** Every one of the 176 values
  carrying `{count}` is pinned in `data/plural-pins.json` after a reading of each
  sentence, the consistency lint reports 0 findings, and the 26 values that stay
  Latin are pure placeholders, URLs, brand names or symbols — no untranslated
  prose. Two stale `overrides.json` entries for ids the source dropped were
  removed.
- **the shimmer selectors key on the layer stem, not the hash position.** DSH
  0.2.3-alpha.2 flips CSS-module naming: through 0.2.2-rc.5 a layer reached the DOM
  as `_sweep_1rdzk_34`, from the alpha it is `_5MqLya_sweep`, and its stylesheet is
  installed from the frontend bundle at mount instead of served as a static `.css`.
  The old `[class*="_sweep_"]` / `[class*="_highlight_"]` attributes matched only the
  first layout, so the mirror would have gone silently dead on the next desktop
  build. They are now `[class*="_sweep"]` / `[class*="_highlight"]`, which match both.
- **`data/shimmer-pins.json` pins the stem.** A full class name is rebuilt on every
  build and cannot be a contract, so the record now holds `stems`, the keyframe
  fragments, and the two observed layouts (`0.2.1-rc.2` suffix, `0.2.3-alpha.2`
  prefix) as history. `scripts/check-shimmer-pins.mjs` reads both served assets —
  whichever carries the module CSS answers — and passes 12/12 on the installed
  `0.2.2-rc.5` archive and 12/12 on the `0.2.3-alpha.2` package assets.
- **the question-card gate reads shape, not a literal line.** It was failing on the
  installed `0.2.2-rc.5` while the card contract still held: the needles came from
  `0.2.1-rc.2` bundle formatting (`)("header", {`), and that build quotes JSX tags
  with backticks and prefix-hashes its classes (`.wnLwla_option`). It now matches the
  bare `data-question-key`, a quoted landmark tag, and a
  `.<hash>_<key>{…display:flex}` rule: 9/9 on `0.2.2-rc.5` and 9/9 on
  `0.2.3-alpha.2`. `data/card-pins.json` records `0.2.3-alpha.2` / 2026-11-22.
- **both pin scripts accept an unpacked package.** A release with no desktop build
  has no `app.asar`, so the same checks read the published tarball — which is how
  `0.2.3-alpha.2` was verified.
- **the runtime record covers what was checked.** `data/tested-runtimes.json` gains
  `0.2.2-rc.5` (the installed desktop build) and `0.2.3-alpha.2` with its basis: that
  release ships no desktop build, so the integration surfaces were read from the
  published packages. The peer gate's policy fixtures are now derived from the
  record, so adding a runtime cannot leave a stale expectation behind.
- **the other surfaces are unchanged on the alpha.** `webserver/index-inject` still
  takes `{kind:'style'}` and `{kind:'script',placement}` rows, `webServer.register`
  still takes `{kind:'prefix',path,handler}`, the client contract is still
  `window.__ModuleLoader__.load({id,factory})` with `dsh.client.platform: "web"`, and
  `ctx.locale.addLanguage` plus the three-argument `ctx.locale.register` are still the
  language-pack entry points — so nothing else needed changing.

Cut from: 73 namespaces / 4,810 strings at 100% · direction 67 · locale 32 ·
golden 45 · fonts 28 · 176 `{count}` values pinned · consistency lint 0 findings ·
bench 1034 style reads (baseline 1034) · browser 10/10 · docs 0 mismatches ·
shimmer 12/12 and card 9/9 on both the installed 0.2.2-rc.5 and the 0.2.3-alpha.2
packages · peer pass · verify-fixes 14/14.

## 0.4.6 — 2026-10-17

The settings row's host modules are now explicitly optional, and its failure is
visible instead of silent.

- **the browser half takes `react` and the UI primitives behind a guard.**
  `registerSettingsRow` is the only code in the artifact that needs them, and the
  two `require` calls used to run bare inside it: a build that stopped shipping
  either module aborted the function, and only the call-site `try` kept the reason
  from ever being reported. The two calls now share one `try`; a failure prints a
  single `console.warn` line carrying the loader's own message and skips the
  General-settings row, while `addLanguage`/`register` — which never run through
  that function — keep installing all 60 namespaces / 3,307 keys. A module that
  resolves without a usable `Switch` takes the same branch, so neither a missing
  module nor a renamed primitive can turn a dead row into an unexplained one.
- **the question-card pins were re-verified on `0.2.1-rc.1`.** `data/card-pins.json`
  now records `0.2.1-rc.1` / 2026-10-17: the installed archive still carries the
  `data-question-key` frame, the card's own `<header>`/`<footer>` and the flex
  option cells (`scripts/check-card-pins.mjs`: 9 passed, 0 failed). The shimmer
  record stays at `0.2.0-rc.2`: on `0.2.1-rc.1` the primitives package no longer
  ships as its own directory inside `app.asar` — the frontend compiles it into its
  assets — so `scripts/check-shimmer-pins.mjs` cannot find the pinned module source
  and fails that one assertion; its served-name checks still pass 5/5, because the
  hashed classes and keyframes are unchanged in the shipped stylesheet and script.

> **Follow-up, same day (`49cdf92`):** that limitation was removed rather than
> lived with. `scripts/check-shimmer-pins.mjs` now reads the hashed names from the
> assets the frontend actually serves (`dist/assets/index-*.{css,js}`), normalises
> the minified spacing, and treats the package-source file as an optional probe —
> named explicitly in the output when absent, never a failure on its own. The
> record therefore moved to `0.2.1-rc.1` / 2026-10-17: 15 assertions pass on the
> installed `0.2.1-rc.1` archive, and 18 on an archive laid out the old way
> (`0.2.0-rc.2`, module source present), where the source probe still runs.

> **Runtime record, same day:** `0.2.1-rc.2` was audited by comparing the published
> packages — peer gate COMPATIBLE, every contract unchanged, question card 9/9,
> shimmer 15/15, no code change — and the records now name it.

## 0.4.5 — 2026-10-17

Any newer DSH is accepted; only a runtime older than the floor is refused.

- **the peer range has no upper ceiling.** `peerDependencies` is now
  `>=0.2.0-0 <0.2.1-0 || >=0.2.1-0`. Most DSH releases leave the integration
  points this plugin touches untouched, and being silently excluded because the
  runtime moved past an arbitrary ceiling is worse than running against a
  version that was not exercised. Everything at or above `0.2.0-0` is accepted
  (`0.2.1-rc.1`, `0.3.0`, `1.0.0`, `2.5.0`); everything below it is refused.
- **`check-runtime-peer` is now a floor-and-warning gate.** It fails only when
  the installed runtime is older than `0.2.0-0`; it succeeds with a warning when
  the runtime is newer than the newest entry in `data/tested-runtimes.json`
  (recorded: `0.2.0-rc.2`, `0.2.1-alpha.2`, `0.2.1-alpha.5`, `0.2.1-rc.1`); and
  it passes silently inside that recorded range. npm's default prerelease rule
  is reported as an install-time note, not a boot refusal, because the peer is
  optional. The self-tests now assert the policy itself (`1.0.0` and `2.5.0`
  accepted and warned about, `0.1.9` refused) as well as the comparator.

## 0.4.4 — 2026-10-17

The host accepted the 0.2.1 prerelease line; npm still excluded it.

- **the declared peer range carries an explicit branch for the 0.2.1 tuple.** npm
  judges a peer range with semver's default prerelease rule
  (`includePrerelease: false`): a prerelease version only participates when some
  comparator names the same major.minor.patch tuple with a prerelease tag. The
  former `>=0.2.0-0 <1` names no 0.2.1 comparator, so every `0.2.1-alpha.*`
  runtime was excluded at install time even though the host — evaluating with
  `includePrerelease: true` — accepted it. The range is now
  `>=0.2.0-0 <0.2.1-0 || >=0.2.1-0 <1`. Measured against semver 7.8.5: the old
  range rejects `0.2.1-alpha.2` and `0.2.1-alpha.5`; the new one accepts both,
  accepts `0.2.0-rc.2` / `0.2.5` / `0.3.0`, and still rejects `1.0.0`.
- **`check-runtime-peer` reads `||` and judges the range twice.** Any branch
  satisfies, and unsupported syntax stays an error. The comparator is
  semver-faithful at partial bounds (`<1` is `<1.0.0-0`; `<`, `<=` and `>` widen a
  partial before comparing; partial exact versions are refused), which closes a
  false pass on a `1.0.0` prerelease. Its self-tests are 13 recorded version/range
  cases — 11 asserted under both the host and npm, two against the one judge whose
  verdict is the recorded fact — plus 9 unsupported syntaxes that must stay
  refused.
- `screenshots.json` lists the two repository-relative images the plugin listing
  shows, and the repository description was refreshed to the current 3,307-string
  count (metadata only; no repository file changed).

## 0.4.3 — 2026-10-17

The release that made the host contract explicit and put a gate behind the numbers
the package states by hand.

- **the host is a declared, optional peer.** `@deepseek-ai/dsh >=0.2.0-0 <1` is
  now in `peerDependencies` (optional), because the host evaluates peer ranges at
  boot (`dsh-app-boot`) and excludes an out-of-range plugin silently: no fiber, no
  injection, and nothing on the page explains why. `scripts/check-runtime-peer.mjs`
  reads the version the installed `app.asar` actually ships — `dsh-app-boot`'s own
  `package.json`, not `dsh --version` — and refuses a range the host would reject;
  it skips cleanly when no archive is installed.
- **four evidence gates joined `npm run check`.** `scripts/check-bench.mjs` +
  `data/bench-baseline.json` defend the direction pass's cost: 1,034 deterministic
  style reads over 1,000 blocks, with wall time printed but never asserted.
  `tests/browser-bidi.mjs` renders the golden matrix in headless Chromium and reads
  glyph order back from Range rects, because a DOM shim cannot prove what a bidi
  engine does; a machine without Chrome skips. `lint-consistency.mjs --write-pins`
  signs off every value carrying `{count}` (103, recorded in
  `data/plural-pins.json`), so a new one is a review rather than an accident. CI
  runs all of them.
- **`index.js` was hardened without changing a single direction decision.** Font
  bytes are read once at import and served from memory instead of per request;
  every `dir` this layer writes is tracked in a `WeakMap` and only its own value is
  released; the skip-subtree answer is memoised per pass (`insideSkip`); a silent
  queue-cap drop became one full rescan, so a dropped node cannot keep a stale
  direction; long composer values are re-decided at most every 120 ms with a
  trailing call; and the running build is exposed as `window.__dshArabic.version`.
- **`./locales/*` is exported**, the local `.dsh/` state directory is ignored, and
  the new gates are documented in `CONTRIBUTING.md`.

## 0.4.2

Support for DSH **0.2.1-alpha.2**, whose General settings gained a font role per
surface (interface text, code, sidebar terminal), together with that release's key
set and its Arabic translations.

- **the shipped cuts became a default instead of a value.** 0.2.1 makes
  `--dsw-font-family` an indirection of the app's own: on `body` it carries
  `--dsh-font-family-text` — the family chosen in General settings — ahead of the
  built-in stack, and the boot script writes that variable only while the field is
  not empty. Each of the three roles now names its cut *after* that variable
  (`var(--dsh-font-family-text, var(--dsh-arabic-sans)), var(--dsh-arabic-sans)`,
  and the same shape for the reading and display roles), which is the app's own
  "list then stack" order: a chosen family leads, the cut still answers for every
  glyph that family cannot draw (Arabic, usually, when the choice is a Latin one),
  and an empty field leaves thmanyah in front. The variable is read and never
  declared, so an explicit choice is never shadowed. On `0.2.0-rc.2`, where the
  variable does not exist, every declaration resolves to the cut as before.
- **the English key set was re-extracted** for upstream `d7432673`: 60 namespaces
  / 3,307 keys (was 59 / 3,228) — 85 additions and 6 removals. The additions are
  the new font rows, the work-details collapse setting, the whole
  `cotTranslation` namespace of the experimental reasoning-translation plugin, and
  plugin-manager, microphone, subagent and workspace strings; all 85 are
  translated in `translations/chunk-17.ar.json`, and the six obsolete entries were
  dropped from the chunks that owned them. Coverage is 3,307/3,307 again.
- **the extractor's cache is keyed by the commit it measures.** It reused cached
  file bodies across revisions, so a re-run listed the new tree but re-read the
  previous commit's files: 0.2.1-alpha.2's restructured `settings.theme`
  dictionary read as "no change", and 47 keys stayed invisible until the cache was
  made per-commit. Found by measuring the same release twice.
- **verified on the served build itself**, not only against published assets: the
  activity mirror's hashed names are unchanged in the 0.2.1-alpha.2 stylesheet,
  the question card still carries `data-question-key`, builds its own
  `<header>`/`<footer>` and keeps flex option cells — and the layer marks the two
  text cells of an option (`data-dsh-arabic-bidi`, `dir="rtl"`,
  `unicode-bidi: isolate`) while leaving the option control and its number badge
  alone. The composer takeover still reports `dir="auto"` kept, our marker set and
  `direction: rtl`.

## 0.4.1

The composer's own paragraphs carry a direction the app wrote: Lexical puts
`dir="auto"` on every one of them, and `auto` means "browser, decide by the first
strong character". So a line that opened with a Latin token or a quotation —
`"npm install" ثم أعد التشغيل` — stayed left-to-right and left-aligned although the
sentence is Arabic, which is what the report showed and what the earlier
"quotation" fix could not reach: that one decided whole blocks, and the composer
keeps its own value that this layer had been told never to touch.

`auto` is not an authored direction, it is a delegation — and this layer exists to
decide better than the first strong character. Inside a `contenteditable` the
estimator now takes that decision over: the marker's `direction`/`unicode-bidi`
beat the attribute, which is only a presentational hint, and the app's own value
is left exactly where it was, so restoring the original or switching the layer off
gives the line back untouched. Nothing else changes: a paragraph that is Arabic
already was RTL, and an English paragraph in the same composer stays as it is.

Measured in a real browser against a running web session (Arabic UI): a line
typed as `"npm install" ثم أعد التشغيل بعد التثبيت` reports
`dir="auto"` (the app's, kept), our marker set, `direction: rtl`,
`unicode-bidi: isolate`, `text-align: start`.

## 0.4.0

Three cuts of thmanyah, and two reading rules that the bidi layer had backwards.

- **the interface wears three thmanyah cuts, each in the role it was drawn for.**
  Sans is the interface default (labels, buttons, chrome, small copy), Serif Text
  carries long-form reading (markdown paragraphs, list items, quotations) and Serif
  Display takes the headings. The roles are bound to `--dsw-font-family` — the one
  variable every typography token in the app's theme resolves through — plus one
  element rule each for the other two, so one declaration moves the whole
  interface whatever the language is; the app's own stack stays behind every family
  and the code family is untouched. The nine weights ship unmodified in `fonts/` —
  a subfolder of the repository, never its root, with both license texts — and the
  plugin **serves them over the app's own web server** (`/dsh-arabic/fonts/…`)
  instead of inlining base64: the Desktop shell loads its page from
  `http://127.0.0.1:<port>`, so one same-origin URL covers both shells and the page
  carries nine short `@font-face` rules. Point `DSH_ARABIC_FONTS` at a directory
  laid out the same way for another copy, or at an empty one to keep the app's own
  stack. See [fonts/README.md](fonts/README.md);
- **a Windows path is a code token even when a folder inside it is Arabic.** The
  separator class knew `/` but not `\`, and the RTL test ran before the code test, so
  `"C:\Users\…\الخطوط\thmanyahseriftext"` counted as Arabic prose: a block of
  such paths flipped to RTL and the bidi algorithm re-ordered each path's own Latin
  runs around that Arabic segment, which is what made a list of paths read
  backwards. Code now votes before prose and the backslash is a technical
  separator, so a block of paths stays LTR and each path reads in its own order; a
  mixed path inside Arabic prose is still a paragraph-level decision, and writing
  it between backticks isolates it left-to-right;
- **a double-quoted span counts as one unit.** `"git status"` is a phrase, a
  command, a title — one object inside the sentence — but the splitter counted its
  words, so `شغّل "git status"` stayed LTR: two Latin words against one Arabic
  word. The tokenizer now follows the quotation, the way it already follows a
  scoped package name: whitespace inside quotes does not split, and an unclosed
  quote — a streamed answer, mid-quotation — runs to the end of the text, which is
  the unit its closed form will produce, so nothing flickers when the closing mark
  lands. `شغّل git status` unquoted is unchanged, and still a documented limit;
- **the browser half stops pasting a second copy of the stylesheet** the host
  already injected as an index row (that row carries no id), which with the
  embedded faces would have been a third of a megabyte duplicated in every page.

Confirmed live in the Desktop app after a restart: the three cuts land on their
roles (sans for the interface, serif text for prose, serif display for headings)
and the quoted Windows path that used to read backwards reads in order.

Suites behind this release: 64 bidi + 32 locale + **45** golden direction + **29**
font checks (`npm test`), plus the completeness, consistency, doc-count,
bidi-family and card/shimmer pin gates in `npm run check`.

## 0.3.2

The question card the assistant asks with was the one content surface the layer
never reached: it stayed LTR while everything around it was Arabic. Confirmed live
in the Desktop app after a restart — the same question that read backwards in the
report now reads in order, with mixed punctuation and Latin tokens mid-sentence.

- **a blockified text cell now takes a direction of its own.** DSH draws each option
  as a flex `<button>` whose label and description are `<span>`s, and the walk
  treated every inline-by-default tag as part of the flow around it — landing on the
  button, which is a flex row that owns a control, and giving up. A flex item is a
  text block in its own right: each cell is marked, so `ادفع fix/rust-flake كما هو`
  reads in order instead of backwards, and the row keeps its number badge where the
  design put it. The probe reads a style only when the walk found nothing usable, so
  prose costs exactly what it did (`--bench 1000`: 2,031 → 1,031 style reads over
  2,000 elements, against 1,026 before the change);
- **a content card's own `<header>`/`<footer>` no longer read as shell chrome.** The
  question sits in the card's `<header>`, so the landmark-tag half of the chrome test
  was suppressing it — the question stayed left-aligned and its mixed runs stayed in
  LTR order. Roles still settle chrome first; the tags now yield inside a card whose
  frame carries `data-question-key`, the one app marker this layer reads. Every
  landmark outside the card — the session header, the sidebar, the settings panels —
  is unchanged (a shell `<header>` is asserted untouched in the suite);
- **a control is never given a direction of its own.** Exempting the card's
  `<footer>` exposed the next shape: its action buttons are blockified flex items
  carrying Arabic, so they became candidates — and a marked flex button reverses its
  icon and label, while a centred label jumps to an edge when the alignment is
  overridden. Buttons, selects and `role=button/radio/switch/…` now stop the walk for
  the text inside them but are never marked themselves. Measured on a regression board
  in Chromium: four text cells gained a direction and **no element moved**, including
  the composer's send button and the card's pager;
- `data/card-pins.json` + `scripts/check-card-pins.mjs <app.asar>` record what this
  was verified against in the shipped app (the marker, the card's landmark tags, and
  the flex row whose cells are spans) and fail, naming the difference, when a build
  moves any of them — a rename here is otherwise silent, which is how this shipped
  broken. `tests/verify-rtl.mjs` grows eight checks around the same shapes: 55 → 63.

## 0.3.1

The activity light was mirrored in the stylesheet and never in the browser.

- **the mirror reaches the DOM again.** The frontend build renames every CSS module
  class, so the app's `.sweep` ships as `_sweep_1rdzk_34`: the selectors added in
  0.2.7 matched nothing, and the light kept travelling left to right in Arabic. They
  now take the hashed stem (`[class*="_sweep_"]`) as well as the plain class, and
  `data/shimmer-pins.json` records the names this was verified against —
  `scripts/check-shimmer-pins.mjs <app.asar>` fails, naming the difference, when a
  build renames them, while `tests/verify-rtl.mjs` fails if the selector shape is
  dropped;
- **the locale gate has an owner.** `html:lang(ar)` depends on the app pointing
  `<html lang>` at the active locale — it does, and that is the right source. The
  browser half now also writes `data-dsh-arabic-locale` from the same snapshot and
  removes it on unload, so a change on that internal cannot kill the mirror silently;
- `docs/shimmer-compare.html` renders the class names the frontend ships. The old
  figure compared two mock cells, so it would have shown a mirror that did not exist;
  measured now: at a frozen instant the bright band covers 19–56% of the English line
  and 46–82% of the Arabic one;
- `prefers-reduced-motion` stays the app's: the mirror only renames an animation, so
  the app's `animation: none` still owns duration and delay, and a test now forbids
  this plugin from declaring timing of its own. Forced colours is handled neither
  here nor upstream — the Arabic layers behave exactly as the English ones;
- the live-status comment says the ellipsis keeps to the *logical* end (the right
  inside an LTR isolate), which is what the isolate actually does.

## 0.3.0

The performance pass, measured before it was written.

- **one walk per block**: `blockInfo()` answers both questions — the text to weigh
  and whether the block holds Arabic — where two functions walked every subtree
  twice;
- **pass-scoped caches** for the computed display and for the interactive-control
  query. They are created at the top of a pass and dropped at the end, so nothing
  can go stale when a class change turns a block into a flex row between passes;
- **inline-by-default tags are walked past without a style read**: a page of prose
  is mostly spans inside blocks, and each read is a reflow in a browser;
- `scan()` uses a `Set` instead of a linear `indexOf` over blocks;
- `LATIN_CHAR` uses `\p{Script=Latin}` instead of a hand-written range.

Measured with `node tests/verify-rtl.mjs --bench` over 2,000 elements: **style
reads 3,546 → 2,027** (−43%). Wall time on the offline shim is unchanged and that
is expected — the shim's style read costs nothing, which is exactly why the count,
not the shim's clock, is the number that matters.

## 0.2.9

- **what counts as a code token is narrower and now pinned**: a separator only
  makes a token technical when a word character sits on both sides of it, so a
  label such as `Note:` or `Error:` votes again instead of being swallowed and
  gluing the words after it. Five golden probes assert the mechanism directly
  (`Note:` → 1 Latin word, `src/index.ts` → 0);
- **one definition of a placeholder**: `scripts/lib/placeholders.mjs` replaces the
  three identical copies, and covers `%d`, `%@` and `%1$s` — forms the old pattern
  would have validated in one path and missed in another.

## 0.2.8

Robustness pass over the internals, plus one documentation guard.

- **Direction layer**
  - a mark is now withdrawn when a block stops qualifying, and marked ancestors
    are re-checked when a control mounts deeper than the row that owns it;
  - chrome surfaces (dialogs, menus, the shell landmarks) are never given a
    direction of their own, so the settings window keeps one alignment;
  - composer hysteresis: an RTL composer stays RTL until the Latin side is
    clearly ahead, instead of flickering on every keystroke;
  - only text-like fields take a direction — a checkbox, radio or hidden input is
    left alone.
- **Build and extraction**
  - the generated browser half escapes `<` (U+003C) and the JS line separators, so
    a future translation containing `</script>` cannot break the injection row;
  - upstream dictionaries are evaluated in an empty `vm` context instead of the
    extractor's own global object;
  - the term map matches whole Arabic words only, and its boundary class excludes
    Arabic punctuation (a comma after a term used to block the replacement).
- **Governance**
  - `scripts/check-docs.mjs` compares every count the documentation claims with
    what the suites print, and CI fails on a mismatch — the same number had drifted
    to 21, 34 and 41 in three files;
  - CI runs the consistency lint and the doc check, on Node 20/22/24;
  - the weekly upstream-sync branch name includes the run id, so two manual
    dispatches on one day cannot collide;
  - `npm run check` now runs the completeness gate, the lint, the doc check and
    every suite; `engines.node >= 20` is declared.

## 0.2.7

- the activity shimmer is **mirrored**, not reversed: both layers (the moving mask
  and its counter-moving highlight) get their own keyframes, so the light travels
  with the text instead of inverting into a shadow.

## 0.2.6

- Arabic wording for the live status: **التفكير العميق جارٍ منذ {duration} ···**;
- the activity animation runs right-to-left for Arabic (`html:lang(ar)`).

## 0.2.5

- the status wording stopped calquing the English shape. A live counter needs the
  present continuous, not the past tense a suggestion had proposed.

## 0.2.4

- text inside a chrome surface is never given a direction: one label centered, one
  right and one left was the reported symptom;
- the live status line is wrapped in an LTR isolate, so its ellipsis stays where
  English puts it. The spelling was chosen by rendering the candidates in both
  paragraph directions.

## 0.2.3

- a control mounting deeper than the block it belongs to now releases the mark on
  the block above it.

## 0.2.2

- a mark is withdrawn when a block stops being prose (the settings toggle case);
- `{duration}` is isolated so a live counter cannot re-sequence.

## 0.2.1

- **chrome is never flipped**: flex/grid containers and rows owning interactive
  controls are excluded, because flipping one reorders its children — the reported
  case moved the composer's send button.

## 0.2.0

- code-like tokens no longer vote, and bind the Latin words around them into one
  technical unit (`شغّل npx @deepseek-ai/dsh web` now reads as Arabic);
- hysteresis while streaming, `classify()`/`weigh()` exposed, and the 25-case
  golden matrix that pins the direction of real strings.

## 0.1.1

- direction by word dominance instead of the first strong character;
- a tie resolves to Arabic and a block with no Arabic word is released.

## 0.1.0

- first release: a full Arabic interface pack (3,228 strings, 59 namespaces)
  registered through the official locale service, an optional language entry, and
  a settings switch that turns the direction layer off and reverts completely.
