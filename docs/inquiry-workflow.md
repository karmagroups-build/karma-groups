# Inquiry capture

A visitor submits a form. A server action validates it, writes one record to a
private destination, and only then tells them it was received. There is no
admin UI, no login, and no public listing of submissions.

## The path a submission takes

1. The browser validates as you type — required fields, email format, length.
   This is guidance only.
2. The form posts to a server action. **Server-side validation is
   authoritative**; nothing is trusted from the client.
3. The honeypot is checked. A filled honeypot gets a generic failure, not an
   explanation.
4. The connection is rate limited: 5 submissions per 10 minutes.
5. The idempotency key is checked. A retry of the same submission returns the
   original result instead of writing a second record.
6. Fields are sanitised: control characters stripped, line breaks and Unicode
   preserved, and any value starting with `=`, `+`, `-`, `@`, tab or carriage
   return prefixed with `'` so a spreadsheet cannot execute it as a formula.
7. The record is written to the destination.
8. Only if that write is confirmed does the visitor see the confirmation.

If the destination is unreachable, the visitor gets a plain error and the
fallback email address. They never see a false success.

## Wiring the destination

Set these in the deployment environment. Neither ever reaches the browser.

```
INQUIRY_WEBHOOK_URL=https://…
INQUIRY_WEBHOOK_SECRET=…
```

The endpoint receives a JSON POST with an `x-karma-signature` header holding
the secret. It must reject requests without a matching secret, and it must
append one row per request.

The simplest implementation is a Google Apps Script web app bound to the
private Sheet:

```js
function doPost(e) {
  if (e.parameter.secret !== PropertiesService.getScriptProperties().getProperty('SECRET')) {
    return ContentService.createTextOutput('forbidden');
  }
  const r = JSON.parse(e.postData.contents);
  SpreadsheetApp.getActiveSheet().appendRow([
    r.id, r.receivedAt, r.type, r.name, r.email, r.organization,
    r.category, r.budget, r.timeframe, r.link, r.message, r.sourcePath,
  ]);
  return ContentService.createTextOutput('ok');
}
```

Apps Script cannot read custom headers, so if you use it, pass the secret as a
query parameter on `INQUIRY_WEBHOOK_URL` instead and keep that URL secret.
Any managed forms service that accepts a JSON POST works equally well.

Treat the sheet as a private operational asset: least-privilege sharing, named
people only, reviewed periodically, never "anyone with the link".

## Local development

```bash
INQUIRY_FILE="$PWD/.data/inquiries.jsonl" npm run dev
node scripts/export-inquiries.mjs .data/inquiries.jsonl > leads.csv
```

The exporter writes RFC 4180 CSV with a UTF-8 BOM, drops duplicate ids, and
re-applies formula neutralisation on the way out. `.data/` is gitignored.

## Known limits, to fix before launch

**The rate limit and the duplicate check are per server instance.** On a
multi-instance deployment each process keeps its own counters. Put a platform
rate limit (WAF or edge rule) in front of the action, and make the record `id`
a unique key at the destination so duplicates cannot land even if two
instances both accept a retry.

**There is no notification email.** The sheet is the source of truth; someone
has to look at it. If you want an alert, add it at the destination, not in the
app — the app's job is to persist the record, and an alert that fails should
never fail a submission.

## Retention

Not implemented, because it is not decided. The privacy notice says so
explicitly rather than stating a period we do not honour. Once leadership sets
a period, implement the deletion at the destination and update
`src/app/privacy/page.tsx` in the same change.
