# My-Portfolio

A professional monochrome portfolio and owner CMS using PERN, TypeScript, Supabase and Render.

Phase 1 is complete at `7db30cb`. Phase 1.1 restructuring is implemented and cumulative checks pass: lint, types, architecture checks, 31 unit/API tests and 32 browser tests. Independent builds/tests/run commands and visual review also pass; owner manual acceptance and the Phase 1.1 commit are pending. Phase 2 is not approved.

The current application has honest empty public layouts and a development-only admin preview. Database, real authentication/MFA, editing, publishing, uploads and contact submission are future phases. No personal claims or project records are fabricated.

## Run locally

Node 24.x and npm 11.x are required. Verified here: Node 24.11.1 and npm 11.6.2. Dependencies are already installed and workspace links have been refreshed after the moves. No provider account, key or env file is required.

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

Keep the terminal open, then open:

- Public app: http://127.0.0.1:5173/
- Projects: http://127.0.0.1:5173/projects
- Journal: http://127.0.0.1:5173/blog
- Local workspace: http://127.0.0.1:5173/admin/dashboard
- API liveness: http://127.0.0.1:4000/api/health

The workspace must show its local-preview notice. It has no real sign-in or save controls. The health card checks process liveness only. Stop owned services with Ctrl+C. Servers bind to loopback; physical LAN-device access is not enabled.

If a port is occupied, stop your own earlier instance or report the conflict. Do not terminate another application's process. Stop dev/preview servers before running the clean browser suite.

## Structure and boundaries

```text
frontend/
  public/                 Favicon and before-paint theme script
  src/
    app/                  Application composition and integration tests
    components/ui/        Shared UI primitives
    components/shared/    Reusable rendering and theme controls
    contexts/             Persistent theme state
    features/             Portfolio, projects, blog, dashboard and account preview
    hooks/                Shared page-title behavior
    layouts/              Public and local admin layouts
    routes/               Routing, navigation metadata and focus effects
    styles/               Existing monochrome design tokens and styles
    main.tsx              Browser entry point
  tests/                  Browser tests and unit-test helpers
backend/
  src/config/             Backend-only environment loading
  src/modules/health/     Existing liveness route
  src/middleware/         Generic not-found response
  src/app.ts              Express composition and headers
  src/index.ts            Local process lifecycle
  tests/                  API integration tests
packages/shared/          Pure public-safe schemas/contracts and tests
scripts/                  Architecture checks
docs/                     Approved specification, phase and setup records
```

One Git repository and lockfile live at the root. Each application declares its own dependencies. Shared contracts import neither app; frontend and backend never import each other. Feature modules use shared components/hooks/services and do not depend on app/routes/layout composition. Tests enforce these boundaries and import-cycle checks.

Future Supabase migrations/policies/configuration belong in backend/supabase during approved Phase 2. Add other content feature modules when implemented, without empty scaffolding. Existing .codex skills/hooks are preserved in place; no duplicate .agents installation is needed.

## Independent workflows

Run these commands from the repository root. In PowerShell use npm.cmd in place of npm if execution policy blocks npm.ps1.

| Purpose | Command |
| --- | --- |
| Develop both applications | `npm run dev` |
| Develop frontend only | `npm run dev:frontend` |
| Develop backend only | `npm run dev:backend` |
| Build frontend and shared contracts | `npm run build:frontend` |
| Build backend and shared contracts | `npm run build:backend` |
| Start compiled local backend | `npm run start:backend` |
| Test frontend only | `npm run test:frontend` |
| Test backend only | `npm run test:backend` |
| Test shared contracts only | `npm run test:shared` |
| Check all code, contracts and builds | `npm run check` |
| Preview built frontend | `npm run preview` |

Use the combined dev command when working on both apps. Independent dev commands include the shared-contract watcher for focused development. Frontend-only operation renders the app while the workspace correctly reports an unavailable API until a backend is running.

## Optional local environment customization

Defaults need no configuration. A root .env is no longer read; the root .env.example points to each application's example.

Only when changing ports:

1. In VS Code's Explorer, open backend/.env if it exists; otherwise right-click backend, choose New File and name it .env.
2. Copy the non-secret settings from backend/.env.example. Set API_PORT to your chosen unused port, for example 4001.
3. Open or create frontend/.env the same way. Copy frontend/.env.example and set API_PROXY_TARGET=http://127.0.0.1:4001 to match.
4. Stop your dev terminal with Ctrl+C, then run npm.cmd run dev again. Open http://127.0.0.1:4001/api/health and http://127.0.0.1:5173/api/health; both should return the liveness JSON.
5. Keep existing env files private. Do not overwrite other values or put privileged credentials in frontend/VITE_ variables. Supabase settings will be introduced with its approved setup guide.

## Dependency restore and browser tests

