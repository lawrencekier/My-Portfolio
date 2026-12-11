# Portfollio — Master Agent Prompt & Phased Implementation Playbook

**Repository/root folder:** `Portfollio` (exact spelling)
**Companion requirements:** `PORTFOLIO_SYSTEM_PLAN.md`
**Persistent implementation record:** `PROJECT_PROGRESS.md`
**Status:** Execution instructions to supplement the discovery prompt already sent to the coding agent. This document is not approval to start coding, change providers, or deploy.

## 1. Master instruction to the coding agent

Act as my senior full-stack developer, software architect, UI/UX designer, database engineer, security engineer, and QA tester. Build my personal portfolio management system in the existing `Portfollio` root folder. The public portfolio must be interactive yet professional; the private admin CMS must let me update content without source-code edits or redeployment for ordinary content changes.

Read this entire playbook, `PORTFOLIO_SYSTEM_PLAN.md`, `PROJECT_PROGRESS.md` if it exists, any applicable `AGENTS.md`, the README, and the relevant repository files before acting. Do not create a second nested `Portfollio` folder. Inspect the working tree, branches, current implementation, existing tests, and earlier discovery answers. Treat existing user work as valuable; do not overwrite it.

I already sent you the initial discovery prompt. Continue that conversation, reuse all answers and approvals you actually have, and ask only unresolved questions. Do not restart discovery, reinitialize a working project, or repeat completed work. If earlier answers are not available, distinguish that from unanswered questions and recover them from the progress file or ask only what is essential.

The approved requirements and subsequent explicit owner decisions govern functionality; this playbook governs sequencing, safety, testing, handoff, and phase gates. The system plan contains proposed choices, not permission to implement every optional feature. Report contradictions instead of silently choosing. React/Vite, Tailwind, Supabase and Vercel are proposed defaults; Render is an alternative hosting option or a host for a separate backend only if the final architecture needs it. Confirm the actual stack, budget and deployment target during discovery. Do not add an unnecessary backend or require both hosting providers.

Work through the phases below one at a time. Start only the next incomplete, approved phase. Before changing anything, present the phase plan, permitted scope, dependencies, files/modules affected, baseline test results, any required owner setup and acceptance criteria. After the phase, verify it and all earlier working functionality, update documentation, provide any owner setup or verification instructions and exact Git Bash commands to commit that phase, then stop. Do not start another phase until I explicitly approve continuation. If owner setup is blocking, stop before dependent work and provide the steps; resume the same phase after setup is confirmed. Never claim untested or blocked work is complete.

Do not execute commits, pushes, deployments, remote database migrations, paid resource creation, or destructive operations without my explicit permission for that action. By default, I will run the Git Bash commands you provide. You may inspect the repository and run safe local verification within the approved phase.

## 2. Non-negotiable product requirements

- Public portfolio plus private owner-only admin dashboard. No public registration unless I explicitly change the scope.
- Monochrome black-and-white visual identity with neutral grays; intentionally designed light and dark modes, persistent accessible toggle and consistent semantic design tokens. Actual screenshots may retain their colors; semantic feedback must be understandable without color alone.
- Responsive desktop/tablet/mobile layouts; professional typography, meaningful whitespace, keyboard access, visible focus states, and reduced-motion support. Aim for WCAG AA.
- Purposeful interactivity: project search/filtering, hover and keyboard-focus previews, accessible image gallery, smooth navigation, expandable content and restrained animations where approved. No excessive effects, scroll hijacking, or animations that block access to content.
- Published content is dynamic and comes from the CMS/data source. Drafts, private assets, admin data and messages are never exposed through public APIs, URLs or build output.
- Prefer simple, maintainable modular code and reusable UI, with clear separation between public pages, admin pages, auth, services, data models and styles. Keep the agreed budget and scope in mind.
- Do not fabricate identity, credentials, project links, achievements or usage metrics. Clearly label temporary development fixtures and remove them from production.

## 3. Phase isolation and non-regression contract

The objective is to preserve all working functionality while extending the application. No process can guarantee zero regressions; prove compatibility with tests and transparent review. Dependencies between phases are intentional, but unrelated behavior must not change.

### Before any implementation in a phase

