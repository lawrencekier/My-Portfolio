# Approved portfolio system specification

- **Approved:** 2026-12-11, Asia/Singapore
- **Authorization:** The owner completed Phase 1 at `7db30cb` and separately approved Phase 1.1 restructuring on 2026-12-12; Phase 2 and later phases remain gated.
- **Execution guide:** [PORTFOLIO_MASTER_PHASE_PLAN.md](../PORTFOLIO_MASTER_PHASE_PLAN.md)
- **Original requirements:** [PORTFOLIO_SYSTEM_PLAN.md](../PORTFOLIO_SYSTEM_PLAN.md)
- **Current state and next action:** [PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md)

## 1. Authority and phase boundaries

The owner's explicit decisions govern product scope. The master phase plan governs sequencing, setup, non-regression, verification, checkpoint instructions and phase gates. This document records the specification approved in the conversation; it does not authorize all implementation phases.

Phase 0 was completed at verified checkpoint `911a8bf`; Phase 1 is complete at `7db30cb`. The owner separately approved the Phase 1.1 modular restructuring plan on 2026-12-12; see [its execution record](phases/PHASE_1_1.md). Phase 2 and later phases still require separate approval. Do not automatically commit, push, deploy, apply remote migrations, create paid resources or perform destructive operations.

The confirmed working directory is `C:\Users\PersonalPC\Desktop\Portfolio`. Although the original playbook says `Portfollio`, the owner accepted the currently opened folder during discovery. Preserve its current name and do not create another nested project root.

The owner selected the existing repository `https://github.com/lawrencekier/My-Portfolio.git`. Read-only inspection found `main` at `9aa78844984067943e3bb6ae93fb4bcf15730903`, one initial commit, and only `README.md` containing the heading `# My-Portfolio`. Preserve this heading and history while extending its documentation. Recheck the remote before the owner's local setup; do not attach unrelated local history or overwrite later remote work.

## 2. Goals and approved scope

- Serve a combination of recruiters, employers, clients and collaborators, emphasizing project exploration and getting to know the owner.
- Provide a public portfolio and a secure, single-owner content management dashboard.
- Launch with three owner-supplied projects; support additional projects through the CMS.
- Use a scrolling homepage, projects index and dedicated project detail pages.
- Include About, Skills, Projects, Experience, Education, Certificates, Contact and a basic Blog. Education and Blog carry forward from the owner's initial affirmative answer; the owner subsequently excluded the resume.
- Exclude resume content, uploads, database fields, navigation and routes.
- Manage personal information, portfolio content, approved presentation settings and public links through the CMS.
- Use free services within provider quotas and a provider-supplied domain initially.
- Never fabricate identity, professional titles, achievements, credentials, project links, metrics or other personal content.

Actual display name, title, introduction, photos, project descriptions, screenshots, links and permitted public contact details remain owner content-entry tasks before launch. Their absence does not justify invented production content. Use honest empty states or clearly labeled local development fixtures during the relevant phases.

### Project presentation and privacy

Each project has a concise summary and optional case-study sections: problem, role, solution, features, challenges, process and outcomes. Empty optional sections are hidden.

Live/demo and source-code URLs are optional independently. Render a visit/source action only when a valid permitted URL exists. A public case study may describe a private codebase using owner-approved text and images without linking to the code or a live demo. A wholly private project stays unpublished. Publishing is an explicit owner decision about the displayed content, not permission to expose a private repository or underlying application data.

## 3. Approved stack and application boundaries

| Concern | Choice |
| --- | --- |
| Stack | PERN: PostgreSQL, Express, React, Node.js |
| Frontend | React, Vite, TypeScript, React Router |
| Styling | Tailwind CSS and semantic CSS custom properties |
| Motion and icons | CSS transitions, Motion where useful, Lucide |
| Editor | Tiptap toolbar using open-source extensions |
| Backend | Node.js, Express, TypeScript |
| Database | Supabase PostgreSQL |
| Identity and files | Supabase Auth and Supabase Storage |
| Validation | Shared Zod schemas plus database constraints |
| Tests | Vitest, React Testing Library, Supertest, Playwright and accessibility checks |
| Package management | npm workspaces and a tracked package-lock.json |
| Version control | Git and the owner's existing GitHub repository |
| Hosting | Render Static Site for React; Render Web Service for Express |

