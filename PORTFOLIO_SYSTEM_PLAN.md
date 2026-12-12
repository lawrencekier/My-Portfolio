# Personal Portfolio CMS — System Plan & Agent Instructions

**Document status:** Proposed requirements for discovery and implementation  
**Project type:** Full-stack personal developer portfolio and content management system (CMS)  
**Primary design direction:** Interactive, professional, monochrome (black and white), with dark/light mode  
**Target users:** Public visitors and a single authorized portfolio owner/administrator

> This document is the starting blueprint, not a final specification. The coding agent must interview the owner, inspect any existing project, and confirm consequential decisions before implementing. Proposed technologies and features can be revised with the owner's approval. Do not invent personal details, credentials, project achievements, or links.

## Approved architecture amendment - 2026-12-12

Discovery and Phase 1 are complete; the verified Phase 1 checkpoint is `7db30cbea8919cf2b818faee317533090bff9e7b`. The owner approved Phase 1.1 to restructure the existing implementation. This amendment and the [approved specification](docs/APPROVED_SYSTEM_PLAN.md) supersede proposed defaults and illustrative examples below; do not repeat discovery or implement later phases without approval.

- Actual root: Portfolio. One root Git repository and npm workspace lockfile, with independently declared frontend/backend dependencies.
- Approved stack: React/Vite/TypeScript/Tailwind, Express/Node/TypeScript, Supabase PostgreSQL/Auth/Storage and Render hosting. Retain packages/shared for pure browser-safe contracts. No stack replacement, additional ORM or new service is introduced by restructuring.
- Frontend: frontend/public and frontend/src; app composition/routes/layouts remain separate from feature pages/components/hooks/services. Shared UI and theme context are reusable; feature modules do not import application composition. Public and owner layouts remain in the same React application.
- Backend: backend/src/config, feature modules and applicable middleware/services/repositories; no artificial repository/controller layers for static liveness. Future Supabase migrations/policies/configuration belong in backend/supabase, starting only in approved Phase 2.
- Environment: independent frontend/.env.example and backend/.env.example. Actual values remain ignored. A root .env is no longer application configuration; default local startup requires no env file or provider credentials.
- Graphify: local code-only AST analysis, protected exclusions and incremental updates. Generated output remains ignored; no source/graph upload, external model, new hook or tool installation without approval. Graphs supplement source inspection and tests.
- Retain all confirmed product decisions: no resume, basic Blog and Education, optional visit/source URLs, separate private drafts/published snapshots, a single provisioned owner with MFA, recoverable trash, protected media and shared persistent monochrome themes. Historical resume/provider examples below remain unapproved proposals.
- Phase sequence: 0, 1, 1.1, then 2-9 from the master execution guide. Phase 1.1 changes organization/configuration, preserves behavior and runs cumulative regression checks; it does not implement data/auth/CRUD or deployment.

Detailed boundaries, setup and acceptance are in [the Phase 1.1 guide](docs/phases/PHASE_1_1.md). The master phase plan and actual progress govern sequencing.

## 1. Instructions for the coding agent — read first

Act as a senior full-stack developer, UI/UX designer, database architect, security engineer, and QA engineer. Collaborate with the owner to design and implement a polished, maintainable portfolio website with a secure admin dashboard.

### Discovery-first workflow (mandatory)

1. Read this entire document and any existing repository instructions (such as `AGENTS.md`, `README.md`, and project configuration).
2. Inspect the existing project folder read-only if it is accessible. Identify the stack, architecture, existing functionality, unfinished work, and constraints. Do not overwrite or delete existing work. If the folder is empty or unavailable, state that instead of inventing findings.
3. **Before writing application code, installing dependencies, creating infrastructure, or modifying files, ask the owner the discovery questions in Section 2.** Ask only questions that have not already been answered by the owner, this document, or reliable repository evidence.
4. Ask in small, logically grouped batches (approximately 4–6 questions). Provide practical options and a brief recommendation where the choice is technical. Allow the owner to delegate decisions. Do not ask for passwords, private API keys, or other secrets in chat.
5. Clarify ambiguous or contradictory requirements. For optional features, distinguish must-have, nice-to-have, and out-of-scope items.
6. Summarize the answers into a proposed specification, architecture, page map, database model, design system, security rules, and phased implementation plan. Identify any open decisions, assumptions, costs, and trade-offs. Request explicit approval before implementation.
7. After approval, implement incrementally. At the end of each phase, report what changed, what was tested, any blockers, and the next step. Do not claim features or tests are complete unless they actually are.
8. Keep a persistent `PROJECT_PROGRESS.md` in the repository after implementation is approved. Record confirmed decisions, completed work, tests, remaining tasks, migrations, and the exact next action. Update it at phase boundaries and before concluding a session. Do not include secrets. If a session is interrupted, inspect the repository and progress file before resuming; do not restart from scratch.
9. Treat all sample content and layout ideas in this plan as illustrative, not verified facts about the owner. Use clearly labeled placeholders or empty states until actual content is provided.

