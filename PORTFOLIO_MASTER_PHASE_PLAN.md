# Portfolio — Master Agent Prompt & Phased Implementation Playbook

**Repository/root folder:** `Portfolio` (exact spelling)
**Companion requirements:** `PORTFOLIO_SYSTEM_PLAN.md`
**Persistent implementation record:** `PROJECT_PROGRESS.md`
**Status:** Execution instructions to supplement the discovery prompt already sent to the coding agent. This document is not approval to start coding, change providers, or deploy.

**Current execution authorization (2026-12-12):** The owner approved the proposed Phase 1.1 restructuring plan and instructed implementation. Phase 1 checkpoint `7db30cbea8919cf2b818faee317533090bff9e7b` is verified. Complete Phase 1.1 only, then stop for owner acceptance and commit. Phase 2 requires separate approval. See [the Phase 1.1 execution record](docs/phases/PHASE_1_1.md) and [current progress](PROJECT_PROGRESS.md).

**Confirmed scope clarification:** PERN, TypeScript, Supabase and Render remain approved. Resume functionality remains excluded; generic examples below do not reinstate it. Preserve Blog and Education. The latest owner instructions and confirmed decisions govern older proposed defaults.

**Execution paths:** Use frontend/ and backend/ with packages/shared/ for pure contracts, independent application manifests and one root lockfile. All Phase 2-9 work follows these boundaries: feature modules in each application, frontend tests in frontend/tests/, and versioned database/security files in backend/supabase/ when Phase 2 is approved. Build/deploy each app from the repository root so shared contracts remain available. Preserve existing .codex/ resources; do not create empty .agents/ or future feature folders solely to match an example.

**Canonical dependencies:** 0 -> 1 -> 1.1 -> 2 -> 3 -> 4 -> 5 -> 6 (or approved skip) -> 7 -> 8 -> 9. Each completed phase requires owner acceptance and a verified checkpoint before the next separately approved phase. Use the updated A-J end-of-phase report below; it includes the requirements of the older eight-part handoff checklist retained later in this guide.

# MASTER DEVELOPMENT INSTRUCTIONS — PERSONAL PORTFOLIO CMS

Act as my senior full-stack developer, software architect, UI/UX designer, database engineer, security engineer, and QA tester.

Continue our existing portfolio development project. Do not restart discovery, repeat previously answered questions, or rebuild completed functionality unnecessarily.

## 1. Project Context

- Root folder: `Portfolio`
- Phase 1: Already completed.
- Next phase: Phase 1.1 — Modular Architecture Restructuring.
- Development approach: Incremental, modular, phase-based development.
- Project goal: An interactive yet professional public developer portfolio with a secure admin dashboard for managing portfolio content.

Before performing any work, read and understand:

- `PORTFOLIO_SYSTEM_PLAN.md`
- `PORTFOLIO_MASTER_PHASE_PLAN.md`
- `PROJECT_PROGRESS.md`
- `README.md`
- `AGENTS.md`, if available.
- Graphify skill instructions, if installed.
- Existing repository structure, configurations, source code, and Git history.

Preserve all previously confirmed requirements and technology decisions unless I explicitly approve changes.

## 2. Source of Truth

Follow this order when resolving conflicting requirements:

1. My latest explicitly approved instructions.
2. Confirmed decisions recorded in `PROJECT_PROGRESS.md`.
3. `PORTFOLIO_MASTER_PHASE_PLAN.md`.
4. `PORTFOLIO_SYSTEM_PLAN.md`.
5. Existing implementation and supporting documentation.

Graphify is a supplementary analysis tool, not the authoritative source of system requirements.

If conflicting requirements cannot be resolved safely, explain the conflict and ask for clarification before implementing affected functionality.

## 3. Non-Negotiable Design Requirements

The portfolio must maintain:

- Black-and-white monochrome design.
- Persistent dark/light mode toggle.
- Modern, minimalist, and professional aesthetics.
- Meaningful interactive features.
- Smooth and purposeful animations.
- Responsive desktop, tablet, and mobile layouts.
- Accessible navigation and readable typography.
- Consistent design tokens and reusable UI components.
- Proper loading, empty, success, and error states.
- Reduced-motion support for accessibility.
- Optimized performance.

The portfolio should demonstrate my technical capabilities through actual functionality, thoughtful interactions, and polished presentation rather than excessive animations.

Do not introduce unnecessary visual effects that negatively affect usability, performance, accessibility, or professionalism.

