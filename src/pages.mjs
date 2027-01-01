import { regions, escape as esc } from './routes.mjs'
import { guide } from './guide.mjs'
import { homepage } from './home.mjs'

export function pages(c, settings, offers) {
  const { t, fr, text, states, href, questions, comparison, priv, gov, cit, justice, faqs, i } = c
  const page = (title, lead, body, related = [], image = '') => ({ title, lead, body, related, image })
  const section = (h, ...paras) =>
    `<section class="story"><h2>${h}</h2>${paras.map((s) => (s.startsWith('<') ? s : '<p>' + s + '</p>')).join('')}</section>`
  const list = (...items) =>
    `<ul class="checks">${items.map((item) => '<li>' + i('tick', 20) + '<div>' + item + '</div></li>').join('')}</ul>`
  const links = (...items) => `<p class="source">${items.join(' <span>·</span> ')}</p>`
  const story = (h, p) => `<aside class="example"><h2>${h}</h2><p>${p}</p></aside>`
  const provider = states.order
  const mail = (addr) => '<a href="mailto:' + esc(addr) + '">' + esc(addr) + '</a>'
  const preview = settings.mode === 'preview'
  const dates = t('Before an appointment', 'Avant le rendez-vous')
  const paperwork = t('What to confirm in writing', 'À confirmer par écrit')
  const aside = t('For example', 'Exemple')
  const print = `<section class="sheet"><div class="sheet-title"><h2>${text.quote}</h2><button data-print class="action">${i('print', 19)}${text.print}</button></div>${questions}</section>`
  const more = [
    [
      t('Do I need an appointment?', 'Ai-je besoin d’un rendez-vous?'),
      t(
        'For personal information, ask about a home kit. For an official request, find out who must check identification and whether collection has to be witnessed before booking.',
        'Pour votre information personnelle, renseignez-vous sur les trousses à domicile. Pour une demande officielle, vérifiez qui doit confirmer votre identité et si un témoin doit assister au prélèvement.',
      ),
    ],
    [
      t('How do I compare prices for two people?', 'Comment comparer les prix pour deux personnes?'),
      t(
        'Ask each provider for the same scenario and the full amount in Canadian dollars. Have them list both participants, collection fees, shipping, analysis, taxes and what a repeat collection costs.',
        'Présentez le même scénario à chaque fournisseur. Demandez le total en dollars canadiens pour deux personnes, y compris les prélèvements, l’envoi, l’analyse, les taxes et les frais de reprise éventuels.',
      ),
    ],
    [
      t('When does the turnaround time start?', 'Quand commence le délai annoncé?'),
      t(
        'Ask which event starts the clock. A quote based on the day the lab receives all samples can leave out the time it takes to book, ship or obtain missing documents.',
        'Demandez quelle étape marque le début du délai. Si le laboratoire compte à partir de la réception de tous les échantillons, le délai peut exclure la prise de rendez-vous, l’expédition et la recherche de documents manquants.',
      ),
    ],
    [
      t('What if we disagree about consent?', 'Que faire en cas de désaccord sur le consentement?'),
      states.consent[1],
    ],
    [
      t('Can I ask to have samples destroyed?', 'Puis-je demander la destruction des échantillons?'),
      t(
        'Ask for the retention and destruction policy before agreeing. Check whether it covers the original sample, the digital file, copies sent elsewhere and the report. Ask how to decline any optional use.',
        'Demandez la politique de conservation et de destruction au préalable. Vérifiez si elle vise l’échantillon, les fichiers numériques, les copies transmises ailleurs et le rapport. Demandez comment refuser tout usage facultatif.',
      ),
    ],
  ]
  const regionsList = Object.values(regions)
    .map((pair) => pair[Number(fr)])
    .sort((a, b) => a.localeCompare(b, fr ? 'fr-CA' : 'en-CA'))
  const issue = t('If a child is involved', 'Si un enfant participe au test')
  const paper = t(
    'Ask the provider to confirm who can give consent and which documents are needed. If permission is disputed, stop and get independent legal advice before any collection.',
    'Demandez au fournisseur qui peut donner son consentement et quels documents fournir. En cas de désaccord, consultez un juriste indépendant avant tout prélèvement.',
  )
  return {
    home: page(
      text.title,
      t(
        'Compare home, legal and immigration paternity testing in Canada. Check which process to follow and what a quote should include.',
        'Comparez les tests de paternité au Canada pour un usage personnel, une démarche juridique ou un dossier d’immigration. Vérifiez les frais et les consignes.',
      ),
      homepage(c),
    ),
    choose: page(
      t('Which test do you need?', 'Quel test choisir?'),
      t(
        'Choose the closest situation. You can use this guide without entering names, dates or documents.',
        'Choisissez la situation qui vous correspond. Vous n’avez pas à fournir de nom, de date ou de document.',
      ),
      guide(c, offers),
      ['compare', 'rights', 'help'],
    ),
    compare: page(
      t('Compare paternity tests', 'Comparer les tests de paternité'),
      t(
        'A home kit may suit a personal question. For an official report, ask who must verify identity and document the collection before you arrange a test.',
        'Une trousse à domicile peut convenir à un usage personnel. Pour un rapport officiel, vérifiez au préalable qui doit confirmer les identités et documenter le prélèvement.',
      ),
      section(
        t('At home or for official use?', 'À domicile ou à des fins officielles?'),
        comparison.replace('aria-labelledby="ctitle"', 'aria-label="' + text.compare + '"'),
      ) +
        section(
          t('Who decides what counts?', 'Qui décide du rapport à accepter?'),
          t(
            'The organization asking for a report decides what it will accept. Ask whether it needs a specific laboratory, collection site, form or delivery method.',
            'L’organisme qui demande le rapport précise ce qu’il accepte. Demandez s’il exige un laboratoire, un lieu de prélèvement, un formulaire ou un mode de transmission en particulier.',
          ),
          links(justice, cit),
        ) +
        story(
          aside,
          t(
            'A family has a private report and later receives an official request. Before ordering a second test, ask the requester to check the existing report against its requirements.',
            'Une famille a déjà un rapport privé lorsqu’elle reçoit une demande officielle. Avant de payer pour un autre test, elle peut vérifier auprès de l’organisme si le rapport existant répond à ses exigences.',
          ),
        ),
      ['personal', 'legal', 'official', 'prenatal', 'cost', 'choose'],
    ),
    personal: page(
      states.home[0],
      states.home[1],
      section(
        t('What a home test can answer', 'Ce qu’un test à domicile peut révéler'),
        t(
          'A paternity test compares DNA (deoxyribonucleic acid) to assess a biological relationship. If only your family needs the information, ask whether the provider offers a home option.',
          'Un test de paternité compare l’ADN (acide désoxyribonucléique) pour évaluer un lien biologique. Si le résultat est destiné à votre famille, demandez au fournisseur s’il offre une trousse à domicile.',
        ),
        links(justice),
      ) +
        section(
          paperwork,
          list(
            ...states.home[2],
            t(
              'Will the provider ship to both addresses and include return postage?',
              'Le fournisseur peut-il livrer aux deux adresses et inclure les frais de retour?',
            ),
          ),
        ) +
        story(issue, paper) +
        section(
          t('If your plans change', 'Si vos besoins changent'),
          t(
            'If you may later need the result for court, check the required process before opening a kit. Ask about cancellation and refunds if the order has already shipped.',
            'Si vous pourriez avoir besoin du résultat devant un tribunal, vérifiez les exigences avant d’ouvrir la trousse. Si elle est déjà en route, renseignez-vous sur les conditions d’annulation et de remboursement.',
          ),
          links(priv),
        ),
      ['rights', 'cost', 'apart', 'legal', 'choose'],
      'family',
    ),
    legal: page(
      t('Paternity testing for legal use', 'Test de paternité à des fins juridiques'),
      states.legal[1],
      section(dates, list(...states.legal[2])) +
        section(
          t('Identity and chain of custody', 'Identité et chaîne de possession'),
          t(
            'Ask who can supervise the collection, what identification each person needs and how the provider records the movement of samples. Ask for a copy of the instructions before making travel plans.',
            'Vérifiez qui peut superviser le prélèvement, quelles pièces d’identité sont exigées et comment le fournisseur consigne les transferts des échantillons. Demandez les consignes avant de planifier vos déplacements.',
          ),
          links(justice),
        ) +
        story(
          t('If you already have a home result', 'Vous avez déjà un résultat privé?'),
          t(
            'Ask whether the earlier collection meets the specific requirements. A test taken without a required witness may have to be repeated.',
            'Vérifiez si le prélèvement initial répond aux exigences. Si un témoin était exigé et qu’il était absent, il faudra peut-être refaire le test.',
          ),
        ) +
        section(issue, paper),
      ['apart', 'rights', 'official', 'cost'],
      'legal',
    ),
    official: page(
      t('Immigration and citizenship', 'Immigration et citoyenneté'),
      states.official[1],
      section(
        t('For an immigration file', 'Pour un dossier d’immigration'),
        states.official[2][0],
        t(
          'Use the contact instructions in the request. If two people are in different countries, confirm who coordinates each appointment.',
          'Utilisez les coordonnées indiquées dans la demande. Si les personnes vivent dans deux pays différents, vérifiez qui coordonne les rendez-vous.',
        ),
        links(gov),
      ) +
        section(
          t('For proof of Canadian citizenship', 'Pour une preuve de citoyenneté canadienne'),
          t(
            'For some online proof of citizenship applications, Immigration, Refugees and Citizenship Canada may ask for DNA testing after submission and provide a list of accredited laboratories. Use the list and instructions provided for your own file.',
            'Pour certaines demandes de preuve de citoyenneté en ligne, Immigration, Réfugiés et Citoyenneté Canada peut demander un test d’ADN après la présentation de la demande et fournir une liste de laboratoires agréés. Suivez les consignes et la liste reçues pour votre dossier.',
          ),
          links(cit),
        ) +
        story(
          t('Keep your letter private', 'Protégez votre lettre'),
          t(
            'Do not send your request letter, passport, file number or results to Paternity.ca. Use the secure channel specified for your application.',
            'Ne transmettez pas votre lettre, votre passeport, votre numéro de dossier ni vos résultats à Paternity.ca. Utilisez le canal sécurisé prévu pour votre demande.',
          ),
        ),
      ['rights', 'apart', 'contact'],
      'official',
    ),
    prenatal: page(
      t('Paternity questions during pregnancy', 'Questions de paternité pendant la grossesse'),
      states.prenatal[1],
      section(
        t('Questions for your next visit', 'Questions à votre prochain rendez-vous'),
        list(
          t(
            'What can a test answer in my situation and what will remain uncertain?',
            'Que pourrait révéler un test dans ma situation et quelles incertitudes resteraient?',
          ),
          t(
            'What are the limitations and risks, and what would change if I waited until after birth?',
            'Quels sont les risques et les limites? Qu’est-ce qui changerait si j’attendais la naissance?',
          ),
          t(
            'Whose permission is needed and who would receive the result?',
            'Qui doit donner son consentement et qui recevrait le résultat?',
          ),
        ),
      ) +
        story(
          t('If someone is putting pressure on you', 'Si vous subissez des pressions'),
          t(
            'Ask to speak privately with your care team before deciding. You can raise questions about safety without sharing your circumstances on this site.',
            'Demandez à parler en privé à votre équipe de soins avant de décider. Vous pouvez aborder les questions de sécurité sans exposer votre situation sur ce site.',
          ),
        ) +
        section(
          t('Using a report', 'Utilisation du rapport'),
          t(
            'Ask the requesting organization which documents it accepts. A discussion about medical options cannot establish whether the report will meet an official requirement.',
            'Vérifiez auprès de l’organisme les documents qu’il accepte. Une discussion sur les options médicales ne détermine pas si un rapport sera accepté.',
          ),
          links(priv),
        ),
      ['rights', 'help'],
    ),
    cost: page(
      t('How much does a paternity test cost?', 'Combien coûte un test de paternité?'),
      t(
        'Ask for a written total in Canadian dollars for your exact situation. We don’t have a verified price to publish. The number of people, appointments and delivery arrangements can change a quote.',
        'Demandez le montant total en dollars canadiens pour votre situation. Nous n’avons pas de tarif confirmé à publier. Le nombre de personnes, les rendez-vous et les modalités de livraison peuvent faire varier le prix.',
      ),
      story(
        t('Compare the same service', 'Comparez le même service'),
        t(
          'For two people in separate cities, ask each provider to include both addresses, collection charges, analysis, the report and taxes. Compare the final totals and check how long each quote is valid.',
          'Pour deux personnes dans des villes différentes, faites inclure les deux adresses, les prélèvements, l’analyse, le rapport et les taxes. Comparez les totaux et vérifiez la durée de validité des prix.',
        ),
      ) + print,
      ['apart', 'compare', 'coverage'],
    ),
    apart: page(
      t('Testing in different cities', 'Faire un test dans deux villes'),
      t(
        'Ask one provider whether it can coordinate separate appointments or shipments under the same file and issue one report. Confirm this before paying for either location.',
        'Demandez à un même fournisseur s’il peut coordonner deux rendez-vous ou expéditions dans un seul dossier et produire un seul rapport. Vérifiez-le avant de payer.',
      ),
      section(
        t('Two addresses or two appointments?', 'Deux adresses ou deux rendez-vous?'),
        list(...states.loc[2]),
      ) +
        story(
          t('Toronto and Montréal', 'Toronto et Montréal'),
          t(
            'If one person is in each city, ask who will link both appointments. Will the quoted time start after the first appointment, the second one or the arrival of all samples?',
            'Si chaque personne habite une ville différente, vérifiez qui reliera les deux rendez-vous au dossier. Le délai commence-t-il après le premier rendez-vous, le second ou la réception de tous les échantillons?',
          ),
        ) +
        print,
      ['coverage', 'cost', 'legal'],
    ),
    rights: page(
      t('Consent and genetic privacy', 'Consentement et confidentialité des données génétiques'),
      states.consent[1],
      section(
        issue,
        t(
          'Ask the provider which documents it will review, who may act for the child and what happens if someone objects. Check how the child’s interests and privacy will be protected.',
          'Vérifiez quels documents le fournisseur examinera, qui peut agir au nom de l’enfant et ce qui se passe en cas d’opposition. Demandez comment les intérêts et la vie privée de l’enfant seront protégés.',
        ),
      ) +
        section(
          t('Ask about the sample and the digital record', 'L’échantillon et le dossier numérique'),
          list(
            t(
              'Who gets the original report and who may request a copy?',
              'Qui reçoit l’original du rapport et qui peut en demander une copie?',
            ),
            t(
              'Where will samples and data be stored? Who can access them, and for how long?',
              'Où seront conservés les échantillons et les données? Qui pourra y accéder et pendant combien de temps?',
            ),
            t(
              'Can I refuse optional research or sharing and still receive the service?',
              'Puis-je refuser les usages facultatifs de recherche ou de partage sans perdre le service?',
            ),
            t(
              'How do I request access, corrections or destruction, and what records must remain?',
              'Comment demander l’accès, une correction ou la destruction? Quels documents doivent être conservés?',
            ),
          ),
          links(priv),
        ) +
        story(
          t('A practical distinction', 'Une distinction utile'),
          t(
            'Ask whether destroying a sample also deletes the electronic record. Ask for the policy in writing before you agree.',
            'La destruction d’un échantillon entraîne-t-elle aussi la suppression du dossier électronique? Demandez la politique par écrit avant de consentir.',
          ),
        ),
      ['privacy', 'help', 'contact'],
    ),
    coverage: page(
      t('Check testing options in your area', 'Vérifier les options dans votre région'),
      t(
        'Confirm delivery and appointment availability separately. This Canadian planning guide does not list verified collection locations.',
        'Vérifiez séparément la livraison et la disponibilité des rendez-vous. Ce guide canadien ne répertorie aucun lieu de prélèvement confirmé.',
      ),
      section(t('Ask before travelling', 'Avant de vous déplacer'), list(...states.loc[2])) +
        section(
          t('Provinces and territories', 'Provinces et territoires'),
          t(
            'These regions are listed for planning. A region’s name does not confirm that a provider serves it.',
            'Cette liste sert à planifier vos démarches. Elle ne confirme pas la présence d’un fournisseur dans la région.',
          ),
          `<ul class="regions">${regionsList.map((r) => '<li>' + r + '</li>').join('')}</ul>`,
        ) +
        story(
          t('If you live far from a collection site', 'Si le lieu de prélèvement est éloigné'),
          t(
            'Ask if a closer authorized appointment is possible, whether the collection fee changes and who pays for a second trip if you need to return.',
            'Vérifiez si un rendez-vous autorisé plus près de chez vous est possible, si les frais changent et qui paierait un second déplacement.',
          ),
        ),
      ['apart', 'cost', 'compare'],
    ),
    help: page(
      t('Paternity testing questions', 'Questions sur les tests de paternité'),
      t(
        'Find out what to check before ordering, how to handle an official request and where to follow up on an existing order.',
        'Voyez quoi vérifier avant de commander, comment répondre à une demande officielle et à qui vous adresser pour le suivi d’une commande.',
      ),
      '<div class="answers">' +
        [more[0], ...faqs.slice(0, 4), ...more.slice(1), ...faqs.slice(4)]
          .map(([q, a]) => `<details><summary>${q}</summary><div class="reply">${a}</div></details>`)
          .join('') +
        '</div>',
      ['choose', 'cost', 'rights', 'contact'],
    ),
    about: page(
      t('About Paternity.ca', 'À propos de Paternity.ca'),
      t(
        'We help people in Canada compare paternity testing options and prepare questions for the organization or provider involved.',
        'Nous aidons les gens au Canada à comparer les options de tests de paternité et à préparer leurs questions pour le fournisseur ou l’organisme concerné.',
      ),
      section(
        t('What we do', 'Notre rôle'),
        t(
          'We publish guides and checklists. A testing provider handles appointments, consent, testing, payment and results. We cannot determine parentage, interpret a report or promise that an organization will accept it.',
          'Nous publions des guides et des listes de questions. Le fournisseur s’occupe des rendez-vous, du consentement, des tests, du paiement et des résultats. Nous ne pouvons ni établir un lien de filiation, ni interpréter un rapport, ni en garantir l’acceptation.',
        ),
      ) +
        section(
          t('Sources and review', 'Sources et révision'),
          t(
            'We link to the source when a point depends on a specific process. For instance, the citizenship guide covers a particular application and the court resource describes Ontario. Check your own written instructions for current requirements.',
            'Nous indiquons la source lorsqu’un renseignement dépend d’une démarche précise. Par exemple, le guide de citoyenneté porte sur une demande particulière et la ressource juridique traite de l’Ontario. Consultez les consignes à jour de votre dossier.',
          ),
          links(justice, cit, priv),
        ) +
        section(
          t('Commercial relationships', 'Relations commerciales'),
          offers.length
            ? t(
                'Any payment arrangement is disclosed before you leave the guide.',
                'Toute entente de rémunération est indiquée avant de quitter le guide.',
              )
            : t(
                'This edition contains no paid provider links or sponsored listings.',
                'Cette version ne contient aucun lien rémunéré ni aucune annonce commanditée.',
              ),
        ),
      ['contact', 'privacy', 'terms'],
    ),
    contact: page(
      t('Contact and order help', 'Nous joindre et suivre une commande'),
      t(
        'For a kit, appointment, report or refund, contact the provider named in your order confirmation. Paternity.ca cannot access your file.',
        'Pour une trousse, un rendez-vous, un rapport ou un remboursement, communiquez avec le fournisseur indiqué sur la confirmation de commande. Paternity.ca n’a pas accès à votre dossier.',
      ),
      section(provider[0], provider[1]) +
        section(
          t('Questions about this website', 'Questions sur ce site'),
          ...(!preview && settings.correspondence ? [esc(settings.correspondence[fr ? 'fr' : 'en'])] : []),
          preview
            ? t(
                'Our general and privacy contact channels are not open in this preview. The questions page and privacy notice are available below.',
                'Nos services de renseignements généraux et de confidentialité ne sont pas encore accessibles dans cet aperçu. Consultez la foire aux questions et l’avis de confidentialité ci-dessous.',
              )
            : settings.generalContact === settings.privacyContact
              ? `<p>${t('For questions about the site or your privacy, email', 'Pour toute question sur le site ou la confidentialité, écrivez à')} ${mail(settings.generalContact)}.</p>`
              : `<p>${esc(settings.operator)} · ${mail(settings.generalContact)}</p><p>${text.privacy} · ${mail(settings.privacyContact)}</p>`,
        ) +
        story(
          t('Protect your information', 'Protégez vos renseignements'),
          t(
            'Do not send us case details, names of participants, order numbers, identification, reports, samples or payment information.',
            'Ne nous envoyez aucun détail de dossier, nom de participant, numéro de commande, document d’identité, rapport, échantillon ou renseignement de paiement.',
          ),
        ),
      ['help', 'privacy', 'about'],
    ),
    privacy: page(
      t('Website privacy', 'Confidentialité sur ce site'),
      t(
        'You can read this site and use the guide without entering your name or uploading a document. There are no advertising trackers, analytics cookies or case intake forms.',
        'Vous pouvez lire ce site et utiliser le guide sans fournir votre nom ni transmettre de document. Il n’y a ni traceurs publicitaires, ni témoins analytiques, ni formulaires de dossier.',
      ),
      section(
        t('Choices and browsing history', 'Choix et historique de navigation'),
        t(
          'The guide keeps selections in memory on the current page. Restarting, switching languages or leaving clears them. Visiting a separate article can appear in your browser history. A shared device may still show those visits.',
          'Le guide garde vos choix en mémoire sur la page. Ils s’effacent lorsque vous recommencez, changez de langue ou quittez la page. La visite d’un autre article peut rester dans l’historique du navigateur, y compris sur un appareil partagé.',
        ),
      ) +
        section(
          t('Hosting and correspondence', 'Hébergement et correspondance'),
          preview
            ? t(
                'This is a preview. Web servers may record an IP address, requested page and time. Hosting, retention, access, deletion and correspondence arrangements have yet to be confirmed. Contact channels are disabled here.',
                'Il s’agit d’un aperçu. Les serveurs Web peuvent consigner l’adresse IP, la page demandée et l’heure. Les modalités d’hébergement, de conservation, d’accès, de suppression et de correspondance restent à confirmer. Les canaux de communication sont désactivés.',
              )
            : `<p>${esc(settings.policy[fr ? 'fr' : 'en'])}</p><p>${esc(settings.operator)} · ${mail(settings.privacyContact)}</p>`,
        ) +
        section(
          t('External sites', 'Sites externes'),
          t(
            'An external link opens a site with its own policies. Ask the testing provider how it uses samples and records before giving consent.',
            'Un lien externe mène à un site qui applique ses propres politiques. Avant de consentir, demandez au fournisseur comment il utilise les échantillons et les dossiers.',
          ),
          links(priv),
        ),
      ['rights', 'contact', 'terms'],
    ),
    terms: page(
      t('Terms of use', 'Conditions d’utilisation'),
      t(
        'These guides provide general information about testing options in Canada. They cannot determine which procedure a court, government office or professional will require for your case.',
        'Ces guides offrent des renseignements généraux sur les tests au Canada. Ils ne permettent pas de déterminer la procédure qu’un tribunal, un organisme ou un professionnel exigera pour votre dossier.',
      ),
      section(
        t('Using the guide', 'Utilisation du guide'),
        t(
          'Choosing a response does not place an order or establish consent to testing. For legal or medical decisions, speak with a qualified professional who can consider your circumstances.',
          'Choisir une réponse ne constitue ni une commande ni un consentement au test. Pour une décision juridique ou médicale, consultez un professionnel qualifié qui pourra examiner votre situation.',
        ),
      ) +
        section(
          t('Provider terms', 'Conditions du fournisseur'),
          t(
            'Before ordering, check the seller’s terms for payment, cancellations, privacy, report delivery and corrections. For example, ask what happens to a collection fee after a missed appointment.',
            'Avant de commander, vérifiez les conditions du vendeur concernant le paiement, l’annulation, la confidentialité, la remise du rapport et les corrections. Demandez par exemple ce qui arrive aux frais de prélèvement si vous manquez le rendez-vous.',
          ),
        ) +
        section(
          t('Official instructions', 'Consignes officielles'),
          t(
            'Written requirements can change. Use the current letter or contact the organization handling the request. A link to a source does not imply endorsement.',
            'Les exigences peuvent changer. Consultez la lettre à jour ou communiquez avec l’organisme responsable. Un lien vers une source ne signifie pas qu’elle recommande ce site.',
          ),
        ),
      ['about', 'privacy', 'contact'],
    ),
  }
}
