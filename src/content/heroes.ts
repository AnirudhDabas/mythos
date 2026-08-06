export type HeroEntry = {
  id: string
  name: string
  tag: string
  body: string[]
}

export const heroes: HeroEntry[] = [
  {
    id: 'perseus',
    name: 'Perseus',
    tag: 'Slayer of Medusa',
    body: [
      'Sent to bring back the head of Medusa, a task handed to him specifically because everyone assumes it is a death sentence. He gets help nobody else in this exhibition gets stacked all at once: winged sandals from Hermes, a cap of invisibility from Hades, a polished shield from Athena, and directions from nymphs who know exactly where Medusa sleeps.',
      'The trick is the shield. Medusa\'s gaze turns anyone who looks at her directly to stone, so Perseus watches her only as a reflection, walks in backward, and takes her head without ever meeting her eyes. On the way home he finds Andromeda chained to a rock as a sacrifice to a sea monster, and saves her the same way he solved everything else in this story: quickly, cleverly, and without hesitating once he has the tools for it.',
    ],
  },
  {
    id: 'bellerophon',
    name: 'Bellerophon',
    tag: 'Rider of Pegasus',
    body: [
      'Tames the winged horse Pegasus with a golden bridle gifted by Athena, and rides him into the kind of impossible fight nobody expects to survive: the Chimaera, a fire breathing monster stitched together from a lion, a goat, and a serpent all at once. He kills it from the air, safely out of reach of the fire, which is the only reason the fight is winnable at all.',
      'It should have been the high point of his life. Instead it convinces him he belongs with the gods themselves, and he flies Pegasus straight at Olympus to prove it. Zeus sends a single gadfly to sting Pegasus mid-flight. The horse bucks, Bellerophon falls back to earth, and he lives out the rest of his life crippled, blind, and alone, a walking lesson in exactly how far confidence can carry you before it doesn\'t.',
    ],
  },
  {
    id: 'theseus',
    name: 'Theseus',
    tag: 'Slayer of the Minotaur',
    body: [
      'Walks to Athens by the dangerous overland road specifically to prove himself, and clears six separate monsters and bandits off it along the way, including Procrustes, who forces travelers onto an iron bed and either stretches or amputates them to make them fit it exactly. By the time Theseus reaches Athens he has already built the reputation the rest of the story runs on.',
      'Crete demands a tribute of Athenian youths every few years to feed the Minotaur, a bull headed monster locked in a labyrinth so complex nobody who enters ever finds their way back out. Theseus volunteers, and Ariadne, the Cretan princess, falls for him fast enough to hand him a ball of thread to unspool behind him through the maze. He kills the Minotaur and follows the thread straight back out.',
      'Then he abandons her on the island of Naxos while she sleeps and sails home without her. The sources disagree on why, a god\'s command in some versions, plain cowardice in others, but no version makes it look good. Even the hero who solves every labyrinth in this exhibition leaves at least one thread he never bothers to follow all the way through.',
    ],
  },
]

export type Labour = {
  n: number
  name: string
  body: string
}

export const labours: Labour[] = [
  { n: 1, name: 'The Nemean Lion', body: 'Its hide cannot be pierced by any weapon. Heracles strangles it bare handed instead, then skins it with its own claws and wears the pelt as armor for the rest of his life.' },
  { n: 2, name: 'The Lernaean Hydra', body: 'A serpent that grows two heads for every one that gets cut off. Heracles has his nephew cauterize each stump with fire the instant a head falls, so nothing has time to regrow.' },
  { n: 3, name: 'The Ceryneian Hind', body: 'Not a monster, just impossibly fast and sacred to Artemis. Heracles chases it for a full year before finally catching it without seriously injuring it, the rare labour that rewards patience over force.' },
  { n: 4, name: 'The Erymanthian Boar', body: 'Driven out of hiding by shouting, chased into deep snow where it can barely move, and hauled back alive, exactly as ordered, slung over his shoulders like luggage.' },
  { n: 5, name: 'The Augean Stables', body: 'Thousands of cattle, decades of filth, one single day to clean it all. Heracles reroutes two entire rivers through the stables and lets the current do in an afternoon what would have taken a hundred men a lifetime.' },
  { n: 6, name: 'The Stymphalian Birds', body: 'Man eating birds with bronze beaks nesting in an impenetrable marsh. Athena gives him bronze castanets to startle them into flight, and he shoots them out of the sky as they scatter.' },
  { n: 7, name: 'The Cretan Bull', body: 'A rampaging bull terrorizing Crete, father of the Minotaur waiting later in this exhibition. Heracles wrestles it into submission and carries it home across the sea on foot.' },
  { n: 8, name: 'The Mares of Diomedes', body: 'Man eating horses belonging to a king who feeds them his own guests. Heracles feeds Diomedes to his own animals instead, and the horses, finally fed, calm down completely.' },
  { n: 9, name: "The Girdle of Hippolyta", body: 'The Amazon queen offers to simply give him the belt he was sent for. Hera spreads a rumor that he is attacking, a fight breaks out from the misunderstanding, and Heracles kills her anyway before he even realizes there was never a reason to.' },
  { n: 10, name: 'The Cattle of Geryon', body: 'Guarded by a three bodied giant on a distant island. Heracles kills Geryon, his herdsman, and his two headed guard dog, then drives the entire herd home across two continents.' },
  { n: 11, name: 'The Apples of the Hesperides', body: 'Golden apples guarded by nymphs and a hundred headed dragon. Heracles tricks Atlas into fetching them by briefly holding up the sky himself, then tricks Atlas right back into taking the sky again before he can wander off with the apples.' },
  { n: 12, name: 'Cerberus', body: 'The final and worst task: walk into the underworld and drag the three headed guard dog out alive. Heracles overpowers him bare handed, hauls him to the surface to prove it happened, then returns him exactly as he found him.' },
]

export const apotheosisParagraph =
  'The labours are not even the end of his story, just the most famous part. Heracles dies later, poisoned by a robe soaked in what he is told is a love potion and is actually the blood of a centaur he killed years earlier, still finding ways to hurt him from the grave. In agony beyond anything a mortal body can hold, he builds his own funeral pyre and climbs onto it alive rather than wait the poison out. As the fire takes him, Zeus finally claims him outright: he burns away everything mortal in Heracles and lifts what is left up to Olympus, where he marries Hebe, goddess of youth, and spends forever as the one hero who worked his way all the way into godhood, one impossible task at a time.'

export const heroesIntro =
  'Heroes are not clean. Every name in this room did something remarkable and something ugly, often in the same afternoon. That mess is the point. Nobody who actually deserves a statue gets to be simple.'
