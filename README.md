<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/Paternity.ca-Nunito-Reverse.svg">
    <img alt="Paternity.ca" src="./assets/Paternity.ca-Nunito.svg" width="320">
  </picture>
</p>

# Paternity.ca

Canadian English and Québec French guidance for choosing a paternity test. The first decision is whether the result is for personal use or has to meet a court or government request.

**Review build** · 16 topics in both languages, direct entry to the preferred homepage and a bilingual 404 page. The checked-in [static output](dist/) has indexing disabled. Publishing requires separate approval.

## Homepage previews

| English | Français |
| --- | --- |
| [![English homepage](docs/home-en.jpg)](docs/home-en.jpg) | [![Page d’accueil en français](docs/home-fr.jpg)](docs/home-fr.jpg) |

## Run locally

Use Node.js 24 or later and npm. From a fresh checkout run

```sh
npm ci
npm test
npm run preview
```

Open [the homepage](http://127.0.0.1:4321/), [English](http://127.0.0.1:4321/en/) or [français](http://127.0.0.1:4321/fr/). The root uses French when the browser lists French first and defaults to English. Explicit language URLs always work. Press Ctrl+C to stop. The local server also works directly from the checked-in `dist/` with `npm run preview`. Serve the directory at the web root so that root-relative assets resolve.

| Command | Result |
| --- | --- |
| `npm run dev` | Rebuild the preview and serve it locally. Rebuild after edits. |
| `npm run typecheck` | Check the TypeScript release configuration. |
| `npm run build` | Create a new `dist/` preview and [file manifest](docs/manifest.txt). |
| `npm test` | Type-check, rebuild, then run the navigation, guide, privacy and release tests. |
| `npm run release -- /absolute/path/to/reviewed.json` | Build a separate `release/` from reviewed settings outside the repository. No network deployment. |

## What to review

- The homepage keeps the original [C1 emblem](docs/C1-Brand-Guide.html) with mixed-case Nunito lettering. To try the original designs and the five rounded fonts in both cases, run `node docs/wordmarks/preview.mjs` and open the [local comparison](http://127.0.0.1:4388/wordmarks/). The comparison is excluded from the site build.
- The guide has seven starting choices. It works in memory without form fields, cookies, storage, tracking or requests as answers change. Without JavaScript, the same entry points are regular links. Following an article still makes a normal page request.
- The comparison pages explain the differences between a home kit and a documented collection. Costs and separate-city planning include a printable checklist. The coverage pages help readers check delivery and appointments in all 13 provinces and territories.
- General contact, privacy mail links, prices, bookings, referrals and checkout are absent from the preview. The site never collects identity documents, samples, case details or results.

## Maintain the site

| Edit | Source |
| --- | --- |
| Slugs, bilingual pairing, Canadian regions | [routes.mjs](src/routes.mjs) |
| Common wording, sources, comparisons and decision paths | [content.mjs](src/content.mjs) |
| Articles, homepage, guide and page templates | [pages.mjs](src/pages.mjs) · [home.mjs](src/home.mjs) · [guide.mjs](src/guide.mjs) · [layout.mjs](src/layout.mjs) |
| Styles, interactions, locally hosted images and fonts | [assets](assets/) |
| Review settings and export rules | [release.ts](src/release.ts) · [build.mjs](src/build.mjs) |
| Automated checks | [tests](tests/) |

Edit the sources, regenerate the preview and commit source and output together. Do not put client information, private review records, partner agreements, test credentials or unapproved contact details anywhere in this repository.

See the [content and image inventory](docs/INVENTORY.md), [release and rollback instructions](docs/OPERATIONS.md) and [test notes](docs/CHECKS.md).
