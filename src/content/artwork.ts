import placeholders from './artworkPlaceholders.json'

export type Artwork = {
  id: string
  src: string
  artist: string
  title: string
  date: string
  museum: string
  alt: string
  caption: string
  placeholder: string
}

function art(
  id: string,
  artist: string,
  title: string,
  date: string,
  museum: string,
  alt: string,
  caption: string,
): Artwork {
  return {
    id,
    src: `/art/${id}.webp`,
    artist,
    title,
    date,
    museum,
    alt,
    caption,
    placeholder: (placeholders as Record<string, string>)[id],
  }
}

export const artworks = {
  saturnDevouringSon: art(
    'saturn-devouring-son',
    'Francisco Goya',
    'Saturn Devouring His Son',
    'c. 1819–1823',
    'Museo del Prado, Madrid',
    'A dark, wild-eyed painting of a giant figure biting into the body of a smaller one, gripped in both hands.',
    'This was never meant to hang in a gallery. Goya put it straight onto the wall of his own house, decades after anyone needed reminding what Kronos supposedly did to his own kids. It still reads like panic, not history.',
  ),
  prometheusBound: art(
    'prometheus-bound',
    'Peter Paul Rubens and Frans Snyders',
    'Prometheus Bound',
    'c. 1611–1612',
    'Philadelphia Museum of Art',
    'A muscular nude figure chained to a rocky peak, twisting away from an eagle tearing into his side.',
    'Two specialists split the job. Rubens took the body, Snyders took the eagle, and that division of labor is exactly why the punishment reads as something still happening right now, not something that happened once, a long time ago.',
  ),
  zeusOtricoli: art(
    'zeus-otricoli',
    'Unknown, Roman copy of a Hellenistic original',
    'The Zeus of Otricoli',
    '1st century BC copy',
    'Vatican Museums',
    'A marble bust of a bearded, long haired king of the gods, calm and imposing.',
    'A Roman copy of a Greek original that no longer survives. The beard, the wild hair, the stare that is not quite looking at you. This is the face an entire civilization agreed belonged to the king of everything.',
  ),
  apolloDaphne: art(
    'apollo-daphne',
    'Gian Lorenzo Bernini',
    'Apollo and Daphne',
    '1622–1625',
    'Galleria Borghese, Rome',
    'A marble sculpture of a running god reaching for a woman whose fingers and hair are already turning into laurel leaves and bark.',
    'Marble is not supposed to move. This is the closest anyone has ever gotten it to prove that wrong, her fingers already leaves, her fear still catching up to the rest of her body.',
  ),
  birthOfVenus: art(
    'birth-of-venus',
    'Sandro Botticelli',
    'The Birth of Venus',
    'c. 1485',
    'Uffizi Gallery, Florence',
    'A nude goddess stands on a large shell, being blown ashore by wind gods, as an attendant waits with a cloak.',
    'She is not shy about it and the painting is not shy about her. Born from sea foam, arriving fully formed, already the most looked at figure in the whole gallery.',
  ),
  medusa: art(
    'medusa',
    'Caravaggio',
    'Medusa',
    '1597',
    'Uffizi Gallery, Florence',
    'A severed gorgon head painted on a round shield, mouth open mid-scream, snakes still writhing.',
    'It is painted on an actual shield, the same shape Perseus needed just to avoid looking at her directly. You get no such option here. Caravaggio points her straight at you instead, mid scream.',
  ),
  rapeOfProserpine: art(
    'rape-of-proserpine',
    'Rembrandt van Rijn',
    'The Abduction of Proserpina',
    'c. 1631',
    'Gemäldegalerie, Berlin',
    'A dark chariot scene of a god pulling a struggling woman down into the earth as her companions grab at her legs.',
    'No golden light, no soft moment, just a tangle of limbs and shadow and a god who never asked. Demeter\'s six months of grief start exactly here, not in the flowers scattered across the ground, in this.',
  ),
  clytemnestra: art(
    'clytemnestra',
    'John Collier',
    'Clytemnestra',
    '1882',
    'Guildhall Art Gallery, London',
    'A woman stands in a doorway holding a bloodied axe, her expression unreadable, moments after a killing.',
    'Axe still in her hand, seconds after. No remorse staged for whoever is watching, no explanation offered. A decade of grief over Iphigenia, compressed into one stare that refuses to perform anything for you.',
  ),
  achillesAjaxDice: art(
    'achilles-ajax-dice',
    'Exekias',
    'Achilles and Ajax Playing Dice',
    'c. 540–530 BC',
    'Vatican Museums',
    'A black-figure amphora showing two armored warriors bent over a small game board between them, spears in hand.',
    'Two of the deadliest men at Troy, on a break, hunched over a dice game like it is any other afternoon. Exekias signed this pot himself. Even legends get bored between battles.',
  ),
  bacchusAriadne: art(
    'bacchus-ariadne',
    'Titian',
    'Bacchus and Ariadne',
    '1520–1523',
    'National Gallery, London',
    'A god leaps from a chariot pulled by leopards toward a woman standing alone on a shoreline, startled.',
    'Theseus has just sailed off and left her standing on that beach alone. Dionysus gets to her first, caught here mid leap out of the chariot, and the whole rescue reads like a collision you cannot look away from.',
  ),
  odysseusSirens: art(
    'odysseus-sirens',
    'The Siren Painter',
    'Odysseus and the Sirens',
    'c. 480–470 BC',
    'British Museum, London',
    'A red-figure vase showing a man bound upright to a ship\'s mast while bird-bodied sirens circle overhead.',
    'A few centuries after the poem, and the vase painter already understood the one detail that matters most. Tie yourself down before you listen, not after.',
  ),
}
