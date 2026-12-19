# Editing the site

There is no admin dashboard and there will not be one in v1. All editable
content lives in `src/content/` as typed TypeScript. Change a file, commit,
and the deploy pipeline publishes it.

If a value is wrong in one of these files, it is wrong on the site. If a flag
is `false`, the entry does not appear.

## The files

| File | Holds |
| --- | --- |
| `site.ts` | Brand copy, contact addresses, LinkedIn, CTA labels, navigation |
| `services.ts` | The six pillars, engagement models, commercial notes |
| `method.ts` | The six delivery stages |
| `products.ts` | The product studio register |
| `work.ts` | The client case register |
| `people.ts` | The team register and the advisory register |

## The publish gates

Three flags decide what the public sees. They default to the cautious answer.

**`published` on a product** — set to `true` only after the product owner has
approved the public stage language. Until then the product stays in the
register and is left out of the homepage carousel.

**`published` on a case** — set to `true` only when there is an approval record
for that client: who approved it, what wording they approved, what assets we
may show, and when that permission was given. Until then the card reads
"Client withheld" and shows only KARMA's own contribution.

**`consent` on a person or advisor** — set to `true` only when that person has
approved their name, role and photo in writing. Until then they appear by role
with an initials composition. Never substitute a stock photo.

**Team photos** — drop the file into `public/images/team/` named after the
person (`firstname-lastname.jpg`), set `photo` on their entry in
`src/content/people.ts`, and set `featured: true` to show them in the homepage
team carousel. A consented person with no photo yet shows their initials.

## Adding a product

```ts
{
  slug: "new-thing",            // URL fragment, lowercase, hyphenated
  name: "New Thing",            // exact approved spelling
  problem: "One sentence.",     // the problem, not the feature list
  audience: "Who it is for",
  category: "Problem space",
  stage: "In development",      // only: Live | In development | Waitlist | Exploring | Concept
  stageNote: "In development.", // the approved public wording, verbatim
  order: 9,
  published: false,             // flip this last, after sign-off
}
```

`stage` is a closed list. If you need a word that is not in it, the product
owner has to approve the new word first — the whole point of the list is that
no one can quietly describe a concept as launched.

`repoUrl` is optional and deliberately absent from every entry. Add it only
when KARMA has decided to make that source public and someone has opened the
link to check it.

## Adding a case

Fill in `contribution` with exactly what KARMA delivered — not what the project
was. "QA, regression and release validation" is a contribution. "Built the
platform" is a claim, and needs to be true of KARMA as a contracting entity,
not of a person who happens to work here.

Set `published: true` only with the approval record in hand.

## Changing copy

Headlines and body copy live inside the section components in
`src/components/sections/`. The house rules:

- A heading is at most two lines on a desktop screen.
- No standfirst, kicker or eyebrow above a heading.
- No explanatory paragraph under a heading unless removing it would mislead.
- Claims about results, customer counts, security or uptime need evidence.
  If there is no evidence, there is no claim.

## Changing contact addresses

`src/content/site.ts`, `contacts`. These appear in the footer, the menu, the
contact page and the form confirmations. They are also the addresses the
privacy notice points people at for data requests, so change all of them
together.
