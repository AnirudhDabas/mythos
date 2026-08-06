export type Category = {
  name: string
  definition: string
  example: string
}

export type Lens = {
  name: string
  thinkers: string
  body: string
}

export const openingParagraphs = [
  'Mythos just means story. In Greek it sits across from logos, the word for a reasoned argument. A mythos does not argue a point. It shows you something happening and trusts you to feel why it matters. Zeus does not have a thesis. Zeus has a thunderbolt and a track record.',
  'These particular stories are close to three thousand years old and they have never once gone out of print. Not because some committee decided they were culturally important, but because they keep being useful. They explain why the world hurts the way it does. They give you language for the parts of being alive that do not have a clean vocabulary otherwise.',
]

export const categories: Category[] = [
  {
    name: 'Myth proper',
    definition:
      'Stories about the gods and the order of the cosmos. Why the sky is separate from the earth, why the seasons change, who is actually in charge up there.',
    example: 'The Theogony. Zeus becoming king of the gods.',
  },
  {
    name: 'Saga',
    definition:
      'Stories about heroes and kings, wars and journeys that might have a real event somewhere underneath a few hundred years of campfire embellishment.',
    example: 'The Trojan War. The House of Atreus.',
  },
  {
    name: 'Folktale',
    definition:
      'The smallest drawer. Ordinary people, no fixed names, no fixed place, doing the kind of thing wolves and stepmothers and clever youngest sons always do.',
    example: 'The bones of Cinderella, not the myths in this exhibition.',
  },
]

export const survivalParagraph =
  'Every superhero movie is a myth with a marketing budget. Percy Jackson is a myth with a school uniform. Half of pop psychology is Greek myth wearing a lab coat: narcissism, an Oedipus complex, a Cassandra nobody believes, a task so pointless it gets called Sisyphean before you even know who Sisyphus was. You already speak this language. This is just where you learned it.'

export const lenses: Lens[] = [
  {
    name: 'Etiology',
    thinkers: 'origin stories',
    body: 'Etiology asks one question. Why is it like this. Why do we die, why does the earth shake, why is there evil at all. An etiological myth is an origin story for something that needed one before science showed up and took the job. Persephone spending half the year underground is not really about Persephone. It is about why the leaves fall.',
  },
  {
    name: 'Allegory & symbolism',
    thinkers: 'Max Müller',
    body: 'The philologist Max Müller decided almost every myth was secretly a solar allegory, gods and monsters standing in for the sun crossing the sky. Apollo\'s chariot, the sun. Zeus\'s lightning, the sky doing what skies do. The specific theory aged badly and got quietly retired, but the bigger idea survived it: myths can carry a second meaning under the literal one, and finding it is half the fun.',
  },
  {
    name: 'Psychology',
    thinkers: 'Freud, Jung',
    body: 'Freud took one Theban king\'s worst possible day and built a permanent feature of the human mind out of it, the Oedipus complex, a child competing with the same sex parent for the other parent\'s love. Jung thought bigger. He believed myths surface from something shared by every human brain, a collective unconscious speaking in symbols he called archetypes. Neither theory needs to be fully true for the point to land: these stories are doing something to your head that a shopping list never will.',
  },
  {
    name: 'Myth & society',
    thinkers: 'Frazer, Malinowski',
    body: 'James Frazer spent The Golden Bough tracking one figure across a dozen cultures, the god who dies and returns, tied to the harvest, tied to Dionysus and Adonis. Bronisław Malinowski had a blunter theory: myth is not mainly there to explain the world, it is there to hold a society together, a charter for why the chief is chief and the ritual happens on this day and not another. Myth, in his reading, is the terms and conditions nobody reads but everybody lives inside.',
  },
  {
    name: 'Structuralism',
    thinkers: 'Lévi-Strauss, Propp',
    body: 'Claude Lévi-Strauss thought every myth is quietly built around opposites, raw and cooked, nature and culture, life and death, and that the story\'s real work is managing the tension between them. Vladimir Propp took a more mechanical pass at Russian folktales and found the same handful of moves repeating in the same order every time: a hero leaves home, a hero is tested, a hero receives a gift that matters later. Between the two of them, myth stopped looking like a pile of unrelated stories and started looking like a grammar.',
  },
  {
    name: 'Ritual',
    thinkers: 'Walter Burkert',
    body: 'Burkert argued that a lot of myth grew out of ritual rather than the other way around. The story got attached to a sacrifice or a festival that was already old and needed an explanation retrofitted onto it. On this reading myth is less a blueprint handed down from religion and more a caption written under a photograph nobody remembers taking.',
  },
  {
    name: 'Feminist rereadings',
    thinkers: 'who got left out',
    body: 'Nearly every version of these stories that survived was copied and canonized by men, across a very long stretch of history. Feminist classicists go back and ask the question the ancient sources mostly skipped: what does this look like from Medusa\'s side, from Clytemnestra\'s side, from the side of every woman a myth calls monstrous for surviving something monstrous. It is not a rewrite. It is just finally reading the rest of the page.',
  },
]
