import { regions } from './routes.mjs'

type Language = 'en' | 'fr'
type Pair<T> = Record<Language, T>
type Evidence = { owner: string; record: string; reviewed: string; expires: string }
type Summary = {
  included: string
  total: string
  basis: string
  exclusions: string
  tax: string
  credentialScope: string
}
type Destination = { continueTo: string; support: string; privacy: string; refunds: string }
export interface Offer {
  id: string
  enabled: boolean
  purpose: 'personal'
  seller: string
  laboratory: string
  area: keyof typeof regions
  evidence: Evidence
  credential: Evidence
  consentVerified: boolean
  minorHandlingVerified: boolean
  completeFees: boolean
  destinationChecksExpiry: boolean
  compensated: boolean
  descriptions: Pair<Summary>
  links: Pair<Destination>
  approvals: Pair<Evidence>
}
type Mode = 'preview' | 'information' | 'partner'
export interface Settings {
  mode: Mode
  operator: string | null
  privacyContact: string | null
  generalContact: string | null
  reviews: Partial<Record<'owner' | 'hosting' | 'privacy' | 'en' | 'fr', Evidence>>
  policy: Pair<string> | null
  correspondence?: Pair<string>
  commercialEnabled: boolean
  allowedPaths: string[]
  offers: Offer[]
}
export const defaults: Settings = {
  mode: 'preview',
  operator: null,
  privacyContact: null,
  generalContact: null,
  reviews: {},
  policy: null,
  commercialEnabled: false,
  allowedPaths: [],
  offers: [],
}
const plain = (s: unknown): s is string =>
  typeof s === 'string' && s.trim().length > 0 && !/[<>\x00-\x1f]/.test(s)
const mail = (s: unknown) => plain(s) && /^[a-z0-9][a-z0-9._+-]*@[a-z0-9.-]+\.[a-z]{2,}$/i.test(s)
const date = (s: string) => {
  if (!/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\dZ$/.test(s)) return NaN
  const ms = Date.parse(s)
  return Number.isFinite(ms) && new Date(ms).toISOString().replace('.000Z', 'Z') === s ? ms : NaN
}
function valid(e: Evidence | undefined, now: number): e is Evidence {
  return !!e && plain(e.owner) && plain(e.record) && date(e.reviewed) <= now && date(e.expires) > now
}
function approvedPath(s: unknown, allowed: string[]) {
  if (
    !plain(s) ||
    !allowed.includes(s) ||
    !/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,}\/[a-zA-Z0-9/_-]*$/.test(s)
  )
    return false
  const link = new URL(s)
  return (
    link.href === s &&
    !s.slice(8).includes('//') &&
    !/(?:^|\.)(?:bit\.ly|t\.co|tinyurl\.com|shorturl\.at|ow\.ly|goo\.gl|cutt\.ly|is\.gd)$/.test(
      link.hostname,
    )
  )
}
function amount(total: unknown) {
  if (!plain(total) || !/^(?:0|[1-9]\d{0,7})(?:[.,]\d{2})?$/.test(total)) return NaN
  const value = Number(total.replace(',', '.'))
  return value > 0 ? value : NaN
}
function eligible(o: Offer, c: Settings, now: number) {
  try {
    if (
      !o ||
      o.enabled !== true ||
      o.purpose !== 'personal' ||
      !plain(o.id) ||
      !plain(o.seller) ||
      !plain(o.laboratory) ||
      !Object.hasOwn(regions, o.area)
    )
      return false
    if (
      ![o.consentVerified, o.minorHandlingVerified, o.completeFees, o.destinationChecksExpiry].every(
        (x) => x === true,
      ) ||
      typeof o.compensated !== 'boolean'
    )
      return false
    if (amount(o.descriptions.en.total) !== amount(o.descriptions.fr.total)) return false
    if (!valid(o.evidence, now) || !valid(o.credential, now)) return false
    return (['en', 'fr'] as const).every((l) => {
      const s = o.descriptions[l],
        k = o.links[l]
      return (
        valid(o.approvals[l], now) &&
        [s.included, s.total, s.basis, s.exclusions, s.tax, s.credentialScope].every(plain) &&
        [k.continueTo, k.support, k.privacy, k.refunds].every((url) => approvedPath(url, c.allowedPaths))
      )
    })
  } catch {
    return false
  }
}
export function resolve(c: Settings = defaults, now = Date.now()) {
  if (c.mode === 'preview') return { ...defaults, offers: [] as Offer[] }
  if (
    !['information', 'partner'].includes(c.mode) ||
    !plain(c.operator) ||
    !mail(c.privacyContact) ||
    !mail(c.generalContact) ||
    !plain(c.policy?.en) ||
    !plain(c.policy?.fr) ||
    (c.correspondence !== undefined && (!plain(c.correspondence?.en) || !plain(c.correspondence?.fr)))
  )
    throw Error('Operator, verified contacts and bilingual policy required.')
  const checks = ['owner', 'hosting', 'privacy', 'en', 'fr'] as const
  for (const key of checks)
    if (!valid(c.reviews?.[key], now)) throw Error('Missing or stale approval for ' + key)
  const candidates =
    c.mode === 'partner' &&
    c.commercialEnabled === true &&
    Array.isArray(c.offers) &&
    Array.isArray(c.allowedPaths)
      ? c.offers.filter((o) => eligible(o, c, now))
      : []
  const offers = candidates.filter(
    (o) => candidates.filter((other) => other.id === o.id || other.area === o.area).length === 1,
  )
  return { ...c, offers }
}
// Only this public subset may be serialized into the personal-only guide branch.
export function publicOffers(c: ReturnType<typeof resolve>, language: Language) {
  return c.offers.map((o) => ({
    region: regions[o.area][language === 'en' ? 0 : 1],
    seller: o.seller,
    lab: o.laboratory,
    summary: {
      ...o.descriptions[language],
      total: new Intl.NumberFormat(language + '-CA', { style: 'currency', currency: 'CAD' }).format(
        amount(o.descriptions[language].total),
      ),
    },
    links: o.links[language],
    compensated: o.compensated,
    until: Math.min(
      ...[o.evidence, o.credential, o.approvals.en, o.approvals.fr, ...Object.values(c.reviews)].map((r) =>
        date(r.expires),
      ),
    ),
  }))
}
