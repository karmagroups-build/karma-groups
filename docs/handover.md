# Handover

What exists, what is deliberately unfinished, and what leadership has to decide
before this goes public.

## What was built

Two routes (`/`, `/work`) plus `/privacy`, `/accessibility`, a custom 404,
`sitemap.xml` and `robots.txt`. `/about` redirects to `/` and `/services` to
the services section of the homepage.
Every route is statically prerendered. The only server work is the inquiry
action.

The homepage runs the narrative beats from PRD §5 in order, with section ids
`promise`, `belief`, `capability`, `studio`, `method`, `partners`, `people`,
`invitation`. Products live only on the homepage carousel; `/products` and
`/contact` redirect to `/`. The `proof` beat is off the homepage; the
case studies still live in `src/content` for `/work`.

## Deliberately not built

Per PRD §3.3: no admin dashboard, no login, no CMS UI, no CRM, no staff portal,
no newsletter automation, no analytics dashboard. Content is edited in the
repository — see `content-guide.md`.

No analytics is wired at all. The PRD asks for privacy-conscious page and CTA
analytics; the provider is an owner decision and nothing was added on
speculation. When one is chosen, it must not receive form contents and must not
put personal data in URLs.

## Decisions needed before launch

| Decision | Why it blocks |
| --- | --- |
| Inquiry destination and operators | The form returns an honest error until `INQUIRY_WEBHOOK_URL` is set. It will not pretend to succeed. |
| Retention period and named access | The privacy notice currently says the period is being confirmed. That is accurate but not shippable. |
| Contact addresses | `karmagroups19@gmail.com` and `obioken.360@gmail.com` are carried from PRD §10.6 and need re-confirmation. |
| Final domain | `site.url` in `src/content/site.ts` is a placeholder and drives canonicals, sitemap and Open Graph. |
| Product stage sign-off | Eight initiatives are published, three are held. Stellara, NutriAI and Gbera carry provisional stage notes, and Gbera's copy is a placeholder. See `src/content/products.ts`. |
| Partner logos | All eight in `src/content/partners.ts` are placeholder marks. Replace them with partners who have approved logo use in writing. |
| Team consent | The six homepage team members are marked `consent: true` because their photos and roles were supplied for the site. Confirm each has approved this in writing. Obioma Ezeocha's photo is still to come. |
| Process videos | Only the first stage has a video (a generated demo). The rest show stills until clips are added in `src/content/method.ts`. |
| Case permissions | No case is published. Every one reads "Client withheld". |
| Team and advisor consent | Nobody is named. Everyone appears by role, advisors not at all. |
| Open Graph image | None is set, so link previews fall back to text. Needs approved artwork. |
| Mongrant / Bahnschrift licensing | Not used. See "Typography" below. |

## Typography

The PRD specifies Mongrant for display, Bahnschrift for labels and Segoe UI for
reading. Bahnschrift and Segoe UI are Windows system fonts and cannot be
self-hosted without a licence; Mongrant's web licence is unconfirmed and even
its spelling is disputed between Brand Guidelines 1.0 and 1.1.

The site ships **Satoshi** (Fontshare, free for commercial use under the ITF
Free Font License) across all three roles, self-hosted through
`next/font/local` from `src/app/fonts/`, at weights 300/400/500 only — type is
never set heavier than medium. The technical-label role is Satoshi with wide
tracking, uppercase and
tabular figures, which reads as the Bahnschrift role without the licence
problem.

If the licences are secured, swap the family in `src/app/layout.tsx` and the
`--font-sans` token, and re-check line breaks on every headline: the two-line
rule is enforced by measure, not by magic.

## Security posture

- CSP, HSTS, `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`
  and `nosniff` are set in `next.config.ts`.
- `script-src` keeps `'unsafe-inline'` for Next's hydration bootstrap. Moving
  to a nonce means rendering every page per request. The trade is documented in
  the config; take it if a review demands it.
- No third-party script, font or image is loaded. `connect-src 'self'`.
- Server-side validation, rate limiting, honeypot, idempotency, formula
  neutralisation. No secret reaches the client bundle.
- `npm audit`: 0 vulnerabilities at handover.

## Running and deploying

```bash
npm install
npm run dev
npm run build && npm start
npm run lint
```

Deploy any way that runs a Next 16 server (the inquiry action needs a runtime —
this is not a static export). Set the environment variables from
`.env.example`. Keep staging and production separate, and keep the rollback
path documented wherever you deploy.

## If something breaks

**Form submissions stop arriving.** Check the destination first: the action
only reports success after a confirmed write, so silent loss is unlikely. Look
for 4xx/5xx from the webhook. The visitor-facing failure path shows the
fallback email, so inquiries are not lost while it is down.

**A section looks stuck or the page will not scroll.** That is the scroll
pinning. Set `prefers-reduced-motion: reduce` in the OS and reload: every
animation turns off and the page becomes a plain document. If the content is
correct in that mode, the bug is in the motion layer, not the content.

**Someone's name appeared who should not be public.** Set `consent: false` in
`src/content/people.ts` and deploy. The same applies to `published` on a
product or case.