1. Read the progress log, approved requirements, current phase and previous phase acceptance criteria. Confirm the exact working directory and inspect `git status --short`, `git branch --show-current`, and recent commits when Git is initialized. If no repository exists yet, follow the initial Git setup gate.
2. Identify existing uncommitted user changes, pending migrations, failed checks and incomplete work. Do not stash, reset, delete, or include unrelated work in a commit without approval. If overlapping edits make safe implementation impossible, report the conflict and request direction.
3. Define the change boundary: in-scope files/features, out-of-scope modules, shared components/contracts that might be affected, and intended test coverage. Prefer a new feature module over broad refactoring.
4. Run the applicable baseline lint/typecheck/build/test commands actually defined in the repository. Record commands and outcomes. If a pre-existing issue blocks the new phase or prevents reliable verification, stop and explain; unrelated existing failures require an approved exception and must remain visible in the report.
5. Identify external setup, secrets, migration risk and rollback requirements. Ask for any required owner action before depending on it.

### During implementation

- Keep existing routes, public interfaces, database contracts, auth policies, theme behavior, accessibility and data intact. Do not rewrite previous phases just because a different implementation seems cleaner.
- If changing shared components, dependencies, routes, schema or auth is truly necessary, explain the impact, list affected features and tests, propose a backward-compatible change, and obtain approval for a material scope expansion. Small agreed wiring changes are allowed and must be tested.
- Use additive, versioned migrations where practical. Do not edit migrations already applied to shared environments; add a new migration instead. Backfill and validate data before tightening constraints. Do not drop, truncate, reset or overwrite existing data. Separate destructive cleanup into an explicitly approved change with backup and recovery plans.
- Avoid global CSS leakage, duplicate dependencies, hardcoded secrets, conflicting environment variables, and hidden demo fallbacks that mask real failures. Keep package lockfiles in version control. Do not upgrade unrelated dependencies.
- Use local/test environments and synthetic data for automated tests. Never point a destructive test at production. Use proper RLS and storage authorization, not only frontend route guards.
- Add or update focused tests for each new feature and for touched shared behavior. Keep feature-specific tests reusable in later phases. Do not remove or weaken existing tests to make a phase pass.

### At each phase boundary

- Run new feature tests plus cumulative regression checks from every earlier implemented phase; include applicable lint, typecheck, production build and integration/E2E checks. Validate directly in browser where possible, including mobile and both themes. Use exact project scripts rather than inventing `npm` commands that do not exist.
- Inspect the final diff, new files and staged changes if any. Check for secrets, private fixtures, accidental generated files and unrelated edits. Review migration effects and data preservation.
- Report each check as PASS, FAIL, BLOCKED, or NOT RUN (with reason). A test that could not be executed is not a pass. An unresolved required check blocks the phase gate unless the owner explicitly accepts a documented non-critical exception; never waive a critical security failure.
- If a new regression appears, repair it within the authorized scope or stop with a precise diagnosis. Do not hide it, bypass a test, or continue into the next phase.
- Record the rollback path for code and any external changes. Git reversion does not revert databases, storage, provider settings or deployed infrastructure; document these separately.
- Update `PROJECT_PROGRESS.md` before handoff, then provide the owner action guide and Git Bash block. Stop and wait for verification, the phase commit (or explicit waiver), and the owner's next-phase approval.

## 4. Phase map and dependencies

The following execution phases refine Sections 13–14 of the original system plan into smaller, testable units. Optional phases/features may be marked NOT APPLICABLE with a documented reason. No unapproved feature is required merely because it appears here.

| Phase | Scope | Depends on | Original roadmap |
|---|---|---|---|
| 0 | Discovery, approved decisions, repository baseline | Existing interview | 0 |
| 1 | Project foundation, layout, routing, theme and test harness | 0 | 1 |
| 2 | Database, auth, authorization, storage foundation | 1 | 2 |
| 3 | Project CMS and secure publishing vertical slice | 2 | 3 |
| 4 | Public portfolio experience and project interactivity | 3 | 3–4 |
| 5 | Remaining CMS modules and dynamic public content | 4 | 4 |
| 6 | Contact/inbox and approved integrations | 5 | 5 |
| 7 | Design polish, accessibility, SEO, performance | 6 (or approved skip) | 5 |
| 8 | Full QA, hardening and release readiness | 7 | 6 |
| 9 | Deployment, live verification and handoff | 8 | 6 |