## 2. Discovery interview — questions to ask the owner

The following are a question bank, not a form to dump on the owner all at once. Start with goals, content, and design. Ask follow-ups based on answers, then confirm technical and deployment decisions. Skip questions that are already settled (for example, the monochrome theme and the presence of a dark/light toggle).

### A. Goals, identity, and audience

- What name, professional title, and short introduction should appear on the homepage? Should a profile photo, avatar, or typography-only hero be used?
- Who is the primary audience: recruiters, potential clients, internship employers, collaborators, or a combination?
- What should visitors do first: explore projects, download a resume, contact you, or something else?
- Which personal details should be public (education, location at a general level, email, availability, social links)? Which should remain private?
- Which roles should the portfolio emphasize (e.g., software developer, QA tester, IT student, full-stack developer)? Should the title be static or animated?

### B. Visual direction and interactivity

- Within the required black-and-white aesthetic, do you prefer editorial/minimal, modern developer, grid/bento, or another style? Are there reference websites you like? Ask what specifically appeals to the owner, rather than copying another site.
- Should the public homepage be one scrolling page, a multi-page website, or a hybrid with separate project detail pages? Recommended starting point: hybrid.
- Which interactions should be prioritized: scroll reveals, project hover previews, interactive filters, expandable timelines, a command palette, interactive live demos, or another feature?
- What animation intensity is preferred: subtle, moderate, or expressive but professional? Should there be a distinctive hero interaction?
- Should dark mode or light mode be the first-visit default, or should the website follow the operating system? Should the admin dashboard share the same theme preference?
- Are there accessibility needs, device priorities, or design elements to avoid (e.g., custom cursor, excessive movement, autoplay video)?

### C. Content and project presentation

- Which sections are necessary for launch: About, Skills, Projects, Experience, Education, Certificates, Resume, Contact, or Blog?
- Which projects should launch first? For each, ask for name, summary, role, technologies, status, screenshots, features, and permitted public links. Ask whether project details may be disclosed publicly.
- Should projects have full case studies (problem, role, solution, challenges, process, results) or a shorter description?
- Should the owner upload images, videos, or both? What file limits and formats are acceptable? Should project demos be embedded or simply linked?
- Should skills use categories, plain technology tags, evidence from projects, or self-rated proficiency? Recommend evidence and categories over arbitrary percentages.
- Should the owner upload a PDF resume, link an external resume, or generate one from profile information? Should it be downloadable, viewable, or both?

### D. Admin and publishing workflow

- Is the owner the only administrator, or are additional administrators needed in the future? Default proposal: one pre-provisioned owner, no public registration.
- Which parts of the website must be editable from the admin dashboard? Should section visibility, navigation order, theme defaults, SEO metadata, and footer content also be editable?
- Is a draft/publish/archive workflow sufficient, or is version history, scheduled publishing, or revision review needed?
- When editing an already published project, should changes go live on save or remain in a separate draft until republished? The database and editor behavior must match this decision.
- Should ordering use numeric controls, move-up/down buttons, drag-and-drop, or both? Should the admin preview unpublished content privately?
- Should deletion be permanent, recoverable from an archive/trash, or both? What retention rules are expected for files and messages?

### E. Contact, integrations, and privacy

- Should visitors use a contact form, direct email/social links, or both? If a form is used, should messages be stored in the admin inbox, sent by email, or both?
- Are analytics needed? If so, which metrics are useful and what privacy/cookie approach is acceptable?
- Are GitHub integrations, live demo embeds, email notifications, or external certificate verification desired? Manual project entry is the proposed baseline.
- Are there legal, privacy, confidentiality, or content ownership constraints for any projects or uploaded files?

### F. Technology, costs, and deployment

- Is there an existing project repository or preferred framework? Confirm the proposed React/Vite stack or discuss alternatives if needed (e.g., Next.js for stronger server-rendered SEO).
- Is Supabase approved for database, authentication, and storage, or is another provider preferred? Is there an existing Supabase project?
- Is this a zero-budget project, or is there an allowance for hosting, storage, email delivery, or a custom domain? What is the acceptable recurring cost?
- Is Vercel the preferred hosting provider? What domain or repository should be used, if any?
- How important are search-engine indexing, per-project social link previews, and performance targets? These may affect framework and rendering decisions.
- What is the preferred development approach: complete MVP first, public design first, or end-to-end delivery in small vertical slices? What features must be included in the first usable release?

