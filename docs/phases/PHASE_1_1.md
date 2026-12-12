# Phase 1.1 - Modular architecture restructuring

Approved on 2026-12-12 (Asia/Singapore). **Implementation and agent verification: complete. Owner manual acceptance and Phase 1.1 commit: pending.** Phase 2 is not approved. Stop at this gate.

## Verified checkpoint and preserved owner work

Phase 1 is complete at `7db30cbea8919cf2b818faee317533090bff9e7b`, parent `911a8bf8eb409ccd3adfd78fcb121ef91ec15957`. Its 55 intended paths and whitespace check were independently verified. No Phase 1.1 commit is claimed yet; the agent did not stage, commit, push, deploy or run remote migrations.

The owner's updated master prompt is retained and integrated into current architecture/phase guidance. Root AGENTS.md keeps its original Graphify section and adds repository instructions. Existing .codex skills/hooks stay in place, untouched and excluded from this checkpoint. No duplicate .agents tree or tool installation was created. The Python installer and stray filename beginning `tablish portfolio foundation` remain untouched and unstaged.

The original master prompt from this preflight is also preserved locally in ignored graphify-out/phase11-baseline/owner-master-plan.md. This is a local recovery aid, not a committed or remote backup.

## Objectives, architecture and impact

Relocated apps/web to frontend and apps/api to backend within the same root Git repository. Retained PERN, independent application manifests, one root lockfile and packages/shared for public-safe schemas. No dependency versions were upgraded.

- Frontend app/routes/layouts compose feature pages; feature-specific state/services stay with the feature. Shared UI/context/hooks do not depend on feature composition.
- The existing generic collection layout is shared; Projects and Blog supply their own existing text. Dashboard health rendering, lifecycle/retry and HTTP validation now have separate modules. Account is still an honest layout preview.
- Theme behavior, CSS, DOM styling, public addresses and the API liveness response remain compatible with Phase 1. The production build still excludes the unfinished admin preview.
- Backend configuration, the existing health route and generic not-found middleware have clear homes. A controller/repository for static liveness would add no useful behavior, so none was invented.
- Frontend tests moved with the frontend. API tests remain backend-only; shared tests remain beside contracts. Architecture checks reject cycles and forbidden runtime/composition imports.
- Both plans now record Phase 1.1 and the frontend/backend boundary for subsequent phases. Confirmed scope remains intact, including no resume, basic Blog/Education, MFA, protected media and private publishing semantics. README has current commands; its old instructions were retained in an explicitly historical setup document.

Affected shared functions are theme consumers, routing, UI imports and health consumers. Their contracts, styles and existing test assertions were preserved. No schema, authentication, RLS, storage, CRUD, publishing, inbox or deployment feature was implemented.

## Current tree

```text
Portfolio/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── app/
│   │   ├── components/ui/
│   │   ├── components/shared/
│   │   ├── contexts/
│   │   ├── features/
│   │   │   ├── auth/pages/
│   │   │   ├── blog/pages/
│   │   │   ├── dashboard/{components,hooks,pages,services}/
│   │   │   ├── portfolio/pages/
│   │   │   └── projects/pages/
│   │   ├── hooks/
│   │   ├── layouts/{admin,public}/
│   │   ├── routes/
│   │   ├── styles/
│   │   └── main.tsx
│   ├── tests/{e2e,helpers}/
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── vite.config.ts
├── backend/
│   ├── src/config/
│   ├── src/modules/health/
│   ├── src/middleware/
│   ├── src/app.ts
│   ├── src/index.ts
│   ├── tests/
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
├── packages/shared/
├── scripts/check-architecture.mjs
├── docs/
├── AGENTS.md
├── .graphifyignore
├── .gitignore
├── package.json
├── package-lock.json
├── PORTFOLIO_SYSTEM_PLAN.md
├── PORTFOLIO_MASTER_PHASE_PLAN.md
├── PROJECT_PROGRESS.md
└── README.md
```

Existing .codex resources remain at the root. Ignored builds/reports/graphs, installer and stray file are omitted from this logical tree. No source remains under apps/ or root tests/e2e/. Empty container directories are not tracked or used. backend/supabase and other feature directories are created only with their approved implementation.

## Baseline and regression verification