Select compatible, maintained dependency versions and a supported Node.js LTS version during Phase 1. Pin the resolved versions in the lockfile. No dependencies were installed in Phase 0. Tiptap's [open-source editor](https://tiptap.dev/docs/editor/getting-started/overview) supplies the required toolbar without paid editor services.

### Data flow

1. Public React pages read only published, public-safe data directly through Supabase's client API and RLS. Public browsing does not depend on Express waking up.
2. Supabase Auth handles owner password authentication and authenticator MFA.
3. Admin content operations go through Express. The backend verifies the signed identity, owner authorization and required MFA assurance before executing validated operations using the owner's authenticated database context. RLS independently protects data.
4. Uploads go through the validated media-management flow and storage policies. Draft/private media stays protected.
5. Contact submissions go to a narrow Express endpoint. Privileged server access, if necessary for message persistence, is isolated from general admin data access and never exposed to the browser.

Use Supabase clients and versioned SQL migrations; an additional ORM, database provider or separate Redis service is not part of the approved baseline.

### Planned folders

```text
frontend/              React public website and admin; feature modules under src/features
backend/               Express backend; feature modules under src/modules
packages/shared/       Validation schemas and data contracts
backend/supabase/      Future versioned database/security configuration (Phase 2)
frontend/tests/e2e/    Browser acceptance and regression checks
docs/                  Approved specification and setup guides
```

The frontend/backend paths replace the Phase 1 apps/web and apps/api layout during approved Phase 1.1. Each app has its own manifest and environment example; one root npm lockfile preserves version consistency. Features depend on shared components/contracts, not composition/routes/layouts. Shared contracts must not import either application. Database/auth/storage remain future Phase 2 work. Preserve the existing .codex resources without duplicating installations. See the phase guide for verified commands and acceptance.

## 4. Public and admin page map

| Public route | Purpose |
| --- | --- |
| `/` | Hero, About, Skills, Featured Projects, Experience, Education, Certificates, Contact and footer |
| `/projects` | Published projects with search, category and technology filters |
| `/projects/:slug` | Summary, optional case study, role, technologies, gallery and permitted links |
| `/blog` | Published articles |
| `/blog/:slug` | Article title, excerpt, optional cover and formatted body |
| Unavailable routes | Accessible not-found state without private-record disclosure |

Optional empty homepage sections are hidden. Missing project covers have an intentional text-first layout rather than fabricated screenshots. Publication requires a title, unique valid slug and summary; supplied images require appropriate alt text. Full case studies and external links are optional.

| Admin route | Purpose |
| --- | --- |
| `/admin/login` | Owner password authentication |
| `/admin/mfa` | Required authenticator challenge/enrollment flow |
| `/admin` | Redirect to dashboard |
| `/admin/dashboard` | Actual content counts, recent updates and quick actions |
| `/admin/projects` | Search/filter project list and category management |
| `/admin/projects/new` | Create project draft |
| `/admin/projects/:id/edit` | Edit working draft |
| `/admin/projects/:id/preview` | Authenticated private preview |
| `/admin/blog` | Article list |
| `/admin/blog/new` | Create article draft |
| `/admin/blog/:id/edit` | Edit article working draft |
| `/admin/blog/:id/preview` | Authenticated article preview |
| `/admin/profile` | Hero, biography, permitted public contact information and photo |
| `/admin/skills` | Skills, categories, approved icons and ordering |
| `/admin/experience` | Professional history |
| `/admin/education` | Education history |
| `/admin/certificates` | Certificate records, images and verification links |
| `/admin/social-links` | Platforms, labels, URLs, visibility and order |
| `/admin/media` | Validated assets, usage references and safe cleanup |
| `/admin/messages` | Private submissions, read/archive/trash actions and email-client replies |
| `/admin/settings` | Navigation labels, section visibility/order, buttons, SEO, branding and footer |
| `/admin/trash` | Recover and explicitly purge eligible items |
| `/admin/account` | Password changes, MFA status and account/security actions |
| Unavailable admin routes | Appropriate authenticated/not-found or denial state |

