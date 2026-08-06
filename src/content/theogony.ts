export type Generation = {
  id: string
  eyebrow: string
  title: string
  body: string[]
  pullQuote: string
  moment?: 'castration' | 'titanomachy'
}

export const generations: Generation[] = [
  {
    id: 'chaos',
    eyebrow: 'Before anything',
    title: 'Chaos',
    body: [
      'Not disorder. A gap. A yawning nothing with room in it for something to happen. That is the actual meaning of the Greek word, and it is the first thing that exists, before gods, before time, before a single decision gets made.',
      'Out of that gap, four things arrive on their own, with no parent and no explanation. Gaia, the earth, wide enough to hold everything that comes after. Tartarus, the pit so far beneath the earth that a bronze anvil falls nine days to reach it. Eros, desire itself, the force that will spend the rest of this story making gods do things they should not. And Nyx, the night, who on her own produces Death, Sleep, and Doom without needing anyone else involved at all.',
    ],
    pullQuote: 'A gap with room in it for something to happen.',
  },
  {
    id: 'ouranos',
    eyebrow: 'The first family',
    title: 'Gaia and Ouranos',
    body: [
      "Gaia makes Ouranos, the sky, to cover herself completely. Then she takes what she made and mates with it. Their children are the twelve Titans, the three one-eyed Cyclopes, and three monstrous giants with a hundred hands each. Ouranos looks at what he helped create and decides he hates it.",
      'He shoves every one of them back inside Gaia the moment they are born, crushing them into the dark she is supposed to keep them out of. She is in constant agony, buried under her own children. So she does the only thing available to her. She forges a sickle out of hard grey flint and asks which of her sons will use it against their father.',
    ],
    pullQuote: 'He hated what he helped create.',
  },
  {
    id: 'castration',
    eyebrow: 'The first succession',
    title: 'Kronos',
    moment: 'castration',
    body: [
      'Only one of them says yes. Kronos, the youngest, the boldest, the one with the least to lose. He waits in ambush, takes the sickle from his mother, and when Ouranos comes down to lie with Gaia again, Kronos cuts off his father and throws the severed parts into the sea.',
      'Where the foam gathers around them, a goddess rises fully formed. Aphrodite steps onto the shore, and desire itself has a face now. The blood that falls on the earth instead becomes the Furies, who will spend eternity punishing exactly this kind of crime, and the Giants, who are still waiting for their turn in this story.',
      'Kronos frees his siblings and becomes king of the cosmos. He does not yet understand that he has just taught the universe how this works. Someone with more to gain than to lose will eventually do to him exactly what he did to his father.',
    ],
    pullQuote: 'He taught the universe how this works.',
  },
  {
    id: 'kronos-rhea',
    eyebrow: 'The warning',
    title: 'Kronos and Rhea',
    body: [
      'Kronos hears the same prophecy his father should have listened to. A child of his will overthrow him. His solution is not caution. It is worse than what Ouranos did. As each child is born to his sister and wife Rhea, Hestia, Demeter, Hera, Hades, Poseidon, Kronos swallows them whole, one at a time, the moment they arrive.',
      'Rhea watches this happen five times. When the sixth child is coming, she goes to Gaia and asks for a way out. She gives birth on Crete in secret, hides the infant in a cave, and hands Kronos a stone wrapped in swaddling cloth instead. He swallows it without looking closely enough to notice the difference. The baby he just failed to eat is named Zeus.',
    ],
    pullQuote: 'He swallowed a stone and did not notice.',
  },
  {
    id: 'titanomachy',
    eyebrow: 'The second succession',
    title: 'Zeus',
    moment: 'titanomachy',
    body: [
      'Zeus grows up on Crete, raised on goat\'s milk and secrecy. When he is ready, he comes back for his father with a trick of his own, a potion that makes Kronos vomit up every sibling he swallowed, fully grown, in reverse order. Zeus has five allies before he has fought a single battle.',
      'What follows is the Titanomachy, ten straight years of war between Zeus and his siblings against Kronos and most of the Titans. It stays a stalemate until Zeus frees the Cyclopes and the Hundred-Handers from Tartarus, where earlier generations had locked them away out of fear. In gratitude, the Cyclopes forge Zeus his thunderbolt. That is the weapon that ends it.',
      'Zeus wins. He locks the defeated Titans in Tartarus, with the Hundred-Handers standing guard so no one repeats history from the bottom up. And then he does the one thing neither his father nor his grandfather managed. He does not swallow his family or shove them into the dark. He divides the cosmos with his brothers and shares the rest with everyone who fought beside him. Zeus is not the strongest god this story has produced. He is the first one smart enough to break the loop instead of becoming it.',
    ],
    pullQuote: 'The first one smart enough to break the loop.',
  },
]

export const themeParagraph =
  'Notice what is actually driving three generations of cosmic warfare. It is never really about power in the abstract. Ouranos fears his children. Kronos fears his children. Every act of violence in this succession is a father trying to control what a mother made. Gaia and Rhea are the ones who act, who hand over the sickle, who smuggle out the stone. The male gods do the overthrowing. The female gods are the reason it was possible at all.'

export const musesNote =
  'Hesiod opens the actual Theogony by invoking the Muses, nine daughters Zeus fathers with Mnemosyne, memory herself, specifically so a mortal poet could get all of this right. That is not a throwaway detail. It means the official position of Greek religion is that this entire genealogy survives because memory and poetry decided to preserve it. Without the Muses, none of this gets written down at all.'

export const nearEastParagraph =
  "None of this happened in a vacuum. The Babylonian Enuma Elish has its own succession crisis, the primordial Tiamat and Apsu giving way to younger gods, ending with Marduk cutting Tiamat's body in half to build the sky and earth from the pieces. Closer still, the Hurrian and Hittite Kumarbi cycle has a sky god named Anu castrated by his son Kumarbi, who bites off his father's genitals outright. The Greeks were not writing in isolation. They were one voice in a much older, much wider conversation happening across the whole Near East about how the world got its current management."