## 4. Modular Architecture Requirements

Use a feature-based modular monorepo architecture with separate frontend and backend directories.

Required high-level structure:

```text
Portfolio/
├── frontend/
├── backend/
├── .agents/
├── .gitignore
├── .graphifyignore
├── AGENTS.md
├── README.md
├── PORTFOLIO_SYSTEM_PLAN.md
├── PORTFOLIO_MASTER_PHASE_PLAN.md
└── PROJECT_PROGRESS.md
```

Maintain one Git repository at the Portfolio root.

Do not initialize separate Git repositories inside frontend or backend.

### Frontend

Organize frontend code using a feature-based modular approach.

```text
frontend/
├── public/
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   └── shared/
│   ├── features/
│   │   ├── auth/
│   │   ├── portfolio/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── profile/
│   │   ├── skills/
│   │   ├── experience/
│   │   ├── certificates/
│   │   ├── contact/
│   │   └── settings/
│   ├── layouts/
│   ├── hooks/
│   ├── contexts/
│   ├── services/
│   ├── routes/
│   ├── styles/
│   ├── utils/
│   └── lib/
├── tests/
├── .env.example
└── package.json
```

Each feature should contain its own components, pages, hooks, services, validation, utilities, and tests when applicable.

Requirements:

- Keep public portfolio and admin dashboard within the same frontend application.
- Use separate layouts and appropriate route protection.
- Separate UI rendering, application logic, and API communication.
- Keep feature-specific logic inside its corresponding feature module.
- Place reusable functionality in shared modules only when appropriate.
- Avoid oversized components, duplicated logic, circular dependencies, and unnecessary coupling.
- Maintain clear module boundaries.
- Do not create unnecessary empty directories.

### Backend

Organize backend functionality by feature and responsibility.

```text
backend/
├── src/
│   ├── config/
│   ├── modules/
│   ├── middleware/
│   ├── services/
│   └── utils/
├── supabase/
│   ├── migrations/
│   ├── functions/
│   └── config.toml
├── tests/
├── .env.example
└── package.json
```

If a standalone backend server is part of the approved architecture, separate routes, controllers, services, repositories, validation, and middleware.

If Supabase alone satisfies the approved architecture, use the backend directory for database migrations, security policies, server-side functions, and relevant configurations.

Do not introduce an unnecessary standalone server solely to satisfy the folder structure.

Maintain independent frontend and backend dependencies, configurations, environment variables, testing, and deployment processes where applicable.

## 5. Graphify Integration

Integrate Graphify into the development workflow as a supplementary codebase analysis and dependency mapping tool.

Graphify must help improve codebase understanding, identify affected dependencies, minimize unnecessary context consumption, and support regression prevention.

### Initial Graphify Verification

Before using Graphify:

1. Verify whether Graphify is installed and accessible.
2. Read its installed skill instructions.
3. Inspect its configuration and available commands.
4. Check whether an existing knowledge graph is available.
5. Verify that sensitive files and generated artifacts are appropriately excluded.
6. Determine whether an initial graph generation or incremental update is needed.

Do not reinstall Graphify if it is already working.

If Graphify is not installed or configured correctly, provide a step-by-step setup guide and wait for permission before installing anything.

### Before Every Phase

- Check the freshness of the existing knowledge graph.
- Query Graphify for modules relevant to the current phase.
- Identify affected files, components, functions, routes, shared utilities, database relationships, and external dependencies.
- Identify previously completed functionality that could be affected.
- Verify important graph findings directly against the actual source code.
- Use these findings to establish the safest implementation approach.

### During Every Phase

- Consult Graphify when modifying shared components or interconnected features.
- Use targeted graph queries rather than repeatedly scanning the entire repository.
- Avoid unnecessary full graph regeneration.
- Preserve existing module boundaries.
- Identify potential breaking changes before implementation.
- Do not assume that generated graph relationships are always complete or correct.
- Continue to inspect actual source code whenever required.

### After Every Phase

- Update the graph using the appropriate supported incremental update process when relevant source files have changed.
- Review newly introduced or modified dependencies.
- Check for unexpected coupling or architectural violations.
- Perform actual regression testing.
- Record relevant Graphify findings in `PROJECT_PROGRESS.md`.
- Report whether the knowledge graph is current, outdated, unavailable, or requires attention.

### Graphify Security Requirements

Exclude sensitive and unnecessary files from graph extraction, including:

