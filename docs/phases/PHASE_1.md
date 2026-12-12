# Phase 1 - Foundation, layout, routing and theme

Historical checkpoint record: Phase 1 is complete at `7db30cbea8919cf2b818faee317533090bff9e7b`. Its original paths, pending-gate text and staging blocks below describe the record prepared before that commit; do not rerun them after restructuring. Current paths, commands and the next owner gate are in [Phase 1.1](PHASE_1_1.md) and [project progress](../../PROJECT_PROGRESS.md).

## Approval and boundary

The owner explicitly approved Phase 1 with "proceed 2 phase 1" on 2026-12-11 (Asia/Singapore). Phase 0 checkpoint `911a8bf8eb409ccd3adfd78fcb121ef91ec15957` is verified. Work stops at the Phase 1 gate; Phase 2 is not approved.

In scope: npm workspaces; React/Vite/TypeScript/Tailwind and Express foundation; shared contracts/primitives; public routes and honest empty states; local-only admin layout previews; responsive navigation; persistent system/light/dark themes; local API liveness; environment examples; lint/typecheck/build/unit/API/browser tests; owner setup and checkpoint instructions.

Out of scope: real authentication, credentials, Supabase resources/SDK, SQL/storage policies, content CRUD, project publishing, populated personal content, contact submission, production deployment and pushes. Admin previews must be excluded from production builds and never represented as authenticated functionality.

## Pre-change baseline

- Existing root: `C:\Users\PersonalPC\Desktop\Portfolio`, branch `main`, HEAD `911a8bf`.
- Existing uncommitted README/progress updates are the agent's Phase 0 follow-up notes; preserve and carry them into this reviewed checkpoint. Nothing staged; no unrelated changes found.
- `git diff --check`: PASS. Both original plan SHA-256 values match Phase 0. Git ignores local environment files and tracks examples/migrations/lockfile as intended.
- Application baseline lint/build/typecheck/tests: NOT RUN because no manifest, source or test harness existed.
- Installed Node `24.11.1`, npm `11.6.2`, Git `2.51.2.windows.1`.
- GitHub optional push remains unverified after the earlier account-related 403; it does not block local implementation.

## Dependency checks

Official Vite/Tailwind/Vitest/Playwright documentation and npm metadata were consulted. Vite `8.3.4`, Vitest `5.0.5`, React plugin `6.1.2`, React `19.3.1`, TypeScript `6.0.3`, Express `5.3.0`, Helmet `9.0.0` and the selected tooling support the installed Node version.

Happy DOM `21.0.4` is the DOM unit-test environment; current jsdom `30.1.3` requires a newer Node patch. Real-browser behavior will be verified independently with Playwright. Registry requests initially stalled in the sandbox and some failed certificate validation. Escalated checks with `NODE_USE_SYSTEM_CA=1` succeeded using Windows' trusted roots; TLS validation remains enabled. No global npm security settings or trust stores were changed.

Dependencies are pinned in manifests/lockfile. Install only current-phase packages; rich-text editing and Supabase integration belong to later phases. No real provider credentials are required for Phase 1.

## Planned file boundary

- Root package/lockfile, TypeScript/ESLint/Vitest/Playwright configuration, `.npmrc`, `.editorconfig`, `.env.example`.
- `apps/web`: layouts, routing, theme, navigation, shared UI, public shells, local admin preview, assets and UI tests.
- `apps/api`: local liveness server, environment validation and API tests.
- `packages/shared`: theme/health schemas and contract tests.
- `tests/e2e`: browser acceptance/regression tests.
- README, progress and this phase guide; approval metadata in the approved specification if needed. Preserve both original governing plans.

## Acceptance criteria

1. Locked dependencies install; local UI/API start without provider setup; health endpoint reports process liveness only.
2. Build, lint, typecheck and focused unit/API/browser checks pass.
3. Public home/projects/blog/not-found and direct navigation work; missing data uses honest empty states.
4. Device default and explicit light/dark choices initialize before first paint, persist across refresh/routes and are shared with local admin pages. Handle denied storage and reduced motion.
5. Phone/tablet/desktop navigation and layout, keyboard focus and accessible theme controls work.
6. Admin is a clearly labeled development-only preview with no data/auth claims; production build exposes no preview route or preview chunk.
7. Phase 0 originals/history/ignore rules remain intact; no secrets, remote migrations, commits, pushes or deployment.

## Current execution state

Implementation and agent verification are complete. All 31 unit/API tests and 32 browser checks pass. The fixed watch workflow, dependency audit, visual review and production admin exclusion are verified. The phase gate remains IN PROGRESS pending the owner's manual acceptance and commit; Phase 2 is not approved.