Frontend route guards improve navigation but do not grant authorization. During Phase 1, unfinished admin shells remain local-only, carry no real private data and are not represented as secured functionality.

## 5. Editing, publishing and recovery semantics

- Projects and articles have a currently published snapshot and a separate working draft. Saving a draft cannot change public text, links, images, category or technology associations.
- Publishing validates the draft and atomically updates the public revision and its relationships.
- Keep one active working draft per item. A version-history user interface is outside the launch scope.
- Published slugs remain fixed initially to preserve shared URLs.
- Unpublishing, archiving or trashing removes public record access and prevents new public media links for assets no longer referenced by published content.
- Restore projects/articles to draft, with explicit republication required. Restore other trashed content to a hidden state until the owner explicitly publishes/shows it.
- Other editors use a clearly labeled **Save & publish** action. Durable saved drafts initially apply to projects and articles; edits are not silently autosaved to the live site.
- Provide unsaved-change protection and visible validation, loading, empty, success, failure and retry states.
- Use accessible move-up/down ordering. Drag-and-drop is deferred.
- Retain trash until explicitly purged. Permanent deletion requires confirmation and dependency/reference checks.
- Referenced skills/assets cannot be permanently deleted while retained content requires them. Explain the effect before hiding/trashing shared content.
- No automated trash retention deadline, scheduled publishing or automatic destructive cleanup is approved.

Section/navigation controls govern presentation. Confidentiality must be enforced independently through publication/visibility policies; hiding a navigation item is not access control.

## 6. Logical database schema

Concrete SQL migrations are Phase 2 work. The following is the approved logical model. Use UUID record identifiers, composite mapping keys, UTC `timestamptz` audit fields, explicit foreign keys, unique constraints and appropriate checks. Domain dates use date fields with intentional display precision.

| Table | Main fields and relationships |
| --- | --- |
| `admin_users` | `user_id` referencing `auth.users`, provisioning timestamp; restricted authorization records |
| `profile` | Singleton ID, name, headline, introduction, biography, photo asset/alt text, public email, general location, availability, updated timestamp |
| `site_settings` | Singleton ID, site title, SEO defaults, navigation/section settings, button labels/targets, logo/favicon asset references, default theme, footer, updated timestamp |
| `social_links` | ID, profile FK, platform, label, URL, order, visibility, trash/audit fields |
| `skill_categories` | ID, name, order and audit fields |
| `skills` | ID, category FK, name, approved icon key, order, visibility, trash/audit fields |
| `project_categories` | ID, name, unique slug, order and audit fields |
| `projects` | ID, stable unique slug, lifecycle status, published/working revision references, publication/trash/audit timestamps |
| `project_revisions` | ID, project FK, title, summary, rich-text document, category FK, role, development status, optional case-study data/dates, optional source/demo URLs, featured/order values, audit fields |
| `project_revision_skills` | Revision FK and skill FK; unique pair |
| `project_revision_media` | Revision FK, asset FK, cover/gallery role, alt text, caption, order; at most one cover per revision |
| `posts` | ID, stable unique slug, lifecycle status, published/working revision references, publication/trash/audit timestamps |
| `post_revisions` | ID, post FK, title, excerpt, rich-text document, tags and audit fields |
| `post_revision_media` | Revision FK, asset FK, placement/role, alt text and order |
| `experiences` | ID, organization, position, start/end dates, description, order, visibility, trash/audit fields |
| `education` | ID, institution, program, start/end dates, description, order, visibility, trash/audit fields |
| `certificates` | ID, title, issuer, issue date, optional credential URL and image asset/alt text, order, visibility, trash/audit fields |
| `media_assets` | ID, unique bucket/path, verified media type, byte size, dimensions, lifecycle/trash/audit metadata |
| `messages` | ID, unique submission identifier, name, email, optional subject, message, read/archive/trash/audit timestamps |
| `rate_limit_buckets` | Private hashed scope/identifier, time window, counter and expiry; no public access |