## 5. Phase 0 — Discovery, decisions and repository baseline

**Goal:** Confirm the plan, stack and project starting state without prematurely modifying code.

**Scope:** Continue the existing discovery interview. Confirm MVP features, content permissions, publishing semantics, media visibility, design preferences, single-owner auth, database/provider choices, GitHub usage, Render vs Vercel vs another host, and cost constraints. Confirm any existing code and technical decisions already approved. Define public/admin routes, data contracts, security model and test strategy. After approval, record decisions and initialize the progress/README baseline if missing. Do not modify application code during discovery.

**Owner setup gate:** If needed, guide me through Git installation/checks, opening the exact `Portfollio` root in Git Bash or VS Code, Git identity, local repository initialization, creating a private GitHub repository (recommended during development), HTTPS/SSH authentication, and safely attaching the remote. First inspect existing Git state; never initialize a nested repository, overwrite an existing remote, or create duplicate repositories. If using an existing remote with history, inspect it and explain how to reconcile safely without force-pushing. Confirm `.gitignore` and secret handling before first staging or pushing. See Section 15 for the Git workflow.

**Exit checks:** Approved requirements and architecture, baseline inventory, agreed next phase, Git status and working tree documented. No personal secrets in any document or commit. Existing functionality untouched. GitHub setup can be deferred if owner approves local-only checkpoints.

**Suggested commit:** `git commit -m "docs: confirm portfolio scope and development baseline"`

## 6. Phase 1 — Project foundation, layout and theme

**Goal:** Create a stable local application foundation, not a complete portfolio.

**Scope:** Use the approved framework and package manager; adapt existing files rather than regenerate. Set up modular folders, public/admin route shells, shared UI primitives, responsive navigation and accessible persistent theme toggle. Implement monochrome tokens, theme initialization, mobile menus, public 404, development config, `.env.example`, lint/build scripts and baseline test harness. Mark unimplemented routes clearly; never pretend an admin placeholder is secured or expose any real data before Phase 2. Keep any stub admin area local-only until authorization is implemented.

**Owner setup guide:** Provide commands for checking/installing compatible Node.js and the selected package manager, installing locked dependencies, opening `.env` if needed, running the local dev server, and accessing the actual printed local URL. Explain how to verify theme persistence and routes. No real provider credentials should be required for the pure UI foundation.

**Exit checks:** Local app starts; production build and agreed baseline tests pass; routes and 404 work; dark/light toggle survives refresh/navigation; mobile layout and keyboard/reduced-motion behavior are verified. No secrets committed. Existing routes preserved.

**Suggested commit:** `git commit -m "feat: establish portfolio foundation and theme system"`

## 7. Phase 2 — Database, authentication and media security

**Goal:** Establish a secure data layer and verified admin access before implementing real content editing.

**Scope:** Implement the approved relational schema with versioned migrations, constraints and indexes; environment configuration; data-access services; owner account provisioning; login/logout and session handling; role/owner checks; protected routes; database RLS/grants; storage access rules and upload validation. Decide how public versus draft/private media is handled, including direct URLs, caching and cleanup. Public read policies must expose only intentionally public data. Never trust a user-editable profile flag to grant admin access.

**Owner setup gate:** If Supabase is approved, guide me through creating or selecting a development project, region/cost choices, locating the project URL and client-safe publishable/anon key, configuring local environment variables, installing/linking CLI only if the agreed workflow needs it, inspecting/applying the reviewed migrations in order, creating the owner in Auth, securely assigning owner authorization, disabling public signup and configuring redirect URLs if required. Explain storage bucket access settings and how to verify RLS. Use current official docs and actual project filenames/commands; show exactly which operations affect remote data. Never request passwords, private keys, database connection secrets or service-role keys in chat; never put privileged secrets in a frontend `VITE_` variable. Do not create or populate production resources yet unless specifically approved.

**Exit checks:** Owner can sign in and out; anonymous and non-admin users cannot read private data or modify records through direct API calls; published reads work; draft/media permissions work; invalid file types and unauthorized uploads fail; Phase 1 still works. Use separate identities and safe test data. External setup or unexecuted security tests block completion.

**Suggested commit:** `git commit -m "feat: add secure data authentication and storage foundation"`

## 8. Phase 3 — Project CMS and publishing vertical slice

