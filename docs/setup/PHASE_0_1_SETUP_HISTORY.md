# Historical Phase 0/1 setup record

Archived from the README at Phase 1 checkpoint 7db30cb. These are historical instructions, not current setup or staging commands. Use [the current README](../../README.md) and [Phase 1.1](../phases/PHASE_1_1.md). Do not reinitialize Git, repeat history adoption or run the old checkpoint blocks.

# My-Portfolio

An approved plan for a professional monochrome developer portfolio and a secure owner dashboard using PERN, Supabase and Render.

**Current status:** Phase 1's local React/Express foundation and agent verification are complete. Lint, type checks, 31 unit/API tests, 32 browser checks and the production build pass; owner manual acceptance and the Phase 1 commit are pending. Phase 2 is not approved. Phase 0 remains complete at `911a8bf`; optional GitHub push success is still unverified. No database, real authentication, content editing or deployment has been created.

## Run the Phase 1 foundation

Dependencies are already installed in this workspace. Node `24.x` and npm `11.x` are required; the verified versions here are Node `24.11.1` and npm `11.6.2`. No Supabase account setup, credentials or `.env` file is needed for this phase.

1. Open PowerShell in the project root and start both services:

```powershell
Set-Location -LiteralPath 'C:\Users\PersonalPC\Desktop\Portfolio'
npm.cmd run dev
```

Git Bash equivalent:

```bash
cd "/c/Users/PersonalPC/Desktop/Portfolio"
npm run dev
```

2. Keep that terminal open. The frontend prints `http://127.0.0.1:5173/`; the API prints `http://127.0.0.1:4000/api/health`.
3. Open the frontend URL in your browser. Public routes are `/`, `/projects` and `/blog`; missing project/article addresses display an honest not-found state.
4. For the development-only owner layout, open `http://127.0.0.1:5173/admin/dashboard`. It is labeled **Local development preview**. No sign-in, saving, uploaded media, private data, counts or publishing functionality is claimed. The connection card performs a real API liveness request and supports retry.
5. Use Ctrl+C in the terminal to stop the services you started. If startup reports a port conflict, stop and report it instead of terminating an unrelated application. The services bind to loopback; physical phone access over LAN is not configured in this phase.

The shared package and API are built automatically before development starts. Their TypeScript watch processes, Node's built-in API watcher and Vite then run together. Local UI/API changes do not require manual restarts. System/light/dark controls are shared across public and admin routes; unavailable browser storage falls back to a usable current-tab preference.

### Recreate locked dependencies only when needed

On this machine, Windows' certificate store is needed for registry trust. These commands keep TLS verification enabled and affect the current terminal session only:

```powershell
$env:NODE_USE_SYSTEM_CA = '1'
npm.cmd ci
```

Git Bash equivalent: `NODE_USE_SYSTEM_CA=1 npm ci`. Do not disable npm TLS verification. Installing dependencies is already complete here; do not repeat it just to start the app. The lockfile is tracked; `node_modules` and generated output stay ignored.

### Automated checks

Run the cumulative local checks before browser tests; this also builds the production preview:

```powershell
npm.cmd run check
$env:PLAYWRIGHT_BROWSERS_PATH = 'D:\PortfolioTools\playwright'
npm.cmd run test:e2e
```

Git Bash equivalent:

```bash
npm run check
PLAYWRIGHT_BROWSERS_PATH='D:/PortfolioTools/playwright' npm run test:e2e
```

The headless Chromium browser is already installed at that D: path. Set the variable in each new browser-test terminal on this machine; it is not required for normal app startup. C: had only 859 MB free, so the full browser installation failed there. The owner-approved D: cache avoids deleting personal files. To restore the browser if that cache is missing, use:

```powershell
$env:NODE_USE_SYSTEM_CA = '1'
$env:PLAYWRIGHT_BROWSERS_PATH = 'D:\PortfolioTools\playwright'
npx.cmd --no-install playwright install chromium --only-shell
```

Do not rerun the installer when the cache is present. Test reports, traces and screenshots are in ignored `playwright-report/` and `test-results/`. Automated checks use local synthetic/empty data only. They do not create Supabase resources or deploy anything.

### Manual Phase 1 acceptance