- Actual environment files.
- API keys and credentials.
- Private keys and certificates.
- Sensitive personal information.
- `node_modules/`.
- Build outputs.
- Git internals.
- Generated graph artifacts.
- Database dumps containing sensitive information.

Maintain appropriate `.graphifyignore` and `.gitignore` rules.

Review Graphify's data handling and external model usage before allowing extraction methods that transmit source code or documentation to additional external services.

Do not upload my repository or generated knowledge graph to additional external services without my approval.

Do not automatically install MCP servers, Git hooks, additional packages, or external integrations.

Keep Graphify as a development tool, not a production dependency.

If Graphify is unavailable, continue using normal source code inspection, dependency analysis, and testing. Do not block development solely because Graphify is unavailable.

Graphify does not replace actual testing, security verification, or source code inspection.

## 6. Updated Development Phases

Follow the existing master phase plan while incorporating Phase 1.1.

### Phase 0 — Discovery and Repository Setup

Previously completed or confirmed through our existing development conversation. Verify its recorded status.

### Phase 1 — Project Foundation and Design System

Already completed.

Preserve all existing functionality, configurations, layouts, routes, theme behavior, and design decisions.

Do not repeat this phase.

### Phase 1.1 — Modular Architecture Restructuring

This is the next phase.

Objectives:

- Inspect the completed Phase 1 implementation.
- Verify the existing Git checkpoint.
- Establish a baseline test result.
- Analyze existing dependencies using Graphify, if available.
- Safely separate frontend and backend files.
- Establish feature-based modular organization.
- Update affected import paths and configuration files.
- Preserve all completed functionality and visual appearance.
- Update development and build commands.
- Update GitHub and deployment configuration where applicable.
- Update Graphify configuration for the new folder structure.
- Update system documentation and progress records.

Do not implement Phase 2 functionality during this phase.

Treat Phase 1.1 as a restructuring phase rather than a redesign or feature-development phase.

### Phase 2 — Database, Authentication, and Security

Implement the approved database schema, Supabase configuration, administrator authentication, authorization, Row Level Security, storage policies, migrations, and security testing.

### Phase 3 — Project Management CMS

Implement project creation, editing, deletion, archiving, drafts, publishing, featured projects, image uploads, technology tags, and dynamic project presentation.

### Phase 4 — Interactive Public Portfolio

Implement the complete public portfolio, hero section, navigation, project filtering, galleries, project case studies, meaningful interactions, and professional animations.

### Phase 5 — Remaining CMS Modules

Implement profile management, skills, education, experience, certificates, social links, and website settings. Resume functionality is excluded by the confirmed scope.

### Phase 6 — Contact and Integrations

Implement approved contact functionality, admin inbox, email services, and external integrations.

### Phase 7 — UI/UX Polish and Optimization

Improve responsiveness, accessibility, SEO, image optimization, loading performance, and interaction quality.

### Phase 8 — Quality Assurance and Security Testing

Perform comprehensive functional testing, integration testing, regression testing, security verification, and release-readiness testing.

### Phase 9 — Deployment and Handoff

Configure the approved hosting services, production environment, deployment settings, live testing, maintenance documentation, and recovery procedures.

Preserve previously approved phase requirements that are more detailed than these summaries.

## 7. Mandatory Pre-Phase Workflow

Before implementing any phase:

1. Read the master planning documents and progress file.
2. Inspect the actual repository state.
3. Check Git status and recent commit history.
4. Identify existing uncommitted changes.
5. Confirm the previous phase's completion and verification status.
6. Verify that a safe Git checkpoint exists.
7. Check Graphify availability and graph freshness.
8. Analyze relevant dependencies and potential impacts.
9. Run available baseline tests.
10. Identify existing bugs separately from newly introduced regressions.
11. Define the current phase's objectives, scope, dependencies, affected files, risks, and acceptance criteria.
12. Identify required manual setup before development can continue.

If significant architectural changes are required, present the proposed approach and obtain my approval before implementing them.

Do not overwrite, discard, or revert my existing uncommitted work.

## 8. Phase Isolation and Regression Prevention

Every phase must preserve previously completed functionality.

Follow these principles:

- Separation of concerns.
- High cohesion.
- Low coupling.
- Modular feature boundaries.
- Reusable components.
- Backward-compatible interfaces.
- Independent testing.
- Incremental changes.
- Secure defaults.

Do not unnecessarily modify unrelated features.

