# Portfolio — Fragmented Identity

**Owner:** Santiago Cuadros Mateus  
**Status:** Approved creative direction; implementation not started.  
**Purpose:** Single source of truth for Claude Code. Preserve approved decisions; distinguish proposals, implementation details and verified results. This file is a planning brief, not evidence that any feature already exists.

## 1. Professional positioning

- Primary identity: Software Developer. Secondary identity: AI & Machine Learning Fellow (Anyone AI); specialization in progress, not an assertion of seniority or an AI degree.
- Target software development and junior AI/ML opportunities; frontend/backend experience and interactive media design are differentiators.
- Hero hierarchy: “Hi, I'm Santiago Cuadros.” / “Software Developer.” / “AI & Machine Learning Fellow”. Supporting copy can be proposed for review. Include direct project and CV actions, GitHub and LinkedIn links; use verified destinations only.
- Tone: professional and technical in experience/projects; personal and creative in Hero/About. No invented metrics, skills, credentials, links or project results.
- English and Spanish are mandatory for all visible content, navigation, metadata and project case studies; localized CV downloads. English default is the proposed initial language; remember the user's selection.

## 2. Creative direction

Premium Glass Motion / Fragmented Identity: a premium editorial technology aesthetic, playful visual details without gamifying the navigation. Visual experimentation is welcome where it does not obscure content or reduce performance.

- Palette: Arctic Blue + Obsidian Silver. `#080A0F` (dark canvas), `#171A21` (surface), `#162B40` (depth), `#A8ADB5` (silver), `#72C7F0` (ice blue accent), `#F5F5F5` (light text). Treat these as starting design tokens; check contrast and adjust with approval when necessary.
- Typography: Space Grotesk for headings, Geist for body, JetBrains Mono for technical details. Prefer optimized loading and restrained font weights; verify font licenses and availability.
- Dark mode is the main art direction. A carefully adapted light mode is planned; do not simply invert colors. Validate glass, contrast and the hero in light mode; if quality or performance suffers, defer it with explicit owner approval.
- Floating glass navbar: translucent, subtle blur and borders, always accessible; responsive navigation and language/theme controls.
- New minimalist personal mark inspired by glass fragments. Do not finalize the logo without review.
- Cinematic Split hero leaning strongly toward the conventional split: left-aligned editorial text, right-side sculpture, shared atmospheric lighting, no boxed hero visual or traditional hero portrait. Some fragments can extend into background without obscuring text.
- Avoid intense neon outlines, fake terminals, classic typing/deleting animation, excessive particles, forced scroll, game-like navigation, long intro screens, and generic template styling.
- Natural scroll, with carefully selected cinematic transitions. No scroll hijacking.
- Optional refined motion: magnetic buttons, pointer-responsive glass highlights, sparse decorative fragments, page transitions, and Easter eggs. Claude can propose surprising Easter eggs; they must not hinder content, accessibility or performance. Disable or simplify effects as appropriate on touch and reduced-motion devices.

## 3. Signature animation: Fragmented Identity

**Prototype and approve this before building the rest of the portfolio.**

- Use glass fragments as primary geometry; digital particles as a sparse secondary detail. Avoid visual overload. Black/silver with restrained ice-blue reflections.
- Abstract, intentionally incomplete bust (head and shoulders), with recognizable contours inspired by Santiago's existing portrait; not a conventional photo, robot, game avatar or stock human bust. No new photo required. A single photo cannot guarantee a faithful 3D reconstruction; start from a reference-driven silhouette/depth approximation and assess the result.
- Initial progressive reveal: name, professional copy and sculpture enter smoothly without blocking controls. Approximate assembly target: 2–3 seconds, subject to performance and visual testing. Full intro once per session; show usable content immediately and avoid replay on navigation.
- Assemble from floating fragments; settle into subtle continuous float. Periodically only a few fragments detach and rejoin (not a full repeated explosion). Nearby pieces react gently to pointer movement and return to position. No scroll-triggered disassembly.
- Build an isolated prototype (e.g. `/lab/fragmented-identity` or a separate temporary scene) using Three.js / React Three Fiber if appropriate; validate approach before investing in complex meshes/shaders. Consider instancing, shared geometry/materials and a lightweight portrait-derived mask/point distribution. These are technical proposals, not mandatory implementation details.
- Provide mobile/low-performance and no-WebGL fallbacks; use a static or lightweight 2D representation, preserve the identity. Respect `prefers-reduced-motion`, provide a way to pause persistent nonessential motion, pause rendering offscreen or in hidden tabs, cap pixel ratio and workload, avoid excessive transparent overdraw and postprocessing. The text, links and navigation never depend on WebGL.
- Reuse the visual motif in the final contact section, where a smaller, inexpensive animation can form the new personal mark. Do not load a second expensive scene unnecessarily.
- Keep the original reference photograph outside public version control until its use and redistribution are explicitly approved. Use an approved derived asset for publication and strip unnecessary metadata.