1. Start the app, open `/`, and verify the public navigation and honest empty states.
2. Choose dark mode, open Projects and the local workspace, then refresh. Confirm the preference persists. Select System and verify it follows your device; explicit Light/Dark overrides it.
3. Use Tab/Shift+Tab: focus indicators must be visible. The first Tab exposes **Skip to content**. Test navigation with Enter. At a narrow viewport, open the mobile menu and press Escape; focus returns to its trigger.
4. Use your browser's responsive view at phone (390 px), tablet (820 px) and desktop (1440 px) widths. Confirm there is no horizontal overflow and the workspace section selector works on smaller screens.
5. Enable reduced-motion emulation/device preference and confirm all content remains visible and navigation works without entrance motion/smooth scrolling.
6. Open `/projects/unavailable` or another missing path and refresh; confirm the not-found screen works.
7. Open `/admin/dashboard`; the live connection should say **API reachable** while both services run. This verifies process liveness, not a database connection. Open the API health URL to inspect the matching JSON.
8. To inspect the production build, run `npm.cmd run build`, then `npm.cmd run preview`, and open `http://127.0.0.1:4173/`. `/admin/dashboard` must show the public not-found screen and the local workspace link must be absent. Stop preview with Ctrl+C.

See [Phase 1's record](../../docs/phases/PHASE_1.md) for acceptance results, file boundaries, owner checkpoint commands and limitations. Phase 2 requires separate explicit approval after the Phase 1 gate.

## Governing documents

- [Master phase plan](../../PORTFOLIO_MASTER_PHASE_PLAN.md): sequencing, tests, owner setup and phase approval gates.
- [Approved system specification](../../docs/APPROVED_SYSTEM_PLAN.md): product decisions and separate Phase 0/Phase 1 authorizations recorded on 2026-12-11.
- [Progress and exact next action](../../PROJECT_PROGRESS.md): current verified state and outstanding work.
- [Original system plan](../../PORTFOLIO_SYSTEM_PLAN.md): discovery reference; approved decisions supersede its proposed defaults.

The confirmed Windows root is `C:\Users\PersonalPC\Desktop\Portfolio`. The Git Bash path is `/c/Users/PersonalPC/Desktop/Portfolio`. Preserve this existing folder; the owner accepted it despite the original playbook's `Portfollio` spelling.

## What is approved

React/Vite/TypeScript, Tailwind, Express/Node, Supabase PostgreSQL/Auth/Storage, a toolbar editor and Render hosting. Public published reads use Supabase directly; admin/contact operations use Express. Projects/articles have private working drafts; demo and repository links are optional. Password plus authenticator MFA, recoverable trash, and shared persistent light/dark mode are required.

Public scope includes projects, profile/about, skills, experience, education, certificates, contact and a basic blog. Resume functionality is excluded. See the approved specification for routes, schema, security, design, limitations and phased acceptance criteria.

## Using PowerShell instead of Git Bash

A prompt beginning with `PS` means PowerShell. The `fatal: not a git repository` message is expected before this local folder is initialized, even though the GitHub repository already exists.

Use this path command in PowerShell:

```powershell
Set-Location -LiteralPath 'C:\Users\PersonalPC\Desktop\Portfolio'
```

The `git` commands in the setup sections below work in either shell. The owner has completed the remote check, initialization, fetch, history inspection and Phase 0 commit. Continue with [Phase 1's checkpoint commands](../../docs/phases/PHASE_1.md) rather than repeating the historical setup below. Initialize only once; if a repository already exists, inspect its root, branch, remote and changes instead of repeating initialization.

The later `read -r` identity block is Git Bash syntax. If identity needs changing while using PowerShell, use this equivalent after local setup:

```powershell
$portfolioGitName = Read-Host 'Name to show on commits'
$portfolioGitEmail = Read-Host 'GitHub verified or no-reply email'
if ([string]::IsNullOrWhiteSpace($portfolioGitName) -or [string]::IsNullOrWhiteSpace($portfolioGitEmail)) {
    throw 'Both values are required; identity settings were not changed.'
}
git config --local user.name $portfolioGitName
git config --local user.email $portfolioGitEmail
```

These are commit metadata, not login credentials. For version checks in PowerShell, use `npm.cmd --version` if execution policy blocks `npm.ps1`.

## Phase 0 owner setup: reuse the existing GitHub repository

These sections retain the completed repository setup and account troubleshooting record. Initialization and the Phase 0 commit are already complete; do not repeat them to run Phase 1.

### Verified repository and mandatory safety check

The owner chose `https://github.com/lawrencekier/My-Portfolio.git`. Read-only remote inspection on 2026-12-11 found:

- Branch: `main`.
- HEAD: `9aa78844984067943e3bb6ae93fb4bcf15730903` (`Initial commit`).
- Tracked file: only `README.md`, with heading `# My-Portfolio`.
- No application or repository instructions were present in that inspected tree.

This README retains the existing heading and extends its documentation. The remote has not been modified. No new GitHub repository or clone into this nonempty project folder is needed. Existing-repository handling follows [GitHub's repository guidance](https://docs.github.com/en/repositories/creating-and-managing-repositories/cloning-a-repository).

### Mandatory: verify the local root and installed tools

Open the Windows Start menu, search for **Git Bash**, and open it. Run these commands in Git Bash, not PowerShell:

```bash
cd "/c/Users/PersonalPC/Desktop/Portfolio"
pwd
ls -la
git --version
node --version
npm --version
git rev-parse --show-toplevel
```

Expected for this workspace after the owner's verified setup:

- `pwd` names this existing root.
- The directory contains `.gitignore`, `README.md`, `PROJECT_PROGRESS.md`, the two original plans and `docs/APPROVED_SYSTEM_PLAN.md`.
- The verified tool versions were Git `2.51.2.windows.1`, Node `24.11.1`, npm `11.6.2`. A different version should be reported; Phase 1 will check supported compatible versions before installing anything.
- `git rev-parse --show-toplevel` returns `C:/Users/PersonalPC/Desktop/Portfolio`. The initial no-repository state has been resolved. Do not repeat initialization here; stop if the returned root is different.

No `npm install`, development-server command or Supabase/Render setup is required in Phase 0. Application commands will be documented only after they actually exist.

### Mandatory: recheck the remote before setup

From Git Bash in the verified root, run this read-only command:

```bash
git ls-remote --symref https://github.com/lawrencekier/My-Portfolio.git HEAD
```

For a private repository, Git Credential Manager may open browser authentication. Complete it in the browser; never paste its credentials into chat. GitHub documents [Credential Manager authentication](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git).

Expected results:

- Expect `ref: refs/heads/main HEAD` and `9aa78844984067943e3bb6ae93fb4bcf15730903 HEAD` (separated by whitespace).
- If the branch/hash differs, stop and report the new result before continuing; the remote changed after inspection.
- `Repository not found` can mean the URL is wrong or the signed-in account lacks private-repository access. Check the browser account and permissions.
- An authentication/network error does not mean the repository is empty. Stop and report the error without secrets.

### Mandatory: establish the local repository on existing history

**Completed in this workspace and verified by the agent.** The following initialization/reset instructions are retained as the setup record; do not repeat them here. Continue at the identity/review/checkpoint section.

Run this only after the root check confirms there is no local/ancestor repository and the remote check matches the inspected commit:

```bash
git init -b main
git remote add origin https://github.com/lawrencekier/My-Portfolio.git
git fetch origin main
git log -1 --oneline origin/main
git ls-tree -r --name-only origin/main
```

The last two commands must show the inspected `9aa7884` initial commit and only `README.md`. If they differ, stop before the next step. If a command fails, stop and report it; do not run the rest blindly.

This is a fresh repository without local commits or staged changes. The following **mixed** reset adopts the existing remote commit as the local baseline and populates the index while preserving every working file. It is specifically for this verified fresh setup; do not use it against unrelated commits or staged work. It does not use `--hard`:

```bash
git reset --mixed origin/main
git status --short
git branch --show-current
git remote -v
git log -1 --oneline
```

Expect branch `main`, the exact existing GitHub URL, the original initial commit, a modified `README.md` and the new baseline documents. The local Phase 0 commit will descend from the existing history; no unrelated-history merge or force push is required. All working files must remain intact.

### Mandatory: review identity, files and checkpoint

The intended Phase 0 checkpoint contains these exact six reviewed files:

```text
.gitignore
README.md
PROJECT_PROGRESS.md
docs/APPROVED_SYSTEM_PLAN.md
PORTFOLIO_SYSTEM_PLAN.md
PORTFOLIO_MASTER_PHASE_PLAN.md
```

The two original plans are existing owner files, unchanged by Phase 0, and will be included as governing baseline documents only after remote reconciliation. The suggested message is:

```text
docs: confirm portfolio scope and development baseline
```

Before the checkpoint, verify Git identity:

```bash
git config --show-origin --get user.name
git config --show-origin --get user.email
```

The effective values may be inherited from global Git settings used by another project. If they are not the intended portfolio identity, set repository-specific overrides with `--local`; this leaves global settings and other repositories unchanged. These fields label commits and do not change the GitHub account used for authentication. Use a verified or no-reply email from the GitHub account you want associated with this portfolio.

If both values are correct, keep them. Otherwise, use the following prompts to set only this repository's identity. In GitHub, open your profile picture > **Settings > Emails** to find your verified/no-reply email. These prompts do not request a password or token:

```bash
read -r -p "Name to show on commits: " portfolio_git_name
read -r -p "GitHub verified or no-reply email: " portfolio_git_email
if [[ -n "$portfolio_git_name" && -n "$portfolio_git_email" ]]; then
  git config --local user.name "$portfolio_git_name"
  git config --local user.email "$portfolio_git_email"
else
  printf '%s\n' "Both values are required; identity settings were not changed."
fi
git config --get user.name
git config --get user.email
```

Commit metadata can become public if the repository later becomes public; see [GitHub's commit-email guidance](https://docs.github.com/en/account-and-profile/how-tos/email-preferences/setting-your-commit-email-address).

Review the six files in your editor, then stage only these intended baseline changes:

```bash
git status --short
git diff --stat
git diff
git ls-files --others --exclude-standard
git add -- .gitignore README.md PROJECT_PROGRESS.md docs/APPROVED_SYSTEM_PLAN.md PORTFOLIO_SYSTEM_PLAN.md PORTFOLIO_MASTER_PHASE_PLAN.md
git diff --cached --name-only
git diff --cached --stat
git diff --cached
git diff --cached --check
```

`git diff` does not display untracked content; the staged diff is essential. Expect exactly the six listed files. A whitespace check is not a secret scanner: separately confirm that no credentials, private content or unrelated work are staged. Resolve any unexpected check result before committing. Do not bypass hooks or security checks. No automatic commit is authorized.

**Known pre-existing finding:** The full whitespace check reports trailing whitespace in `PORTFOLIO_SYSTEM_PLAN.md` at lines 3, 4 and 5. These are exactly two intentional spaces for Markdown line breaks in the original metadata. Both original files remain byte-for-byte unchanged. The check for the four newly written files passes:

```bash
git diff --cached --check -- .gitignore README.md PROJECT_PROGRESS.md docs/APPROVED_SYSTEM_PLAN.md
```

The full check is still recorded as FAIL (exit 2), not silently treated as a pass. On 2026-12-11 the owner explicitly approved preserving these three documentation-only findings as a non-critical Phase 0 exception. This exact exception needs no further approval. Do not suppress whitespace checking or alter the original plan. If there are any additional findings, stop and investigate them. The accepted exception is recorded in `PROJECT_PROGRESS.md`.

After the gate's checks and any explicitly documented exception have been accepted, the owner can create the checkpoint:

```bash
git commit -m "docs: confirm portfolio scope and development baseline"
git status --short
git log -2 --oneline
```

Expected: a clean working tree and a new documentation commit followed by `9aa7884 Initial commit`. Share the new hash and acceptance results for verification. The progress file intentionally records the owner checkpoint as pending before this commit; record the verified hash in the next reviewed update instead of amending it to contain its own hash.

### Optional: push after local verification

No push has occurred. After the local commit and after checking whether this existing repository is connected to any deployment service, the owner may optionally run:

```bash
git push -u origin main
```

Expected: a normal fast-forward push preserving the initial commit. If rejected because the remote changed or authentication failed, stop and report it. Do not force-push. The owner decides when to push: a connected branch can trigger deployment. Do not connect Render or enable a deploy during Phase 0.

This phase requires an agreed existing-repository path and local checkpoint. If the owner wants to defer GitHub connection and use local-only checkpoints, that waiver must be explicit and recorded. A remote push itself is optional.

### HTTP 403: GitHub is using the other project's account

The owner's push was denied as `teamcipher-2025` to `lawrencekier/My-Portfolio`. Commit author metadata is already configured locally and does not select the authenticated GitHub account. The local Phase 0 commit is safe; this optional-backup failure does not reopen the completed phase gate.

1. Open [GitHub](https://github.com/) and use your profile picture > **Switch account** to select `lawrencekier`. If necessary, use **Add account** and sign in to that account. Keep the other account available for its own project. See [GitHub account switching](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/switching-between-accounts).
2. In PowerShell at this portfolio root, select the intended authentication username only for this repository, then request browser authentication:

```powershell
Set-Location -LiteralPath 'C:\Users\PersonalPC\Desktop\Portfolio'
git config --local credential.https://github.com.username lawrencekier
git credential-manager github login --username lawrencekier --browser --force
```

3. Complete the GitHub browser prompt as `lawrencekier`, including any required MFA/authorization. If the browser shows the other account, switch to the intended account before authorizing. Keep passwords, tokens and device codes in the official authentication flow, not chat.
4. Verify the effective preference and retry the normal push:

```powershell
git config --get-urlmatch credential.username https://github.com/lawrencekier/My-Portfolio.git
git push -u origin main
```

Expected: the preference prints `lawrencekier`; the push is a normal fast-forward establishing upstream tracking. If the error still says `denied to teamcipher-2025`, the intended authentication was not selected; if it names `lawrencekier`, inspect that account's actual repository permissions and report the new error without secrets. Do not force-push.

The agent verified installed GCM `2.6.1` and its login flags using `git credential-manager github login --help`. No login, credential deletion, configuration change or push was performed by the agent. Repository-local credential selection is supported by [Git credential configuration](https://git-scm.com/docs/gitcredentials); [GitHub's GCM guide](https://docs.github.com/en/get-started/git-basics/caching-your-github-credentials-in-git) explains browser authentication and secure storage. Existing shared credential entries need no deletion. The owner must perform the login and push; success is not yet verified.

These post-checkpoint README/progress notes belong in the next reviewed commit. The existing Phase 0 commit does not need amendment to resolve authentication.

## Phase 0 manual acceptance checklist

Historical completed checklist: do not use this baseline inventory or six-file checkpoint for Phase 1. Use the current manual acceptance and 55-file checkpoint in [the Phase 1 guide](../../docs/phases/PHASE_1.md).

1. Open the approved specification and confirm the decisions, particularly no resume, optional project links, private drafts, MFA, media expiry and free-service limitations.
2. Open the progress file. Confirm that Phase 0 and its local commit are verified, future phases remain unapproved, and any optional-push issue is tracked separately.
3. Confirm the existing root contains only the expected documents and `.gitignore`; no application/dependency folders were created.
4. Confirm both original governing plans remain intact. Their baseline SHA-256 values are recorded in the progress file.
5. Confirm the existing root, branch and remote against the setup record above; continue at review/checkpoint without repeating initialization.
6. After a safe local repository is established, verify that environment paths match `.gitignore`:

```bash
git check-ignore --no-index -- .env .env.local apps/web/.env.local apps/api/.env.local
```

Expected: all four test paths print. These paths are probes; do not create secret files for this check. Also check the intended baseline files:

```bash
git check-ignore --no-index -- .gitignore README.md PROJECT_PROGRESS.md docs/APPROVED_SYSTEM_PLAN.md PORTFOLIO_SYSTEM_PLAN.md PORTFOLIO_MASTER_PHASE_PLAN.md
```

Expected: no paths print and exit status is `1`, meaning none are ignored. These ignore-engine checks have now passed in the actual project repository as well as the isolated fixture; owner verification can repeat them safely.

7. Review and create the approved local checkpoint using the commands above. Send the commit hash and verification result. Do not put secrets in the report.
8. Wait for checkpoint verification and explicitly approve Phase 1 before application work begins.

## Costs, security and rollback

The current documentation/read-only steps create no paid resources. Existing account plans/billing were not inspected. Supabase/Render quotas, inactivity behavior and the proposed deployment's limitations are documented in the approved specification and must be rechecked at their setup gates.

Keep `.env` files, tokens, private keys, database exports and private uploads out of commits. `.gitignore` does not remove secrets from existing history or stop someone explicitly force-adding a file.

Phase 0 has changed no application, database, storage or provider state. The four locally added files can be revised independently. The planned baseline commit also starts tracking the two original owner plans: blindly reverting that entire commit would remove those plans from the checkout. Preserve copies of the original plans before any reviewed rollback and use the actual verified commit hash to choose a safe procedure. Remote/data/provider changes require separate recovery procedures. No rollback, delete or Git-history rewrite was performed in the project.

## Next phase

Phase 2 will establish the approved database, authentication, authorization and storage foundations. It depends on owner acceptance of Phase 1, a verified owner checkpoint and separate explicit approval. Supabase setup will receive a beginner guide before implementation depends on it; no remote migrations, deployment or Phase 2 work is authorized yet. The exact current action is to test and checkpoint Phase 1 using its guide.