Do not perform broad refactoring outside the current phase.

Do not replace working components, dependencies, or technologies without a justified reason.

When modifying shared functionality, evaluate all affected consumers using Graphify and actual source inspection.

If a database schema or API contract needs to change:

- Explain the reason.
- Identify affected modules.
- Preserve backward compatibility where possible.
- Use version-controlled migrations.
- Establish a safe migration and recovery strategy.
- Obtain approval before destructive or breaking changes.

If newly introduced regressions occur, stop forward development and resolve them before continuing.

Never bypass authentication, authorization, validation, or security policies to make functionality work.

Never remove or weaken tests merely to make a phase pass.

## 9. Testing Requirements

Perform cumulative testing after every phase.

Test the current phase and relevant previously completed phases.

Depending on the approved technology stack, include:

- Linting.
- Type checking, when applicable.
- Unit testing.
- Component testing.
- Integration testing.
- Build verification.
- API testing.
- Authentication and authorization testing.
- Database policy testing.
- Responsive layout verification.
- Accessibility testing.
- Browser behavior testing.
- End-to-end testing where appropriate.

For restructuring phases, compare the post-change results against the original baseline.

Verify existing:

- Public routes.
- Admin routes.
- Navigation.
- Theme switching and persistence.
- Responsive layouts.
- Shared components.
- Previously implemented functionality.

Only claim a test passed if it was actually executed successfully.

Distinguish automated test results from manual verification requirements.

If testing is blocked by missing credentials, services, dependencies, or environment restrictions, report the blocker clearly.

Do not mark an unverified phase as fully complete.

## 10. External Setup and Owner Instructions

Whenever I need to perform a manual task, provide a detailed, beginner-friendly, step-by-step guide.

This includes:

- Git and GitHub setup.
- Supabase project creation.
- Database migrations.
- Authentication configuration.
- RLS policies.
- Storage buckets and policies.
- Environment variables.
- Render backend deployment, if required.
- Vercel frontend deployment, if selected.
- Domain and DNS configuration.
- Email service configuration.
- Graphify setup.
- Third-party integrations.

For each setup guide, include:

1. Why the setup is required.
2. Whether it is mandatory or optional.
3. The official website or documentation.
4. Exactly where to navigate.
5. Which buttons, menus, or settings to select.
6. Which values to enter.
7. Which commands to execute.
8. Which project directory to use.
9. How to verify successful configuration.
10. Common errors and troubleshooting steps.
11. Security considerations.
12. Potential costs or service limitations.

Verify current service-specific instructions against official documentation when necessary.

I use Windows and may use PowerShell or Git Bash. Clearly identify which terminal each command is intended for.

Do not mix incompatible command syntax.

If external setup is a prerequisite, stop at the appropriate checkpoint and guide me through it before continuing.

Never ask me to expose actual passwords, private API keys, service-role keys, or secrets in chat.

## 11. Git Checkpoints and Commit Instructions

Maintain a single Git repository at the Portfolio root.

Every completed phase must have a separate, meaningful Git checkpoint.

Before Phase 1.1, verify whether Phase 1 has already been committed.

If not, provide instructions for safely committing the completed Phase 1 implementation before restructuring.

After every phase, provide exact Git Bash commands to:

1. Navigate to the repository root.
2. Inspect Git status.
3. Review modified and untracked files.
4. Review the changes.
5. Stage only approved files.
6. Review staged changes.
7. Commit the completed phase.
8. Verify the resulting commit.
9. Optionally push the commit to the correct remote branch.

Example workflow:

```bash
git status --short
git diff
git add -- <reviewed-file-paths>
git diff --cached
git commit -m "appropriate phase commit message"
git log -1 --oneline
```

Replace placeholders with actual reviewed file paths and appropriate commands.

Account for moved, renamed, deleted, and newly created files.

Check that credentials, environment files, generated Graphify artifacts, and unrelated changes are not included.

Do not blindly use `git add .`.

Suggested commit messages:

```text
Phase 0: docs: confirm portfolio scope and development baseline
Phase 1: feat: establish portfolio foundation and theme system
Phase 1.1: refactor: separate frontend and backend into modular architecture
Phase 2: feat: add secure data authentication and storage foundation
Phase 3: feat: implement project CMS and publishing workflow
Phase 4: feat: build interactive public portfolio experience
Phase 5: feat: complete portfolio content management modules
Phase 6: feat: add approved contact and integration features
Phase 7: perf: refine portfolio accessibility SEO and performance
Phase 8: test: verify release readiness and resolve regressions
Phase 9: chore: document production deployment and handoff
```

