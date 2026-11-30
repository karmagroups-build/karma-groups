## KARMA

Website Product Requirements Document

## From your dream to a real product.

The public flagship for KARMA Groups — a technology agency and

product studio that moves ambitious ideas through discovery, design, engineering, validation, launch and long-term improvement.

VERSION

OWNER

STATUS

3.1 — revised 15 November 2026

KARMA Groups leadership

Implementation-ready draft

BUILD BOLD. DESIGN CLEAN. DELIVER FAST.


DOCUMENT CONTROL

## About this document

| VERSION | 3.1 — revised 15 November 2026 |
| --- | --- |
| SUPERSEDES | KARMA Website PRD v3.0 (15 November 2026), which superseded v2.0 (September |
|   | 2026) |
| PREPARED FOR | KARMA Groups / Cybersmith, Lead Design Engineer / delivery team |
| PRODUCT OWNER | KARMA Groups leadership — approval required before public release |
| RELEASE FOCUS | Public marketing website and working inquiry-to-spreadsheet workflow |
| STATUS | Implementation-ready draft, pending content permissions and product owner sign-off |

Source baseline: the provided 13-page PRD v2.0; KARMA Brand Guidelines Edition 1.0 (September 2026) and Edition 1.1 (November

2026); the four public repository READMEs supplied for Tovi, Gbera-waitlist, Tracck and Greenlit; and the November 2026 product decisions. Repository descriptions are not production-readiness certifications. Brand Guidelines 1.1 now carries this PRD’s typography, product names, team and advisor rules.


## 00Executive decisions & change log

## DECISION

Build a site that demonstrates KARMA’s ability to take a client’s dream from idea to product,

without trading usability for spectacle. The first release is a high-quality public website with two inquiry pathways and spreadsheet-based lead capture. No custom admin dashboard is in scope.

| AREA | V3.0 / V3.1 DECISION / DELTA |
| --- | --- |
| Brand soul | Anchor messaging in “taking dreams from idea to product”; retain the established slogan |
|   | and mission. |
| Portfolio | Add Tovi, Ryde (formerly Gbera), Tracck and Greenlit; retain existing product initiatives; |
|   | distinguish documented status from claims of launch. |
| Contact | Website form captures project and partnership inquiries; staff receive/access responses via |
|   | private spreadsheet and can export CSV/XLSX. |
| Admin | No login, custom dashboard, CMS UI, CRM, or staff portal in v1; explicitly deferred. |
| Client evidence | One canonical approved-case register; no company-level attribution without verification and |
|   | permission. |
| Delivery framework | One source of truth for six stages; QA and client feedback recur across all stages. |
| Quality | Measured Core Web Vitals, WCAG 2.2 AA target, form resilience, security, privacy, analytics |
|   | and SEO acceptance. |
| Scope | Clearly separated launch MVP, conditional content, and later improvements. |
| Typography (v3.1) | Mongrant confirmed as brand display/wordmark typeface alongside Bahnschrift and Segoe |
|   | UI; web-licensed fallbacks required. |
| Advisors (v3.1) | New advisor register (Bryan Adamson; Uwa Suleiman, NITDA; Sam Onye, Trace) shown on |
|   | /about only after written consent. |
| Team (v3.1) | Internal team register added (§8.3), matching Brand Guidelines 1.1 p.28; names published |
|   | only with each person’s consent. |
| Brand alignment (v3.1) | Sentence-case CTAs, “and” in the descriptor, consistent product spellings, contrast note for |
|   | grey on Graphite, form options matched to six pillars. |


## CONTENTS

## What this document covers


## 01 Purpose, positioning and outcomes

## 1.1 Product intent

The KARMA website is a digital flagship, not a passive agency brochure. Its job is to show prospective clients how an idea

becomes a dependable working product: the people involved, the decisions made, the proof of execution, and the route to starting a project. KARMA also develops its own products, providing first-hand evidence of product judgment.

## 1.2 Brand framework

| ELEMENT | APPROVED WORKING DEFINITION |
| --- | --- |
| Formal entity | KARMA Groups |
| Public brand | KARMA |
| Descriptor | Technology Agency and Product Studio |
| Brand soul | To take people’s dreams from idea to product. |
| Core promise | We partner with clients to turn ambitious ideas into well-designed, tested and usable digital |
|   | products. |
| Mission | To design and build reliable technology that solves real business problems, improves digital |
|   | experiences, and helps organizations scale. |
| Vision | To shape the future of digital innovation by building exceptional talent, products, and |
|   | technology that help businesses and communities grow. |
| Operating philosophy | Precision-driven. People-centered. Solution-oriented. |
| Primary slogan | Build Bold. Design Clean. Deliver Fast. |

## Product outcomes

- A visitor understands what KARMA does, for whom, and why it is credible within the opening viewport.

- A prospective client can see the delivery path from discovery to release and submit an inquiry without friction.

- The product studio demonstrates KARMA’s product thinking without implying every initiative is commercially launched.