| Check | Before restructuring | After restructuring |
| --- | --- | --- |
| npm.cmd run check | PASS: lint, types, 31 unit/API tests, all builds | PASS: same checks plus architecture check |
| npm.cmd run test:e2e | PASS: 32 tests, 27.5 s, exit 0 | PASS: same 32 tests, 27.4 s, exit 0 |
| Frontend/API production builds | PASS in the cumulative build | PASS cumulatively and independently |
| Existing test assertions | Baseline six test files | Preserved; imports and production asset path updated only |
| Theme/CSS/contracts | Verified Phase 1 behavior | Existing stylesheet, initial-theme script and shared schema source unchanged |
| Independent tests | No separate root selectors | PASS: frontend 17, backend 6, shared 8; these total the same 31 tests |
| Architecture | Direct source scan: no cycles | PASS: 34 source/test files, 53 internal imports, no cycles/boundary violations |
| Owner acceptance/commit | Phase 1 confirmed and committed | PENDING for Phase 1.1 |
| Final file/document/secret review | Phase 1 checkpoint preserved | PASS: 67 current files, seven JSONs, package/lock maps, 36 local links/fences, six credential-pattern checks and 16 private/generated ignore probes; index empty |

Browser coverage includes desktop 1440x1000, tablet 820x1180, phone 390x844, both-theme axe A/AA checks, keyboard/focus/menu behavior, saved/device themes, denied storage, before-React initialization, reduced motion, real API retry, production deep links/admin module exclusion and responsive overflow. Automated accessibility checks are not complete certification.

Independent runtime verification:

- npm.cmd run dev:backend served the expected health JSON at port 4101 using a process-local API_PORT, with ports 4000 and 5173 closed.
- npm.cmd run dev:frontend served application HTML at 5173 with both API ports closed.
- npm.cmd run start:backend served the compiled API at port 4000.
- An additional Chromium check verified an unavailable API state, started only its own compiled backend, retried successfully and closed that backend.
- Five real screenshots were inspected: public and admin light/dark plus phone. Additional public/admin checks at 320/820/1440 px passed with no horizontal overflow. Artifacts are ignored under test-results/phase11-visual/.
- All owned development/test servers were stopped after verification.

No assertion, authentication requirement or application lint rule was bypassed. The first restricted baseline failed while scanning .codex skill references; the approved normal-process retry passed. Lint now excludes agent/tool/graph artifacts. Browser checks used the approved normal-process context, not an administrator requirement for the owner's terminal.

npm's first offline workspace refresh lacked a cached optional package. The approved registry retry used NODE_USE_SYSTEM_CA=1 and disabled install scripts. Resolved dependency versions did not change; npm removed an obsolete esbuild lock entry left after the previous helper removal. The final installation audit reported zero vulnerabilities.

Build sizes: JavaScript 338.43 kB / 106.07 kB gzip, CSS 19.11 kB / 4.98 kB gzip. These are build measurements, not field performance metrics. The stylesheet itself is unchanged; module organization and generated utility output can change bundle bytes.

## Graphify analysis and security

Graphify 0.9.129 was already installed; no reinstall, hook or MCP setup occurred. There was no existing graph. Initial commands:

```powershell
graphify extract . --code-only --no-cluster --max-workers 2
graphify cluster-only . --no-label --no-viz
```

Initial graph: 265 nodes. Queries identified shared UI importers, theme consumers, routes and shared health contracts before restructuring. The configuration changes caused the supported update command to rebuild code relationships automatically; no force/shrink bypass was used:

```powershell
graphify update . --no-cluster
graphify cluster-only . --no-label --no-viz
graphify importers frontend/src/components/ui/index.tsx
graphify query "useServiceHealth checkServiceHealth healthRouter ThemeProvider" --depth 1 --budget 900
```

Final structural graph is current for the code and has 306 nodes in 22 communities. Queries show the intended dashboard rendering -> hook -> request-service chain, shared theme consumers and backend health routing. The separate architecture check verifies directed imports/cycles directly.

Code-only extraction and deterministic no-label clustering use no external model and zero semantic-model tokens. No repository or graph was uploaded. Documentation was not semantically indexed, and AST extraction cannot model every callback/test symbol; Graphify is supplemental. .graphifyignore protects env files, keys, private exports, metadata/tool trees and generated artifacts; graphify-out is ignored by Git and is not part of the commit.

## Owner setup and exact run commands

**Mandatory external/manual configuration: none.** Dependencies and Graphify are installed, workspace links refreshed, and defaults require no .env file, provider account or key. Node 24.11.1/npm 11.6.2 are verified. No GitHub/Supabase/Render/Vercel account setting changed.

PowerShell:

```powershell
Set-Location -LiteralPath 'C:\Users\PersonalPC\Desktop\Portfolio'
npm.cmd run dev
```