A new checkout uses the root lockfile. Installation has already completed here; do not reinstall just to start the app. On this Windows machine, registry trust uses Windows' certificate store:

```powershell
$env:NODE_USE_SYSTEM_CA = '1'
npm.cmd ci
```

Git Bash equivalent: `NODE_USE_SYSTEM_CA=1 npm ci`. TLS verification stays enabled; no global trust setting is changed.

Run cumulative checks and the browser suite after stopping owned servers:

```powershell
npm.cmd run check
$env:PLAYWRIGHT_BROWSERS_PATH = 'D:\PortfolioTools\playwright'
$env:CI = '1'
npm.cmd run test:e2e
```

Git Bash:

```bash
npm run check
CI=1 PLAYWRIGHT_BROWSERS_PATH='D:/PortfolioTools/playwright' npm run test:e2e
```

Chromium headless shell is already installed in the approved D: cache. C: had insufficient space for a full browser download. If that cache is missing, restore only the existing tool's headless browser:

```powershell
$env:NODE_USE_SYSTEM_CA = '1'
$env:PLAYWRIGHT_BROWSERS_PATH = 'D:\PortfolioTools\playwright'
npx.cmd --no-install playwright install chromium --only-shell
```

No administrator terminal is needed for normal owner testing. The agent's restricted sandbox required approved normal-process browser runs. Reports/screenshots/traces, dependencies and builds remain ignored.

## Graphify workflow

Graphify 0.9.129 is installed locally as a development tool, outside application dependencies. Existing root AGENTS.md instructions apply. Initial analysis used:

```powershell
graphify extract . --code-only --no-cluster --max-workers 2
graphify cluster-only . --no-label --no-viz
```

After relevant code changes, use `graphify update . --no-cluster`, then `graphify cluster-only . --no-label --no-viz` to refresh local structural analysis. Query only relevant modules. These commands use local AST extraction and deterministic clustering; semantic model services are not enabled. Do not install another integration, enable external models or upload the repository/graph without approval.

.graphifyignore excludes agent/tool directories, credentials, actual env files, private exports, generated output and graph artifacts. graphify-out is ignored by Git. AST extraction does not model every callback/test symbol and does not index requirements; verify findings against source and actual tests.

## Manual acceptance and checkpoint

1. Start the app and browse Home, Projects, Journal and a missing address.
2. Select Light, Dark and System; navigate to the workspace and refresh. Confirm persistence and device-default behavior.
3. Use Tab/Shift+Tab, the skip link and mobile-menu Escape; verify visible focus.
4. Check phone 390 px, tablet 820 px and desktop 1440 px layouts in both themes; verify no horizontal overflow.
5. Enable reduced motion and confirm content/navigation remain usable.
6. Confirm the workspace reports API reachable with both services running, and clearly labels unfinished modules.
7. Build and preview at http://127.0.0.1:4173/. The production /admin/dashboard path must show the public not-found state; no local-workspace link should appear.
8. Review the [Phase 1.1 file manifest and exact single-command staging guide](docs/phases/PHASE_1_1.md), commit the accepted phase, and report the real hash/status.

Do not use git add . or stage the installer, stray file, .codex tooling, actual env files or graph output. Optional pushes may trigger an existing hosting connection. The agent has not committed or pushed.

## Hosting and next phase

No GitHub, Supabase, Render or Vercel account changes are required for Phase 1.1. The inspected local origin/main reference is 911a8bf; Phase 1 is one local commit ahead. Current remote access/deployment connections have not been reverified.

Separate local build outputs are frontend/dist and backend/dist. Future Render setup must build from the repository root so packages/shared is available. This foundation's backend still binds to loopback and its admin preview is excluded from production; do not deploy it as a finished CMS. Phase 9 will verify the actual provider settings, public binding, routing, environment, security and costs before deployment. Vercel is not an added requirement.

Phase 2 follows owner acceptance and a verified Phase 1.1 checkpoint plus separate explicit approval. It will establish backend/supabase migrations, owner authentication/MFA, authorization and protected storage. No migrations or provider configuration have been created/applied yet.

## Governing records and history

- [Master execution guide](PORTFOLIO_MASTER_PHASE_PLAN.md)
- [System requirements and architecture amendment](PORTFOLIO_SYSTEM_PLAN.md)
- [Approved product specification](docs/APPROVED_SYSTEM_PLAN.md)
- [Progress, tests and exact next action](PROJECT_PROGRESS.md)
- [Phase 1 checkpoint record](docs/phases/PHASE_1.md)
- [Phase 1.1 execution/acceptance guide](docs/phases/PHASE_1_1.md)
- [Archived Phase 0/1 setup and Git authentication record](docs/setup/PHASE_0_1_SETUP_HISTORY.md)

The historical setup record is retained for context. Do not repeat its completed Git initialization, history adoption or old staging recipes.
