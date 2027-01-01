import assert from 'node:assert/strict'
import { test } from 'node:test'
import fs from 'node:fs'
import { JSDOM } from 'jsdom'
import { url, origin, locales, routes } from '../src/routes.mjs'
import { serve, lookup, headers } from '../src/preview.mjs'
const read = (path) => fs.readFileSync(path, 'utf8')
const asFile = (path) => 'dist' + path + (path.endsWith('/') ? 'index.html' : '')
const preview = read('assets/site.js')
const pages = ['/404.html', ...locales.flatMap((l) => Object.keys(routes).map((k) => url(k, l)))]
const go = (address) => {
  const content = read(asFile(address))
  return new JSDOM(content, { url: origin + address, runScripts: 'outside-only' })
}
test('33 unique documents, canonical URLs, reciprocal translations and complete link graph', () => {
  assert.equal(pages.length, 33)
  const names = new Set()
  const visited = new Set(['/en/'])
  const paths = new Map()
  for (const path of pages) {
    const dom = go(path),
      d = dom.window.document
    assert.equal(d.querySelectorAll('h1').length, 1, path)
    assert.match(d.querySelector('link[rel="stylesheet"]').href, /site\.css\?v=[a-f0-9]{12}$/)
    const publicCopy = [
      d.body.textContent,
      ...Array.from(d.querySelectorAll('[alt],[aria-label],[title],[content]'), (el) =>
        ['alt', 'aria-label', 'title', 'content'].map((key) => el.getAttribute(key)).join(' '),
      ),
    ]
      .join(' ')
      .replace(/\s+/g, ' ')
    assert.doesNotMatch(
      publicCopy,
      /AI[- ]generated|généré(?:e|s|es)? par (?:l[’'])?IA|(?:images?|photos?|visuels?).{0,40}(?:illustrative|illustration|indicatif|non contractuel|for reference only)|confirm.{0,40}(?:pictured|shown in the photo)/i,
      path,
    )
    assert.ok(!names.has(d.title), path)
    names.add(d.title)
    assert.match(d.querySelector('meta[name="robots"]').content, /noindex/)
    assert.equal(d.querySelector('meta[name="referrer"]').content, 'no-referrer')
    assert.equal(lookup(path).status, path === '/404.html' ? 404 : 200)
    assert.equal(
      d.querySelectorAll('[id]').length,
      new Set([...d.querySelectorAll('[id]')].map((k) => k.id)).size,
    )
    for (const el of d.querySelectorAll('[aria-labelledby],[aria-controls]'))
      for (const id of (el.getAttribute('aria-labelledby') || el.getAttribute('aria-controls')).split(' '))
        assert.ok(d.getElementById(id), path + ' ' + id)
    const anchors = []
    for (const a of d.querySelectorAll(
      'a[href],img[src],script[src],source[srcset],link[rel="stylesheet"],link[rel="icon"],link[rel="apple-touch-icon"]',
    )) {
      const raw = a.getAttribute('href') || a.getAttribute('src') || a.getAttribute('srcset')
      assert.ok(raw)
      const target = new URL(raw, origin + path)
      if (target.origin !== origin) {
        assert.equal(a.tagName, 'A')
        assert.ok(
          ['https://www.priv.gc.ca', 'https://www.canada.ca', 'https://stepstojustice.ca'].includes(
            target.origin,
          ),
          raw,
        )
        assert.match(a.rel, /noreferrer/)
      } else {
        assert.equal(lookup(target.pathname).status, 200, path + ' => ' + raw)
        if (target.hash) assert.ok(d.getElementById(target.hash.slice(1)), raw)
        if (a.tagName === 'A') anchors.push(target.pathname)
      }
    }
    paths.set(path, anchors)
    if (path !== '/404.html') {
      assert.equal(d.querySelector('link[rel=canonical]').href, origin + path)
      const data = JSON.parse(d.querySelector('script[type="application/ld+json"]').textContent)
      assert.ok(['BreadcrumbList', 'WebSite'].includes(data['@type']))
      assert.equal(d.querySelectorAll('link[hreflang]').length, 3)
      assert.equal(
        d.querySelector('link[hreflang="x-default"]').href,
        d.querySelector('link[hreflang="en-CA"]').href,
      )
      const l = path.slice(1, 3),
        second = l === 'en' ? 'fr' : 'en'
      const key = Object.keys(routes).find((k) => url(k, l) === path)
      for (const lang of locales)
        assert.equal(d.querySelector('link[hreflang="' + lang + '-CA"]').href, origin + url(key, lang))
      assert.equal(d.querySelector('header .lang').href, origin + url(key, second))
      assert.equal(d.documentElement.lang, l + '-CA')
    }
    assert.ok(!d.querySelector('input,form,textarea,iframe,video,embed,object,[onclick],[style]'))
    assert.doesNotMatch(
      d.body.innerHTML,
      /undefined|\[object Object\]|mailto:|tel:|data-offer|data-region|data-target|data-notice|example\.com|[0-9]+\s*\$|Formspree/i,
    )
    dom.window.close()
  }
  for (const k of visited) for (const v of paths.get(k) || []) visited.add(v)
  assert.equal(visited.size, 32)
})
test('Preview, deployment manifest, type and image assets, static fallback and response policy', () => {
  const files = fs
    .readdirSync('dist', { recursive: true })
    .filter((f) => fs.statSync('dist/' + f).isFile())
    .sort()
  assert.deepEqual(files, read('docs/manifest.txt').trim().split('\n'))
  assert.equal(files.filter((f) => f.endsWith('.html')).length, 34)
  assert.equal(
    files.filter((f) => f.endsWith('.html') || f === 'robots.txt' || f.startsWith('assets/')).length,
    files.length,
  )
  assert.ok(!files.includes('sitemap.xml'))
  assert.match(read('dist/robots.txt'), /Disallow: \//)
  for (const file of files)
    assert.doesNotMatch(file, /\.env|\.pem|fixture|test\.mjs|\.git|\.md$|\.json|^docs/)
  for (const ref of read('assets/site.css').matchAll(/url\(["']?\.\/([a-zA-Z0-9_.-]+)/g))
    assert.ok(files.includes('assets/' + ref[1]))
  assert.equal(lookup('/unknown/').status, 404)
  assert.equal(lookup('/en').location, '/en/')
  assert.equal(lookup('/fr/../../.env').status, 404)
  assert.equal(lookup('/.git/config').status, 404)
  assert.match(headers['Content-Security-Policy'], /connect-src 'none'/)
  assert.equal(headers['Referrer-Policy'], 'no-referrer')
  assert.doesNotMatch(
    preview,
    /fetch\(|XMLHttpRequest|sendBeacon|localStorage|sessionStorage|document.cookie|history\.|location\.|clipboard/,
  )
  for (const l of locales) {
    const count = (key, sel) => {
      const x = go(url(key, l)),
        n = x.window.document.querySelectorAll(sel).length
      x.window.close()
      return n
    }
    assert.equal(count('coverage', '.regions li'), 13)
    for (const key of ['cost', 'apart']) assert.equal(count(key, '.questions li'), 10)
    assert.equal(count('choose', '[data-fallback] a'), 7)
    assert.equal(count('help', 'details'), 11)
  }
})
for (const lang of locales)
  test('Guide, back, reset, language, restoring history, mobile menu • ' + lang, () => {
    const path = url('choose', lang),
      dom = go(path),
      w = dom.window,
      d = w.document
    const calls = []
    w.fetch = (...args) => calls.push(args)
    w.eval(preview)
    const step = () => d.querySelector('[data-step]:not([hidden])')
    const to = (k) =>
      step()
        .querySelector('[data-next="' + k + '"]')
        .click()
    const check = (k) => {
      assert.equal(step().dataset.step, k)
      assert.equal(d.querySelectorAll('[data-step]:not([hidden])').length, 1)
      assert.equal(w.location.href, origin + path)
      assert.equal(w.history.length, 1)
      assert.equal(w.localStorage.length + w.sessionStorage.length, 0)
      assert.equal(d.cookie, '')
      assert.ok(!step().querySelector('[data-offer],input'))
    }
    check('start')
    assert.ok(d.querySelector('[data-fallback]').hidden)
    for (const key of ['personal', 'legal', 'official', 'prenatal', 'consent', 'order', 'unsure']) {
      to(key)
      check(key)
      assert.equal(d.activeElement, step().querySelector('h2'))
      step().querySelector('[data-prev]').click()
      check('start')
    }
    for (const k of ['home', 'legal', 'consent']) {
      to('personal')
      to(k)
      check(k)
      step().querySelector('[data-reset]').click()
      check('start')
    }
    to('personal')
    to('home')
    w.dispatchEvent(new w.PageTransitionEvent('pagehide', { persisted: true }))
    w.dispatchEvent(new w.PageTransitionEvent('pageshow', { persisted: true }))
    check('start')
    const button = d.querySelector('[data-menu]')
    button.click()
    assert.equal(button.getAttribute('aria-expanded'), 'true')
    d.dispatchEvent(new w.KeyboardEvent('keydown', { key: 'Escape' }))
    assert.equal(button.getAttribute('aria-expanded'), 'false')
    assert.deepEqual(calls, [])
    w.close()
  })

test('Preview server serves HTML, assets, redirects, HEAD and a bilingual missing page', () => {
  function visit(url, method = 'GET', languages = '') {
    const response = {}
    serve(
      { url, method, headers: { 'accept-language': languages } },
      {
        writeHead(code, headers) {
          Object.assign(response, { code, headers })
        },
        end(body) {
          response.body = body
        },
      },
    )
    assert.equal(response.headers['Referrer-Policy'], 'no-referrer')
    return response
  }
  for (const [languages, target] of [
    ['', '/en/'],
    ['en-CA,fr;q=0.9', '/en/'],
    ['fr-CA,fr;q=0.9', '/fr/'],
    ['FR', '/fr/'],
    ['de', '/en/'],
  ]) {
    const res = visit('/', 'GET', languages)
    assert.equal(res.code, 302)
    assert.equal(res.headers.Location, target)
    assert.equal(res.headers.Vary, 'Accept-Language')
    assert.equal(visit('/en/', 'GET', languages).code, 200)
    assert.equal(visit('/fr/', 'GET', languages).code, 200)
  }
  assert.equal(read(asFile('/')), read(asFile('/en/')))
  for (const addr of pages) {
    const res = visit(addr)
    assert.match(res.headers['Content-Type'], /^text\/html/)
    assert.equal(res.body.toString(), read(asFile(addr)))
    assert.equal(visit(addr, 'HEAD').body, undefined)
  }
  assert.equal(visit('/fr').headers.Location, '/fr/')
  assert.equal(visit('/assets/helix-small.webp').headers['Content-Type'], 'image/webp')
  const missing = visit('/an-unknown-page/')
  assert.equal(missing.code, 404)
  assert.match(missing.body.toString(), /Page introuvable/)
  assert.match(missing.body.toString(), /Page not found/)
})
