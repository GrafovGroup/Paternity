// Keys correspond to local full-size and small WebP variants.
const descriptions = {
  father: [
    'A daughter hugs her father as they laugh together.',
    'Une fillette enlace son père et ils rient ensemble.',
  ],
  reading: [
    'A father and son share a picture book.',
    'Un père et son fils lisent un livre illustré ensemble.',
  ],
  lab: [
    'A technician uses a pipette over a rack of sample tubes.',
    'Une technicienne utilise une pipette au-dessus d’un portoir de tubes.',
  ],
  newborn: ['A father cradles his sleeping newborn.', 'Un père berce son nouveau-né endormi.'],
  family: ['A father holds a child close.', 'Un père serre son enfant dans ses bras.'],
  legal: ['Two adults review a document together.', 'Deux adultes examinent un document ensemble.'],
  official: [
    'A parent and child look out the window at the snow.',
    'Un parent et son enfant regardent la neige par la fenêtre.',
  ],
  helix: ['A blue and violet DNA double helix.', 'Une double hélice d’ADN bleue et violette.'],
}

export function picture(key, t, css, priority = false) {
  const alt = t(...descriptions[key])
  const [width, height] =
    key === 'helix'
      ? [1510, 1041]
      : ['family', 'official', 'legal'].includes(key)
        ? [1440, 960]
        : [1536, 1024]
  return `<picture class="${css}"><source media="(max-width:680px)" srcset="/assets/${key}-small.webp"><img width="${width}" height="${height}" src="/assets/${key}.webp" alt="${alt}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'}></picture>`
}