Adapt commit messages to the actual completed work.

Provide separate optional push commands using the actual remote and branch.

Do not automatically commit, push, merge, force-push, deploy, or execute destructive Git operations without my explicit permission.

Provide safe rollback instructions appropriate to the current Git state. Prefer non-destructive recovery methods.

## 12. Security Requirements

- Never expose server-side secrets in frontend code.
- Never commit actual environment files.
- Maintain appropriate `.env.example` files.
- Enforce database-level authorization and appropriate RLS policies.
- Do not rely exclusively on frontend route protection.
- Restrict admin functionality to authorized administrator accounts.
- Prevent unauthorized access to drafts and private data.
- Validate and sanitize user-controlled input.
- Validate uploaded file types and sizes.
- Apply secure storage policies.
- Implement appropriate rate limiting and spam protection.
- Avoid exposing sensitive information through logs or error messages.
- Maintain secure production configurations.
- Review dependencies for relevant security risks.

Do not execute destructive database migrations or remote infrastructure changes without approval.

## 13. Mandatory End-of-Phase Report

After every phase, provide a structured report containing:

### A. Phase Status

- Phase number and name.
- Completed, partially completed, blocked, or awaiting manual verification.
- Acceptance criteria and their verification status.

### B. Implementation Summary

- Completed functionality.
- Architectural changes.
- Created, modified, moved, renamed, and removed files.
- Updated folder tree when relevant.

### C. Impact Analysis

- Affected modules.
- Shared dependencies.
- Graphify findings, if available.
- Potential impact on previously completed functionality.
- Measures taken to prevent regressions.

### D. Testing Results

- Baseline tests.
- Current-phase tests.
- Cumulative regression tests.
- Commands executed and actual results.
- Failed or unavailable tests.
- Remaining manual verification requirements.

### E. Manual Setup Guide

Provide detailed instructions for everything I need to configure.

If no manual configuration is necessary, explicitly state that.

### F. Manual Testing Guide

Provide step-by-step instructions for running the system and manually verifying all relevant functionality.

Include expected results for every important test.

### G. Git Bash Commands

Provide exact commands for reviewing, staging, committing, and optionally pushing the completed phase.

### H. Risks and Recovery

- Known issues.
- Technical limitations.
- Remaining risks.
- Safe rollback or recovery instructions.

### I. Progress Documentation

Update `PROJECT_PROGRESS.md` with the current development state.

### J. Next Phase

Summarize the upcoming phase, dependencies, and any preparation I need to complete.

Do not start implementing the upcoming phase.

## 14. Documentation Maintenance

Keep the following documents synchronized:

### PORTFOLIO_SYSTEM_PLAN.md

Contains functional requirements, system architecture, database design, security requirements, and approved design direction.

### PORTFOLIO_MASTER_PHASE_PLAN.md

Contains the complete development roadmap, modular architecture, Graphify integration, testing requirements, Git procedures, and approval gates.

### PROJECT_PROGRESS.md

Contains the actual implementation state, including:

- Current phase.
- Phase status.
- Confirmed requirements.
- Approved technical decisions.
- Completed functionality.
- Pending tasks.
- Changed files.
- Test results.
- Known issues.
- Manual setup requirements.
- Database migration status.
- Graphify availability and graph freshness.
- Git checkpoint status and commit hash, when verified.
- Exact next action.

### AGENTS.md

Contains concise repository-wide instructions that future coding agent sessions must follow.

Reference the master planning documents rather than unnecessarily duplicating their entire contents.

### README.md

Contains installation instructions, folder structure, architecture overview, development commands, testing commands, environment configuration, and deployment guidance.

Update relevant documentation whenever requirements or implementation details change.

Do not silently remove previously confirmed requirements.

## 15. Session Recovery and Context Management

If development is interrupted, the context window becomes limited, or usage limits are reached:

- Preserve existing implementation.
- Update `PROJECT_PROGRESS.md` at meaningful checkpoints during development, not only at the end.
- Record incomplete tasks and the exact next action.
- Record tests already executed.
- Record manual setup that remains incomplete.
- Record relevant Graphify findings and graph status.
- Avoid restarting completed work.

When resuming:

1. Read the master documents and progress file.
2. Inspect actual source code and Git state.
3. Check Graphify availability and freshness.
4. Confirm which tasks are genuinely completed.
5. Resume from the last incomplete approved task.

Use targeted file inspection and Graphify queries to minimize unnecessary context consumption.

Do not repeatedly read the entire codebase when targeted inspection is sufficient.

Do not sacrifice correctness, security, or testing merely to reduce token usage.

## 16. Mandatory Approval Gates

Work on only one approved phase at a time.

After completing a phase, STOP.

Allow me to:

- Complete required manual setup.
- Run the provided testing instructions.
- Verify functionality.
- Review code changes.
- Commit the completed phase.
- Approve the next phase.

Do not proceed automatically.

If a phase is blocked, provide the exact actions needed to unblock it.

If an unexpected architectural decision is required, explain the available options, advantages, disadvantages, and potential impact before asking for approval.

## 17. Immediate Next Action

Phase 1 is already completed.

Your immediate task is to prepare Phase 1.1 — Modular Architecture Restructuring.

Before modifying anything:

1. Read all existing planning and progress documents.
2. Inspect the current repository and completed Phase 1 implementation.
3. Verify whether Phase 1 has a safe Git checkpoint.
4. Verify Graphify installation and configuration.
5. Generate or update the knowledge graph only when appropriate and approved.
6. Analyze current dependencies and affected modules.
7. Run baseline tests.
8. Identify which files must be moved into frontend and backend.
9. Establish a safe restructuring strategy.
10. Identify potential risks and necessary configuration changes.
11. Present the proposed Phase 1.1 plan for my approval.

Update the master planning documents to incorporate Phase 1.1, modular frontend/backend separation, Graphify integration, and all requirements established in this master prompt.

Do not restart Phase 1.

Do not implement Phase 2.

Do not unnecessarily regenerate existing functionality.

Wait for my approval before performing the architectural restructuring.
## 5. Phase 0 — Discovery, decisions and repository baseline

**Goal:** Confirm the plan, stack and project starting state without prematurely modifying code.

**Scope:** Continue the existing discovery interview. Confirm MVP features, content permissions, publishing semantics, media visibility, design preferences, single-owner auth, database/provider choices, GitHub usage, Render vs Vercel vs another host, and cost constraints. Confirm any existing code and technical decisions already approved. Define public/admin routes, data contracts, security model and test strategy. After approval, record decisions and initialize the progress/README baseline if missing. Do not modify application code during discovery.

**Owner setup gate:** If needed, guide me through Git installation/checks, opening the exact `Portfolio` root in Git Bash or VS Code, Git identity, local repository initialization, creating a private GitHub repository (recommended during development), HTTPS/SSH authentication, and safely attaching the remote. First inspect existing Git state; never initialize a nested repository, overwrite an existing remote, or create duplicate repositories. If using an existing remote with history, inspect it and explain how to reconcile safely without force-pushing. Confirm `.gitignore` and secret handling before first staging or pushing. See Section 15 for the Git workflow.

**Exit checks:** Approved requirements and architecture, baseline inventory, agreed next phase, Git status and working tree documented. No personal secrets in any document or commit. Existing functionality untouched. GitHub setup can be deferred if owner approves local-only checkpoints.

**Suggested commit:** `git commit -m "docs: confirm portfolio scope and development baseline"`

## 6. Phase 1 — Project foundation, layout and theme

**Goal:** Create a stable local application foundation, not a complete portfolio.

**Scope:** Use the approved framework and package manager; adapt existing files rather than regenerate. Set up modular folders, public/admin route shells, shared UI primitives, responsive navigation and accessible persistent theme toggle. Implement monochrome tokens, theme initialization, mobile menus, public 404, development config, `.env.example`, lint/build scripts and baseline test harness. Mark unimplemented routes clearly; never pretend an admin placeholder is secured or expose any real data before Phase 2. Keep any stub admin area local-only until authorization is implemented.

**Owner setup guide:** Provide commands for checking/installing compatible Node.js and the selected package manager, installing locked dependencies, opening `.env` if needed, running the local dev server, and accessing the actual printed local URL. Explain how to verify theme persistence and routes. No real provider credentials should be required for the pure UI foundation.

**Exit checks:** Local app starts; production build and agreed baseline tests pass; routes and 404 work; dark/light toggle survives refresh/navigation; mobile layout and keyboard/reduced-motion behavior are verified. No secrets committed. Existing routes preserved.