## 3. System overview and goals

Build a public website that presents the owner's skills, work, experience, and professional identity, and a private CMS that allows the owner to manage portfolio content without editing application source code or redeploying for ordinary content updates.

### User roles

| Role | Access | Capabilities |
| --- | --- | --- |
| Public visitor | Public website only | View published content, browse/filter projects, switch theme, view permitted links/resume, submit contact form if enabled |
| Owner / administrator | Authenticated and explicitly authorized | Manage profile, projects, media, skills, experience, education, certificates, contact messages, and approved website settings |

No visitor accounts, public registration, or multi-user approval workflows are required for the proposed MVP.

### High-level architecture

```mermaid
flowchart TD
    V[Public visitor] --> P[Public portfolio]
    O[Portfolio owner] --> L[Admin login]
    L --> A[Admin dashboard]
    L <--> AUTH[Supabase Auth]
    P -->|Read permitted published content| DB[(PostgreSQL / RLS)]
    A -->|Authorized content management| DB
    P -->|Read published assets| S[Media storage]
    A -->|Authorized uploads / management| S
    P -->|Optional validated contact submission| F[Server-side endpoint]
    F --> DB
```

Public and admin areas may live in one application with separate layouts and routes. The public website retrieves published content; admin changes are persisted in the database. No manual deployment is required for normal CMS edits. Define cache invalidation/revalidation if caching or prerendering is introduced.

## 4. Proposed technology stack

| Component | Proposed choice |
| --- | --- |
| Frontend | React + Vite |
| Language | JavaScript / JSX (confirm JavaScript vs TypeScript) |
| Styling | Tailwind CSS and CSS custom properties for theme tokens |
| Routing | React Router |
| Animation | CSS transitions and Motion (formerly Framer Motion) where useful |
| Icons | Lucide React |
| Database | Supabase PostgreSQL |
| Authentication | Supabase Auth |
| Storage | Supabase Storage |
| Server-side functions | Supabase Edge Functions or hosting functions as required |
| Hosting | Vercel |
| Version control | Git + GitHub |
| Testing | Vitest, React Testing Library, Playwright (proposed; confirm as needed) |

These are proposed defaults, not fixed requirements. Check compatible dependency versions, provider limits, and current pricing before committing. A static React SPA can be suitable for an MVP, but server rendering or prerendering may be appropriate for robust SEO and dynamic project sharing metadata. Choose during discovery; do not silently change the stack.

## 5. Visual design system — mandatory direction

### 5.1 Brand and themes

The primary identity must be **black and white**, using neutral grays for hierarchy, surfaces, dividers, and muted text. No blue, purple, teal, neon, or other chromatic brand accent by default. Color in actual project screenshots is allowed; semantic feedback colors may be used sparingly if approved and must not be the sole signal of status.

Both modes must be intentionally designed, not just inverted. The theme toggle is visible and easy to use on desktop and mobile. Use semantic design tokens rather than hardcoding colors throughout components.

Suggested starting palette (adjust for verified contrast):

| Token | Dark mode | Light mode |
| --- | --- | --- |
| Page background | `#090909` | `#FFFFFF` |
| Surface | `#141414` | `#F6F6F6` |
| Elevated surface | `#1E1E1E` | `#EEEEEE` |
| Primary text | `#F5F5F5` | `#111111` |
| Secondary text | `#A3A3A3` | `#525252` |
| Border | `#303030` | `#D4D4D4` |
| Primary button background | `#FFFFFF` | `#111111` |
| Primary button text | `#111111` | `#FFFFFF` |
| Focus indicator | `#FFFFFF` | `#111111` |

Decorative borders need not meet text contrast ratios; interactive control boundaries and focus indicators must remain distinguishable. Verify WCAG AA contrast for text and relevant controls. Use a clean sans-serif such as Inter or a suitable system font, and optional restrained monospace for labels or tech metadata. Keep generous whitespace, a strong type hierarchy, consistent spacing, and restrained corner radii.

### 5.2 Theme behavior

- Include an accessible sun/moon toggle with a descriptive label and appropriate state indication.
- Respect an explicitly saved user choice; otherwise use the agreed default (system preference is recommended).
- Persist theme selection locally across navigation and refresh. Optionally support a third `system` choice if the owner wants it.
- Apply the initial theme before the first visible render to avoid a flash of the wrong mode.
- Support both themes on every public and admin screen, including menus, dialogs, form fields, loading states, error states, and empty states.
- Avoid animating the entire page during theme changes. Respect `prefers-reduced-motion`.