## Verified implementation and current gate

**Implementation/checks: complete. Owner acceptance and Phase 1 commit: pending.** Phase 2 remains unapproved. No commit, push, deployment, database resource or remote migration was performed by the agent.

Public home, projects, journal and not-found routes are working layouts with honest empty states. Shared theme controls, device default, persistence, before-React initialization, keyboard focus, mobile navigation and reduced motion work. The local workspace has responsive navigation, module previews and a real API liveness/retry card. It contains no private data or editing/authentication claims. The production build excludes the admin preview route and JavaScript module.

The API development helper was replaced after direct startup showed it did not start the service reliably here. Development now prebuilds shared/API output, then runs TypeScript watch, native Node watch and Vite together. Browser readiness checks the proxied health endpoint, so the suite cannot begin with an unavailable API. The tsx dependency was removed; public routes and the API contract are unchanged.

The final navigation review also corrected hash/section links so they do not announce themselves as separate current pages; a regression test covers this.

## Verification results

| Check | Result |
| --- | --- |
| `npm.cmd run check` | PASS: lint with zero warnings; all workspace/test/config type checks; 31 tests in five files; shared/API/web production builds |
| `PLAYWRIGHT_BROWSERS_PATH` set to the D: cache, `npm.cmd run test:e2e` | PASS: 32 tests, zero failures/skips, clean exit 0; final run 27.6 s |
| Browser matrix | Desktop 1440x1000, tablet 820x1180, phone 390x844, and production preview |
| Both-theme accessibility | Automated axe WCAG A/AA checks on public home and local admin for all three viewport profiles; PASS |
| Keyboard and state | Skip link, route focus, mobile Escape/focus return, theme persistence/device changes, denied storage and reduced motion; PASS |
| Integration/release boundary | Real API failure/retry, direct deep links, no horizontal overflow, before-React theme, production admin-route/module exclusion; PASS |
| Dependency audit after final dependency change | Zero reported vulnerabilities; two initial moderate linter findings were fixed with ESLint 10.16.0 |
| Phase 0 regression | Original plan hashes/history, env-ignore rules and intended file boundary preserved; final review recorded in progress |
| Final file/document review | PASS: 55 intended paths match staging commands; 18 local links, balanced fences, ten JSON files and package/lock maps checked; no trailing whitespace or six credential-pattern matches; 11 private/generated ignore probes pass; index empty |
| Visual review | Public light/dark, local admin light/dark and phone screenshots inspected; 320 px public/admin overflow checks passed |
| Database/auth/storage security | NOT RUN / future Phase 2; no such functionality is claimed |

The first browser attempts found a genuine startup-tool issue and a sandbox cleanup limitation. They were not treated as passes. The final full run used the fixed development workflow outside the restricted tool sandbox, with every assertion retained. Browser testing on a normal owner terminal does not require running the terminal as administrator.

Build measurements for the final source: JavaScript 338.19 kB (106.08 kB gzip), CSS 19.08 kB (4.97 kB gzip). These are bundle sizes, not field Core Web Vitals.

Visual artifacts are generated/ignored under `test-results/visual-review/`: `home-light.png`, `home-dark.png`, `admin-light.png`, `admin-dark.png`, `home-phone.png`. They are local review aids, not committed personal portfolio media.

## Owner actions and manual acceptance

Dependencies and the D: headless browser cache are already installed. No provider accounts, API keys or Supabase setup are required. Start the app in PowerShell:

```powershell
Set-Location -LiteralPath 'C:\Users\PersonalPC\Desktop\Portfolio'
npm.cmd run dev
```

Open `http://127.0.0.1:5173/`, then `/projects`, `/blog` and `/admin/dashboard`. The health URL is `http://127.0.0.1:4000/api/health`. Keep the terminal open; Ctrl+C stops the services you started. They are bound to loopback; physical LAN-device access is not enabled.

1. Confirm honest empty states and the explicit local-preview notice; no real save/login controls should be presented.
2. Select Light/Dark/System, navigate between public/admin routes, refresh and confirm persistence/device behavior.
3. Use Tab/Shift+Tab/Enter, the skip link, and mobile menu Escape. Verify visible focus and usable navigation.
4. Inspect 390 px, 820 px and 1440 px responsive views. Confirm no horizontal scrolling and a usable workspace section selector.
5. Enable reduced motion and verify content/navigation remain usable.
6. Open a missing project address and refresh to verify the not-found state.
7. Confirm the workspace card says **API reachable** with both services running; it describes process liveness only.
8. Run `npm.cmd run build`, then `npm.cmd run preview`; open `http://127.0.0.1:4173/admin/dashboard` and confirm the unfinished workspace is unavailable there. Stop preview with Ctrl+C.
9. Review the files and create the checkpoint below. Report any error while staying in Phase 1.

