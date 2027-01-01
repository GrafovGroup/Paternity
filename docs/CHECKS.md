# Preview verification

## Reproduce the checks

The clean build used Node.js 24.24.0, the committed dependency lock and the commands below. The type check passed. All 11 automated tests passed. The preview contains 68 files.

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm test
```

| Area | Checks completed |
| --- | --- |
| Pages | 32 translated pages, the bilingual 404 and a duplicate English fallback at the root, one main heading each, unique canonical titles, translation pairs, canonical addresses, structured data, link traversal, local assets and the bilingual missing page |
| Guide | All seven starting choices in both languages, personal-use follow-ups, focus, Back, Start over, history restoration and no stored answers or changed address |
| Preview | No checkout, tracking, form, phone link, email action, offered price or provider destination. Indexing disabled. The request handler returns a 404 status for unknown paths. |
| Information mode | Temporary build with synthetic approvals, 32 sitemap URLs, no ads or partner transfer. Missing and expired review checks. |
| Partner mode | Isolated tests for approved and ineligible purposes, regional conflicts, fees, language pairing, disallowed destinations, cancellation, expiry and simulated return. No connection to a provider. |
| Browser | Chrome review of automatic language selection, both homepages, service layouts, costs and guide. Checked the immigration response and its reset when changing language. Checked all routes at 320, 390, 768, 1366, 1920, 2560 and 3440 CSS pixels. |

[English homepage](home-en.jpg) · [Page d’accueil en français](home-fr.jpg)

## Images and routing

The homepage preloads the father and daughter photo in one size per device. The smaller WebP is 48 KiB and the larger one is 159 KiB, rounded up. Lower images load lazily. All fonts and images are hosted locally.

Local Apache checks verified temporary root redirects for English, French and missing language headers, including `Vary: Accept-Language` and `Cache-Control: no-store`. The preview and release keep the 32 translated canonical URLs. The English root fallback is excluded from the sitemap.

## Remaining checks before public release

- Complete human review of Québec French, legal and clinical language, privacy practices and contact procedures.
- Test assistive technology, the complete keyboard journey, 200% zoom, colour contrast, reduced motion, touch devices and Letter print pagination. This preview has no accessibility certification.
- Check both hostnames, server headers, redirects, real 404 responses, cache behaviour, cold-load timing and network traffic on protected staging. No live server measurements were made.
- Verify a real provider's terms, regions, prices, expiry enforcement and full bilingual journey before enabling any paid transfer. All provider tests used isolated fixtures.