**Goal:** Complete the core end-to-end feature: create a project in admin and publish it to the public portfolio.

**Scope:** Admin project list/editor, title/slug/category/summary/details, approved tech associations, cover and multiple gallery images, order/featured flag, draft/publish/unpublish/archive/restore and approved deletion behavior. Implement the agreed live-edit versus separate revision workflow, private preview, validation, accessible loading/error/empty states and safe cleanup of unreferenced media. Add minimal real public project listing/detail routes to prove the vertical slice before advanced public design. Use existing service and auth boundaries.

**Owner guide:** Show how to sign in, create a clearly labeled test project, upload approved sample screenshots, preview, publish, view as an anonymous visitor in a separate private browsing session, edit and unpublish/archive. Explain how to remove test content safely. No extra provider needed unless approved.

**Exit checks:** Drafts not exposed by URL/API; direct media protection matches approved model; publish appears publicly without source edits or redeployment; unpublish removes public access as designed; project mutations owner-only; invalid slug/file/input fails clearly; deleting one project cannot delete another's referenced media; earlier theme/auth tests pass.

**Suggested commit:** `git commit -m "feat: implement project CMS and publishing workflow"`

## 9. Phase 4 — Public portfolio and interactive experience

**Goal:** Build a polished visitor-facing experience on top of the real published project flow.

**Scope:** Hero, navbar, about/skills/experience/certificates/resume/contact section layouts as approved; project cards, featured work, index/search/filter, full project details/case studies, gallery/lightbox, technology-linked navigation, restrained transitions and interactive features selected during discovery. Where a later CMS editor is not yet implemented, use clearly labeled local development fixtures or honest empty states; never hardcode personal content that should ultimately be managed in CMS. Preserve Phase 3 project queries and publish behavior.

**Owner guide:** Explain how to evaluate the site on desktop/mobile, switch both themes, browse filters, test keyboard and reduced motion, and provide genuine approved profile/project content or design feedback. Do not publish private project screenshots or credentials.

**Exit checks:** Published content renders accurately; no draft leaks; filters, detail URLs and gallery work with mouse/keyboard/touch; content is usable without animations; no excessive motion or layout overflow; theme consistent; Phase 1–3 checks still pass.

**Suggested commit:** `git commit -m "feat: build interactive public portfolio experience"`

## 10. Phase 5 — Remaining CMS and dynamic content

**Goal:** Make all agreed public content manageable without manual code editing.

**Scope:** Profile/hero/about, skills and project relationships, experience, education, certificates, resume, social links, approved section visibility/order, site settings and real admin dashboard summaries. Add versioned migrations only when necessary. Integrate each editor with its corresponding public view and remove temporary fixtures. Implement safe file replacement, validation, confirmations, loading/error states and appropriate visibility rules. Split into smaller checkpoints if needed; remain in Phase 5 until all required modules are complete.

**Owner guide:** Provide a walkthrough for editing each module, adding a certificate, uploading an approved resume PDF, managing social links, toggling visibility and verifying public changes. Explain actual restrictions and what content stays private.

**Exit checks:** All approved CRUD and publication/visibility rules work; dashboard counts reflect real data; profile edits do not break projects; deleting or changing a skill preserves valid project associations according to agreed rules; no temporary content remains in production views; prior authorization, publishing, navigation and theme tests pass.

**Suggested commit:** `git commit -m "feat: complete portfolio content management modules"`

## 11. Phase 6 — Contact and optional integrations

**Goal:** Add approved communication features without weakening security or increasing cost unexpectedly.

**Scope:** If approved, implement validated public contact form, private admin inbox, read/unread/delete handling, server-side rate limits and spam protection, safe error feedback and optional email notifications. Implement other integrations only if explicitly selected. If direct email/social links suffice, record the contact-form phase as skipped or limited to approved link behavior. Do not expose admin inbox publicly, privileged secrets, or unvalidated rich content. Use a server-side endpoint where required; verify the actual architecture before creating another hosted service.

**Owner setup gate:** If email, CAPTCHA, external API or server hosting is needed, provide official dashboard instructions, domain verification/DNS steps if applicable, environment-variable names and secret locations, free-tier limits/costs, local testing and a safe test submission. Ask for approval before enabling a paid service or real email delivery. If a separate Render backend is actually required, coordinate local setup here and production deployment in Phase 9; otherwise do not add Render just to use another provider.