### 5.3 Interactive but professional experience

The design goal is to make the portfolio itself demonstrate frontend engineering skill while keeping the owner's actual work as the focus. Interactivity should improve discovery, comprehension, or navigation — not distract.

Recommended interactions (confirm priorities during discovery):

| Interaction | Purpose | Implementation direction |
| --- | --- | --- |
| Hero entrance | Establish personality and hierarchy | Short staggered text entrance, restrained visual motif; primary CTA immediately available |
| Project grid | Make work easy to explore | Category/technology filters, hover/focus previews, smooth layout changes, meaningful empty state |
| Featured project showcase | Draw attention to strongest work | Editorial or bento-style cards, clear title and role, direct case-study link |
| Project media gallery | Demonstrate actual work | Keyboard-accessible lightbox, thumbnails, optional image zoom, captions and alt text |
| Section navigation | Help visitors find relevant content | Active section indicator, smooth anchor scrolling, sticky or compact navigation |
| Skills and project links | Show evidence of capability | Technology tags filter or link to related projects, where useful |
| Experience timeline | Present history clearly | Expandable details without hiding core information |
| Contact actions | Reduce friction | Copy-email feedback, clear external links, optional validated contact form |
| Optional command palette | Quick navigation for technical visitors | Keyboard shortcut with visible discoverable trigger; never the only navigation method |
| Optional live demo | Show real functionality | Safe, approved demo link or isolated sandbox with fallback; no private production data |

Animation defaults: approximately 150–250 ms for UI feedback and 300–500 ms for restrained entrances; use transform/opacity where appropriate. Do not use scroll hijacking, forced intros, autoplay sound, excessive parallax, heavy 3D scenes, or hover-only functionality. Avoid custom cursors unless specifically approved. Prefer useful CSS and native interactions before adding heavy libraries. All key actions must work on touch devices and with keyboard navigation. Content must remain visible when motion is disabled.

## 6. Public portfolio — pages and sections

Recommended MVP layout: single scrolling homepage plus a dedicated projects index and project detail pages. Confirm exact layout during discovery.

| Section / page | Functionality |
| --- | --- |
| Navigation | Name/logo, section links, projects, theme toggle, mobile menu |
| Hero | Name, role/headline, concise introduction, optional photo, availability (if desired), social links, View Projects and Contact/Resume CTA |
| About | Biography, education, interests, professional background |
| Skills | Categorized technologies, tools, and evidence from projects |
| Featured projects | Curated published projects, short summaries, role, tech tags, cover images |
| Projects index | All published projects with search, category and technology filtering, ordering, accessible cards |
| Project details | Full case study, screenshots/gallery, features, contribution/role, technical stack, status, GitHub and live demo links where permitted |
| Experience | Work, internships, freelance work, relevant experience; timeline or cards |
| Education | Institution, program, dates, and optional relevant achievements |
| Certificates | Issuer, issue date, credential link, optional public image |
| Resume | Public view/download link for owner-approved PDF |
| Contact | Contact links, copy email, optional form and status feedback |
| Footer | Social links, copyright text, optional back-to-top link |

Public features: responsive design, dark/light theme, SEO metadata, canonical URLs, sitemap and robots rules where applicable, social-sharing metadata, lazy-loaded media below the fold, proper image dimensions, accessible states, and a public 404 page. Do not expose drafts, private media, or contact messages via public routes, search indexes, API responses, or static build assets.

## 7. Admin dashboard — modules

Use a separate professional monochrome admin layout: sidebar or responsive drawer, header, contextual breadcrumbs, main content area, clear primary actions, and a theme toggle if approved. Prefer efficient tables/forms over decorative animation. Include a link to open the public website and a logout action.

| Module | Required/proposed functionality |
| --- | --- |
| Overview | Real counts of published/draft/archived projects, skills, certificates, unread messages; recent changes and quick actions |
| Projects | Search/filter/sort; create, edit, preview, publish, unpublish, archive, restore, delete if allowed; featured flag and ordering; cover and gallery management |
| Profile & About | Edit name, title, bio, profile photo, availability, public contact details, and resume |
| Skills | CRUD for skills, categories and icons; order and associate with projects |
| Experience | CRUD for work/internship/freelance entries; dates, ordering and visibility |
| Education | CRUD for education entries or profile-based education, depending on confirmed requirements |
| Certificates | CRUD; issuer, dates, credential links, public image, ordering and visibility |
| Social links | Manage platform, URL, display label, ordering and visibility |
| Messages | Read-only visitor submissions; read/unread, archive/delete spam, reply via email client (if enabled) |
| Media | Upload, preview, reorder, reuse or delete permitted assets; avoid deleting referenced files |
| Site settings | Site title, logo/favicon, SEO description, footer, section visibility/order, optional default theme; preserve monochrome brand rules |
| Account | Secure login/logout, password recovery, optional MFA or account security settings |

