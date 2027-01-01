import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { JSDOM } from 'jsdom'
import { resolve, defaults } from '../src/release.ts'
import { build, releaseConfig } from '../src/build.mjs'
import { locales, url } from '../src/routes.mjs'
const iso = (ms) => new Date(ms).toISOString().slice(0, 19) + 'Z'
const now = Date.now(),
  review = {
    owner: 'Test reviewer',
    record: 'TEST-RECORD',
    reviewed: iso(now - 86400000),
    expires: iso(now + 86400000),
  }
const base = 'https://provider.invalid/'
const dest = (l) => ({
  continueTo: base + l + '/personal',
  privacy: base + l + '/privacy',
  support: base + l + '/support',
  refunds: base + l + '/refunds',
})
const summary = {
  included: 'Analysis',
  total: '100',
  basis: 'Two people',
  exclusions: 'None',
  tax: 'Included',
  credentialScope: 'Synthetic only',
}
const valid = {
  id: 'test',
  seller: 'Test seller',
  laboratory: 'Test laboratory',
  purpose: 'personal',
  enabled: true,
  area: 'ON',
  evidence: review,
  credential: review,
  consentVerified: true,
  minorHandlingVerified: true,
  completeFees: true,
  destinationChecksExpiry: true,
  compensated: true,
  descriptions: { en: summary, fr: { ...summary, included: 'Analyse' } },
  approvals: { en: review, fr: review },
  links: { en: dest('en'), fr: dest('fr') },
}
const settings = {
  mode: 'partner',
  operator: 'Test operator',
  privacyContact: 'privacy@provider.invalid',
  generalContact: 'support@provider.invalid',
  reviews: { en: review, fr: review, privacy: review, hosting: review, owner: review },
  policy: { en: 'Reviewed English policy', fr: 'Politique révisée' },
  allowedPaths: locales.flatMap((l) => Object.values(dest(l))),
  commercialEnabled: true,
  offers: [valid],
}
test('Preview never admits commercial configuration. Public modes require current review records.', () => {
  assert.deepEqual(resolve({ ...settings, mode: 'preview' }), defaults)
  for (const mode of ['partner', 'information']) {
    assert.throws(() => resolve({ ...defaults, mode }))
    for (const key of Object.keys(settings.reviews)) {
      assert.throws(() =>
        resolve({ ...settings, mode, reviews: { ...settings.reviews, [key]: undefined } }),
      )
      assert.throws(() =>
        resolve({
          ...settings,
          mode,
          reviews: { ...settings.reviews, [key]: { ...review, expires: iso(now) } },
        }),
      )
    }
  }
  assert.equal(resolve(settings).offers.length, 1)
  assert.equal(resolve({ ...settings, mode: 'information' }).offers.length, 0)
  assert.equal(resolve({ ...settings, commercialEnabled: false }).offers.length, 0)
  const second = { ...valid, area: 'BC', id: 'second' }
  assert.deepEqual(resolve({ ...settings, offers: [{ ...valid, enabled: false }, second] }).offers, [
    second,
  ])
  assert.equal(resolve({ ...settings, offers: [valid, valid] }).offers.length, 0)
})
test('Reject wrong purpose, missing scope, price, approval, language or destination', () => {
  for (const change of [
    { descriptions: { en: summary, fr: { ...summary, total: '101' } } },
    { descriptions: { en: { ...summary, total: 'POA' }, fr: summary } },
    { purpose: 'legal' },
    { purpose: 'immigration' },
    { purpose: 'prenatal' },
    { purpose: 'unsure' },
    { enabled: false },
    { area: 'US' },
    { laboratory: ' ' },
    { approvals: { en: review } },
    { links: { en: dest('en') } },
    { descriptions: { fr: summary } },
    { minorHandlingVerified: false },
    { completeFees: false },
    { credential: { ...review, expires: 'bad' } },
    { consentVerified: false },
    { evidence: { ...review, expires: iso(now - 1) } },
    { credential: { ...review, reviewed: iso(now + 100000) } },
    { destinationChecksExpiry: false },
  ])
    assert.equal(
      resolve({ ...settings, offers: [{ ...valid, ...change }] }).offers.length,
      0,
      JSON.stringify(change),
    )
  const bad = [
    'javascript:void(0)',
    'https://unlisted.invalid/en',
    'https://bit.ly/abc',
    'https://user@provider.invalid/path',
    base + 'en?q=1',
    base + 'en#first',
    'http://provider.invalid/en',
    'https://provider.invalid:3000/abc',
    base + 'en//foo',
    base + 'en/../escape',
  ]
  for (const u of bad) {
    const o = { ...valid, links: { en: { ...dest('en'), continueTo: u }, fr: dest('fr') } }
    const extra = u.includes('unlisted') ? [] : [u]
    assert.equal(
      resolve({ ...settings, offers: [o], allowedPaths: [...settings.allowedPaths, ...extra] }).offers
        .length,
      0,
      u,
    )
  }
})
test('Offline information build has 32 sitemap entries and no commercial transfer', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'paternity-info-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const out = path.join(dir, 'site')
  const routes = build({ ...settings, mode: 'information' }, out)
  const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8')
  assert.equal(sitemap.match(/<url>/g).length, 32)
  assert.ok(!routes.includes('/'))
  assert.match(fs.readFileSync(path.join(out, '.htaccess'), 'utf8'), /HTTP:Accept-Language/)
  for (const route of routes) {
    const s = fs.readFileSync(path.join(out, route, 'index.html'), 'utf8')
    assert.doesNotMatch(s, /noindex|data-offer|TEST-RECORD|Test seller/)
    assert.ok(sitemap.includes('<loc>https://paternity.ca' + route + '</loc>'))
  }
  assert.match(fs.readFileSync(path.join(out, '404.html'), 'utf8'), /noindex/)
})
test('Isolated partner simulation supports a single local choice, cancel, expiry and history restoration', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'paternity-handoff-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const out = path.join(dir, 'site')
  const paths = build(settings, out)
  const read = (p) => fs.readFileSync(path.join(out, p, 'index.html'), 'utf8')
  for (const p of paths)
    if (!locales.some((l) => p === url('choose', l)))
      assert.doesNotMatch(read(p), /data-target|Test seller|TEST-RECORD/)
  for (const l of locales) {
    const raw = read(url('choose', l))
    assert.doesNotMatch(raw, /TEST-RECORD|Test reviewer/)
    const dom = new JSDOM(raw, {
      runScripts: 'outside-only',
      url: 'https://paternity.ca' + url('choose', l),
    })
    const w = dom.window,
      d = w.document
    t.after(() => w.close())
    const click = (s) => d.querySelector('[data-step]:not([hidden]) ' + s).click()
    const link = () => d.querySelector('[data-target].action')
    assert.ok(!link().hasAttribute('href'))
    w.eval(fs.readFileSync('assets/site.js', 'utf8'))
    click('[data-next="personal"]')
    click('[data-next="legal"]')
    assert.equal(d.querySelector('[data-area]').hidden, true)
    click('[data-reset]')
    click('[data-next="personal"]')
    click('[data-next="home"]')
    assert.ok(!link().hasAttribute('href'))
    click('[data-region]')
    assert.equal(link().href, dest(l).continueTo)
    assert.match(link().rel, /sponsored noreferrer noopener/)
    click('[data-cancel]')
    assert.ok(!link().hasAttribute('href'))
    click('[data-region]')
    w.Date.now = () => now + 90000000
    assert.equal(
      link().dispatchEvent(new w.MouseEvent('click', { cancelable: true, bubbles: true })),
      false,
    )
    assert.ok(!link().hasAttribute('href'))
    w.dispatchEvent(new w.PageTransitionEvent('pageshow', { persisted: true }))
    assert.equal(d.querySelector('[data-step]:not([hidden])').dataset.step, 'start')
  }
})

test('Release command rejects the synthetic provider, test domains and preview settings', () => {
  assert.throws(() => releaseConfig(JSON.stringify(settings)), /Test data/)
  assert.throws(() => releaseConfig(JSON.stringify(defaults)), /approved/)
  assert.throws(
    () => releaseConfig(JSON.stringify({ mode: 'information', operator: 'a@example.org' })),
    /Test data/,
  )
})

test('A shared inbox is shown once with its bilingual routing notice only in public builds', (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'paternity-contact-'))
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }))
  const cfg = {
    ...settings,
    mode: 'information',
    generalContact: settings.privacyContact,
    correspondence: { en: 'Forwarding notice', fr: 'Avis de transfert' },
  }
  assert.throws(() => resolve({ ...cfg, correspondence: { en: 'Incomplete' } }))
  for (const mode of ['preview', 'information']) {
    const out = path.join(dir, mode)
    build({ ...cfg, mode }, out)
    for (const l of locales) {
      const raw = fs.readFileSync(path.join(out, url('contact', l), 'index.html'), 'utf8')
      assert.equal(raw.split('mailto:' + cfg.generalContact).length - 1, Number(mode === 'information'))
      assert.equal(raw.includes(cfg.correspondence[l]), mode === 'information')
    }
  }
})