## 4. Information architecture (approved order)

1. **Hero** — professional title, fellowship, concise copy, projects/CV/social actions and signature animation.
2. **Work Experience** — vertical timeline, chronological clarity (most recent first), roles, dates, technologies and approved high-level responsibilities. Use latest CV rather than obsolete portfolio. Logo use only if appropriate and available. No confidential materials, screenshots, code, internal links or proprietary datasets. Do not label academic Fellowship work as employment beyond what the owner approves.
3. **Personal Projects** — Editorial Showcase for featured projects, Bento Grid for additional ones when enough real projects exist. Quick accessible Glass Modal plus shareable standalone technical case study routes. Show problem, contribution, technical decisions, architecture, stack, challenges, verified results and links where authorized. No dead buttons, fictional case studies or placeholder projects presented as completed. Avoid redundant interaction: provide direct route to case study as well as quick preview.
4. **Tech Stack** — categorized Bento Grid (frontend, backend/databases, AI/ML, engineering tools, design). No infinite carousel or invented proficiency percentages. Use actual CV-backed technologies; distinguish skills in development. Logos only when licensed/appropriate.
5. **About Me** — personal Bento + visual storytelling: interactive media design → software development → AI/ML; education, interests such as football and games. Optional photo only in About with owner approval.
6. **Contact Me** — large editorial typography, direct email/GitHub/LinkedIn/CV actions as appropriate, cinematic closing motif forming the personal mark. No contact form or backend required for initial release. Use public contact details approved by the owner; avoid unnecessary personal information.

### Content constraints

- Latest CV: Software Developer / AI & Machine Learning Fellow; Anyone AI (Nov 2026–present), Universidad Icesi — Reporte Donante (Sep 2025–Jan 2026), InnLab (Feb–Dec 2025), Sperientia/Rhinosight (Dec 2025–Jun 2026); verify descriptions and dates against latest approved CV before implementation. Universidad Icesi, Interactive Media Design (2021–2026). Top 3% fellowship selection only if owner approves the public claim and it is supported by their evidence.
- Professional and fellowship projects are not public by default; user explicitly states they cannot be shown due to privacy. Do not copy or publish their code, artifacts, screenshots, datasets or private repos. High-level CV descriptions may be shown only within authorization. Do not turn PrettyTable / Fintech AI Pipeline or other coursework into public case studies without explicit clearance.
- Public personal project candidates: Batalla Naval Futbolera (in development), this portfolio (in development), future portfolio AI assistant (planned). Confirm status, publication permissions and real links before release. Do not use fake demos or stock images as evidence of work.
- Reference sites for inspiration only: https://portfolio-neon-one-95.vercel.app/ (old portfolio), https://michaelynoa.github.io/, https://neavy1.github.io/, https://ramiro-vicente.web.app/. Do not copy their identity, proprietary assets or source code.

## 5. Technical direction

- New repository, no reuse of old code. Design directly in browser with Claude Code; no required Figma workflow. Windows + PowerShell compatibility; never assume Bash-only commands or `python3`.
- Next.js (App Router recommended), React, TypeScript, Tailwind CSS; Three.js / React Three Fiber for signature scene, Motion for interface motion. Add libraries only when a justified need exists; avoid overlapping animation systems (e.g. do not add GSAP automatically). Use npm unless existing setup dictates otherwise; inspect installed Node/npm/Git and current supported versions before installation. No guessed version numbers.
- Prefer server-rendered/static content where possible; client components only for actual interaction. Dynamically load the visual scene and keep it out of critical rendering. Separate scene logic, components, content and localization; propose route and folder design in ARCHITECTURE.md. Keep public data centralized, typed and maintainable. No database/authentication/API needed for base portfolio.
- Testing: Vitest for relevant logic, Playwright for critical browser flows, Lighthouse for performance/accessibility/SEO. Automated checks plus manual visual review (desktop and mobile, both languages and themes, keyboard, touch, reduced motion, fallback). No claim of successful checks unless actually run.
- Performance is a release requirement. Proposed initial budgets (confirm via prototype and report device/network/test configuration): target ~60 FPS on a capable device, responsive interaction, LCP ≤2.5 s, INP ≤200 ms, CLS ≤0.1 at p75 in field data when available; Lighthouse mobile performance ≥90 as an aspirational controlled-lab target, not a guarantee or substitute for field data. Avoid artificial loading screens; cap scene cost, lazy load 3D, use optimized media and fonts; simplify animation if needed. Verify real device behavior where available; disclose untested cases.
- Accessibility: semantic HTML, focus management and Escape for modals, accessible menus, keyboard navigation, contrast, alt text for meaningful images, decorative canvas hidden from assistive tech, reduced-motion and pause controls. Aim for WCAG 2.2 AA. No mandatory animations for accessing information.
- SEO: localized titles/descriptions, canonical/hreflang where appropriate, sitemap, robots, social preview, meaningful project URLs. Validate production build.
- Deployment: free Vercel subdomain and free hosting within applicable plan limits; no purchase or paid service at this stage. Custom domain deferred until owner chooses. Repository private in development; make public only after owner approval and security/privacy audit, including history and assets. No secrets or private CVs in Git. Only approved public CV copies may be served; review contact fields and metadata first. Do not connect external accounts or create a remote without owner authorization.

