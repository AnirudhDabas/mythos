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
    'Goya painted this straight onto the wall of his own house, decades after the myth was old news. It still reads as raw panic, not history. This is what Kronos actually looked like, not a king on a throne.',
  ),
  prometheusBound: art(
    'prometheus-bound',
    'Peter Paul Rubens and Frans Snyders',
    'Prometheus Bound',
    'c. 1611–1612',
    'Philadelphia Museum of Art',
    'A muscular nude figure chained to a rocky peak, twisting away from an eagle tearing into his side.',
    'Rubens painted the body. Snyders, a specialist, painted the eagle. Split the labor between two masters and you get a punishment that looks like it is actually still happening, every single day, forever.',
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
    'Bernini carved the exact millisecond a woman stops being a person and becomes a tree, close enough to grief that marble somehow starts to look like it is still moving.',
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
    'Painted on an actual shield, the same shape Perseus used to avoid her gaze. Caravaggio gives her the exact instant of death and does not let you look away from it either.',
  ),
  rapeOfProserpine: art(
    'rape-of-proserpine',
    'Rembrandt van Rijn',
    'The Abduction of Proserpina',
    'c. 1631',
    'Gemäldegalerie, Berlin',
    'A dark chariot scene of a god pulling a struggling woman down into the earth as her companions grab at her legs.',
    'No golden light here, just a violent tangle of limbs and shadow. Rembrandt paints an abduction, not a romance, and Demeter\'s entire six month grief starts exactly here.',
  ),
  clytemnestra: art(
    'clytemnestra',
    'John Collier',
    'Clytemnestra',
    '1882',
    'Guildhall Art Gallery, London',
    'A woman stands in a doorway holding a bloodied axe, her expression unreadable, moments after a killing.',
    'Collier paints her right after, axe still in hand, no remorse performed for the viewer. A decade of grief over Iphigenia compressed into one held stare.',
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
    'This is the moment right after Theseus sails off and leaves her on the beach. Dionysus finds her first. Titian paints the rescue like a collision, mid air, impossible to look away from.',
  ),
  odysseusSirens: art(
    'odysseus-sirens',
    'The Siren Painter',
    'Odysseus and the Sirens',
    'c. 480–470 BC',
    'British Museum, London',
    'A red-figure vase showing a man bound upright to a ship\'s mast while bird-bodied sirens circle overhead.',
    'Painted a few centuries after the poem, and the vase painter already knew the detail that matters: tie yourself down first, then go ahead and listen.',
  ),
}
