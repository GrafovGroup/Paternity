import { origin, url, escape as esc } from './routes.mjs'
const brand = (reverse = false) =>
  `<img width="1113" height="222" alt="Paternity.ca" src="/assets/Paternity.ca-C1${reverse ? '-Reverse' : ''}.svg">`
function document({
  lang = 'en',
  title,
  description,
  path,
  alt,
  body,
  schema,
  noindex = true,
  preload = false,
}) {
  const absolute = origin + path
  const alternates = alt
    ? ['en', 'fr', 'x-default']
        .map(
          (k) =>
            `<link rel="alternate" hreflang="${k === 'x-default' ? k : k + '-CA'}" href="${origin}${k === 'x-default' ? (alt.en === '/en/' ? '/' : alt.en) : alt[k]}">`,
        )
        .join('\n')
    : ''
  return `<!doctype html>
<html lang="${lang}-CA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="${noindex ? 'noindex,nofollow,noarchive' : 'index,follow'}">
<meta name="referrer" content="no-referrer">
<meta name="theme-color" content="#ffffff">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${alt ? `<link rel="canonical" href="${absolute}">` : ''}
${alternates}
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang}_CA">
<meta property="og:image" content="${origin}/assets/social-${lang}.png">
${alt ? `<meta property="og:url" content="${absolute}">` : ''}
<link rel="icon" type="image/svg+xml" href="/assets/Paternity.ca-C1-Symbol.svg">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
${preload ? '<link rel="preload" as="image" href="/assets/helix.webp" media="(min-width:681px)"><link rel="preload" as="image" href="/assets/helix-small.webp" media="(max-width:680px)">' : ''}
<link rel="stylesheet" href="/assets/site.css">
${schema ? `<script type="application/ld+json">${JSON.stringify(schema).replaceAll('<', '\\u003c')}</script>` : ''}
<script defer src="/assets/site.js"></script>
</head>
<body>${body}</body>
</html>\n`
}

export function landing(preview, missing = false) {
  const title = missing
    ? 'Page not found · Page introuvable'
    : 'Paternity.ca | Canada · English et français'
  const choices = `<div class="entry-buttons"><a lang="en-CA" class="action" href="/en/">English</a><a lang="fr-CA" class="action outline" href="/fr/">Français</a></div>`
  const body = `<main class="entry"><div class="wrap"><div class="identity">${brand()}</div>
 <h1>${missing ? 'Page not found' : 'Paternity testing in Canada'}<span class="blue" lang="fr-CA">${missing ? 'Page introuvable' : 'Tests de paternité au Canada'}</span></h1>
 ${choices}</div><div class="hero-img" aria-hidden="true"></div></main>`
  return document({
    title,
    body,
    path: missing ? '/404.html' : '/',
    alt: missing ? null : { en: '/en/', fr: '/fr/' },
    noindex: preview || missing,
    description: missing
      ? 'Page not found · Page introuvable'
      : 'A Canadian guide to paternity testing. Guide canadien des tests de paternité.',
    preload: true,
    schema: missing
      ? null
      : {
          '@context': 'https://schema.org',
          '@type': 'WebSite',
          name: 'Paternity.ca',
          url: origin + '/',
          inLanguage: ['en-CA', 'fr-CA'],
        },
  })
}

