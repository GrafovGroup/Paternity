# Review, release and recovery

## Current status

The checked-in build is a non-indexable educational preview. The repository is public. Keep review records, contracts, correspondence, unverified business details and credentials in a separate private location. A robots directive does not restrict access.

## Decisions before publication

Maintain a private copy of this checklist. Record a responsible person, evidence reference, review date, expiry and decision for each row. All business approvals below are open.

| Reviewer | Evidence needed |
| --- | --- |
| Owner | Legal operator, permission to use the identity and visuals, approved service scope, written publication approval |
| Support | Working general and privacy addresses, discreet replies, limited mailbox access, process for misdirected documents and existing orders |
| Hosting | Actual log fields, storage location, subprocessors, access, deletion, retention, secure connections and backup recovery |
| Privacy lead and counsel | Applicable Canadian and provincial requirements, Québec language and privacy review, minors, disputed authority, transfers, incidents, customer remedies, disclosures and the final bilingual policies |
| English and Québec French editors | Review both versions of every page, checklist and guide response. Check each reference for scope and currency. Obtain legal and clinical review of sensitive passages. |
| Commercial lead, only if offering a provider | Signed terms, named seller and lab, exact scope, credential validity, supported regions, consent process, fee schedule, refund, support and destination checks |

For each copy change, record the exact English and French text, page key, source or evidence ID, jurisdiction, approver, review date and next review deadline. Work in the source files, review both rendered pages, then run `npm test`. If a claim cannot be substantiated, remove it from both versions. Keep the policies in draft until the actual practices have been verified.

## Build settings

[release.ts](../src/release.ts) defines `Settings`, the empty `defaults` object and the offer fields. In a private working directory outside the checkout, make a JSON copy of the defaults. This command, run from the project root, prints the template.

```sh
node --input-type=module -e "import { defaults } from './src/release.ts'; console.log(JSON.stringify(defaults, null, 2))"
```

- `preview` is the normal build. It ignores business settings, blocks indexing and omits a sitemap.
- `information` needs `operator`, `privacyContact`, `generalContact`, plain-text `policy.en` and `policy.fr`, and current `reviews` for `owner`, `hosting`, `privacy`, `en` and `fr`. Each record has `owner`, `record`, `reviewed` and `expires`. Use UTC timestamps in `YYYY-MM-DDTHH:mm:ssZ` format. Only the public name, addresses and policy text will appear. Keep offers empty and `commercialEnabled` false.
- `partner` requires those same records. The first eligible path is personal testing after birth, only after the visitor rules out official use. Set `commercialEnabled` true only for an approved pilot. The provider must handle billing, consent, appointments and results as described in the notice. Document any change to that arrangement before editing the notice.

A settings check validates structure and dates. A reviewer must verify the evidence, destination, source and scope. Use `npm run release -- /absolute/path/to/reviewed.json` only with reviewed data. The result is a new `release/` tree with a sitemap. Stop if the command fails. An older export may still be present. No command in the project publishes files.

## Manage a provider

1. Use one unique offer ID per approved province or territory. Confirm the exact seller, testing laboratory, purpose, region, credential scope, consent and handling of minors. Document any limitations in both languages. Keep unknown, contested, official and prenatal situations informational.
2. Verify every inclusion, exclusion, mandatory fee, tax treatment, participant count and cancellation rule. Enter the same attainable CAD total for each language as a numeric string without a currency symbol or grouping. The renderer localizes it. Recheck against a current written quote after any change and before expiry.
3. Enter the four exact HTTPS destinations per language in `links` and `allowedPaths`. Review every redirect, disable tracking and require the destination to recheck expiry and eligibility. Verify the compensation disclosure and both cancel and continue actions without placing an order.
4. Update the `evidence`, `credential` and both `approvals` records. Rebuild and check the region on a protected staging host. Missing checks or conflicting eligible entries suppress that offer. Invalid site approvals block the public build.
5. Disable a region with `enabled: false`. Remove a provider by removing all its offers and unused allowed paths. For a full stop, set `commercialEnabled: false` and export again. Replace the hosted files, clear caches and verify both languages. Client clocks cannot guarantee withdrawal. Coordinate an immediate stop at the destination as well.

Keep a private register of expiry dates. Rebuild and verify before each deadline and whenever scope, fees or links change. If a privacy issue arises, restrict access, suspend affected links, contact the designated privacy lead, preserve minimal evidence securely and follow the approved incident plan. Never copy a person's case into a repository issue.

## Hosting checklist

1. Confirm the correct document root and current server configuration. Back up the existing site and rules outside the web root. Keep mail routing, domain records and unrelated files intact.
2. Stage behind access control. Copy only the contents of the intended static output. For a public build, compare the file list with [the preview manifest](manifest.txt) plus `sitemap.xml` and `.htaccess`. Reject any private settings, source, tests, extra scripts, archives or sample material.
3. Verify the host supports directory indexes and a true 404. The generated [Apache rules](../src/apache.conf) target the production hostname. For staging, adapt the host and HTTPS checks to the private origin. Confirm the temporary root redirect varies by Accept-Language, disables caching and preserves explicit /en/ and /fr/ links. Check delivered headers on staging. Avoid third-party scripts added by the host.
4. Check valid HTTPS on both the apex and www host before applying any canonical redirect. Use `https://paternity.ca` as the canonical origin. Keep the path and avoid redirect loops. Recheck direct links, reloads, languages, 404 status, expiry behaviour, staged support channels and both print layouts.
5. On separate publication approval, promote the reviewed static files, clear stale caches and rerun those checks. Verify the public robots policy, sitemap, canonicals and translated pairs. Submit the approved sitemap to verified search accounts only with separate authorization.
6. To roll back, restore the last approved backup and original server rules. Never re-enable an expired offer. If there is no safe version, restrict access until a verified educational build is available.