Common CMS behavior: validation, loading skeletons or indicators, empty states, clear success/error messages, unsaved-change protection, explicit confirmation for destructive actions, responsive layouts, accessibility, and reliable refresh after mutations. Prefer reusable editors and shared UI components. Only display actions that actually work; no fake dashboard metrics, dead buttons, or placeholder integrations presented as finished.

## 8. Project management — core workflow

### Project editor fields

| Field | Proposed type / rule |
| --- | --- |
| ID | UUID generated by database |
| Title | Required text |
| Slug | Unique URL-safe identifier; handle collisions; preserve published URLs or implement redirects if changed |
| Short description | Required concise card summary |
| Detailed description | Plain text or sanitized Markdown/structured content |
| Category | Web, mobile, desktop, other or owner-defined categories |
| Technology stack | Many-to-many relation to skills/technologies |
| Cover image | Optional or required at publishing, as confirmed; include alt text |
| Gallery | Multiple images with alt text, captions and display order |
| GitHub URL | Optional valid permitted HTTP(S) URL |
| Live demo URL | Optional valid permitted HTTP(S) URL |
| Project features | Structured list |
| Role/contribution | Owner's actual involvement; no invented claims |
| Problem / solution / challenges / outcome | Optional case-study sections; evidence-based results only |
| Project development status | Planned, in progress, completed, maintained, etc. (separate from publication status) |
| Publication status | Draft, published, archived |
| Featured | Boolean |
| Display order | Integer or equivalent stable ordering |
| Project date | Optional relevant date or period |
| Created/updated/published timestamps | Database-managed where applicable |

### Workflow

1. Create project and enter details.
2. Upload cover image/gallery, associate technologies, and save as draft.
3. Preview content in an authenticated, non-indexed preview route.
4. Validate required publishing fields and confirm publication.
5. Publish; the project becomes available in the public portfolio, projects index, and detail page. Only featured projects appear in the featured section if that rule is adopted.
6. Edit according to the approved update workflow: immediate changes or separate draft revision.
7. Unpublish or archive to remove from public view. Restore to draft unless explicitly republishing.
8. Delete only with confirmation and a clear media cleanup/recovery policy.

Draft and archived content must be inaccessible to public users at the database and storage levels, not merely hidden from the UI. Define what happens to previously shared public asset URLs when unpublishing. If strict revocation is required, use access-controlled storage and short-lived URLs or a controlled serving endpoint; do not rely on an indefinitely public bucket.

## 9. Database design — proposed logical schema

Use PostgreSQL migrations checked into version control. The agent must refine types, constraints, ownership and publication rules after discovery. All tables exposed to clients require explicit RLS and appropriate grants. Prefer a private schema or server-only access for sensitive internal tables where appropriate.

| Table | Purpose | Proposed key fields |
| --- | --- | --- |
| `admin_users` | Authorized owners/admins | `user_id` (PK, FK to auth.users), `created_at` |
| `profile` | Public identity | `id`, `full_name`, `headline`, `bio`, `photo_path`, `resume_path`, `public_email`, `availability`, `updated_at` |
| `projects` | Projects and case studies | `id`, `title`, `slug`, `short_description`, `description`, `category`, `cover_image_path`, `github_url`, `demo_url`, `features`, `role`, `development_status`, `status`, `featured`, `sort_order`, timestamps |
| `project_images` | Ordered project screenshots | `id`, `project_id`, `storage_path`, `alt_text`, `caption`, `sort_order`, `created_at` |
| `skills` | Skills / technology tags | `id`, `name`, `category`, `icon`, `sort_order`, `is_visible` |
| `project_skills` | Project-to-skill mapping | `project_id`, `skill_id` (composite PK) |
| `experiences` | Professional history | `id`, `organization`, `position`, `start_date`, `end_date`, `description`, `sort_order`, `is_visible` |
| `education` | Education history | `id`, `institution`, `program`, `start_date`, `end_date`, `description`, `sort_order`, `is_visible` |
| `certificates` | Credentials | `id`, `title`, `issuer`, `issue_date`, `image_path`, `credential_url`, `sort_order`, `is_visible` |
| `messages` | Optional contact inbox | `id`, `name`, `email`, `subject`, `message`, `is_read`, `archived_at`, `created_at` |
| `social_links` | Public external profiles | `id`, `profile_id`, `platform`, `url`, `label`, `sort_order`, `is_visible` |
| `site_settings` | Public-safe configuration | `id`, `site_title`, `logo_path`, `favicon_path`, `seo_title`, `seo_description`, `footer_text`, `section_settings`, `default_theme`, `updated_at` |