Git Bash:

```bash
cd "/c/Users/PersonalPC/Desktop/Portfolio"
npm run dev
```

Open http://127.0.0.1:5173/ and http://127.0.0.1:5173/admin/dashboard. API health is http://127.0.0.1:4000/api/health. Keep the terminal open and stop owned servers with Ctrl+C.

For focused independent development, use npm.cmd run dev:frontend or npm.cmd run dev:backend from the root. Build with npm.cmd run build:frontend or npm.cmd run build:backend; each builds shared contracts first. Use npm.cmd run test:frontend, test:backend or test:shared for its own test project. Use the combined dev command when developing both apps.

Optional env customization is described step-by-step in [README](../../README.md): backend/.env contains API_PORT; frontend/.env contains the matching API_PROXY_TARGET. A root .env is no longer read. No actual env files were created or migrated. Never paste secrets in chat or put server credentials in VITE_ variables.

For a fresh dependency restore only, use the root lockfile with NODE_USE_SYSTEM_CA=1 and npm.cmd ci on this machine. Do not disable TLS verification. Existing dependencies need no reinstall to start the app.

No provider/DNS/deployment steps are applicable now. Future build outputs are frontend/dist and backend/dist; Render setup must retain the repository root as build context for shared contracts. The local backend still binds to loopback and the CMS is unfinished, so it is not ready for public hosting. Phase 9 supplies verified provider steps and production configuration. Phase 2 separately supplies beginner Supabase setup before any dependent implementation.

## Manual acceptance steps

1. Start npm.cmd run dev, open http://127.0.0.1:5173/ and browse Projects, Journal and a missing address. Expect the same empty/not-found states.
2. Choose Dark, navigate to the workspace, refresh and confirm persistence. Choose Light and System and verify their expected appearance/device behavior.
3. Use Tab/Shift+Tab and the skip link. On a narrow viewport, open navigation and press Escape; focus returns to its trigger.
4. Test 390, 820 and 1440 px views in both themes. Expect readable layouts, no horizontal overflow and working workspace navigation.
5. Enable reduced motion and confirm content remains visible and usable.
6. Open the local workspace and API health URL. Expect API reachable with both services running; unfinished modules remain explicitly labeled.
7. Stop combined dev. Start only npm.cmd run dev:frontend; expect the public website to work and the admin health card to show unavailable. Stop it. Start only npm.cmd run dev:backend; verify health independently, then stop it.
8. Run npm.cmd run build:frontend then npm.cmd run preview. Open http://127.0.0.1:4173/admin/dashboard; expect the public not-found page and no local-workspace link. Stop preview.
9. Stop all owned servers and optionally repeat the automated checks below. Review files and use the checkpoint guide. Report actual failures without secrets; stay in Phase 1.1.

```powershell
npm.cmd run check
$env:PLAYWRIGHT_BROWSERS_PATH = 'D:\PortfolioTools\playwright'
$env:CI = '1'
npm.cmd run test:e2e
```

Git Bash equivalent:

```bash
npm run check
CI=1 PLAYWRIGHT_BROWSERS_PATH='D:/PortfolioTools/playwright' npm run test:e2e
```

The headless browser cache is already installed on D:. See README only if restoring that missing cache. Test reports and graphs remain ignored.

## Exact file changes

37 existing files relocated, 16 new-to-Git files and 14 existing paths modified: **104 old/new path entries**, representing 67 logical changed-file operations. Git may display fewer entries when it recognizes renames. There are no functional removals; the 37 old paths are removed because their content moved/split into the listed destinations.

Moved (some also reorganized or rewired):