- A member of KARMA can retrieve inquiry submissions as a private spreadsheet without using an admin dashboard.

- The website remains maintainable through repository-based content updates and defined ownership.

## Non-goals

The first version is not a client portal, online contract/payment platform, public job board, project-management system, e-

commerce site, complex CRM, or proprietary admin system. It does not provide self-service access to private project details.


## 02 Audiences, journeys and success measures

| AUDIENCE | PRIMARY QUESTION | DESIRED ACTION |
| --- | --- | --- |
| Founder / idea owner | Can KARMA help me turn this idea into | Read process, review work, start project inquiry. |
|   | something real? |   |
| Business operator / | Can KARMA deliver reliable software in our | Explore services and proof; submit scoped inquiry. |
| organization | context? |   |
| Strategic partner / | Can we build or collaborate together? | Understand partnership model; submit partnership |
| referrer |   | inquiry. |
| Talent / collaborator | What kind of engineering company is KARMA? | Explore team and products; follow approved public |
|   |   | channels. |

## 2.1 Journey requirements

- Discovery. Search/social/referral → focused hero → service capability or studio evidence → case proof → inquiry.

- Validation. Client explores methodology, project relevance, and experience before initiating contact.

- Conversion. Short, accessible form → validation → reliable capture → success confirmation → response handled offline.

- Return. Visitor may reopen product detail, read new cases, or follow the company’s LinkedIn profile.

## 2.2 Proposed event-based success measures

| SIGNAL | WHAT TO MEASURE | NOTES |
| --- | --- | --- |
| Qualified inquiry volume | Completed project + partnership submissions | Baseline during first 30 days; no invented goal. |
| Form completion | Successful submissions / inquiry form starts | Use anonymous event telemetry; avoid PII in |
|   |   | analytics. |
| Primary CTA | Clicks on Start a project / Explore our work | Capture source route and CTA location. |
| engagement |   |   |
| Evidence engagement | Views/clicks of case studies and product details | Understand which proof visitors value. |
| Technical quality | Core Web Vitals, errors, uptime and delivery | Monitored after launch. |
|   | failures |   |


## 03Scope, releases and dependencies

## 3.1 Must-have in first public release (P0)

- Six functional routes. /, /services, /products, /work, /about and /contact; correct navigation and permanent access to Start a project.

- Eight-beat homepage with responsive editorial interaction; full content is readable with motion disabled.

- Six service pillars, clear engagement options, single six-stage method, approved product summaries and genuine client evidence.

- Two reliable inquiry experiences whose submissions are accessible and exportable as a spreadsheet.

- Accessibility, mobile usability, performance, SEO basics, privacy notice, analytics and secure deployment.

- Robust 404/error handling, social sharing previews and complete engineering handover.

## 3.2 Conditional launch content (P1 if approval ready)

- Expanded technical case study pages with redacted evidence, assets and client permissions.

- Additional product chapters for initiatives with cleared ownership, visual assets and status language.

- Real photography and a curated team grid with approved public names and roles.

- Subtle interactive diagrams, scroll-linked transitions and elevated 3D effects only where fast and accessible.

## 3.3 Deferred (post-launch)

- Custom admin dashboard, website user accounts, CRM interface, support ticketing and automated lead scoring.

- Full CMS UI, careers dashboard, newsletter automation, AI assistant, customer portal and advanced analytics dashboards.

- Immersive product playgrounds and long-form interactive case studies beyond the core launch set.

## 3.4 Release dependencies / gates

No public case study, team profile, product status, testimonial, live URL, metric or technical claim may ship without content-

owner sign-off. The engineering lead may choose the stack and integration provider but must demonstrate the defined user-visible behavior.


## 04Information architecture

| ROUTE | PURPOSE | MUST CONTAIN |
| --- | --- | --- |
| / | Narrative home | Hero, beliefs, capabilities, studio preview, selected work, method, people, |
|   |   | conversion/footer. |
| /services | What we deliver | Six pillars, approach, engagement models, project CTA. |
| /products | What we build | Status-aware product register, featured chapters, qualified external links. |
|   | ourselves |   |
| /work | Proof of execution | Approved case studies, role/scope labels, technical evidence, CTA. |
| /about | People and | Mission, vision, operating philosophy, agency/studio identity, team preview |
|   | principles | and approved advisors. |
| /contact | Qualified lead | Project + partnership forms, privacy messaging, alternative verified |
|   | capture | email/LinkedIn. |

## 4.1 Navigation & wayfinding

- Main navigation exposes Services, Products, Work, About and Contact. Home remains reachable through the logo.

- A visible “Start a project” CTA is accessible on every route; on mobile it must not obscure content or keyboard focus.

- Internal navigation links are real, deep-linkable URLs. Client work and proprietary products remain distinct taxonomies.

- No scroll locking or nonessential preload screen may block core content. Set meaningful focus after navigation.


## 05Homepage: eight narrative beats

Creative execution is flexible; the information and sequence are not. Editors can shorten copy but must preserve the

narrative purpose and factual claims.

