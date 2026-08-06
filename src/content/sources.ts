export type Source = {
  name: string
  tag: string
  body: string
}

export const sources: Source[] = [
  {
    name: '"Homer"',
    tag: 'The Iliad, the Odyssey',
    body: 'Nobody actually knows if one person wrote these poems. Ancient tradition says a blind poet named Homer composed both around the 8th century BCE, but the text itself was built for oral performance, generations of poets improvising within a fixed formula, which means "Homer" might be a name attached after the fact to centuries of collective work. Whoever or whatever he was, these two poems are still the starting point for basically all of Western literature.',
  },
  {
    name: 'Hesiod',
    tag: 'Theogony, Works and Days',
    body: 'A working farmer, not a court poet, which shows in his writing. The Theogony is his attempt to organize the entire divine genealogy into one coherent system, gods in order, succession by succession. Works and Days is more personal, half farming advice, half a furious complaint to his own brother about fairness and hard work. He is the closest thing Greek myth has to a systematic textbook, written by a man who also had crops to worry about.',
  },
  {
    name: 'The Homeric Hymns',
    tag: '33 hymns, many authors',
    body: 'Not actually by Homer, despite the name, just written in the same epic style and eventually filed under his reputation. Each one is a short devotional poem to a specific god, and several of them, especially the hymn to Demeter, are the single best surviving source for a myth this exhibition depends on directly.',
  },
  {
    name: 'Aeschylus',
    tag: 'The cosmic one',
    body: 'The oldest of the three great tragedians, and the one most interested in the gods themselves, justice on a cosmic scale, and how a curse actually gets resolved. The Oresteia, his trilogy about the House of Atreus, ends with the invention of an actual court of law to replace endless blood vengeance. He is not writing about people so much as he is writing about how the universe learns to behave.',
  },
  {
    name: 'Sophocles',
    tag: 'The perfect structure one',
    body: 'Wrote Oedipus Rex, still held up as close to a flawless piece of dramatic engineering, every clue placed exactly where it needs to be for maximum damage by the final scene. Where Aeschylus asks cosmic questions, Sophocles is interested in character, in exactly how a fundamentally decent, competent man walks himself step by step into catastrophe through his own best qualities.',
  },
  {
    name: 'Euripides',
    tag: 'The uncomfortable one',
    body: 'The youngest of the three, and the one who refuses to let anyone leave the theater comfortable. His Medea and his Bacchae do not give the gods or the heroes the benefit of the doubt the way earlier tragedy sometimes does. He is interested in psychology, in trauma, in what it actually looks like from the inside when a person is pushed past what they can bear. Ancient audiences found him disturbing. Modern audiences tend to find him the most recognizable of the three.',
  },
  {
    name: 'Ovid',
    tag: 'Metamorphoses',
    body: 'A Roman poet writing centuries after the Greek originals, and the great remix artist of this entire tradition. The Metamorphoses strings together more than two hundred fifty myths, nearly every one involving a transformation, and tells them with a wit and psychological interest that later European art and literature draws on constantly, often more than the original Greek sources. When a painting shows Apollo chasing Daphne, it is usually Ovid\'s version being painted, not Hesiod\'s or Homer\'s.',
  },
  {
    name: 'Virgil',
    tag: 'The Aeneid',
    body: 'Commissioned, more or less, to give Rome its own founding epic to stand next to Homer\'s. The Aeneid follows Aeneas, a survivor of Troy, on his own journey to found the nation that will eventually become Rome. It is Homer\'s influence bent toward a specific political purpose: making Roman power look like the fulfillment of a destiny that started burning the night Troy fell.',
  },
  {
    name: 'Apollonius of Rhodes',
    tag: 'The Argonautica',
    body: 'Writes the definitive version of Jason and the Argonauts\' quest for the Golden Fleece, and gives real interior psychology to Medea, the sorceress who falls for Jason and helps him betray her own family for it, in a way earlier tellings never really bother with. Later poets, including Virgil, borrow her portrait of consuming, dangerous love directly.',
  },
  {
    name: 'Plato',
    tag: 'Philosophy in myth\'s clothing',
    body: 'Not a mythographer at all, technically, but he uses myth constantly as a philosophical tool, the Myth of Er, the allegory of the cave, when a pure logical argument will not land the same way a story does. His relationship to myth is complicated: he distrusts poets for lying about the gods, and then turns around and invents his own myths whenever he needs one to make an abstract idea feel true in the body, not just true on paper.',
  },
]
