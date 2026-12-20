# Website audit: https://karma-groups.vercel.app/

Date: 2026-12-20. Method: playwright-cli (Chromium) against the hosted site, `curl` status checks, and a read of the source in this repo. Widths tested: 390, 768, 1280 and 1920 px. Not covered: WebKit, real devices, Lighthouse/axe, form submission (the form is not mounted), and the scroll-pinned sections frame by frame (screenshots taken after programmatic scrolling did not reliably land on the intended section).

## Summary
The build is technically clean: no horizontal overflow at any width, no console errors, 30 requests and about 0.76 MB on first load, all images have alt text, correct heading order, a real 404 page, working mobile menu with Escape to close, and a reduced-motion path. The hero is striking.

The weaknesses are about trust and conversion, not engineering. The site shows fictional partner logos, two product links are dead, internal note text is visible on `/work`, and the only way to start a project is a `mailto:` link to personal Gmail addresses.

## Findings

| ID | Area | Sev | Finding | Evidence | Recommendation |
| --- | --- | --- | --- | --- | --- |
| F1 | Trust / copy | P0 | Homepage "The teams we build alongside" renders 8 placeholder logos (Northwind, Lumen, Arcline, Vertex Labs, Halcyon, Meridian, Juniper, Corvid). The source says these are not real organisations. | `src/content/partners.ts:1-8`; all 8 SVGs referenced in the live HTML | Remove the section until there are approved partner logos, or replace with real ones. |
| F2 | Functionality | P0 | "Visit NutriAI" and "Visit Gbera" lead to 404 pages. | `nutri-ai-s8v9.vercel.app` returns 404; `gbera-waitlist.onrender.com` returns 404 (Render may be a suspended service) | Fix the deployments or hide the buttons until they resolve. Add a link check to release steps. |
| F3 | Copy | P0 | `/work` shows internal note text: "Technical narrative referenced in v2.0; not in the canonical case list." Five cards all read "Pending permission / Client withheld". | `/work` page text; `src/content/work.ts` | Remove the internal note. Consider hiding the page from navigation and sitemap until at least one case can be published, or reframe as capabilities. |
| F4 | Conversion | P1 | Every call to action is a `mailto:`. The inquiry form and server action exist but are not mounted anywhere, and no environment is configured. `/contact` redirects to `/`. | `src/content/site.ts` (cta); `next.config.ts:69`; no usage of `InquiryForms` outside its own file | Decide: mount the form on a `/contact` route (and wire a destination), or keep mailto and add a visible fallback (copy-address button, expected response time). Visitors without a configured mail client currently hit a dead end. |
| F5 | Trust | P1 | Contact addresses are personal Gmail accounts (`karmagroups19@gmail.com`, `obioken.360@gmail.com`), and the partnership address appears to be an individual's. | `src/content/site.ts` | Use a domain address (for example hello@ and partners@ on karmagroups.com). |
| F6 | SEO / config | P1 | Canonical, `og:url`, sitemap and robots all point to `karmagroups.com`, while the site is served from vercel.app. `karmagroups.com` currently returns 200 with a different 1.9 KB page, so the sitemap submitted from this deployment would list URLs this site does not serve. | meta from live DOM; `robots.txt`; `sitemap.xml` | Either attach the domain to this deployment or set `site.url` to the real serving URL until launch. Also add an Open Graph image. |
| F7 | Conversion | P1 | On mobile the hero has no supporting line and no call to action. The header "Start a project" button is hidden below tablet width, and the first CTA appears only at the very bottom of an ~18,000 px page. On desktop the hero also has no sub-headline; the positioning paragraph ("This is KARMA...") sits further down. | 390 px screenshot and header link list | Add a one-line sub-headline and a primary CTA in the hero; keep a compact CTA in the mobile header. |
| F8 | Conversion / trust | P1 | No proof of delivery: no client logos, testimonials, metrics or case studies. All seven products are in development or waitlist, none live. The promise "a product that works" is not backed by anything visitors can see working. | Homepage text; `/work` | Lead with whatever can be shown: one live product, one anonymised case with outcome numbers, or a short "how we work" evidence panel (staging links, demo recording). |
| F9 | Copy | P2 | Positioning is split between an agency ("take your idea to product") and a product studio (seven own products). It is unclear who the page is for. The "This is KARMA" paragraph is dense and repeats the slogan twice. Tovi and Greenlit describe problems, not products, in a different voice from the others. Gbera's description is a placeholder ("Join the waitlist for early access"). | Homepage text; `products.ts:134-148` | Pick the primary audience for the hero; shorten the intro to two sentences; align product blurbs to one template (problem, who, stage). |
| F10 | Copy | P2 | Team: "Divine" has no surname; "Executive Assistant" and "Human Resource" are the featured roles while no engineers or designers are shown; "Human Resource" should read "Human Resources". | Team text; `people.ts` | Complete names and roles; show delivery roles for credibility. |
| F11 | Responsiveness / a11y | P2 | Footer links are 17 px tall (LinkedIn 20 px) and "Start a project" and "Discuss a partnership" in the footer are 17 px tall at 390 px, well under the 44 px recommended tap target. Header and menu items are fine (44 px). | Tap-target scan at 390/768/1280/1920 | Add vertical padding to footer links. |
| F12 | Functionality | P2 | Only 1 of 6 process stages has a video asset (`understand.mp4`). Other stages show images. Not a bug, but check that this is intentional. | `public/videos/method/` | Confirm, or add the rest. |
| F13 | Performance | P2 | Hero WebGL, particle rays and noise layers on every load; the 1920 px run took noticeably longer to settle (~10 s including a 4 s fixed wait) than 1280 px (~5.7 s). First-load transfer is small (0.76 MB). | Timing from sweep script (includes fixed waits, so treat as relative only) | Measure with Lighthouse and on a mid-range phone before deciding anything. |
| F14 | Docs | P3 | `docs/qa-acceptance.md` says "Ryde replaces Gbera", but the live site shows Gbera and the Ryde entry has no URL or image. AC-13 (Lighthouse/axe) and AC-14 (deploy) are open. | `docs/qa-acceptance.md`; live page | Update the doc or the content, then run Lighthouse and axe. |
| F15 | Docs / security | P3 | LinkedIn link returned 200 to an automated client but LinkedIn often blocks bots; verify manually. | Link check | Manual click-through. |

