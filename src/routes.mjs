export const origin = 'https://paternity.ca'
export const locales = ['en', 'fr']
export const routes = {
  home: ['', ''],
  choose: ['choose-a-test', 'choisir-un-test'],
  compare: ['compare-tests', 'comparer-les-tests'],
  personal: ['home-paternity-test', 'test-de-paternite-a-domicile'],
  legal: ['legal-paternity-test', 'test-de-paternite-juridique'],
  official: ['immigration-and-citizenship', 'immigration-et-citoyennete'],
  prenatal: ['prenatal-paternity', 'paternite-prenatale'],
  cost: ['cost', 'prix'],
  apart: ['different-cities', 'villes-differentes'],
  rights: ['consent-and-privacy', 'consentement-et-confidentialite'],
  coverage: ['coverage', 'regions-desservies'],
  help: ['questions', 'questions'],
  about: ['about', 'a-propos'],
  contact: ['contact', 'nous-joindre'],
  privacy: ['privacy', 'politique-de-confidentialite'],
  terms: ['terms', 'conditions-utilisation'],
}
export function url(key, locale) {
  if (!Object.hasOwn(routes, key) || !locales.includes(locale))
    throw new Error('Unknown route ' + key + ' / ' + locale)
  const slug = routes[key][locales.indexOf(locale)]
  return '/' + locale + '/' + (slug ? slug + '/' : '')
}
export const regions = {
  AB: ['Alberta', 'Alberta'],
  BC: ['British Columbia', 'Colombie-Britannique'],
  MB: ['Manitoba', 'Manitoba'],
  NB: ['New Brunswick', 'Nouveau-Brunswick'],
  NL: ['Newfoundland and Labrador', 'Terre-Neuve-et-Labrador'],
  NS: ['Nova Scotia', 'Nouvelle-Écosse'],
  NT: ['Northwest Territories', 'Territoires du Nord-Ouest'],
  NU: ['Nunavut', 'Nunavut'],
  ON: ['Ontario', 'Ontario'],
  PE: ['Prince Edward Island', 'Île-du-Prince-Édouard'],
  QC: ['Quebec', 'Québec'],
  SK: ['Saskatchewan', 'Saskatchewan'],
  YT: ['Yukon', 'Yukon'],
}
export const escape = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;')