Optional tables, only when justified by confirmed requirements: `project_revisions`, `media_assets`, `activity_logs`, `project_categories`, `blog_posts`, or private settings. Keep secret keys and internal-only configuration out of public tables. Use a singleton constraint for profile/settings if a single owner is confirmed.

```mermaid
erDiagram
    PROFILE ||--o{ SOCIAL_LINKS : has
    PROJECTS ||--o{ PROJECT_IMAGES : contains
    PROJECTS ||--o{ PROJECT_SKILLS : uses
    SKILLS ||--o{ PROJECT_SKILLS : maps_to
```

### Database rules

- UUID primary keys; foreign keys with intentional cascade/restrict behavior; unique slugs; unique mapping pairs; status constraints; appropriate date validation; timestamps with time zone.
- Index common publication/filter queries (e.g., status, featured, order, slug); avoid unnecessary indexes.
- Use transactions or controlled database functions for operations that need atomicity. Plan storage/database compensation or orphan cleanup because object storage and database writes are not one transaction.
- Public reads for `project_images` and `project_skills` must depend on parent project publication status. Related public skills/metadata must not leak hidden content; design mapping visibility accordingly.
- Profile, visible sections and site settings must expose only intended public fields. Use separate tables/views or column grants if private fields are required.
- Document migration, seed data, rollback or recovery strategy. Use clearly fictional test fixtures; no secrets or private real-world data in seeds.

## 10. Authentication, authorization, and security

### Login flow

1. Owner opens `/admin/login` and enters credentials.
2. Supabase Auth verifies identity.
3. Verify the authenticated user is explicitly authorized in `admin_users` or via another approved server-enforced owner mechanism.
4. Authorized owner enters `/admin/dashboard`; unauthorized users receive an appropriate denial and no private data.
5. Protected routes handle session loading, expiration, refresh, and logout.
6. Database and storage policies independently enforce permissions regardless of frontend routing.

### Access matrix

| Resource | Anonymous visitor | Authenticated non-admin | Authorized admin |
| --- | --- | --- | --- |
| Published projects / visible portfolio content | Read | Read | Read/write |
| Draft/archived/private content | Denied | Denied | Read/write |
| Admin role records | Denied | No enumeration or self-promotion | Restricted owner access; provisioning controlled |
| Contact messages | Submit only through approved endpoint if enabled | Same as visitor unless owner | Read/manage |
| Public media | Read only when explicitly public | Same | Manage |
| Private/draft media | Denied | Denied | Authorized read/manage |
| Site settings | Read public-safe fields only | Same | Authorized update |

### Mandatory protections

- Disable public sign-up. Provision owner accounts securely through the provider or a controlled administrative process. Never allow public users to grant themselves admin privileges.
- Enable RLS on all applicable tables and configure Storage object policies. Deny by default; grant only necessary operations. Test anonymous, authenticated non-admin, and authorized admin roles separately.
- If implementing an admin-check SQL helper, avoid recursive RLS checks and use tightly scoped security-definer functions only when necessary, with safe search paths and explicit permissions.
- Use only the public/publishable client key in the frontend. Keep service-role/secret keys strictly server-side. Do not commit `.env` files, credentials, or tokens; provide `.env.example` with placeholders.
- Validate input at trusted boundaries, not just UI. Sanitize rendered rich text/Markdown, validate URLs, reject unsafe protocols, use safe external links, and avoid arbitrary user-supplied HTML or executable embeds.
- For contact submission, use a trusted server-side endpoint with schema validation, length limits, anti-spam measures, rate limiting, and generic responses. Do not expose message listing to visitors. If the endpoint uses privileged credentials, enforce narrow operations explicitly.
- Validate file sizes and formats; enforce bucket restrictions and verify content where practical. Prefer approved raster image formats and PDFs for resume. Reject or sanitize active content such as SVG/HTML. Use unique object paths, safe download behavior, and cleanup rules.
- Keep draft/private media separate from genuinely public assets. Decide revocation/cache behavior for previously published assets and test it.
- Use HTTPS, appropriate security headers/CSP, secure session handling, provider-managed password recovery, and optional MFA. Do not log private messages or tokens unnecessarily.
- Confirm destructive operations; ensure admin sessions and errors never reveal secrets. `noindex` on admin/preview pages is useful but is not an access-control mechanism.
- Use least privilege, minimal collection of personal data, dependency audits, and documented backup/recovery procedures.