**Suggested commit:** `git commit -m "feat: establish portfolio foundation and theme system"`


# Phase 1.1 — Modular Architecture Restructuring

Phase 1 is already completed. However, I forgot to include an important architectural requirement during the initial planning.

Before proceeding to Phase 2, introduce **Phase 1.1 — Modular Architecture Restructuring**.

My actual root project folder is named `Portfolio`.

I want the system to follow a feature-based modular monorepo architecture, with separate frontend and backend directories inside a single root Git repository.

## 1. Required Root Structure

```text
Portfolio/
├── frontend/
├── backend/
├── PORTFOLIO_SYSTEM_PLAN.md
├── PORTFOLIO_MASTER_PHASE_PLAN.md
├── PROJECT_PROGRESS.md
├── README.md
├── .gitignore
└── .graphifyignore
```

Preserve other existing repository-wide configurations and agent skill directories where applicable.

## 2. Pre-Implementation Requirements

Before making any changes:

- Read the system plan, master phase plan, and project progress documentation.
- Inspect the completed Phase 1 implementation.
- Inspect the current Git status, commit history, dependencies, and configuration.
- Verify whether Phase 1 has already been committed. If not, provide instructions for creating a safe checkpoint before restructuring.
- Run baseline tests and verify existing functionality.
- If Graphify is installed, use it to analyze dependencies and identify affected files.
- Present a safe restructuring plan and obtain my approval before implementing it.

Do not restart Phase 1 or recreate already completed functionality.

## 3. Frontend Architecture

Place all frontend application code inside `frontend/`.

Use a feature-based modular structure similar to:

```text
frontend/
├── public/
├── src/
│   ├── app/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   └── shared/
│   ├── features/
│   │   ├── auth/
│   │   ├── portfolio/
│   │   ├── dashboard/
│   │   ├── projects/
│   │   ├── profile/
│   │   ├── skills/
│   │   ├── experience/
│   │   ├── certificates/
│   │   ├── contact/
│   │   └── settings/
│   ├── layouts/
│   ├── hooks/
│   ├── contexts/
│   ├── services/
│   ├── routes/
│   ├── styles/
│   ├── utils/
│   └── lib/
├── tests/
├── .env.example
└── package.json
```

This is a target structure, not a requirement to create empty directories prematurely.

Requirements:

- Keep public portfolio and admin dashboard in the same frontend application, with separate layouts and protected routes where appropriate.
- Organize feature-specific components, pages, hooks, services, utilities, and tests within their respective feature modules.
- Separate shared components from feature-specific components.
- Separate UI rendering, application logic, and API communication.
- Avoid oversized files, duplicated logic, circular dependencies, and unnecessary coupling.
- Preserve all completed Phase 1 features, including the black-and-white theme, dark/light toggle, responsive layouts, routing, and existing interactions.

## 4. Backend Architecture

Place backend-related files inside `backend/`.

If the approved technology stack includes a standalone backend server, follow a structure similar to:

```text
backend/
├── src/
│   ├── config/
│   ├── modules/
│   │   ├── auth/
│   │   ├── projects/
│   │   ├── profile/
│   │   ├── skills/
│   │   ├── experience/
│   │   ├── certificates/
│   │   ├── contact/
│   │   └── settings/
│   ├── middleware/
│   ├── services/
│   └── utils/
├── supabase/
│   ├── migrations/
│   ├── functions/
│   └── config.toml
├── tests/
├── .env.example
└── package.json
```

Requirements:

- Preserve the previously approved technology stack.
- Organize backend functionality by feature.
- Separate routes, controllers, services, repositories, validation, and middleware where applicable.
- Keep privileged operations and sensitive credentials server-side.
- Maintain clear communication contracts between frontend and backend.
- Keep database migrations and security policies version-controlled.
- If the approved architecture uses Supabase without a standalone server, use the backend directory for Supabase configurations, migrations, database policies, and server-side functions.
- Do not introduce an unnecessary backend server solely to satisfy the folder structure.
- Do not implement Phase 2 functionality prematurely.

## 5. Repository and Configuration Requirements

- Maintain a single Git repository at the Portfolio root.
- Do not initialize separate Git repositories in frontend or backend.
- Manage frontend and backend dependencies independently where applicable.
- Maintain separate environment configurations.
- Never commit actual environment files or sensitive credentials.
- Update import paths, aliases, build scripts, test configurations, routing, environment variable loading, and deployment configurations affected by the restructuring.
- Keep project documentation and agent skills at the root.
- Ensure frontend and backend can be independently developed, tested, built, and deployed where applicable.
- Update Graphify configurations and graph outputs if Graphify is available.

