# Preview verification

## Reproduce the checks

The clean build used Node.js 24.24.0, the committed dependency lock and the commands below. The type check passed. All 10 automated tests passed and a second build produced the same 58 preview files.

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm test
```

| Area | Checks completed |
| --- | --- |
| Pages | All 34 HTML documents, one main heading each, unique titles, translation pairs, canonical addresses, structured data, link traversal, local assets and the bilingual missing page |
| Guide | All seven starting choices in both languages, personal-use follow-ups, focus, Back, Start over, history restoration and no stored answers or changed address |
| Preview | No checkout, tracking, form, phone link, email action, offered price or provider destination. Indexing disabled. The request handler returns a 404 status for unknown paths. |
| Information mode | Temporary build with synthetic approvals, 33 sitemap URLs, no ads or partner transfer. Missing and expired review checks. |
| Partner mode | Isolated tests for approved and ineligible purposes, regional conflicts, fees, language pairing, disallowed destinations, cancellation, expiry and simulated return. No connection to a provider. |
| Browser | Chrome review of the neutral root, both homepages, service layouts, costs and guide. Checked the immigration response and its reset when changing language. Responsive samples included 360, 390, 768 and 1440 CSS pixels. |

[English homepage](home-en.jpg) · [Page d’accueil en français](home-fr.jpg)

## Local page weight

Estimates below are in KiB rounded up. Each counts the larger translation's HTML, CSS, JavaScript, three fonts, both header and footer logos, icons and the corresponding main image once. These are uncompressed file sizes before network overhead. The shared JavaScript is 4,048 bytes, or 1,359 bytes with gzip.

| Page | Small image | Large image |
| --- | ---: | ---: |
| Home | 193 | 268 |
| Guide | 163 | 163 |
| Comparison | 153 | 153 |
| Costs | 152 | 152 |
| At home | 211 | 378 |
| Legal | 192 | 284 |
| Immigration and citizenship | 207 | 350 |

## Remaining checks before public release

- Complete human review of Québec French, legal and clinical language, privacy practices and contact procedures.
- Test assistive technology, the complete keyboard journey, 200% zoom, colour contrast, reduced motion, touch devices and Letter print pagination. This preview has no accessibility certification.
- Check both hostnames, server headers, redirects, real 404 responses, cache behaviour, cold-load timing and network traffic on protected staging. No live server measurements were made.
- Verify a real provider's terms, regions, prices, expiry enforcement and full bilingual journey before enabling any paid transfer. All provider tests used isolated fixtures.