## 11. Routing plan

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Main portfolio with sections |
| `/projects` | Public | Published projects index |
| `/projects/:slug` | Public | Published project details |
| `/admin/login` | Public entry | Owner login |
| `/admin` | Admin | Redirect to dashboard |
| `/admin/dashboard` | Admin | Overview |
| `/admin/projects` | Admin | Projects list |
| `/admin/projects/new` | Admin | Create project |
| `/admin/projects/:id/edit` | Admin | Edit project |
| `/admin/projects/:id/preview` | Admin | Private preview |
| `/admin/profile` | Admin | Profile and resume |
| `/admin/skills` | Admin | Skills |
| `/admin/experience` | Admin | Experience |
| `/admin/education` | Admin | Education |
| `/admin/certificates` | Admin | Certificates |
| `/admin/social-links` | Admin | Social profiles |
| `/admin/messages` | Admin | Optional contact inbox |
| `/admin/media` | Admin | Media management, if enabled |
| `/admin/settings` | Admin | Website settings |
| `/admin/account` | Admin | Account/security options, if enabled |
| `*` | Appropriate layout | 404 / not found |

Published project routes must return an appropriate not-found state for unavailable projects without leaking their existence. Confirm SPA fallback configuration for deep links, and true HTTP 404 behavior if using SSR.

## 12. Approved modular project structure

Phase 1.1 replaces the earlier single-src sample with the actual feature-based monorepo. Create a directory only when it contains applicable code.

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

Keep existing agent resources at the root. Future backend/supabase migrations, policies and functions start in approved Phase 2. Feature-specific components, services, hooks and tests stay with their feature; shared modules contain reusable behavior. Composition imports features, not the reverse. Frontend/backend communicate through public-safe contracts and HTTP, never cross-import runtime code. No empty future feature folders or fabricated secured routes are needed.

## 13. Historical proposed roadmap and execution amendment

The canonical execution sequence is Phase 0, 1, 1.1, then 2-9 in the master guide. The original discovery roadmap below is retained as proposed history; it does not authorize later work. Phase 1.1 preserves all approved requirements and must pass its owner gate before Phase 2.

The proposed order prioritizes an end-to-end project publishing flow early. Refine the schedule with the owner. No implementation begins until discovery approval.

### Phase 0 — Discovery and confirmation

- [ ] Inspect existing repository without modifying it.
- [ ] Complete discovery interview and document confirmed decisions.
- [ ] Agree on MVP scope, stack, design references, routes, schema, and security architecture.
- [ ] Obtain approval before implementation.

### Phase 1 — Foundation and design system

- [ ] Initialize or adapt project, dependencies, routing, and environment setup.
- [ ] Establish modular folders, public/admin layouts, shared components and typography.
- [ ] Implement monochrome semantic tokens and persistent dark/light mode.
- [ ] Establish responsive navigation, focus states and reduced-motion support.
- [ ] Build initial public and admin shells with clearly marked temporary content.

### Phase 2 — Database, authentication, and media security

- [ ] Create versioned PostgreSQL migrations and relational constraints.
- [ ] Configure owner authentication, admin authorization, RLS and grants.
- [ ] Configure storage buckets and policies for public/private assets.
- [ ] Test permissions using anonymous/non-admin/admin sessions.
- [ ] Establish data access services, validation and error handling.

### Phase 3 — Core project publishing vertical slice

- [ ] Build project list/editor, image uploads, tech associations, draft/publish/archive behavior.
- [ ] Build public featured projects, projects index, project details and private preview.
- [ ] Verify the owner can publish a project and a visitor can see it without redeploying.
- [ ] Verify unpublishing removes public content and enforces the agreed media-access rules.
- [ ] Implement search/filter/order, gallery, and real loading/error/empty states.

### Phase 4 — Remaining portfolio CMS and public content

- [ ] Complete profile, hero, about, skills, experience, education, certificates and resume.
- [ ] Implement admin editors for approved content and social links/settings.
- [ ] Build real dashboard summaries and recent activity based on available data.
- [ ] Implement the selected public interactions and fine-tune both themes on all screens.

### Phase 5 — Optional integrations and polish

- [ ] Implement contact form/inbox and spam protection if approved.
- [ ] Add SEO and share metadata, canonical links, sitemap and robots behavior appropriate to rendering strategy.
- [ ] Optimize images, fonts, bundle size and data loading.
- [ ] Implement approved optional features only after MVP is working.