**Exit checks:** Approved submission flow works with safe test data; invalid/spam/rate-limited requests handled; messages cannot be read publicly; email failures do not silently lose accepted messages; prior CMS/project/theme/security checks pass. If skipped, record NOT APPLICABLE and the verified alternative.

**Suggested commit:** `git commit -m "feat: add approved contact and integration features"`

## 12. Phase 7 — Design polish, accessibility, SEO and performance

**Goal:** Refine quality without redesigning or destabilizing completed functionality.

**Scope:** Improve design consistency, responsive layout, visual hierarchy, meaningful animations, focus management, keyboard navigation, color contrast, media optimization, lazy loading, bundle size, error/empty states and approved SEO/share metadata, sitemap and robots behavior. Ensure drafts/admin routes do not leak through indexing or static assets. SEO hiding is not a substitute for access control. Respect the actual rendering strategy; do not promise dynamic social previews a static SPA cannot deliver. A framework migration or substantial architecture change requires separate approval, not an incidental polish task.

**Owner guide:** Provide a design review checklist, instructions to run the agreed browser/performance checks and explain measurements versus targets. Ask for approval on major visual changes and disclose unresolved accessibility/performance findings.

**Exit checks:** Core user flows work in both themes across phone/tablet/desktop; keyboard and reduced-motion checks pass; images and metadata validated; performance measured honestly; no auth or publishing regression. Document any remaining non-critical exceptions.

**Suggested commit:** `git commit -m "perf: refine portfolio accessibility SEO and performance"`

## 13. Phase 8 — Full QA, security and release readiness

**Goal:** Verify the release candidate, not add new feature scope.

**Scope:** Run all accumulated unit/integration/E2E checks, production build and applicable lint/typecheck. Test public/admin access boundaries, session expiry, direct API attempts, storage/privacy, CRUD/publishing, all CMS modules, contact protections if enabled, theme and navigation, deep links/404, accessibility and error recovery. Review dependency advisories and resolve relevant issues without blind major upgrades. Check environment configuration, migration ordering, backup/restore strategy and production readiness. Fix defects and rerun affected tests; request approval for material scope changes.

**Owner guide:** Provide a manual user acceptance test script with steps, expected outcomes, safe sample data, browsers/device widths and what evidence to report if an issue occurs. Explain release blockers and how to confirm readiness.

**Exit checks:** All mandatory checks pass; no unresolved critical security or data-loss issues; non-critical known limitations documented and accepted; release build verified; deployment instructions and rollback approach prepared. Phase 9 cannot begin while required checks remain blocked.

**Suggested commit:** `git commit -m "test: verify release readiness and resolve regressions"`

## 14. Phase 9 — Deployment, live verification and handoff

**Goal:** Deploy the verified release to the selected host safely and confirm real production functionality.

**Scope:** Use the approved deployment topology, provider and branch. Prepare production environment values without copying development secrets/data blindly; apply reviewed migrations to the explicitly selected target with a backup plan; configure auth/redirect URLs, storage, frontend routing, custom domain/HTTPS if approved, contact endpoint and any CORS requirements. Keep admin secure. Verify from an anonymous browser and an owner session. Document actual production URLs, deployment commit, migration state, limitations, maintenance and rollback procedures; do not record secret values.

**Owner setup gates:** Provide tailored step-by-step deployment instructions for the actual stack. If Render is chosen, specify Static Site for a static SPA or Web Service for a real server, based on the architecture; explain repo connection, root directory, branch, build command, output directory or start command, SPA fallback routing for deep links if needed, environment variables, deploy settings, costs and limitations. If a Vercel frontend is chosen, explain importing the GitHub repo, framework/build settings, output and SPA routing if needed, environment variables and production URL. If the backend lives separately, explain its URL, health check, CORS and frontend configuration. Do not assume all of these are needed. Verify current official provider documentation before giving dashboard steps. Obtain approval before remote migrations, public deployment, DNS changes or paid upgrades.