## BEAT 01 Arrival / The promise

“From your idea to a product that works.”

HEADLINE

(PREFERRED)

SUPPORTING

technology that moves their vision forward.”

EYEBROW

our work.

VISUAL

animation.

“We help ambitious people and organizations design, build, test and launch

## BEAT 02 Belief / Why we exist

“Your idea deserves more than a pitch deck.”

STATEMENT

SUPPORTING COPY

support to help good ideas become dependable products.” Supporting

philosophy: Precision-driven. People-centered. Solution-oriented.

KARMA / Technology Agency and Product Studio. Brand signature: Build Bold.

Design Clean. Deliver Fast. Primary CTA: Start a project. Secondary CTA: Explore

Disciplined typography, primary mark, monochrome composition, minimal

purposeful motion. Identity and CTA must be visible without waiting for

“We connect product thinking, design, engineering, testing and long-term

## BEAT 03 Capability / What it takes

HEADLINE

Display the six service pillars as a connected delivery system, not isolated tiles. Each item exposes one-

line capability, representative deliverable, and a path to Services. Interaction must work with keyboard and touch.

## “From product direction to reliable release.”

## BEAT 04 Product studio / We build our own

## HEADLINE “Products shaped by problems worth solving.”

Lead with CampusPulse per the v2.0 direction unless product owner revises priority. Show up to four

curated product previews on the homepage with explicit stage/status labels; the full catalog lives on /products. Do not depict a concept as launched.


## BEAT 05 Client work / Proof

HEADLINE

Show up to four approved cases with client problem, exact KARMA contribution, delivery focus and

sanitized visual/evidence. Never claim results or independent product ownership without permission.

## “Technology built around real business problems.”

## BEAT 06 Method / How it becomes real

HEADLINE

Render Understand → Design → Build → Test → Launch → Improve in a responsive timeline/progress

chapter. Show client collaboration, continuous QA and iteration as cross-cutting practices. Include the staging review and approval gate before production release.

## “From idea to impact. Six steps, one goal.”

## BEAT 07 People / The team behind the work

“Made by people who care about the outcome.”

HEADLINE

Feature a curated four-person grid for launch, chosen from the team register in §8.3 only after name,

role, photo and consent approvals. Degrade gracefully to initials/brand compositions where photography is unavailable; do not use fictional profiles.

## BEAT 08 Invitation / Start the conversation

HEADLINE (APPROVED WORKING COPY)

PRIMARY CTA

email channels, LinkedIn, and concise expectations for the first discovery conversation. The footer also contains sitemap links and privacy/legal links.

## “Tell us what you want to build. We’ll help make it real.”

Start a project. Secondary CTA: Discuss a partnership. Include verified business


## 06 Services and engagement models

| PILLAR | CLIENT-FACING SCOPE / DELIVERABLES |
| --- | --- |
| Product Strategy & Design | Discovery, feature definition, UX research, flows, prototypes, UI design and design systems. |
| Software Engineering | Web and mobile products, internal tools, enterprise portals, integrations and scalable APIs. |
| Quality Assurance | Manual and automated testing, regression, risk-based validation, release readiness and test |
|   | reporting. |
| AI & Intelligent Automation | Practical AI workflows, agentic systems, process automation and clear human exception |
|   | paths. |
| Security & Reliability | Security-conscious implementation, auth/access checks, risk reviews and operational |
|   | resilience. |
| Cloud, DevOps & Support | Infrastructure, CI/CD, deployment, monitoring, technical handover and post-release support. |

## 6.1 How clients engage

- Project-based. Defined scope, deliverables, milestones, review points and acceptance criteria.

- Retainer. Agreed recurring engineering/design/QA capacity, review cadence and support boundaries.

- Partnership. Collaborative ventures, co-development, referrals or shared opportunities subject to separate terms.

Copy should clearly distinguish what is standard versus separately scoped: ongoing maintenance, infrastructure charges,

third-party subscriptions, intellectual-property rights and warranty/support windows are agreed per engagement. Do not promise unlimited support.


## 07 Proprietary product studio register

The product directory is evidence of KARMA’s product thinking. Showing a repository is not equivalent to a production

launch or confirmation of corporate IP ownership. Every product card requires owner approval, approved visuals and an accurate stage label before publication.

| PRODUCT | DIRECTION / EVIDENCE | PUBLIC STAGE LANGUAGE |
| --- | --- | --- |
| CampusPulse | Campus events discovery, social RSVP/community features and | In development |
|   | organizer workflows (v2.0). |   |
| Talvia | Talent and employer connections across early-career opportunities, | Discovery / validation; verify |
|   | internships and placements (v2.0). | before publish. |
| Kase AI | Software QA and release decision support, audit signals and | Concept / research initiative. |
|   | workflow automation (v2.0). |   |
| ChopWise | Personalized nutrition guidance and structured food information | Concept / product direction. |
|   | (v2.0). |   |
| Tovi | Device-to-device file transfer; public repo documents Rust core/CLI | In development; no general- |
|   | and desktop work in progress. | availability claim. |
| Ryde (formerly Gbera) | Campus-oriented transport/ride-booking idea; linked Gbera repo is a | Waitlist / concept; stage to |
|   | waitlist and original concept narrative. | confirm. |
| Tracck | Evidence-backed career history and resumes; repo says app exists | In development / integration |
|   | end to end but production integrations untested. | pending. |
| Greenlit | QA system of record for requirements, tests, defects, evidence and | In development; live capability |
|   | release sign-off; repo documents roadmap. | unverified. |

