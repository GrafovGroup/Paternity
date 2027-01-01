import { picture } from './photos.mjs'
export function homepage({ t, fr, text, i, label, choose, href, costList, faqs, comparison }) {
  return ` <section class="hero"><div class="wrap"><div class="hero-copy">
 ${label(t('Paternity testing in Canada', 'Tests de paternité au Canada'))}
 <h1><span>${t('Which paternity test', 'Quel test de')}</span> <span class="blue">${t('do you need?', 'paternité choisir?')}</span></h1>
 <p class="intro">${t('If a court or government office has asked for a test, check its instructions before buying a home kit.', 'Si un tribunal ou un organisme gouvernemental vous demande un test, vérifiez ses consignes avant d’acheter une trousse à domicile.')}</p>
 <div class="lead-actions">${choose}${href('compare', text.compare, 'under')}</div>
 <div class="lock">${i('lock', 19)}${t('No names or documents needed to compare.', 'Aucun nom ni document requis pour comparer.')}</div>
 </div></div><div class="portrait">${picture('father', t, 'hero-photo', true)}</div></section>
 <section class="services" aria-label="${text.options}"><div class="wrap routes">${['home', 'legal', 'official'].map((k) => href(k === 'home' ? 'personal' : k, i(k) + text[k] + '<svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"><path d="M3 12h17m-7-7 7 7-7 7"/></svg>', 'route')).join('')}</div></section>
 <section class="wrap part" id="options"><div class="block-lead"><div>${label(text.compare)}
 <h2 id="ctitle">${t('A home kit or an appointment?', 'Une trousse ou un rendez-vous?')}</h2></div>
 <p>${t('Start with who needs the report. For example, if a court asks for proof of identity at collection, a kit used on your own may mean paying for a second test.', 'Qui a besoin du rapport? Si le tribunal exige une preuve d’identité au moment du prélèvement, il faudra peut-être payer pour un deuxième test après un test à domicile.')}</p></div>
 ${comparison}
 <div class="note">${i('info', 21)}<div>${t('Unsure who can give consent?', 'Vous ne savez pas qui peut consentir au test?')} ${href('rights', t('Review what to check first.', 'Voyez quoi vérifier avant de commencer.'), 'textlink')}</div></div>
 </section>
 <section class="cost" id="cost"><div class="wrap part split"><div>${label(t('Costs in Canada', 'Coûts au Canada'))}
 <h2>${t('What does the price include?', 'Que comprend le prix?')}</h2>
 <p>${t('Two quotes can include different services. Ask each provider for a written total in Canadian dollars before comparing prices.', 'Les services inclus peuvent varier. Demandez à chaque fournisseur le montant total par écrit en dollars canadiens avant de comparer les prix.')}</p>
 ${href('cost', t('View checklist', 'Voir la liste de questions'), 'action')}<p>${href('apart', t('Living in different cities?', 'Vous habitez dans des villes différentes?'), 'textlink')}</p>${picture('lab', t, 'context-photo')}</div>
 <ul class="cost-list">${costList.map(([id, h, p]) => '<li>' + i(id) + '<div><h3>' + h + '</h3><p>' + p + '</p></div></li>').join('')}</ul>
 </div></section>
 <aside class="wrap purpose">${picture('helix', t, 'context-photo')}<div>${label(t('Our role', 'Notre rôle'))}<h2>${t('Who handles your information?', 'Qui traite vos renseignements?')}</h2><p>${t('We help you compare options without asking for names, samples or reports. The testing provider handles any order and explains its own privacy practices.', 'Nous vous aidons à comparer les options sans demander de noms, d’échantillons ni de rapports. Le fournisseur traite votre commande et explique ses pratiques de confidentialité.')}</p>${href('rights', t('What to ask about consent and storage', 'Questions sur le consentement et la conservation'), 'textlink')}</div></aside>
 <section class="faq wrap part" id="faq"><div class="split"><div>${label(text.faq)}
 <h2>${t('Common questions', 'Questions fréquentes')}</h2>
 ${href('privacy', t('How we handle privacy', 'Notre approche de la confidentialité'), 'textlink')}${picture('reading', t, 'context-photo')}</div>
 <div>${faqs.map(([q, a]) => '<details><summary>' + q + '</summary><div class="reply">' + a + '</div></details>').join('')}</div>
 </div></section>
`
}
