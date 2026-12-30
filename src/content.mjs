import { url } from './routes.mjs'
export function content(locale) {
  const fr = locale === 'fr'
  const t = (en, frCA) => (fr ? frCA : en)
  const text = {
    compare: t('Compare tests', 'Comparer les tests'),
    cost: t('Costs', 'Coûts'),
    loc: t('Locations', 'Régions'),
    faq: 'FAQ',
    options: t('Test options', 'Types de tests'),
    choose: t('Help me choose', 'M’aider à choisir'),
    lang: t('FR', 'EN'),
    language: t('Français', 'English'),
    home: t('At-home testing', 'Test à domicile'),
    legal: t('Legal testing', 'Test à des fins juridiques'),
    official: 'Immigration',
    privacy: t('Privacy', 'Confidentialité'),
    purpose: t('What will you use the result for?', 'À quoi servira le résultat?'),
    close: t('Close', 'Fermer'),
    back: t('Back', 'Retour'),
    again: t('Start over', 'Recommencer'),
    about: t('About us', 'À propos'),
    print: t('Print checklist', 'Imprimer la liste'),
    quote: t('Questions to ask before paying', 'Questions à poser avant de payer'),
    title: t(
      'Paternity.ca | Choosing a paternity test in Canada',
      'Paternity.ca | Choisir un test de paternité au Canada',
    ),
  }
  const paths = {
    home: 'M3 10 12 2.5 21 10M5 9v11a1 1 0 0 0 1 1h4v-7h4v7h4a1 1 0 0 0 1-1V9',
    legal:
      'M12 3v18M7 21h10M3 6h18M5 6 1.5 15a3.8 3.8 0 0 0 7 0L5 6Zm14 0-3.5 9a3.8 3.8 0 0 0 7 0L19 6ZM2 15h6m8 0h6',
    official: 'M5 2.5h9l5 5v14H5zM14 3v5h5M8.5 12H15m-6.5 4H15',
    menu: 'M2 5h20M2 12h20M2 19h20',
    close: 'm5 5 14 14M19 5 5 19',
    plus: 'M4 12h16M12 4v16',
    tick: 'M4 12l5 5L20 6',
    compare: 'M3 4h18v16H3zM12 4v16M3 9h18',
    lock: 'M6 10h12a2 2 0 0 1 2 2v8a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-8a2 2 0 0 1 2-2Zm1.5 0V7a4.5 4.5 0 0 1 9 0v3M12 14v3',
    people:
      'M12 21v-2a5 5 0 0 0-5-5H6a5 5 0 0 0-5 5v2m22 0v-2a5 5 0 0 0-5-5h-1a5 5 0 0 0-3 .9M6.5 3a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Zm11 0a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z',
    location: 'M20 10c0 5.8-8 12-8 12S4 15.8 4 10a8 8 0 1 1 16 0ZM12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z',
    clock: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 6v6l4 2',
    print: 'M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM17 11h1',
    info: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM12 11v6M12 7v.5',
    unsure: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20ZM8.5 9c.5-5 8-4 7 1-.4 2-3.5 2-3.5 4M12 17v.2',
    order: 'M3 7 12 2l9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
    prenatal: 'M12 21 3.5 12A5.8 5.8 0 1 1 12 4.5 5.8 5.8 0 1 1 20.5 12Z',
  }
  const i = (key, w = 22) =>
    '<svg viewBox="0 0 24 24" width="' +
    w +
    '" height="' +
    w +
    '" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" fill="none" aria-hidden="true"><path d="' +
    paths[key] +
    '"/></svg>'
  const href = (key, label, cls = '') =>
    '<a class="' + cls + '" href="' + url(key, locale) + '">' + label + '</a>'
  const ext = (url, name) =>
    '<a rel="noreferrer noopener" target="_blank" href="' + url + '">' + name + '</a>'
  const ca = 'https://www.canada.ca/'
  const gov = ext(
    ca +
      t(
        'en/immigration-refugees-citizenship/corporate/contact-ircc.html',
        'fr/immigration-refugies-citoyennete/organisation/contactez-ircc.html',
      ),
    t(
      'Contact Immigration, Refugees and Citizenship Canada',
      'Communiquer avec Immigration, Réfugiés et Citoyenneté Canada',
    ),
  )
  const cit = ext(
    ca +
      t(
        'en/immigration-refugees-citizenship/services/application/application-forms-guides/guide-0001-online-application-citizenship-certificate-adults-minors-proof-citizenship-section-3.html',
        'fr/immigration-refugies-citoyennete/services/demande/formulaires-demande-guides/guide-0001-demande-en-ligne-certificat-citoyennete-adultes-mineurs-preuve-citoyennete-article-3.html',
      ),
    t('Proof of citizenship guide', 'Guide sur la preuve de citoyenneté'),
  )
  const priv = ext(
    'https://www.priv.gc.ca/' +
      t(
        'en/privacy-topics/health-information-genetics-biometrics',
        'fr/sujets-lies-a-la-protection-de-la-vie-privee/renseignements-sante-genetique-biometrie',
      ) +
      '/02_05_d_69_gen/',
    t('Genetic testing and privacy in Canada', 'Tests génétiques et protection de la vie privée au Canada'),
  )
  const justice = ext(
    'https://stepstojustice.ca/' +
      t(
        'steps/family-law/2-ask-for-a-blood-or-dna-test/',
        'fr/steps/family-law/2-exigez-une-analyse-de-sang-ou-un-test-adn/',
      ),
    t('Steps to Justice · Ontario', 'Justice pas-à-pas · Ontario'),
  )
  const choose = href('choose', text.choose, 'action')
  const label = (s) => '<div class="eyebrow">' + s + '</div>'
  const checklist = [
    t(
      'Does this test meet the written requirements for my purpose?',
      'Ce test répond-il aux exigences écrites de l’organisme qui demande le résultat?',
    ),
    t(
      'Who is included in the price? How much does each additional participant cost?',
      'Combien de personnes le prix couvre-t-il? Quel est le coût par personne supplémentaire?',
    ),
    t(
      'Who needs to consent and how will you confirm their authority?',
      'Qui doit donner son consentement? Comment vérifierez-vous que cette personne peut le faire?',
    ),
    t(
      'What identification, appointments or supervised collections are required?',
      'Quelles pièces d’identité faut-il fournir? Faut-il un rendez-vous ou un prélèvement supervisé?',
    ),
    t(
      'Can we use two addresses or separate appointments under one file?',
      'Peut-on utiliser deux adresses ou prendre des rendez-vous distincts pour le même dossier?',
    ),
    t(
      'Does the total in Canadian dollars include shipping both ways, collection, analysis, the report and taxes?',
      'Le total en dollars canadiens comprend-il les envois aller-retour, le prélèvement, l’analyse, le rapport et les taxes?',
    ),
    t(
      'What happens if a sample needs to be collected again or an appointment changes?',
      'Quels frais s’appliquent si on doit refaire un prélèvement ou déplacer un rendez-vous?',
    ),
    t('What can be refunded if we cancel?', 'Quel montant est remboursable en cas d’annulation?'),
    t(
      'When does the quoted turnaround time begin? Who receives the report and how?',
      'Quand le délai annoncé commence-t-il? Qui recevra le rapport et par quel moyen?',
    ),
    t(
      'How long will you keep samples and records? Can I request destruction or a correction?',
      'Combien de temps conservez-vous les échantillons et les dossiers? Comment demander leur destruction ou une correction?',
    ),
  ]
  const questions = '<ul class="questions">' + checklist.map((q) => '<li>' + q + '</li>').join('') + '</ul>'
  const costList = [
    [
      'people',
      t('People included', 'Personnes incluses'),
      t(
        'Does the quote cover everyone taking part, including lab analysis for each person?',
        'Le prix comprend-il l’analyse en laboratoire pour chaque personne qui participe au test?',
      ),
    ],
    [
      'location',
      t('Shipping and appointments', 'Expédition et rendez-vous'),
      t(
        'Ask about return postage, a second address and collection fees at each location.',
        'Vérifiez les frais de retour, d’envoi à une deuxième adresse et de prélèvement à chaque endroit.',
      ),
    ],
    [
      'official',
      t('The final report', 'Rapport final'),
      t(
        'Check whether the price includes a signed report, any required copies and taxes.',
        'Demandez si le prix inclut le rapport signé, les copies requises et les taxes.',
      ),
    ],
    [
      'clock',
      t('Changes and delays', 'Changements et délais'),
      t(
        'Ask when the quoted time starts and what it costs to repeat a collection or cancel.',
        'Vérifiez quand commence le délai et quels frais sont prévus en cas de reprise ou d’annulation.',
      ),
    ],
  ]
  const faqs = [
    [
      t(
        'What if I need the result for court later?',
        'Et si j’ai besoin du résultat pour le tribunal plus tard?',
      ),
      t(
        'Ask the court or a lawyer about the required process before you pay. If a witness or documented identity checks are required, you may need a new test.',
        'Avant de payer, vérifiez la marche à suivre auprès du tribunal ou d’un juriste. Si un témoin ou une vérification d’identité documentée est nécessaire, il faudra peut-être refaire le test.',
      ) +
        ' ' +
        justice,
    ],
    [
      t('Can we take the test in different cities?', 'Peut-on faire le test dans deux villes différentes?'),
      t(
        'Ask whether the provider can coordinate two addresses or two appointments under the same file. Confirm how the extra shipping or collection affects the price and timeline.',
        'Demandez au fournisseur s’il peut associer deux adresses ou deux rendez-vous au même dossier. Vérifiez les frais supplémentaires et les effets sur le délai.',
      ) +
        ' ' +
        href('coverage', t('Check local options', 'Vérifier les options dans votre région'), 'textlink'),
    ],
    [
      t('What if a child is involved?', 'Que faire si un enfant participe au test?'),
      t(
        'Before any collection, ask the provider who can give permission and what proof is needed. If there is a disagreement or a safety concern, pause and seek independent legal advice.',
        'Avant tout prélèvement, demandez au fournisseur qui peut donner son consentement et quels documents présenter. En cas de désaccord ou de risque pour la sécurité, attendez et consultez un juriste indépendant.',
      ),
    ],
    [
      t(
        'Can I use a home kit for immigration?',
        'Une trousse à domicile convient-elle à une demande d’immigration?',
      ),
      t(
        'Check the instructions for your own file before arranging a test. If no letter has arrived, ask the office handling your application whether testing is needed.',
        'Lisez les consignes propres à votre dossier avant de prendre un rendez-vous. Si vous n’avez reçu aucune lettre, demandez au bureau qui traite votre demande si un test est nécessaire.',
      ) +
        ' ' +
        gov +
        '.',
    ],
    [
      t('Who can see the results?', 'Qui peut consulter les résultats?'),
      t(
        'Ask the provider to name the recipients, describe how they will receive the report and explain how to request a correction. Paternity.ca does not receive reports.',
        'Demandez au fournisseur qui recevra le rapport, comment il le transmettra et comment demander une correction. Paternity.ca ne reçoit aucun rapport.',
      ) +
        ' ' +
        href('privacy', t('Read about privacy', 'Voir les pratiques de confidentialité'), 'textlink'),
    ],
    [
      t('Where can I check an existing order?', 'Comment faire le suivi d’une commande?'),
      t(
        'Use the secure support channel listed in the original order confirmation. The provider that took your order can check its status. Keep your case number and documents with that provider.',
        'Utilisez le moyen de communication sécurisé indiqué dans la confirmation de commande. Le fournisseur qui a reçu votre commande peut en faire le suivi. Gardez vos renseignements et vos documents dans son système sécurisé.',
      ),
    ],
  ]
  const th = [
    t('What to check', 'À vérifier'),
    t('At home', 'À domicile'),
    t('For official use', 'À des fins officielles'),
  ]
  const cells = [
    [
      t('Purpose', 'Objectif'),
      t(
        'Personal information after birth, when no organization needs the result.',
        'Pour votre information après la naissance, si aucun organisme ne demande de résultat.',
      ),
      t(
        'A court, lawyer or government office has asked for evidence.',
        'Un tribunal, un avocat ou un organisme public demande une preuve.',
      ),
    ],
    [
      t('Collection', 'Prélèvement'),
      t(
        'Ask the provider about consent and how its home kit works.',
        'Vérifiez les règles de consentement et le fonctionnement de la trousse.',
      ),
      t(
        'Check if an approved person must verify identity, witness the collection and record who handles each sample.',
        'Vérifiez si une personne autorisée doit confirmer les identités, superviser le prélèvement et consigner chaque transfert.',
      ),
    ],
    [
      t('Before paying', 'Avant de payer'),
      t(
        'Confirm the total cost, who gets the report and how long the provider keeps samples.',
        'Confirmez le coût total, les destinataires du rapport et la durée de conservation des échantillons.',
      ),
      t(
        'Get the instructions in writing. Confirm which laboratory, documents and appointments are required.',
        'Demandez les consignes par écrit. Vérifiez le laboratoire, les documents et les rendez-vous exigés.',
      ),
    ],
  ]
  const comparison =
    '<table aria-labelledby="ctitle"><thead><tr>' +
    th.map((s) => '<th scope="col">' + s + '</th>').join('') +
    '</tr></thead><tbody>' +
    cells
      .map(
        (row) =>
          '<tr><th scope="row">' +
          row[0] +
          '</th>' +
          row
            .slice(1)
            .map((s, n) => '<td data-col="' + th[n + 1] + '">' + s + '</td>')
            .join('') +
          '</tr>',
      )
      .join('') +
    '</tbody></table>'
  const states = {
    start: [
      text.purpose,
      '',
      [
        [
          'personal',
          t('Personal information after birth', 'Pour mon information après la naissance'),
          'home',
        ],
        ['legal', t('A court or legal request', 'Pour un tribunal ou une démarche juridique'), 'legal'],
        ['official', t('Immigration or citizenship', 'Immigration ou citoyenneté'), 'official'],
        ['prenatal', t('During pregnancy', 'Pendant la grossesse'), 'prenatal'],
        [
          'consent',
          t('I have a concern about consent', 'Je me pose des questions sur le consentement'),
          'lock',
        ],
        ['order', t('I already placed an order', 'J’ai déjà passé une commande'), 'order'],
        ['unsure', t('I’m not sure yet', 'Je ne sais pas encore'), 'unsure'],
      ],
    ],
    personal: [
      t(
        'Could you need the report for an official purpose later?',
        'Le rapport pourrait-il servir à une démarche officielle plus tard?',
      ),
      '',
      [
        ['home', t('No, it’s only for me', 'Non, seulement pour moi'), 'home'],
        ['legal', t('Yes, or I’m not sure', 'Oui, ou je ne sais pas encore'), 'legal'],
        ['consent', t('I’m unsure about permission', 'Je ne sais pas qui peut consentir'), 'lock'],
      ],
    ],
    home: [
      t('At-home paternity testing', 'Test de paternité à domicile'),
      t(
        'For personal information after birth, you can ask a provider about a home kit. If an official request is possible, check the requirements first.',
        'Après la naissance, vous pouvez vous renseigner sur les trousses à domicile pour votre usage personnel. Si une demande officielle est possible, vérifiez d’abord les exigences.',
      ),
      [
        t(
          'Confirm who can give consent for every participant before any collection.',
          'Avant tout prélèvement, vérifiez qui peut consentir pour chaque personne.',
        ),
        t(
          'Ask if the price includes analysis, return postage and a report.',
          'Vérifiez si le prix comprend l’analyse, les frais de retour et le rapport.',
        ),
        t(
          'Check who can see the results and what happens to the samples.',
          'Demandez qui aura accès aux résultats et ce qu’il adviendra des échantillons.',
        ),
      ],
      'quote',
    ],
    legal: [
      t('Get the requirements in writing', 'Demandez les consignes par écrit'),
      t(
        'Start with the court, lawyer or organization requesting the result. Ask what it will accept before arranging a test.',
        'Adressez-vous au tribunal, au juriste ou à l’organisme qui demande le résultat. Vérifiez ce qui sera accepté avant de prévoir un test.',
      ),
      [
        t(
          'Which laboratories and locations can we use?',
          'Quels laboratoires et lieux de prélèvement sont acceptés?',
        ),
        t(
          'Does someone need to verify identity and witness the collection?',
          'Quelqu’un doit-il vérifier l’identité de chaque personne et superviser le prélèvement?',
        ),
        t(
          'Do we need a chain of custody, a record of who handles each sample?',
          'Faut-il une chaîne de possession, soit un registre indiquant qui a manipulé chaque échantillon?',
        ),
        t('Who must send the report, and to whom?', 'Qui doit transmettre le rapport et à qui?'),
      ],
      null,
      justice,
    ],
    official: [
      t('Immigration or citizenship', 'Immigration ou citoyenneté'),
      t(
        'Follow the letter for your own application. If you haven’t received a request, ask the office handling your file whether a test is needed before spending money.',
        'Suivez les consignes de la lettre qui concerne votre demande. Si vous n’avez reçu aucune demande de test, vérifiez auprès du bureau responsable avant d’engager des frais.',
      ),
      [
        t(
          'For an immigration file, check which lab can arrange collection for each person and where results must go.',
          'Pour un dossier d’immigration, vérifiez quel laboratoire peut organiser le prélèvement pour chaque personne et à qui envoyer les résultats.',
        ),
        t(
          'For proof of citizenship, follow the laboratory instructions supplied with the request. The citizenship guide applies to that application only.',
          'Pour une preuve de citoyenneté, respectez les consignes reçues concernant le laboratoire. Le guide sur la citoyenneté vise uniquement ce type de demande.',
        ),
      ],
      null,
      gov + '<br>' + cit,
    ],
    prenatal: [
      t('Talk to your healthcare professional', 'Parlez à un professionnel de la santé'),
      t(
        'Discuss the reason for testing, its limits and consent with the clinician following the pregnancy before making a decision. If an organization requested a report, ask for its requirements separately.',
        'Discutez de la raison du test, de ses limites et du consentement avec le professionnel qui assure le suivi de la grossesse. Si un organisme demande un rapport, vérifiez aussi ses exigences.',
      ),
    ],
    consent: [
      t('Check permission first', 'Vérifiez le consentement avant tout'),
      t(
        'Pause before any sample is collected. Ask the provider to confirm who may consent and what documents it needs. If someone cannot consent, there is a disagreement or you are worried about safety, seek independent legal advice.',
        'Attendez avant tout prélèvement. Demandez au fournisseur qui peut donner son consentement et quels documents sont nécessaires. En cas d’incapacité à consentir, de désaccord ou de risque pour la sécurité, consultez un juriste indépendant.',
      ),
      [],
      null,
      priv,
    ],
    order: [
      t('Contact the provider on your receipt', 'Communiquez avec le fournisseur inscrit sur votre reçu'),
      t(
        'Use the secure contact method in your order confirmation. Ask that provider about delivery, results, corrections or cancellation. This guide cannot access orders or accept reports.',
        'Utilisez le moyen de communication sécurisé indiqué dans la confirmation de commande. Adressez vos questions sur la livraison, les résultats, les corrections ou l’annulation à ce fournisseur. Ce guide ne permet pas de consulter votre commande ni de transmettre un rapport.',
      ),
    ],
    unsure: [
      t('Start with three questions', 'Commencez par trois questions'),
      t(
        'If someone has asked you for a result, ask them the following before choosing a test.',
        'Si une personne ou un organisme vous demande un résultat, posez ces questions avant de choisir un test.',
      ),
      [
        t('What type of report will you accept?', 'Quel type de rapport acceptez-vous?'),
        t(
          'Do you require a specific laboratory or appointment?',
          'Exigez-vous un laboratoire ou un rendez-vous en particulier?',
        ),
        t(
          'Who needs to give permission and show identification?',
          'Qui doit consentir et présenter une pièce d’identité?',
        ),
      ],
      'compare',
    ],
    loc: [
      t('Testing in your area', 'Tests dans votre région'),
      t(
        'We have no confirmed collection locations to list yet. Before paying, ask a provider about your city and the type of test you need.',
        'Nous n’avons pas encore de lieux de prélèvement confirmés à afficher. Avant de payer, vérifiez auprès du fournisseur si le test est offert dans votre ville.',
      ),
      [
        t(
          'For a home kit, confirm delivery, return shipping and any remote-area fees.',
          'Pour une trousse à domicile, vérifiez la livraison, le retour et les frais en région éloignée.',
        ),
        t(
          'For an appointment, ask for the exact address and confirm that it meets the requester’s conditions.',
          'Pour un rendez-vous, demandez l’adresse exacte et vérifiez si le lieu respecte les exigences de l’organisme.',
        ),
        t(
          'In two cities, ask whether one provider can link separate appointments to a single report.',
          'Dans deux villes différentes, demandez si un seul fournisseur peut regrouper deux rendez-vous dans un même rapport.',
        ),
      ],
      'quote',
    ],
  }
  return {
    t,
    fr,
    text,
    i,
    label,
    choose,
    href,
    gov,
    priv,
    cit,
    justice,
    questions,
    faqs,
    comparison,
    checklist,
    costList,
    states,
  }
}