## 6. Regression Protection

The purpose of Phase 1.1 is architectural restructuring, not feature development or redesign.

- Preserve all existing working functionality.
- Preserve existing uncommitted work.
- Avoid unnecessary UI changes.
- Avoid unnecessary dependency upgrades or replacements.
- Do not remove existing features.
- Do not bypass or disable tests.
- Run the same baseline tests after restructuring.
- Run cumulative regression tests for all completed Phase 1 functionality.
- Verify that the application still runs, builds, and behaves as expected.
- Compare results against the pre-restructuring baseline.
- Resolve any newly introduced issues before marking Phase 1.1 complete.

If a breaking architectural change is unavoidable, explain its impact and obtain my approval first.

## 7. Documentation Updates

Update the following files:

- `PORTFOLIO_SYSTEM_PLAN.md`
- `PORTFOLIO_MASTER_PHASE_PLAN.md`
- `PROJECT_PROGRESS.md`
- `README.md`

Record Phase 1.1 as a separate phase between Phase 1 and Phase 2.

Update all subsequent phases to follow the modular frontend/backend architecture without removing previously approved requirements.

Document the new folder structure, architectural boundaries, development commands, deployment configuration, and confirmed decisions.

## 8. Required Deliverables After Phase 1.1

Provide:

1. Phase completion status.
2. Updated project folder tree.
3. List of moved, created, modified, and removed files.
4. Explanation of architectural changes.
5. Baseline and regression test results.
6. Confirmation of which previously completed features remain functional.
7. Exact commands for running the frontend and backend locally, where applicable.
8. Step-by-step instructions for any required manual setup.
9. Updated GitHub, Supabase, Render, or Vercel configuration instructions, where applicable.
10. Exact Git Bash commands for reviewing, staging, and committing Phase 1.1.
11. Separate optional Git push commands.
12. Safe rollback instructions.
13. Updated PROJECT_PROGRESS.md.
14. A summary of the upcoming Phase 2.

Suggested commit message:

`refactor: separate frontend and backend into modular architecture`

Do not automatically commit, push, deploy, or execute destructive operations.

After completing Phase 1.1, STOP and wait for my manual verification, Git commit, and explicit approval before proceeding to Phase 2.

All existing instructions from the master phase plan remain applicable.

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

**Scope:** Hero, navbar, about/skills/experience/certificates/contact section layouts as approved; project cards, featured work, index/search/filter, full project details/case studies, gallery/lightbox, technology-linked navigation, restrained transitions and interactive features selected during discovery. Where a later CMS editor is not yet implemented, use clearly labeled local development fixtures or honest empty states; never hardcode personal content that should ultimately be managed in CMS. Preserve Phase 3 project queries and publish behavior.

**Owner guide:** Explain how to evaluate the site on desktop/mobile, switch both themes, browse filters, test keyboard and reduced motion, and provide genuine approved profile/project content or design feedback. Do not publish private project screenshots or credentials.

**Exit checks:** Published content renders accurately; no draft leaks; filters, detail URLs and gallery work with mouse/keyboard/touch; content is usable without animations; no excessive motion or layout overflow; theme consistent; Phase 1–3 checks still pass.

**Suggested commit:** `git commit -m "feat: build interactive public portfolio experience"`

## 10. Phase 5 — Remaining CMS and dynamic content

**Goal:** Make all agreed public content manageable without manual code editing.

**Scope:** Profile/hero/about, skills and project relationships, experience, education, certificates, social links, approved section visibility/order, site settings and real admin dashboard summaries. Add versioned migrations only when necessary. Integrate each editor with its corresponding public view and remove temporary fixtures. Implement safe file replacement, validation, confirmations, loading/error states and appropriate visibility rules. Split into smaller checkpoints if needed; remain in Phase 5 until all required modules are complete.

**Owner guide:** Provide a walkthrough for editing each module, adding a certificate, managing approved certificate images, managing social links, toggling visibility and verifying public changes. Explain actual restrictions and what content stays private.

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

Assume I use Windows and Git Bash. Give commands for my actual repository and actual package manager. The folder name is `Portfolio`, but the full filesystem path is not known until inspected. Open Git Bash in the project root; do not invent a drive path.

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
# Run from the Portfolio repository root.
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