### Relationships and integrity

- Auth users map to controlled owner authorization; a user-editable profile field never grants ownership.
- A profile has social links. Categories group skills/projects.
- Projects/posts own revisions; each published/working pointer must reference a revision belonging to that same parent.
- Project revisions map many-to-many to skills and media; post revisions map to media. Asset references are also used by profile/settings/certificates.
- Public revision/media/skill queries must resolve only the parent's current published revision and visible, non-trashed related records.
- Expose only public-safe columns/views; private revision pointers and operational data are not part of public payloads. Views must honor RLS.
- Enforce valid states, dates, URLs/length boundaries where appropriate, unique slugs, unique mappings, singleton profile/settings and intentional cascade/restrict behavior.
- Index actual publication, lookup and ordering queries; avoid speculative indexes.
- Use transactions for publication and related mutations. Storage writes and database writes need compensation/reference-safe orphan handling because they do not share one transaction.
- Version and review migrations. Never edit an already-applied shared migration or reset existing remote data as a shortcut.

## 7. Monochrome design and interaction system

Use an editorial layout, strong typography, generous whitespace and restrained project cards. Share tokens and accessible primitives between public and admin layouts; the admin prioritizes efficient forms/tables.

| Token | Dark | Light |
| --- | --- | --- |
| Background | `#090909` | `#FFFFFF` |
| Surface | `#141414` | `#F6F6F6` |
| Elevated surface | `#1E1E1E` | `#EEEEEE` |
| Primary text | `#F5F5F5` | `#111111` |
| Secondary text | `#A3A3A3` | `#525252` |
| Border | `#303030` | `#D4D4D4` |
| Primary button | White background/dark text | Dark background/white text |
| Focus | Light visible indicator | Dark visible indicator |

Verify actual contrast in context. Use professional sans-serif typography and restrained monospace metadata. Interface feedback uses text/icons as well as visual styling; no chromatic brand accent is approved. Actual project images may retain their original colors.

The first visit follows the device theme. A saved explicit preference is shared across public/admin navigation and refresh; provide a way to return to system preference. Initialize the theme before visible rendering and support all states/screens in both modes.

Approved interactions: project search/filtering, accessible screenshot lightbox/gallery, active section navigation, skill-to-project links, expandable experience details, copy-email feedback and restrained entrance/hover/focus transitions. All essential actions work with keyboard, mouse and touch. Respect reduced motion and keep content available without animation. Avoid scroll hijacking, forced intros and excessive visual effects.

Target WCAG 2.2 AA with semantic structure, labels, focus management, dialog keyboard behavior, alt text, status announcements and responsive phone/tablet/desktop layouts. Accessibility compliance is a test target, not a Phase 0 verification claim.

## 8. Authentication, media and contact security

### Owner authentication and authorization

- One pre-provisioned owner, no public registration.
- Password plus authenticator-based TOTP MFA. Enforce owner and required MFA assurance for private/admin operations at trusted boundaries and applicable database/storage policies.
- Validate signed tokens server-side, handle expiry/refresh/logout, and never trust client role flags or editable user metadata for authorization.
- Use narrowly scoped authorization helpers, safe search paths and explicit grants where a database helper is necessary. Avoid recursive RLS.
- Keep private admin provisioning records restricted. Publishable frontend keys provide no authority beyond the tested access policies.
- Privileged server credentials never go into frontend variables, URLs, logs, commits or chat.
- Test password/MFA lockout recovery through an owner-controlled provider procedure before Phase 2 closes. Self-service reset email is not a functioning feature until an appropriate sender is configured and verified.

