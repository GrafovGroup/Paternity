import { escape as esc } from './routes.mjs'
export function guide({ t, i, states, href, text }, offers) {
  const topics = {
    home: 'personal',
    legal: 'legal',
    official: 'official',
    prenatal: 'prenatal',
    consent: 'rights',
    unsure: 'compare',
    order: 'contact',
  }
  const notice = t(
    'Your choices stay on this page. Starting over, leaving or switching languages clears them.',
    'Vos choix restent sur cette page. Ils s’effacent si vous recommencez, quittez la page ou changez de langue.',
  )
  const outcome = (label, key) =>
    `<button type="button" class="choice" data-next="${key}">${label}</button>`
  const step = (
    id,
    heading,
    inside,
    back = true,
  ) => `<section data-step="${id}" ${id === 'start' ? '' : 'hidden'}><h2 tabindex="-1">${heading}</h2>${inside}
 ${back ? `<div class="actions"><button class="under" data-prev>${text.back}</button><button class="under" data-reset>${text.again}</button></div>` : ''}</section>`
  const selection = (id) =>
    step(
      id,
      states[id][0],
      '<div class="choices">' +
        states[id][2].map(([key, s, ico]) => outcome(i(ico) + s, key)).join('') +
        '</div>',
      id !== 'start',
    )
  const results = Object.entries(topics)
    .map(([id, dest]) => {
      const [h, body, items, , source] = states[id]
      const list = items?.length
        ? '<ul class="checks">' + items.map((x) => '<li>' + i('tick', 19) + x + '</li>').join('') + '</ul>'
        : ''
      const links = href(dest, t('Read the full guide', 'Lire le guide complet'), 'textlink')
      const permission =
        id === 'home'
          ? outcome(t('Unsure about permission?', 'Un doute sur le consentement?'), 'consent')
          : ''
      const handoff = id === 'home' && offers.length ? partnerMarkup(t, offers) : ''
      return step(
        id,
        h,
        `<p>${body}</p>${list}${source ? '<p class="source">' + source + '</p>' : ''}<p>${links}</p>${permission}${handoff}`,
      )
    })
    .join('')
  const fallback = states.start[2]
    .map(([key, name]) => `<li>${href(key === 'personal' ? 'personal' : topics[key], name)}</li>`)
    .join('')
  return `<div class="guide" data-guide hidden><div class="lock">${i('lock', 18)}${notice}</div>
 ${selection('start')}${selection('personal')}${results}</div>
 <div data-fallback><h2>${states.start[0]}</h2><p>${t('If you might need the report for an official purpose, check the written requirements first.', 'Si le rapport risque de servir à une démarche officielle, vérifiez les exigences écrites avant tout.')}</p><ul class="quick-links">${fallback}</ul></div>`
}
function partnerMarkup(t, offers) {
  const labels = [
    t('Report and inclusions', 'Rapport et services inclus'),
    t('Total in CAD', 'Total en dollars canadiens'),
    t('People and services covered', 'Personnes et services visés'),
    t('Exclusions', 'Exclusions'),
    t('Taxes', 'Taxes'),
    t('Credential scope', 'Portée de l’agrément'),
  ]
  const prefix = t(
    'Only if a provider can confirm authority and consent for everyone, including any children. Selecting a region does not give consent to a test.',
    'Le fournisseur doit confirmer les autorisations et le consentement de chaque personne, y compris pour les enfants. Choisir une région ne constitue pas un consentement au test.',
  )
  return `<div data-area hidden><p>${prefix}</p><h3>${t('Check availability by region', 'Vérifier la disponibilité par région')}</h3>${offers
    .map((o) => {
      const p = o.summary
      const terms = ['privacy', 'refunds', 'support']
        .map(
          (key, n) =>
            `<a data-target="${esc(o.links[key])}" rel="noreferrer noopener">${[t('Privacy', 'Confidentialité'), t('Refunds', 'Remboursements'), t('Support', 'Soutien')][n]}</a>`,
        )
        .join(' · ')
      return `<section data-offer data-expiry="${o.until}" hidden><button data-region class="choice" aria-expanded="false">${esc(o.region)}</button>
 <div data-notice hidden><h3>${t('Before continuing', 'Avant de continuer')}</h3><p>${esc(o.seller)} ${t('handles billing, consent, appointments and results. Testing laboratory', 'gère le paiement, le consentement, les rendez-vous et les résultats. Laboratoire chargé du test')} — ${esc(o.lab)}.</p>
 <p>${o.compensated ? t('We may receive a fee if you order.', 'Nous pourrions recevoir une commission si vous passez une commande.') : t('We receive no commission.', 'Nous ne recevons aucune commission.')}</p>
 <dl>${[p.included, p.total, p.basis, p.exclusions, p.tax, p.credentialScope].map((v, n) => `<dt>${labels[n]}</dt><dd>${esc(v)}</dd>`).join('')}</dl><p>${terms}</p>
 <div class="actions"><a data-target="${esc(o.links.continueTo)}" rel="${o.compensated ? 'sponsored ' : ''}noreferrer noopener" class="action">${t('Continue', 'Continuer')}</a><button class="under" data-cancel>${t('Cancel', 'Annuler')}</button></div></div></section>`
    })
    .join('')}</div>`
}