Naming note: Talvia and ChopWise replace the names ITConnect and Nutri-AI used in Brand Guidelines 1.0. Use the

spellings in this table exactly: CampusPulse, Talvia, Kase AI, ChopWise, Tovi, Ryde, Tracck and Greenlit.

Positioning note: Kase AI (release decision support) and Greenlit (QA system of record) overlap. Before either is published,

the product owner must state the distinct problem each solves, or present them as one initiative.

## 7.1 Product card data contract

- Required. Canonical name; one-sentence problem; intended users; product category; approved development stage; approved hero image; primary call-to-action.

- Optional. Public demo URL, repository URL, feature preview, founder commentary and documented product update.

- Do not expose repositories automatically. Link only if KARMA intentionally wishes to make source public and the link is verified.

- Use “In Development”, “Exploring”, “Waitlist”, or “Live” only when accurately approved. No invented users, revenue, uptime or adoption.

## 7.2 Featured display hierarchy

Homepage: CampusPulse lead with up to three additional approved products. Full /products: all approved initiatives in a

structured gallery, grouped by status or problem space. Avoid eight equally immersive homepage chapters; use progressive disclosure to maintain performance.


## 08Client evidence, people and approval governance

The /work section distinguishes organizational case work from team-member career experience and exploratory

collaborations. Leadership must approve the precise attribution before publication.

| CASE | V2.0 CONTRIBUTION CLAIM | RELEASE CONTROL |
| --- | --- | --- |
| 24Hr Truck Services | QA, software-development support, release validation | Verify contracting entity, permissible |
|   | and mission-critical user-flow engineering. | title/screenshots and exact KARMA scope. |
| iTestify | QA, regression, security-focused review and technical | Verify organization attribution and |
|   | risk identification. | publication permission. |
| Bulwark Pharmacy | Web implementation and patient-centered digital | Verify scope and live project assets. |
|   | experience support. |   |
| Hube | QA, growth support and marketplace ecosystem work. Differentiate personal staff role vs KARMA |   |
|   |   | engagement. |
| BrandBuild | Detailed Rust/Next.js technical narrative appears in | Hold from public release until claim, |
|   | v2.0 homepage beat, but not canonical case list. | ownership and consent confirmed. |

## 8.1 Case-study structure

- Context. What challenge did the organization face?

- Scope. Exactly what did KARMA contractually deliver or contribute?

- Constraints. What made the technical problem challenging?

- Approach. Architecture, UX, QA or operational decisions that can be discussed publicly.

- Outcome. Only documented and approved quantitative or qualitative results.

- Evidence. Approved visual proof, anonymized artifacts or public product references.

A case cannot appear publicly until a content approval record includes owner, permission status, evidence source, approved

copy, and optional expiry/review date. No invented logos, testimonials, metrics, or URLs.

## Advisors

KARMA is supported by an advisory group. Advisors appear on /about in a distinct “Advisors” block, separate from the team

grid. Advisors are not employees and are not presented as part of the delivery team. The same list and rules appear in Brand Guidelines 1.1, p.29.

| ADVISOR | AFFILIATION / TITLE | PUBLICATION STATUS |
| --- | --- | --- |
| Bryan Adamson | Affiliation, title and advisory focus to be | Hold until written consent and approved bio. |
|   | confirmed. |   |
| Uwa Suleiman | NITDA. Title and advisory focus to be | Hold until written consent; affiliation wording approved |
|   | confirmed. | (see rules). |
| Sam Onye | Trace. Title and advisory focus to be | Hold until written consent and approved affiliation |
|   | confirmed. | wording. |

- Consent. No advisor name, photo, title or affiliation is published without the advisor’s written consent and approved copy, recorded in the content approval record.


- Wording. Use “Advisor” or “Advisory board”. Never imply employment, equity, exclusivity or that the advisor delivers client work.

- Organisations. Naming NITDA or Trace does not mean the organisation endorses KARMA. NITDA is a government agency, so state that the role is held in a personal capacity unless NITDA approves other wording in writing.

- Logos. Do not show NITDA, Trace or any other organisation’s logo without written permission from that organisation.

- Display. Name, approved title, affiliation and a short bio (max 40 words); approved photo or an initials/brand placeholder. No quotes or testimonials unless separately approved.

## 8.3 Team register

The internal list of names and roles, matching Brand Guidelines 1.1, p.28. It is the source for the Beat 7 grid and the /about

team preview. It is not a public page: publish a person only after they approve their name, role and photo in writing.