Supabase's [default email service](https://supabase.com/docs/guides/auth/auth-smtp) has recipient and rate restrictions and is best-effort. Additional email services require an explicit setup decision; automated message notifications are deferred.

### Rich text, links and files

- Allowlist editor nodes/formatting, validate documents at trusted boundaries and safely render content. No arbitrary executable HTML, scripts or embeds.
- Validate link schemes and lengths, use safe external-link behavior and reject unsafe protocols.
- Accept JPG, PNG and WebP up to 5 MB each. Verify uploaded content, size and decoded dimensions; enforce storage restrictions and safe unique paths. Optimize images without relying on paid media add-ons.
- Hosted video, SVG/HTML uploads, resume PDFs and certificate PDFs are outside the approved launch scope. Video/demo destinations may be external links.
- Use protected media storage and short-lived access URLs, proposed at five minutes. Issue new public links only while an eligible published/visible reference exists. Do not revoke an asset still legitimately referenced elsewhere.
- Previously issued links may work until expiry; cached/downloaded copies cannot be recalled. Test this agreed boundary rather than claim instant revocation. See [Supabase storage access control](https://supabase.com/docs/guides/storage/security/access-control).
- Confirm file deletion/replacement and preserve referenced assets. Keep draft assets out of public metadata, lists and static build output.

### Contact and operational protections

- Provide email/social links and a validated contact form with a private admin inbox.
- Apply request/field limits, server validation, database-backed rate limits and honeypot protection. In-memory limits alone cannot survive a free backend restart.
- Persist messages before reporting success. Use submission identifiers to handle retries without duplicate acceptance. Show clear waiting/failure/retry states during backend startup.
- Deny public message listing and general direct inserts. Isolate any privileged contact insertion to the narrow validated endpoint.
- Reply through the owner's email client. Email notifications, CAPTCHA providers and other integrations require separate approval if later needed.
- Use HTTPS, appropriate CSP/security headers, restricted CORS, safe session handling, dependency review and minimal private logging. CORS and noindex are not authorization.
- Document manual database/storage backup and restore procedures, including external settings and auth recovery. A Git revert does not restore database rows, files or provider settings.

## 9. SEO, performance and cost boundaries

At launch, use a polished portfolio-wide social-sharing card. Project/article links open the correct page, but social platforms may display the general portfolio title/image. Individual browser titles/descriptions, canonical handling, public entry-route sitemap/robots configuration and crawlable published links are included. Exclude admin, drafts and private previews from indexing and generated public data.

Reliable dynamic project-specific social cards are deferred. A static SPA can present a not-found screen while its initial HTML response returns HTTP 200; true server-generated 404s require additional rendering support. Google's [JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) describes why browser-rendered content has crawler trade-offs. Never promise ranking or index timing.

Optimize image sizes, lazy loading, fonts, layout stability and bundles. Aim for the original plan's LCP/INP/CLS targets; distinguish measured development lab results from real-user field metrics.

Free-tier facts checked during discovery on 2026-12-11:

- [Supabase Free](https://supabase.com/pricing): 500 MB database, 1 GB file storage, usage quotas and project pausing after one week of inactivity. Existing project availability and data remain unverified.
- [Render free web services](https://render.com/docs/free): idle spin-down after 15 minutes and roughly one minute to wake. This affects admin/contact operations; direct public Supabase reads avoid this particular backend dependency. Account quotas can suspend services or cause charges when billing is enabled.
- [Render Static Sites](https://render.com/docs/static-sites): CDN hosting and a platform-supplied domain, with workspace usage limits.

Check account billing, available spending controls and current provider limits before deployment. No paid upgrades, custom-domain purchase or paid automatic backup service is approved. A zero-budget deployment does not guarantee continuous availability.

## 10. Phases, dependencies and acceptance gates

The following table follows the master execution guide. Each phase depends on the preceding accepted checkpoint. Begin only an explicitly approved phase; stop after its handoff.

| Phase | Scope | Main acceptance gate |
| --- | --- | --- |
| 0 | Approved decisions, documentation, repository baseline | Specification/baseline recorded; existing GitHub history reconciled safely; owner checkpoint verified |
| 1 | React/Express foundation, layouts, routing, theme, shared primitives and test harness | Local startup/build/checks, responsive navigation, both themes and keyboard/reduced-motion checks |
| 2 | Migrations, database/auth/MFA/authorization and storage | Owner login/logout/recovery; anonymous/non-admin/owner and insufficient-MFA direct-access tests |
| 3 | Project CMS and secure publishing | Draft/preview/publish/unpublish, images/associations, optional links and privacy work without redeployment |
| 4 | Public portfolio and interactions | Real published queries, filters, gallery and navigation usable across devices/input methods |
| 5 | Remaining CMS, blog, education and settings | All approved content editable; actual dashboard values; temporary public fixtures removed |
| 6 | Contact form and private inbox | Validated persistence, retry/abuse handling, private inbox and email-client replies |
| 7 | Design/accessibility/SEO/performance polish | Measured quality checks and documented SPA limitations; no regressions |
| 8 | Full QA, security and release readiness | Required cumulative checks pass; no unresolved critical security/data-loss issues |
| 9 | Explicitly approved deployment and handoff | Live public/admin workflows, migration state, HTTPS, rollback and maintenance verified |

Before each phase: read progress/current code, inspect changes, explain scope/dependencies/affected files, run actual baseline checks, identify owner setup and obtain any material scope-expansion approval.

After each phase: run focused checks and cumulative regression checks; inspect the diff and secret exposure; update progress; provide the master plan's eight-part handoff, setup/manual acceptance steps, exact safe Git Bash checkpoint commands, separate optional push instructions and rollback limitations; stop for owner verification/checkpoint and next-phase approval.

### Verification strategy

Use isolated development environments and synthetic data. Phase 2 will establish the local/test Supabase environment and guide any prerequisites; use a dedicated isolated test project only through an approved setup path if local tooling cannot be used. No destructive tests against production.

Cover publication without redeployment, draft/revision/relationship isolation, MFA assurance, anonymous/non-admin access, direct APIs/storage, file validation/reference cleanup, all CRUD modules, contact spam/retries, theme persistence/initialization, navigation, keyboard/touch, reduced motion, responsive layouts, errors and deep links.

Record each actual check as PASS, FAIL, BLOCKED or NOT RUN with a reason. No application tests exist in Phase 0. Security checks that cannot be executed block their phase gate; they are not passes.

## 11. Owner setup gates, deferrals and continuity

Provide beginner-friendly, current official instructions at the phase where setup is needed. Separate mandatory/optional work, local/remote effects, expected results, troubleshooting, costs and secrets. Never request secrets in chat.

| Gate | Required preparation |
| --- | --- |
| Phase 0 | Existing GitHub URL/history, local repository reconciliation, chosen Git identity, reviewed checkpoint; optional owner push |
| Phase 1 | Compatible Node/npm checks, approved dependency installation, actual scripts and local URL |
| Phase 2 | Isolated Supabase setup, owner provisioning, MFA/recovery, RLS/storage and reviewed migrations |
| Phase 6 | Verify contact configuration; additional delivery/spam services only if explicitly approved |
| Phase 9 | Chosen repository/branch, production Supabase target, Render environment/routing, billing controls, optional domain |

Deferred: resume, visitor accounts, multiple-admin workflows, version-history UI, scheduled publishing, drag-and-drop ordering, visitor analytics, GitHub imports, hosted video, certificate PDFs, command palette, automated notifications, custom-domain purchase and project-specific social cards. Do not add these just because the original proposal mentions them.

Keep [PROJECT_PROGRESS.md](../PROJECT_PROGRESS.md) current with approvals, phase status, verified tests, owner setup, migration environments, Git checkpoints, blockers and the exact next action. Store environment variable names only. Inspect actual state when resuming and never repeat applied work blindly.