### Phase 6 — QA and deployment

- [ ] Run lint, build, unit/integration and end-to-end tests as configured.
- [ ] Test mobile, tablet and desktop; dark/light; keyboard and reduced-motion behavior.
- [ ] Verify authorization policies, draft/media privacy, file uploads and form abuse protections.
- [ ] Deploy to approved host with production environment variables and correct routes.
- [ ] Verify live public/admin workflows and document setup, maintenance and backup steps.

## 14. QA and acceptance criteria

| Area | Acceptance criterion |
| --- | --- |
| Public content | Visitor can browse published projects and open valid detail pages; unpublished content is inaccessible via direct URL and API |
| Admin access | Owner can sign in/out; anonymous and authenticated non-admin users cannot access private data or mutate records even by calling APIs directly |
| Project CRUD | Owner can create, edit, save draft, preview, publish, feature, reorder, unpublish and archive; deletion follows approved policy |
| Dynamic updates | New published content appears after normal refresh/revalidation without code edits or redeployment |
| Media | Valid images upload and display; unsupported files fail clearly; private media is protected; cleanup does not break referenced assets |
| Theme | Dark/light toggle is accessible, persistent, works on all routes, and does not cause unreadable content or initial theme flash |
| Interaction | Filters, navigation, gallery, and selected animations work with keyboard, touch, mouse and reduced-motion preferences |
| Accessibility | Target WCAG 2.2 AA; test contrast, semantic headings, labels, focus order, keyboard access, alt text, status feedback and dialog focus |
| Responsive design | No unintended horizontal overflow; content and admin forms remain usable at representative phone/tablet/desktop widths |
| Contact | If enabled, valid submissions reach inbox, abuse protections are tested, and messages are not publicly readable |
| Reliability | Loading, empty, validation, failure and retry states exist; no broken links, fake data or unhandled errors in normal flows |
| SEO | Public pages have appropriate metadata and indexability; drafts/admin remain private; share previews work according to the agreed rendering approach |
| Performance | Aim for LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1 at the 75th percentile when field data is available; use lab tools during development and report actual measurements separately |
| Deployment | Production build succeeds, routes work on direct navigation, credentials are not exposed, setup/rollback instructions are documented |

Record actual tests and results in `PROJECT_PROGRESS.md`. If credentials, infrastructure, browser tooling or data are unavailable, distinguish unverified checks from passed tests.

## 15. Future enhancements — not required for MVP unless approved

| Feature | Description | Proposed priority |
| --- | --- | --- |
| Rich case studies | Problem, solution, contributions, architecture, and measured results | High |
| Drag-and-drop ordering | Accessible reordering with keyboard alternative | Medium |
| Visitor analytics | Privacy-conscious page/project metrics | Medium |
| Custom domain | Professional branded URL | Medium |
| GitHub integration | Optional repository metadata import, no private data exposure | Low |
| Blog CMS | Technical articles, tutorials, and tags | Low |
| Version history | Restore earlier content versions | Low |
| Activity logs | Owner changes and troubleshooting | Low |
| Scheduled publishing | Server-driven future publication with clear timezone | Low |
| Command palette | Optional quick navigation | Low |

Avoid unnecessary enterprise features, complex RBAC, real-time subscriptions, or AI functionality unless the owner explicitly wants them. Optimize for a personal project that is maintainable within the confirmed budget.

## 16. Deliverables and handoff

- Working responsive public portfolio and secure owner CMS.
- Confirmed requirements and decisions documented in the repository.
- Versioned database migrations and storage/RLS policies.
- `.env.example` with placeholders, setup instructions, dependency scripts, and deployment documentation.
- QA tests and actual test results, including known limitations.
- `PROJECT_PROGRESS.md` for session continuity and safe agent handoff.
- Documentation of how to add a project, publish/unpublish content, change profile and theme settings, provision the owner, and recover/backup data.

## 17. First action and implementation guardrail

The agent's first response must be a discovery response, not implementation. Confirm that this plan was read, summarize any existing repository findings, and ask the first small batch of unanswered questions. Start with audience, content, visual preferences, and interaction priorities. Do not repeat requirements already established: there will be a public portfolio, a secure admin CMS, black-and-white branding, a dark/light toggle, and professional, purposeful interactivity.

After the interview, provide the proposed final plan and request approval. Once approved, implement the agreed phases, preserving existing work and updating the progress file. If the agent encounters a blocker, report it with the exact relevant context and a safe proposed resolution; do not silently bypass security or invent missing information.