export function render(key, locale, pages, c, cfg) {
  const { t, href, text, i, choose } = c
  const path = url(key, locale),
    p = pages[key],
    home = key === 'home'
  const language = t('fr', 'en')
  const switcher = `<a class="lang" href="${url(key, language)}" hreflang="${language}-CA" lang="${language}-CA" aria-label="${text.language}">${text.lang}</a>`
  const name = t('Home', 'Accueil')
  const nav =
    href('compare', text.options) +
    href('cost', text.cost) +
    href('coverage', text.loc) +
    href('help', text.faq)
  const head = `<a class="skip" href="#main">${t('Skip to content', 'Aller au contenu')}</a>
 <header id="top"><div class="wrap bar"><a class="identity" href="${url('home', locale)}">${brand()}</a>
 <div class="bar-right"><nav id="navigation" class="nav" aria-label="${t('Main menu', 'Menu principal')}">${nav}</nav>${switcher}
 <button data-menu class="mobile-toggle" aria-label="Menu" aria-controls="navigation" aria-expanded="false">${i('menu', 27)}</button></div>
 </div></header>`
  const footnav = [
    [t('Test options', 'Types de tests'), ['personal', 'legal', 'official', 'prenatal']],
    [t('Planning', 'Préparation'), ['choose', 'compare', 'cost', 'apart', 'coverage']],
    [t('Information', 'Renseignements'), ['rights', 'help', 'about', 'contact', 'privacy', 'terms']],
  ]
  const bottom = `<footer><div class="wrap"><div class="bottom">
 <div><a class="identity" href="${url('home', locale)}">${brand(true)}</a>
 <p>${t('We explain testing options in Canada. A testing provider handles appointments, samples and reports.', 'Nous expliquons les options au Canada. Le fournisseur du test gère les rendez-vous, les échantillons et les rapports.')}</p>
 ${cfg.operator ? `<p>${esc(cfg.operator)}</p>` : ''}</div>
 ${footnav.map(([label, ids]) => `<nav aria-label="${label}"><h2>${label}</h2>${ids.map((k) => href(k, { personal: text.home, legal: text.legal, official: pages.official.title, choose: text.choose, cost: text.cost, privacy: text.privacy, coverage: text.loc, contact: t('Contact', 'Nous joindre') }[k] || pages[k].title)).join('')}</nav>`).join('')}</div>
 <div class="foot-close"><span>© Paternity.ca</span><a lang="${language}-CA" href="${url(key, language)}">${text.language}</a><a href="#top">${t('Back to top', 'Haut de page')}</a></div></div></footer>`
  const schema = home
    ? {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'Paternity.ca',
        url: origin + '/',
        inLanguage: ['en-CA', 'fr-CA'],
      }
    : {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name, item: origin + url('home', locale) },
          { '@type': 'ListItem', position: 2, name: p.title, item: origin + path },
        ],
      }
  const end = home
    ? `<section class="endcap"><div class="wrap closer"><h2>${t('Unsure where to start?', 'Par où commencer?')}</h2>${choose}</div></section>`
    : ''
  const photo = p.image
    ? `<picture><source media="(max-width:680px)" srcset="/assets/${p.image}-small.webp"><img width="1440" height="960" src="/assets/${p.image}.webp" alt="" fetchpriority="high"></picture>`
    : ''
  const crumbs = `<nav class="crumb" aria-label="${t('Breadcrumb', 'Fil d’Ariane')}">${href('home', name)} <span aria-hidden="true">/</span> <span aria-current="page">${p.title}</span></nav>`
  const actions = p.image
    ? `<div class="lead-actions">${key === 'personal' ? choose : href(key === 'official' ? 'rights' : 'apart', key === 'official' ? pages.rights.title : pages.apart.title, 'action')}${href('compare', text.compare, 'under')}</div>`
    : ''
  const article = `<div class="intro-band ${p.image ? 'illustrated' : ''}"><div class="wrap cols"><div>${crumbs}<h1>${p.title}</h1><p>${p.lead}</p>${actions}</div>${photo}</div></div>
 <div class="wrap reading"><article>${p.body}</article>
 <aside class="related"><h2>${t('Related guides', 'Guides connexes')}</h2>${p.related.map((id) => href(id, pages[id].title)).join('')}</aside></div>`
  return document({
    lang: locale,
    path,
    noindex: cfg.mode === 'preview',
    title: home ? p.title : p.title + ' | Paternity.ca',
    description: p.lead,
    preload: home,
    alt: { en: url(key, 'en'), fr: url(key, 'fr') },
    schema,
    body: head + '<main id="main">' + (home ? p.body : article) + end + '</main>' + bottom,
  })
}