**Exit checks:** Build deployed from a known commit; public home/projects/details and refresh/direct routes work; theme persists; owner login/logout and secure CMS publish work; unauthorized users cannot access private data; media and contact (if enabled) verified; no secrets in client bundle/logs; HTTPS works; recovery and maintenance instructions delivered. Clean up approved test records. If deploying requires a push, explain its effect before the user runs it (auto-deploy may trigger). If documentation changes after deployment, distinguish the deployed release commit from the handoff docs commit.

**Suggested commit:** `git commit -m "chore: document production deployment and handoff"`

## 15. Git Bash checkpoints and commit instructions — required every phase

Assume I use Windows and Git Bash. Give commands for my actual repository and actual package manager. The folder name is `Portfollio`, but the full filesystem path is not known until inspected. Open Git Bash in the project root; do not invent a drive path.

### Initial Git setup (only if needed)

Provide a tailored guide if Git is not initialized or GitHub is not connected. Check existing state first:

```bash
pwd
git --version
git rev-parse --show-toplevel
git status --short
git remote -v
```

If no repository exists and the owner approves initialization, use `git init -b main` (or a compatible equivalent). Explain how to set Git identity using the owner's chosen display name and GitHub email/no-reply email. For a new remote, recommend creating an empty private repo first; no duplicate README or conflicting initial commit. Show `git remote add origin <ACTUAL_REPO_URL>` only if `origin` is absent, and explain replacement of the placeholder before execution. If origin exists, inspect and reuse it if correct. Never put credentials in remote URLs. Use official GitHub authentication methods. Explain why a push can trigger deployment when connected to hosting. Do not force-push.

### Every phase: generate an executable, customized commit block

The agent must list exact files changed in this phase, stage only those intended changes (including the progress file and relevant migrations/tests/lockfiles), and provide a meaningful commit message matching the current phase. Use `git add -- "actual/path" ...` for reviewed whole files; if a file mixes unrelated changes, use `git add -p -- "actual/path"` or pause for approval. Newly created files must be explicitly staged. Do not blindly use `git add .`, `git add -A`, or `git commit -am`. Do not include previous user changes, private test data, node_modules, local env files, credentials or unintended generated files.

Template for the agent (replace placeholders with exact real paths and the phase-specific message; **do not tell me to execute the template unchanged**):

```bash
# Run from the Portfollio repository root.
git status --short
git diff --stat
git diff
# Stage only reviewed phase files. Substitute actual paths.
git add -- "PROJECT_PROGRESS.md" "<actual-phase-file>"
git diff --cached --stat
git diff --cached
git diff --cached --check
# Commit only after review and the phase gate has passed.
git commit -m "<phase-specific-message>"
git status --short
git log -1 --oneline
```

Explain expected results at each step. Inspect staged diff before committing; `git diff --cached --check` detects whitespace problems, not secrets, so do a separate secret review. If unrelated files are staged, do not commit until resolved; if no changes exist, report that rather than forcing an empty commit. If a Git hook fails, diagnose the issue instead of bypassing it.

For remote backup, provide a separate optional command after the local commit. If a verified remote and upstream exist, use `git push`; for a first push, use `git push -u origin <actual-branch>` with the actual branch substituted. Do not automatically push after every phase; the owner decides and must understand deployment triggers. If push fails due to authentication or divergent history, inspect safely and guide me; no force push, destructive reset or secret bypass.

After I run the commands, verify the commit hash/status when accessible, then log the checkpoint in the next phase or in the session record. Do not create a circular requirement that the commit contain its own hash. If the progress file receives a post-commit note, include it in the next reviewed commit. Do not claim the commit exists before verifying it.

### Recovery

For a committed code regression, explain `git revert <verified-commit-hash>` as a possible non-history-rewriting recovery after review; identify dependent commits first. Never run `git reset --hard`, `git clean -fd`, destructive checkout, force push, or history rewriting without explicit approval and a verified recovery plan. Database/media/provider changes require separate recovery procedures; a Git revert alone cannot restore them.

## 16. Mandatory owner setup and after-phase handoff format

At the end of **every** phase, use this exact structure (fill in real information; never fabricate):

