# My-Portfolio

An approved plan for a professional monochrome developer portfolio and a secure owner dashboard using PERN, Supabase and Render.

**Current status:** Phase 0 documentation prepared and local Git setup verified on `main`, preserving the existing `9aa7884` commit and configured `origin`. Continue at **review identity, files and checkpoint**; initialization is already complete in this workspace. The owner's review/commit remains pending. No application has been scaffolded. There is no dev server, package manifest, dependency installation, database migration or deployment yet.

## Governing documents

- [Master phase plan](PORTFOLIO_MASTER_PHASE_PLAN.md): sequencing, tests, owner setup and phase approval gates.
- [Approved system specification](docs/APPROVED_SYSTEM_PLAN.md): decisions approved on 2026-12-11, including Phase 0 authorization only.
- [Progress and exact next action](PROJECT_PROGRESS.md): current verified state and outstanding work.
- [Original system plan](PORTFOLIO_SYSTEM_PLAN.md): discovery reference; approved decisions supersede its proposed defaults.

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

The `git` commands in the setup sections below work in either shell. The owner has now completed the remote check, fresh initialization, fetch, history inspection and mixed-reset steps in this workspace. Continue with staging/review rather than repeating them. Initialize only once; if a repository already exists, inspect its root, branch, remote and changes instead of repeating initialization.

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

## Phase 0 manual acceptance checklist

1. Open the approved specification and confirm the decisions, particularly no resume, optional project links, private drafts, MFA, media expiry and free-service limitations.
2. Open the progress file. Confirm that future phases are unapproved, local repository setup is verified, and owner review/commit is still pending.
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

Phase 1 will establish the approved application foundation, public/admin shells, shared components, routing, persistent monochrome themes and baseline test harness. It depends on the verified Phase 0 gate and separate owner approval. Before implementation the agent must explain its file boundary, dependencies, baseline checks and acceptance criteria.