| NAME | ROLE | TEAM |
| --- | --- | --- |
| Ezeocha Obioma | CEO / Founder | Leadership |
| Olusayo Kuti | Human Relations | Leadership |
| Oluwatunmise | Executive Assistant | Leadership |
| Omilabu Samuel | Creative Director | Marketing |
| Jiwon Koh | Marketing | Marketing |
| Dele | Design | Marketing |
| Divine | Design | Marketing |
| Eren | Design | Marketing |
| Poju | Brand Design | Marketing |
| Adebayo | Lead Engineer | Product and Engineering |
| Cybersmith | Design Engineer | Product and Engineering |
| Prosper | Backend Engineer | Product and Engineering |
| Wave | Senior Engineer | Product and Engineering |
| Tofunmi | UI/UX Designer | Product and Engineering |
| Doyin | UI/UX Designer | Product and Engineering |
| Joshua | Software Engineer | Product and Engineering |


## 09 The KARMA six-stage delivery method

This section is the authoritative source for method copy across all pages. The homepage shows short cards; Services may

show more detail. Work is iterative, not strictly waterfall. Testing, client dialogue and documentation span every phase.

| STAGE | CLIENT EXPERIENCE | DELIVERABLE / CHECKPOINT |
| --- | --- | --- |
| 01 Understand | We listen to the dream, clarify the problem, users, | Discovery summary, problem definition, |
|   | goals, constraints and commercial context. | assumptions, success criteria. |
| 02 Design | We make the idea visible through flows, prototypes, | Approved UX direction, technical plan, |
|   | interface design and architecture. | requirements baseline. |
| 03 Build | A cross-functional team develops in increments and | Reviewable increments, change log, |
|   | demonstrates real progress. | milestone demos. |
| 04 Test | We validate workflows, security, reliability and real- | QA evidence, defect resolution, client |
|   | world edge cases. The client tests staging. | staging feedback and acceptance. |
| 05 Launch | After release gates and client approval, we carefully | Deployment, smoke checks, rollback plan, |
|   | put the product into production. | handover. |
| 06 Improve | We monitor, learn and propose fixes or new | Post-launch report, feedback backlog, |
|   | capabilities under agreed support terms. | improvement plan. |

## 9.1 Cross-cutting commitments

- Transparent collaboration. Shared status and review checkpoints matched to the engagement.

- Continuous QA. Test strategy starts during discovery; verification occurs throughout implementation.

- Client control. Design review, staged demonstrations and explicit staging acceptance before public go-live.

- Responsible change. Scope, timeline and acceptance changes are documented and approved.

- Practical support. Post-launch obligations follow the agreement, not an unlimited guarantee.


## 10 Inquiry forms and spreadsheet workflow — launch MVP

## Functional intent

A visitor completes an on-brand website form. The submission is validated and securely recorded in a private, staff-

accessible spreadsheet or spreadsheet-connected store. Authorized KARMA staff can open or export the records as CSV/XLSX using the chosen provider’s native tooling. There is no custom admin UI, staff login on the site, or public submissions listing.

## Project inquiry fields

| FIELD | RULE | EXAMPLE / NOTES |
| --- | --- | --- |
| Name | Required; 2–100 characters | Client/representative full name. |
| Work email | Required; validated format | No need to demand company domain. |
| Company / organization | Optional; max 120 characters | Individual founders may leave blank. |
| Service interest | Required; selectable | Product strategy & design / Software engineering / QA / AI & |
|   |   | automation / Security / Cloud & DevOps / Not sure. |
| What do you want to | Required; 20–3000 characters | Free-text dream/problem statement; avoid tech jargon. |
| build? |   |   |
| Indicative budget | Optional; simple range or | Never block users who do not know the budget. |
|   | Undecided |   |
| Desired timeframe | Optional; one choice | As soon as practical / 1–3 months / Flexible. |
| Consent/notice | Mandatory acknowledgement | No pre-checked marketing opt-in. |
|   | of privacy notice |   |

## 10.3 Partnership inquiry fields

| FIELD | RULE | NOTES |
| --- | --- | --- |
| Representative name | Required | Person responsible for the conversation. |
| Professional email | Required | Validate format and sanitize input. |
| Organization | Optional | Can be an individual partner. |
| Partnership category | Required | Referral / Co-build / Strategic / Other. |
| What is the opportunity? | Required; 20–3000 characters | Concise proposal summary. |
| Website/LinkedIn | Optional | Validate as URL if provided. |
| Consent/notice | Required | Privacy acknowledgement. |

## Submission and export behavior

Visitor selects inquiry type and completes the form with clear required/optional labels.

0 1


- 0 Client-side validation gives instant, accessible guidance; server-side validation is authoritative.2

- 03 A protected server action or reputable managed forms service securely writes the record to a private data destination. Never put spreadsheet API keys in the browser.

- 04 Each accepted record stores a stable ID, UTC timestamp, inquiry type, sanitized fields, source path and delivery state. Do not store more personal data than necessary.