To repeat automated checks in PowerShell:

```powershell
npm.cmd run check
$env:PLAYWRIGHT_BROWSERS_PATH = 'D:\PortfolioTools\playwright'
npm.cmd run test:e2e
```

Git Bash:

```bash
npm run check
PLAYWRIGHT_BROWSERS_PATH='D:/PortfolioTools/playwright' npm run test:e2e
```

If dependencies must be recreated, use `npm ci` with `NODE_USE_SYSTEM_CA=1` on this machine. If the browser cache is missing, restore it with the exact commands in README. TLS verification remains enabled. C: had insufficient space for a full browser download, so the approved headless-shell cache is on D:. No personal files were removed.

## Exact change manifest

55 intended files: three tracked documentation files modified and 52 new configuration/source/test files. The earlier README/progress follow-up notes are included intentionally.

Modified: `README.md`, `PROJECT_PROGRESS.md`, `docs/APPROVED_SYSTEM_PLAN.md` (authorization metadata; product requirements preserved). Both original governing plans remain unchanged.

Complete intended list:

```text
.editorconfig
.env.example
.npmrc
apps/api/package.json
apps/api/src/app.test.ts
apps/api/src/app.ts
apps/api/src/config.ts
apps/api/src/index.ts
apps/api/tsconfig.json
apps/web/index.html
apps/web/package.json
apps/web/public/favicon.svg
apps/web/public/theme-init.js
apps/web/src/admin/AdminLayout.tsx
apps/web/src/admin/AdminPages.tsx
apps/web/src/admin/AdminRoutes.tsx
apps/web/src/admin/modules.ts
apps/web/src/admin/ServiceStatus.test.tsx
apps/web/src/admin/ServiceStatus.tsx
apps/web/src/App.test.tsx
apps/web/src/App.tsx
apps/web/src/components/ErrorBoundary.tsx
apps/web/src/components/RouteEffects.tsx
apps/web/src/components/ui.tsx
apps/web/src/layouts/PublicHeader.tsx
apps/web/src/layouts/PublicLayout.tsx
apps/web/src/main.tsx
apps/web/src/pages/CollectionPage.tsx
apps/web/src/pages/HomePage.tsx
apps/web/src/pages/NotFoundPage.tsx
apps/web/src/styles.css
apps/web/src/test/media.ts
apps/web/src/test/setup.ts
apps/web/src/theme/ThemeControl.tsx
apps/web/src/theme/ThemeProvider.test.tsx
apps/web/src/theme/ThemeProvider.tsx
apps/web/tsconfig.json
apps/web/vite.config.ts
docs/APPROVED_SYSTEM_PLAN.md
docs/phases/PHASE_1.md
eslint.config.js
package.json
package-lock.json
packages/shared/package.json
packages/shared/src/index.test.ts
packages/shared/src/index.ts
packages/shared/tsconfig.json
playwright.config.ts
PROJECT_PROGRESS.md
README.md
tests/e2e/foundation.spec.ts
tests/e2e/production.spec.ts
tsconfig.base.json
tsconfig.tests.json
vitest.config.ts
```

An unrelated untracked `python-3.13.17-amd64.exe` appeared in the root during development. It is not required by this project, was not executed/moved/deleted, and is excluded from these commands. Never use `git add .` or `git add -A` for this checkpoint. Generated `dist`, dependencies, traces/reports and local env files remain ignored.

## Exact owner checkpoint commands

The commands below work in Git Bash or PowerShell once you are in the root. For Git Bash first use `cd "/c/Users/PersonalPC/Desktop/Portfolio"`; for PowerShell use `Set-Location -LiteralPath 'C:\Users\PersonalPC\Desktop\Portfolio'`.

Review the new files in your editor as well as the tracked diff. Then stage the explicit list:

```bash
git status --short
git diff --stat
git diff
git ls-files --others --exclude-standard
git add -- ".editorconfig" ".env.example" ".npmrc" "apps/api/package.json" "apps/api/src/app.test.ts" "apps/api/src/app.ts" "apps/api/src/config.ts" "apps/api/src/index.ts" "apps/api/tsconfig.json" "apps/web/index.html" "apps/web/package.json" "apps/web/public/favicon.svg" "apps/web/public/theme-init.js" "apps/web/src/admin/AdminLayout.tsx" "apps/web/src/admin/AdminPages.tsx" "apps/web/src/admin/AdminRoutes.tsx" "apps/web/src/admin/modules.ts" "apps/web/src/admin/ServiceStatus.test.tsx" "apps/web/src/admin/ServiceStatus.tsx" "apps/web/src/App.test.tsx" "apps/web/src/App.tsx" "apps/web/src/components/ErrorBoundary.tsx" "apps/web/src/components/RouteEffects.tsx" "apps/web/src/components/ui.tsx" "apps/web/src/layouts/PublicHeader.tsx" "apps/web/src/layouts/PublicLayout.tsx" "apps/web/src/main.tsx" "apps/web/src/pages/CollectionPage.tsx" "apps/web/src/pages/HomePage.tsx" "apps/web/src/pages/NotFoundPage.tsx" "apps/web/src/styles.css" "apps/web/src/test/media.ts" "apps/web/src/test/setup.ts" "apps/web/src/theme/ThemeControl.tsx" "apps/web/src/theme/ThemeProvider.test.tsx" "apps/web/src/theme/ThemeProvider.tsx" "apps/web/tsconfig.json" "apps/web/vite.config.ts" "docs/APPROVED_SYSTEM_PLAN.md" "docs/phases/PHASE_1.md" "eslint.config.js" "package.json" "package-lock.json" "packages/shared/package.json" "packages/shared/src/index.test.ts" "packages/shared/src/index.ts" "packages/shared/tsconfig.json" "playwright.config.ts" "PROJECT_PROGRESS.md" "README.md" "tests/e2e/foundation.spec.ts" "tests/e2e/production.spec.ts" "tsconfig.base.json" "tsconfig.tests.json" "vitest.config.ts"
git diff --cached --name-only
git diff --cached --stat
git diff --cached
git diff --cached --check
```

Expect exactly the 55 manifest paths, with no installer, dependencies, build output, env values or unrelated files. The Phase 1 whitespace check should print nothing and exit 0: the original plans are unchanged, so their already accepted Phase 0 Markdown findings should not reappear in this diff. LF/CRLF conversion notices may still appear under the existing Git for Windows configuration; they are separate from a failed whitespace check. Press Q to leave a paged diff. Review for secrets independently of whitespace checking.

Only after manual acceptance, successful checks and staged review, commit:

```bash
git commit -m "feat: establish portfolio foundation and theme system"
git status --short
git log -2 --oneline
```

Expect the new commit above `911a8bf`; the unrelated installer may remain untracked. No Phase 1 commit hash is claimed yet. Send the actual hash and acceptance results for verification. The progress log will record that verified hash in the next reviewed update; do not amend a commit to contain its own hash.

Optional remote backup after checking existing deployment connections and completing the account-specific login if needed:

```bash
git push -u origin main
```

A push may trigger an already connected hosting deployment. The agent has not pushed or deployed. If authentication or non-fast-forward rejection occurs, stop and report it; no force push.

## Limitations, rollback and next phase

- Public personal/project/article data is intentionally empty; CMS binding belongs to later approved phases.
- Admin is a development-only layout preview, not a secured dashboard. No SQL, authentication/MFA, RLS, uploads, CRUD, publishing or contact submission exists yet.
- Headless Chromium emulates the tested viewports. Firefox, WebKit and physical-device release testing remain later QA work; automated axe checks are not a claim of complete accessibility certification.
- Production has a static SPA fallback and remains noindex during foundation work; release SEO/rendering work is later. Nothing is deployed.
- C: space remains limited. The test browser cache lives on D:. The unrelated installer is not part of this phase.
- Optional GitHub push success remains unverified after the earlier wrong-account 403. Local development/checkpointing works independently.
- `npm ls --depth=0` exits 0 but labels four transitive WASM helpers extraneous. The helpers have lockfile entries, actual Windows-native bundler/style bindings resolve, dependency maps match and all checks pass. These informational installation labels were left unchanged; details are in progress.
- No database, storage or provider rollback is needed. Before any requested code rollback, stop the owned dev server, preserve owner/unrelated files, and review this manifest against `911a8bf`. After a real Phase 1 commit exists, choose a reviewed revert using its verified hash. Do not run destructive reset/clean/delete or remove the original governing plans.

Next is **Phase 2: database, authentication, authorization and storage**. It depends on owner acceptance of Phase 1, a verified owner checkpoint and separate explicit approval. Provide its beginner setup guide before depending on external/manual configuration; remote migrations and deployments retain their separate authorization gates. Stop here until the owner completes the current gate.