1. **Phase number/name and status:** COMPLETE, BLOCKED, IN PROGRESS or NOT APPLICABLE. State what was approved and what was implemented.
2. **Changed files:** exact paths and their purposes; identify shared changes and previously working functions affected.
3. **Verification:** exact commands and outcomes, new feature checks, cumulative previous-phase regression matrix (PASS/FAIL/BLOCKED/NOT RUN), and actual manual browser checks. Separate pre-existing failures from new ones.
4. **Owner actions / setup guide:** say explicitly if none are required. Otherwise specify prerequisites, where to go (official URLs), exact dashboard/menu steps, choices and why, command blocks, where each config value goes, safe placeholders, expected result, verification, errors and troubleshooting, whether setup is local or remote, costs/limits, and whether it is mandatory to finish this phase or preparation for the next. Never ask me to guess a provider setting or paste secrets into chat. Mark any destructive step and wait for approval. If external setup is blocking, provide the guide immediately rather than waiting for end-of-phase.
5. **Manual acceptance checklist:** short numbered steps I can follow, starting from the actual local or deployed URL and describing expected outputs.
6. **Git Bash:** actual stage/review/commit commands, suggested phase message, optional separate push commands, and expected Git status. Provide commands only when safe to checkpoint; otherwise explain what must be fixed before committing a completed phase. If a partial checkpoint is requested, label it WIP, not complete.
7. **Known issues, risks and rollback:** disclose limitations, unfinished items, approved deviations, exact affected migrations/resources and recovery options.
8. **Progress file and next phase:** update `PROJECT_PROGRESS.md`, give the next phase name/dependencies and exact next action, and stop. Ask me to confirm owner steps/verification and explicitly approve the next phase. Do not proceed automatically.

For current provider-specific instructions, check official documentation (e.g. https://docs.github.com/, https://supabase.com/docs, https://render.com/docs, https://vercel.com/docs) and the actual repository configuration. If you cannot browse or inspect the account, say so, describe what is verified versus assumed, and request the minimum screenshot/output necessary without secrets. Do not invent UI menu labels, current pricing, package versions, or production URLs.

## 17. Persistent progress record and session recovery

Maintain `PROJECT_PROGRESS.md` after implementation approval. It should contain:

- Approved scope and architecture, owner decisions, deferred items, and links to governing docs.
- Phase matrix with status, dependencies, completed/remaining tasks, acceptance results and owner confirmation status.
- Current phase, exact next action, files changed, relevant environment variable **names only**, setup already completed vs pending, migration identifiers and environments where applied.
- Actual baseline and regression test results, manual checks, unresolved risks and blockers.
- Last verified checkpoint commit/branch (when known), pending uncommitted changes and release/deployment references (no credentials).

Update it at meaningful checkpoints, before lengthy/risky work, and at the end of each session. If session usage runs out or work is interrupted, use the latest progress log and inspect actual Git status/diffs, tests, existing files and migration state. Reconcile discrepancies instead of blindly trusting the log. Resume the incomplete phase at its exact next step; never rerun an already-applied migration or restart completed scaffolding. If the last phase is finished but not committed or approved, complete the gate before advancing.

## 18. Resume / next-phase commands for the owner

When a phase is complete, I can send:

> I have completed the required owner setup, verified the phase, and committed the reviewed changes. Inspect the repository and confirm the checkpoint. Proceed with the next incomplete approved phase only, following `PORTFOLIO_MASTER_PHASE_PLAN.md`. Stop at its phase gate.

If something failed:

> Stay in the current phase. Review the error/output I provided, inspect the actual repository state, identify the cause, and fix only the affected functionality. Rerun the relevant tests and cumulative regression checks. Do not start another phase.

If a session was interrupted:

> Read `PORTFOLIO_SYSTEM_PLAN.md`, `PORTFOLIO_MASTER_PHASE_PLAN.md` and `PROJECT_PROGRESS.md`. Inspect current files, Git changes and known migration state. Resume the last incomplete approved phase from the exact next action. Preserve working code and stop at the phase gate.

## 19. First action after receiving this playbook

Do not restart the initial interview. Determine whether discovery is still in progress, whether a plan has already been approved, and whether any implementation exists. Read the relevant files and summarize the verified state. If discovery is incomplete, ask the next small batch of unanswered questions. If discovery is complete but the plan is not approved, present the refined plan for approval. If the plan is approved, identify the next incomplete phase and present its preflight scope/checks, then proceed only within the approved phase. If a phase is already underway, finish that phase rather than repeating earlier work.

The owner decides when to advance. Preserve the black-and-white interactive professional portfolio direction, existing functionality, and all security requirements throughout the project.