- 05 Submission succeeds only after durable storage is confirmed. Display a non-deceptive confirmation: “Your message has been received. We’ll review it and get back to you.”

- 06 KARMA’s authorized operator can access the private sheet and export the lead list as CSV/XLSX through external provider tooling; no custom dashboard.

- 07 If storage is unavailable, present a useful error and verified fallback contact, with no false success. Implement retry/deduplication protection.

Spreadsheet output must preserve line breaks, support Unicode names, label columns, avoid duplicate submission IDs and

neutralize formula-like cell values where exported as CSV. The export is a private operational asset, never a public download.

## 10.6 Routing and governance

| CHANNEL | APPROVED V2.0 DESTINATION | RULE |
| --- | --- | --- |
| General/project | karmagroups19@gmail.com | Owner must re-confirm before deployment. |
| Partnership | obioken.360@gmail.com | Owner must re-confirm before deployment. |
| Official LinkedIn | https://www.linkedin.com/company/karma-groups/ | Verify account and final URL. |

Notification emails are optional support alerts; the private spreadsheet is the confirmed source of truth for v1. Retention

duration, named staff access and provider choice require product owner approval. Sensitive form content must not be sent to analytics or placed in URLs.


11

## Visual system and interaction principles

## 11.1 Brand palette

| TOKEN | HEX | APPLICATION |
| --- | --- | --- |
| Black | #000000 | Strong headings, deep surfaces. |
| Graphite | #272726 | Cards, supporting dark surfaces. |
| Mid Grey | #8D8D8B | Secondary content only where contrast passes. On Black: 6.3:1 (body OK). On Graphite: |
|   |   | about 4.5:1, borderline, so use for large text only. |
| Light Grey | #C0C0BE Dividers, supporting surfaces. Use for secondary text on Graphite cards (about 8.2:1); |   |
|   |   | never as text on White (1.8:1). |
| White | #FFFFFF Main reading areas and inverse controls. |   |

## 11.2 Typography & composition

- Type roles. Mongrant for the KARMA wordmark and large display headlines only (hero and chapter openers); Bahnschrift for section headings, stage numbers and technical labels; Segoe UI for reading, navigation, controls and form fields.

- Font licensing. Mongrant’s web licence and its exact spelling (Brand Guidelines 1.0 says “Morgant”) must be confirmed before launch. Bahnschrift and Segoe UI are Windows system fonts: they are not installed on macOS, iOS or Android and cannot be self-hosted as web fonts without a licence.

- Fallbacks. The creative lead names an approved web-licensed fallback for each role and tests line breaks with it (recommended starting points: Bahnschrift for Mongrant; Barlow for Bahnschrift; Inter or Noto Sans for Segoe UI).

- Responsive 12-column composition with deliberate negative space; avoid unjustified whitespace on small screens.

- Monochrome structural graphics, project interface imagery and real approved photography; no generic corporate-stock visuals.

- Icon, text and geometry—not shade alone—must communicate active, error and completion states.

- Meaningful animation may enhance comprehension; it must never conceal content or trap the user.

## 11.3 Interaction acceptance

- Every hover-based disclosure also supports tap and keyboard focus, with consistent focus indicators.

- Horizontal timeline becomes readable stacked steps on narrow screens without sideways body scroll.

- Reduce-motion mode presents all information without scroll-linked cinematic effects.

- No animation-dependent primary CTA, autoplay audio, intrusive cursor effects or scroll-hijacking.

- Use distinct loading, empty, success and error states for all interactive functions.


12

## Content ownership & publishing operations

## v1 content management model

Without a custom admin dashboard, public content is maintained in structured code, MD/MDX, or a repository-based

content folder with a documented edit-and-deploy workflow. The developer owns the implementation choice; an operator- friendly content guide is mandatory.

## Required content models

| MODEL | REQUIRED ATTRIBUTES |
| --- | --- |
| Product | slug, canonical name, summary, problem, audience, category, verified status, hero asset, |
|   | display order, approved links, owner approval. |
| Case study | slug, client, approved KARMA attribution, problem, scope, approach, evidence, permission |
|   | record, publish flag. |
| Team member | display name, role, short bio, approved photo/placeholder, display flag and consent. |
| Advisor | display name, affiliation, approved title, short bio, approved photo/placeholder, consent |
|   | record, affiliation-wording approval, display flag. |
| Service | slug, name, capability summary, deliverables, CTA target. |
| Site configuration | Brand copy, verified contacts, CTA labels, social URLs, legal notices and SEO defaults. |

## 12.3 Editorial standard

Public language must be confident, exact and human. Prefer “We test critical workflows before release” over superlatives.

Claims about results, customer counts, security guarantees and uptime require evidence. Avoid making technical stack names the value proposition; communicate business value first, then technical proof.

## Roles

Product owner approves brand claims, featured products, status labels, case rights and launch. Creative lead owns

interaction and visual implementation. Engineering lead owns architecture, deployment and maintainability. QA reviewer validates acceptance gates. Operations owner manages authorized spreadsheet access and lead follow-up.


