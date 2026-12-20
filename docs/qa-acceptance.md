# Acceptance status

Against PRD §14. Verified in a production build driven through a real browser,
not asserted from the source.

| ID | Scenario | Status |
| --- | --- | --- |
| AC-01 | Homepage with animation disabled | **Pass.** Reduced motion skips the loader and the pins, and the pixel reveal becomes two ordinary stacked sections so neither statement is lost. Every beat is readable. |
| AC-02 | All six routes via navigation and deep link | **Pass.** No broken links; 404 is a real page. |
| AC-03 | Service and product catalogues on a narrow screen | **Pass.** Checked at 390px. No clipping, no sideways scroll. |
| AC-04 | Products with mixed stages | **Pass.** Nothing reads as launched. Gbera is listed (waitlist) alongside Ryde; NutriAI is now ChopWise. "Visit" buttons for ChopWise and Gbera are hidden until their sites stop returning 404 (2026-12-20). |
| AC-05 | Valid project inquiry | **Pass.** One complete record stored; confirmation only after the write. |
| AC-06 | Valid partnership inquiry | **Partial.** Same code path as AC-05 and type-checked, but not yet driven end to end in a browser. |
| AC-07 | Missing field, invalid email, overlong text | **Pass.** Client guidance plus authoritative server validation; no invalid record. |
| AC-08 | Destination failure | **Pass by construction.** Failure returns an error and the fallback address. Not yet exercised against a live webhook. |
| AC-09 | Double submit / retry | **Pass by construction.** Idempotency key per form instance. Per-instance only — see `inquiry-workflow.md`. |
| AC-10 | CSV export with punctuation, Unicode, formulas | **Pass.** `=cmd\|'/c calc'!A1` exported as `'=cmd…`; `Naïve`, `Ünicode`, em dash and line breaks intact. |
| AC-11 | Keyboard and reduced motion | **Pass.** Focus visible throughout, no trapped interaction, no loss of meaning. |
| AC-12 | Published cases and team records | **Pass.** Nothing is published, and the site says so. |
| AC-13 | SEO / link / a11y / performance audit | **Partial.** Metadata, canonicals, sitemap, robots and heading order are in place. No Lighthouse or axe run yet; no field CWV data. |
| AC-14 | Production deploy and handover | **Not started.** No environment exists. |
| AC-15 | Advisors block | **Pass.** No advisor is named; the consent rules are stated on the page. |

## Gaps worth naming

- **No automated tests.** The verification above was done by driving a browser.
  A regression suite around the inquiry action and the content publish gates
  would be the highest-value next addition.
- **No performance measurement.** The site loads no third-party resource and
  ships one self-hosted font, which should put it in good shape, but "should"
  is not a measurement. Run Lighthouse against a real deployment.
- **The partnership form and the failure path** need one manual pass each once
  a destination exists.

## Open items after the 2026-12-20 audit

See `docs/website-audit-2026-12-20.md` for evidence.

- **Partner logos are placeholders.** The eight marks in `src/content/partners.ts`
  are not real organisations. Kept on the homepage by owner decision; replace
  them with approved partners before any public launch.
- **Privacy notice needs leadership approval.** It now describes email-only
  contact (there is no form on the site). Retention period, named staff with
  inbox access and the email provider still need confirming.
- **Contact addresses are personal Gmail accounts.** Swap for domain addresses
  in `src/content/site.ts` when they exist.
- **Production domain.** `site.url` reads `NEXT_PUBLIC_SITE_URL` and defaults to
  `https://karmagroups.tech`. The domain must be attached to this Vercel project
  (and its DNS pointed there) before launch, or canonicals and the sitemap will
  name a URL this deployment does not serve. Set the variable only to override
  the default, for example on a preview deployment.
- **Reply time, team bios and LinkedIn links** have slots (`site.replyTime`,
  `bio`, `linkedin` in `people.ts`) and render only when filled.
- **Lighthouse / axe** (AC-13) still not run.