## 6. AI assistant — strictly deferred

After the complete base portfolio has been approved and is working, plan a separate AI assistant, potentially RAG over approved public professional information. Define model/provider, grounding, refusal of unsupported claims, privacy, abuse prevention, rate limiting, API cost and testing before implementation. No paid API, keys, infrastructure, chatbot UI or AI dependencies in the base scope. The assistant can become a separate public personal project later.

## 7. Claude Code workflow

- Owner decides visual direction; Claude has controlled creative freedom. Suggest improvements with rationale; ask for approval before changing approved design, scope, privacy, tooling or architecture materially. Small reversible implementation choices are allowed and should be reported.
- Work in small phases, one at a time. Read relevant docs, inspect state, propose plan, implement, run checks, report results and limitations, then stop for owner review. Never automatically proceed into the next phase. Do not overwrite existing work or delete user files. Do not expose private data in logs or commit history.
- Maintain concise `CLAUDE.md` (project instructions and documentation map), `REQUIREMENTS.md` (acceptance and constraints), `DESIGN_SYSTEM.md` (tokens, interaction, accessibility), `ARCHITECTURE.md` (stack and decisions), `ROADMAP.md` (phase status and gates), `.claude/rules/` (scoped coding, design, accessibility/performance/privacy rules), `.claude/skills/` (small reusable workflows for visual review, scene performance and phase verification as useful; use supported skill layout). Avoid repeating the entire brief in every file. Record deviations and open decisions. Keep the master plan intact unless owner approves changes.
- Git: small meaningful commits by approved phase, clear English messages, no secrets/assets by default, clean working tree checks. No remote push/publication unless authorized. Documentation and user-facing summaries in Spanish; source identifiers and conventional commit messages in English. Site content in both languages.
- After each task report in Spanish: what was done, why, expected/actual results, commands/checks and failures, changed files, decisions and pending work; explain learning concepts briefly. Ask owner for visual feedback when appropriate. User prefers concise interaction.

## 8. Roadmap and approval gates

| Phase | Work | Gate |
|---|---|---|
| 0 | Initialize local repo safeguards and agent documentation; inspect toolchain | Owner reviews docs and proposed architecture; no app dependencies or implementation yet |
| 1 | Bootstrap minimal Next.js scaffold, toolchain and basic checks | Development server/build/lint/type checks verified |
| 2 | Isolated Fragmented Identity prototype; compare techniques, test performance, fallback, likeness | Owner approves signature visual on desktop/mobile or selects simplification |
| 3 | Design tokens, logo options, localized shell, theme system and glass navbar | Owner approves visual system and navigation |
| 4 | Complete hero and integrate approved scene, progressive entry and controls | Visual and performance approval |
| 5 | Work Experience timeline and approved CV-derived content | Privacy and content review |
| 6 | Personal Projects showcase, quick modals and case study routes | Only authorized real content; working interactions |
| 7 | Tech Stack Bento, About Me and Contact with closing motif | Content, bilingual and visual approval |
| 8 | Polish cinematic transitions, pointer effects, Easter eggs; light-mode refinement | Accessibility and performance preserved; no mandatory hidden navigation |
| 9 | Tests, responsive checks, SEO, production build, privacy/security and performance audit | Owner approves release; document any limitations |
| 10 | Deploy to free Vercel and review; optionally make repo public after explicit approval | Verify live links and production behavior |
| 11 (later) | AI assistant design and implementation as separate scope | Explicit owner decision, cost/privacy plan, independent tests |

## 9. Open items (not blockers for phase 0)

- Exact local project path, Node/npm/Git versions and repository name (proposed `portfolio`).
- Approved original/derived portrait asset, final mark, bilingual copy, public CV variants, public social URLs, permission to show personal project artifacts.
- Prototype rendering strategy, final performance budgets validated against actual target hardware, exact locale URL scheme and theme behavior.
- AI assistant provider/model/costs after base release; custom domain deferred.

**Start only with Phase 0.**