13

## Technical and non-functional requirements

## 13.1 Architecture boundaries

- Implementation stack remains developer-selected; requirements are outcomes, not framework mandates.

- Separate public content/data from private inquiry records. Never expose tokens, API secrets or confidential data to the client bundle.

- Deploy through an auditable CI/CD workflow with staging and production environments; maintain rollback instructions.

- Use modern image formats, responsive media sizing, caching, lazy loading and accessible semantic markup.

- Repository includes an environment variable template with no secrets, build/run steps and dependency update guidance.

## Measurable quality targets

| ATTRIBUTE | RELEASE TARGET / VERIFY |
| --- | --- |
| Core Web Vitals | At p75 where real-user data exists: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1; use representative lab |
|   | tests before traffic is sufficient. |
| Accessibility | Target WCAG 2.2 AA; automated scans plus manual keyboard, screen-reader and mobile |
|   | touch review. |
| Responsive | Layouts verified at 320, 375, 768, 1024, 1440 and 1920 px; no unintended horizontal |
|   | overflow. |
| Navigation | Every intended link valid; no blank/missing route; custom 404 and recoverable error states. |
| Contact | No lost or duplicate accepted records in normal operation; storage failure is visible; export is |
|   | readable. |
| Security | HTTPS, server validation, spam/rate-limiting measures, secret isolation, limited form-data |
|   | access and secure headers. |
| SEO | Unique titles/descriptions, heading hierarchy, canonical URLs, sitemap, robots rules, Open |
|   | Graph and schema where valid. |
| Observability | Privacy-conscious page and CTA analytics, failure logs without sensitive message bodies, |
|   | alert path for form failures. |

## Privacy and data handling

Publish a clear privacy notice explaining inquiry collection, purpose, retention approach, service providers, security contact

and rights process. The owner must approve retention and lawful processing practices relevant to operating in Nigeria and any other served jurisdictions. Do not use form responses for marketing without a separate valid basis and appropriate notice.

## 13.4 Security threats and mitigations

Form spam/abuse: server-side rate limits and a privacy-conscious challenge where needed. Injection: validate/sanitize,

encode HTML, neutralize spreadsheet formula injection. Unauthorized spreadsheet access: least-privilege provider credentials, access review, no public sharing. Duplication: idempotency keys. Loss: submission confirmation only after persistence; periodic protected export/backup process owned by operations.


## 14 QA verification and release acceptance

The QA lead should produce test cases from these criteria and preserve evidence for desktop/mobile behavior, accessibility,

responsive design, form data integrity and content accuracy.

| ID | REQUIRED ACCEPTANCE SCENARIO | PASS CONDITION |
| --- | --- | --- |
| AC-01 | Open homepage with animation disabled. | Brand, service, primary CTA and all beats remain readable. |
| AC-02 | Use all six routes via navigation/deep link. | Correct destination, coherent active states, no broken links. |
| AC-03 | Open service and product catalogs on a narrow | All cards, status labels and links usable with no clipped copy. |
|   | mobile screen. |   |
| AC-04 | Review products with mixed stages. | No concept represented as launched; Ryde replaces Gbera as |
|   |   | name. |
| AC-05 | Submit valid project inquiry. | Success shown; one complete correct record present in private |
|   |   | sheet. |
| AC-06 | Submit valid partnership inquiry. | Correct inquiry type and fields; safely persisted record. |
| AC-07 | Trigger missing field, invalid email and overlong | Accessible error feedback; no invalid record saved. |
|   | text. |   |
| AC-08 | Simulate spreadsheet/provider failure. | No false success; visible retry/fallback and logged fault. |
| AC-09 | Submit twice/retry after slow response. | No unintended duplicate accepted record. |
| AC-10 | Export CSV/XLSX with punctuation, Unicode and | Headers correct, values safe and intact, private access enforced. |
|   | formula-like values. |   |
| AC-11 | Navigate by keyboard and with reduced motion. | Focus visible, no trapped interaction, no loss of meaning. |
| AC-12 | Check published case studies/team records. | Every public entry has approved content and permitted assets. |
| AC-13 | Run SEO/link/accessibility/performance audits. | Defined gates pass or exceptions are documented and |
|   |   | approved. |
| AC-14 | Production deployment and handover. | Smoke checks pass, rollback tested/documented, operator can |
|   |   | retrieve leads. |
| AC-15 | Review /about advisors block. | Each advisor shown has consent on record, approved title and |
|   |   | affiliation wording, and no unapproved logos. |

## 14.1 Definition of done

A feature is done when it meets acceptance criteria, QA has verified real behavior on supported devices, content accuracy is

signed off, and all deployment/documentation dependencies are complete. Visual polish alone does not qualify as done.


## 15 Delivery plan and operating roles