| Previous path | Current path |
| --- | --- |
| apps/api/package.json | backend/package.json |
| apps/api/src/app.test.ts | backend/tests/app.test.ts |
| apps/api/src/app.ts | backend/src/app.ts |
| apps/api/src/config.ts | backend/src/config/env.ts |
| apps/api/src/index.ts | backend/src/index.ts |
| apps/api/tsconfig.json | backend/tsconfig.json |
| apps/web/index.html | frontend/index.html |
| apps/web/package.json | frontend/package.json |
| apps/web/public/favicon.svg | frontend/public/favicon.svg |
| apps/web/public/theme-init.js | frontend/public/theme-init.js |
| apps/web/src/App.test.tsx | frontend/src/app/App.test.tsx |
| apps/web/src/App.tsx | frontend/src/app/App.tsx |
| apps/web/src/admin/AdminLayout.tsx | frontend/src/layouts/admin/AdminLayout.tsx |
| apps/web/src/admin/AdminPages.tsx | frontend/src/features/dashboard/pages/DashboardPage.tsx |
| apps/web/src/admin/AdminRoutes.tsx | frontend/src/routes/AdminRoutes.tsx |
| apps/web/src/admin/ServiceStatus.test.tsx | frontend/src/features/dashboard/components/ServiceStatus.test.tsx |
| apps/web/src/admin/ServiceStatus.tsx | frontend/src/features/dashboard/components/ServiceStatus.tsx |
| apps/web/src/admin/modules.ts | frontend/src/routes/adminModules.ts |
| apps/web/src/components/ErrorBoundary.tsx | frontend/src/components/shared/ErrorBoundary.tsx |
| apps/web/src/components/RouteEffects.tsx | frontend/src/routes/RouteEffects.tsx |
| apps/web/src/components/ui.tsx | frontend/src/components/ui/index.tsx |
| apps/web/src/layouts/PublicHeader.tsx | frontend/src/layouts/public/PublicHeader.tsx |
| apps/web/src/layouts/PublicLayout.tsx | frontend/src/layouts/public/PublicLayout.tsx |
| apps/web/src/main.tsx | frontend/src/main.tsx |
| apps/web/src/pages/CollectionPage.tsx | frontend/src/components/shared/CollectionPage.tsx |
| apps/web/src/pages/HomePage.tsx | frontend/src/features/portfolio/pages/HomePage.tsx |
| apps/web/src/pages/NotFoundPage.tsx | frontend/src/components/shared/NotFoundPage.tsx |
| apps/web/src/styles.css | frontend/src/styles/global.css |
| apps/web/src/test/media.ts | frontend/tests/helpers/media.ts |
| apps/web/src/test/setup.ts | frontend/tests/helpers/setup.ts |
| apps/web/src/theme/ThemeControl.tsx | frontend/src/components/shared/ThemeControl.tsx |
| apps/web/src/theme/ThemeProvider.test.tsx | frontend/src/contexts/ThemeProvider.test.tsx |
| apps/web/src/theme/ThemeProvider.tsx | frontend/src/contexts/ThemeProvider.tsx |
| apps/web/tsconfig.json | frontend/tsconfig.json |
| apps/web/vite.config.ts | frontend/vite.config.ts |
| tests/e2e/foundation.spec.ts | frontend/tests/e2e/foundation.spec.ts |
| tests/e2e/production.spec.ts | frontend/tests/e2e/production.spec.ts |

New-to-Git files (AGENTS.md was owner-provided; its original Graphify guidance is preserved):

- .graphifyignore
- AGENTS.md
- backend/.env.example
- backend/src/middleware/notFound.ts
- backend/src/modules/health/health.routes.ts
- docs/phases/PHASE_1_1.md
- docs/setup/PHASE_0_1_SETUP_HISTORY.md
- frontend/.env.example
- frontend/src/components/shared/ModulePreviewPage.tsx
- frontend/src/features/auth/pages/AccountPreviewPage.tsx
- frontend/src/features/blog/pages/BlogPage.tsx
- frontend/src/features/dashboard/hooks/useServiceHealth.ts
- frontend/src/features/dashboard/services/healthService.ts
- frontend/src/features/projects/pages/ProjectsPage.tsx
- frontend/src/hooks/usePageTitle.ts
- scripts/check-architecture.mjs

Modified paths:

- .env.example
- .gitignore
- PORTFOLIO_MASTER_PHASE_PLAN.md
- PORTFOLIO_SYSTEM_PLAN.md
- PROJECT_PROGRESS.md
- README.md
- docs/APPROVED_SYSTEM_PLAN.md
- docs/phases/PHASE_1.md
- eslint.config.js
- package-lock.json
- package.json
- playwright.config.ts
- tsconfig.tests.json
- vitest.config.ts

Purposes: frontend/ owns UI, navigation, themes, feature logic and browser tests; backend/ owns process configuration/routing/middleware and API tests; scripts/check-architecture.mjs enforces boundaries. Root manifests/configs connect those workspaces. Documentation records approved decisions, actual results and setup history. .graphifyignore and .gitignore protect private/generated files. packages/shared source is unchanged.

## Exact single-command checkpoint guide

The single git add below was validated with --dry-run against exactly the 104 reviewed old/new paths. The dry run staged nothing. Inspect new files in your editor as well as the diff. Commands work in Git Bash and PowerShell after navigating to the root.

Git Bash:

```bash
cd "/c/Users/PersonalPC/Desktop/Portfolio"
git status --short
git --no-pager diff --stat
git --no-pager diff --find-renames
git add -- .env.example .gitignore .graphifyignore AGENTS.md PORTFOLIO_SYSTEM_PLAN.md PORTFOLIO_MASTER_PHASE_PLAN.md PROJECT_PROGRESS.md README.md docs/APPROVED_SYSTEM_PLAN.md docs/phases/PHASE_1.md docs/phases/PHASE_1_1.md docs/setup/PHASE_0_1_SETUP_HISTORY.md eslint.config.js package.json package-lock.json playwright.config.ts tsconfig.tests.json vitest.config.ts scripts/check-architecture.mjs apps/api apps/web tests/e2e frontend backend
git --no-pager diff --cached --stat
git --no-pager diff --cached --no-renames --name-only
git --no-pager diff --cached --check
git --no-pager diff --cached --find-renames
```

PowerShell navigation equivalent: Set-Location -LiteralPath 'C:\Users\PersonalPC\Desktop\Portfolio'. All remaining Git commands are identical.

The no-renames staged list should contain exactly the 104 manifest paths represented by the three lists above. With rename detection, paths may be paired rather than counted separately. Expect no .codex files, installer, stray filename, graph output, node_modules, build output or real env values. Stop if unexpected files appear.

The whitespace check should print no errors. Existing LF/CRLF conversion warnings are informational and distinct from whitespace errors. --no-pager prevents the viewer from consuming subsequent commands; the full diff may be long. If you choose git diff without --no-pager, press q before typing your next command.

After successful checks, manual acceptance and staged review, commit:

```bash
git commit -m "refactor: separate frontend and backend into modular architecture"
git status --short
git log -2 --oneline
```

Expect the new phase commit above 7db30cb. The preserved .codex directory, installer and stray file may remain untracked; they are not included. Send the real hash and acceptance results for verification. The next reviewed progress update records that hash; do not amend a commit to contain its own hash.

Optional push only after checking any existing auto-deploy connection:

```bash
git push -u origin main
```

Current remote authentication/live tip is unverified; the local origin/main reference is 911a8bf. If a 403 or non-fast-forward rejection occurs, stop and report it without secrets; no force push. Historical account-specific guidance is in the archived setup record. A push can trigger a previously connected host.

## Known limits, risks and recovery

- No actual authentication/MFA, private-data authorization, database, storage, content CRUD/publishing or contact submission exists yet. Production excludes the unfinished admin preview; no real data is exposed by that preview.
- Tests use Chromium plus emulated widths. Firefox/WebKit, physical-device release testing and full accessibility review remain later QA work. Nothing was deployed.
- C: space was limited during browser setup; the browser cache uses D:. The unrelated installer/stray file were not executed, moved, deleted or staged.
- npm ls --depth=0 exits 0 but reports five physical installation leftovers/optional helpers as extraneous: @emnapi/core, @emnapi/wasi-threads, @napi-rs/wasm-runtime, @tybys/wasm-util and @esbuild/win32-x64. Actual workspace/native bindings resolve and all checks pass; lockfile versions are preserved. No forced cleanup or dependency replacement was used for these informational labels. A future fresh npm ci uses the tracked lockfile.
- Private/generated paths remain ignored, but .gitignore cannot remove secrets already committed or protect explicitly force-added files. Review staged content independently of whitespace checks.
- No DB/provider rollback is needed. Before any requested code rollback, stop owned processes, preserve env files/unrelated files, and save the owner's original master prompt plus AGENTS.md/.codex resources. A blind revert could remove owner-provided instructions newly adopted in this checkpoint.
- Before the Phase 1.1 commit, review its exact manifest against 7db30cb and restore/reverse only approved changes with a preservation plan. After a real checkpoint exists, inspect its verified hash/dependencies before choosing a reviewed git revert. No destructive reset/clean/delete/history rewrite or automatic rollback is authorized.

## Progress and next phase

[PROJECT_PROGRESS.md](../../PROJECT_PROGRESS.md) records the actual results, baseline checkpoint, uncommitted phase, Graphify status and exact next action. Phase 1.1 implementation/agent checks are done; owner acceptance and commit remain pending.

Next is **Phase 2: database, authentication, authorization and storage**. It depends on this owner gate, a verified Phase 1.1 checkpoint and separate explicit approval. Future migrations/policies/configuration belong in backend/supabase and auth logic in the appropriate feature modules. No Supabase setup, remote migration or deployment is authorized by this handoff. Stop here.