## Checked and fine
- No horizontal scroll at 390, 768, 1280, 1920.
- Console: no errors or warnings. Two aborted requests (greenlit.jpg, understand.mp4) loaded fine directly (200), so they are lazy-load cancellations, not broken assets.
- Mobile menu opens, lists all six sections plus both emails and LinkedIn, and closes with Escape.
- Reduced motion: heading visible in about 2.4 s.
- 404 page exists and links home. `robots.txt` and `sitemap.xml` return 200.
- Headings: one H1, logical H2/H3 order. All 31 images have alt attributes. `lang="en"`.

## Quick wins (under a day)
1. Remove placeholder partners (F1) and the internal note on `/work` (F3).
2. Fix or hide the NutriAI and Gbera links (F2).
3. Switch to domain email addresses (F5).
4. Add a hero sub-headline and CTA on mobile (F7).
5. Correct canonical/sitemap host (F6).
6. Pad footer links (F11).

## Needs the owner's decision
- Form vs mailto (F4), and which destination the form should write to.
- Whether `/work` stays public while no case is approved (F3, F8).
- Primary audience: clients or product users (F9).

## Not yet done
WebKit/Safari pass, real-device test, Lighthouse and axe runs, keyboard-only walkthrough of the pinned scroll sections and carousel, and form testing once mounted.

## Status after the first fix pass (2026-12-20)

| ID | Status |
| --- | --- |
| F1 | Open by owner decision: placeholder partners kept for now. |
| F2 | Fixed: NutriAI renamed ChopWise; ChopWise and Gbera "Visit" buttons hidden until their URLs resolve. |
| F3 | Fixed: BrandBuild is no longer listed on `/work` (`listed: false`). The other four cards remain "Client withheld". |
| F4 | Partly: mailto kept by owner decision; both addresses now shown with a Copy button under the contact CTAs. |
| F5 | Open: needs domain addresses. |
| F6 | Fixed: `site.url` follows `NEXT_PUBLIC_SITE_URL`, defaulting to the Vercel URL. Open Graph image added. |
| F7 | Fixed: hero sub-headline and two CTAs; header "Start a project" visible on mobile. |
| F8 | Open: needs case studies and product screenshots. |
| F9 | Partly: "This is KARMA" paragraph tightened; homepage title and description rewritten. |
| F10 | Partly: "Human Resources" fixed; optional bio and LinkedIn fields added. |
| F11 | Fixed: footer links are 44px tall below md. |
| F12–F15 | Unchanged. |
| Privacy (from second review) | Rewritten for email-only contact; still needs leadership approval. |