| MILESTONE | OUTPUT | EXIT GATE |
| --- | --- | --- |
| M0 — Content lock | Approved narrative, product statuses, case register, team | Product owner sign-off. |
|   | permissions and contact destinations. |   |
| M1 — Design system | Responsive components, type/spacing tokens, homepage | Creative and accessibility review. |
|   | prototype and form states. |   |
| M2 — Core routes | Homepage and five detail routes, product/case data | Responsive/content QA. |
|   | models and navigation. |   |
| M3 — Conversion | Two forms, secure persistence and spreadsheet operator | End-to-end QA, failure-path testing. |
|   | export workflow. |   |
| M4 — Quality hardening | SEO, analytics, a11y, performance, security and error | Release gate report. |
|   | handling. |   |
| M5 — Go live | Production deployment, monitoring, launch smoke and | Owner accepts release; operations can |
|   | handover. | access inquiries. |

## 15.1 Decision rights

Product owner: final scope, editorial claims, featured initiatives and launch acceptance. Cybersmith/creative lead: visual

composition and movement within acceptance boundaries. Engineering lead: stack, architecture, backend/form provider and deployment. QA: objective test evidence and release recommendation. Operations: inquiry destination permissions, exports and follow-up process.

## 15.2 Handover contents

- Source repository and deployment environments with ownership transferred/approved.

- Environment variable inventory, secret rotation instructions and incident response contacts.

- How to edit product cards/case studies without custom admin, and how to publish changes.

- How to view/export inquiry spreadsheet and troubleshoot submission failures.

- QA summary, known limitations, third-party dependencies and post-launch monitoring checklist.


## 16 Governance, open decisions and final gates

## 16.1 Decisions for leadership before production

| ITEM | STATUS / REQUIRED DECISION |
| --- | --- |
| Product ownership | Confirm each displayed initiative is approved as a KARMA product or identify |
|   | founder/person-owned affiliation. |
| Product readiness | Confirm CampusPulse homepage priority and current stages of Tovi, Ryde, Tracck, Greenlit, |
|   | Talvia, Kase AI and ChopWise. |
| Case permissions | Approve exact corporate/client attribution for 24Hr Truck Services, iTestify, Bulwark, Hube |
|   | and BrandBuild if used. |
| People | Choose four featured members from the §8.3 team register and approve name, role, |
|   | biography and imagery. |
| Advisors | Collect written consent, title, focus and bio for Bryan Adamson, Uwa Suleiman (NITDA) and |
|   | Sam Onye (Trace); approve affiliation wording. |
| Form destination | Select secure spreadsheet/provider integration, assigned operators and export method. |
| Privacy | Approve privacy notice, data retention, inquiry follow-up ownership and access controls. |
| Domain/contacts | Confirm final website domain, approved emails and LinkedIn destination. |
| Creative assets | Approve logomark (supply SVG logo and favicon; current assets are raster JPEGs), geometry |
|   | pattern, Mongrant/Bahnschrift/Segoe UI web licensing and allowed product imagery. |
| Typography | Brand Guidelines 1.1 uses “Mongrant”; confirm it matches the font file’s name, obtain the |
|   | web licence and approve fallbacks. |
| Brand guidelines | Edition 1.1 issued November 2026. Align the Kase AI description: the guide says “agentic |
|   | release-engine concept”, §7 says QA and release decision support. |

## 16.2 Mandatory sign-off checklist

| 16.2 Mandatory sign-off checklist |   |
| --- | --- |
| 0 1 | Brand voice. site embodies “from idea to product” and retains Build Bold. Design Clean. Deliver Fast. |
| 0 2 | Narrative. all eight homepage beats function and tell one clear story. |
| 0 3 | Content integrity. every client, product, team member and source link has the required approval. |
| 0 4 | Functional conversion. both forms persist, validate and yield private spreadsheet exports. |
| 0 5 | Admin scope. no custom dashboard or login is shipped under v1. |
| 0 6 | Technical. accessibility, responsive, performance, security, SEO and monitoring meet documented gates. |
| 0 7 | Handover. owner can update content, manage lead capture, operate deployment and recover from failure. |


## A Source and evidence notes

This revision preserves the framing and much of the underlying scope of KARMA Website PRD v2.0 (September 2026). The

additional linked repositories were reviewed on 15 November 2026 for their public README descriptions; no live application functionality, product ownership, customer traction or production deployment was independently certified.

- Tovi README. Https://github.com/0biken/Tovi — local device-to-device transfer, Rust CLI, desktop UI work in progress.

- Gbera-waitlist README. Https://github.com/0biken/Gbera-waitlist — historical campus ride project and waitlist; product owner has renamed the product Ryde.

- Tracck README. Https://github.com/0biken/tracck — evidence-backed resumes; README flags untested live integrations.

- Greenlit README. Https://github.com/0biken/Greenlit — QA system-of-record goals, architecture and development roadmap.

- Source document. KARMA Website Product Requirements Document v2.0, September 2026, provided by the product owner.

Working-copy policy: when earlier documents and the new inputs conflict, V3.1’s explicit naming, phased scope, spreadsheet intake, typography, advisor and brand-soul decisions take precedence. All remaining unspecified public claims require leadership sign-off.
