export type Olympian = {
  id: string
  name: string
  roman: string
  epithet: string
  domain: string
  symbols: string[]
  myth: string[]
}

export const zeus: Olympian = {
  id: 'zeus',
  name: 'Zeus',
  roman: 'Jupiter',
  epithet: 'King of the gods',
  domain: 'Sky, thunder, law, kingship',
  symbols: ['Thunderbolt', 'Eagle', 'Oak'],
  myth: [
    'Runs the sky, throws the lightning, cannot be normal about a single woman he meets. Half the bloodlines in Greek myth exist because Zeus could not sit still. He arrives as a swan, a bull, a shower of gold, whatever gets past a locked door or a suspicious husband, and Hera spends most of her marriage finding out after the fact.',
    'He earned the throne, that part is real. He broke a succession pattern that had already eaten two generations of gods. But he also spends the rest of mythology being the reason half the roster exists and the reason Hera has a temper for it. Powerful, petty, and the cause of most of these stories in the first place.',
  ],
}

export const olympians: Olympian[] = [
  {
    id: 'hera',
    name: 'Hera',
    roman: 'Juno',
    epithet: 'Queen of the gods',
    domain: 'Marriage, women, family',
    symbols: ['Peacock', 'Cow', 'Diadem'],
    myth: [
      'Goddess of marriage, married to the least faithful god in the pantheon. Every myth about Hera being cruel to one of Zeus\'s lovers or their children, Io, Semele, Heracles, is a myth that skips the first half of the sentence. Her fury is not random. It is the only power she has over a husband the entire cosmos lets get away with everything.',
      'She raises Heracles\'s hardest labors, sends him mad, chases Io across the world as a cow. Read it as pettiness if you want. Read it as the one woman in the story who refuses to just accept the arrangement, and it looks a lot more like the only rational response available to her.',
    ],
  },
  {
    id: 'poseidon',
    name: 'Poseidon',
    roman: 'Neptune',
    epithet: 'Lord of the sea',
    domain: 'The sea, earthquakes, horses',
    symbols: ['Trident', 'Horse', 'Dolphin'],
    myth: [
      'Got the sea when the three brothers drew lots for the universe after the Titanomachy. Zeus got sky, Hades got the dead, Poseidon got every ocean and, as a bonus nobody asked for, earthquakes, which the Greeks called the earth shaker\'s doing whenever the ground moved.',
      'He wanted Athens too. He and Athena both offered the city a gift to win its loyalty. Poseidon struck the ground and produced a spring, except the water came out salty and useless. Athena planted an olive tree, food, oil, wood, all in one gift. The city picked Athena and kept her name. Poseidon did not take the loss gracefully, and half his other myths are variations on that same theme.',
    ],
  },
  {
    id: 'demeter',
    name: 'Demeter',
    roman: 'Ceres',
    epithet: 'Goddess of the harvest',
    domain: 'Grain, agriculture, the seasons',
    symbols: ['Wheat sheaf', 'Torch', 'Cornucopia'],
    myth: [
      'Hades wants her daughter Persephone and just takes her, straight down into the earth, with Zeus\'s quiet permission that nobody bothered telling Demeter about. She searches the whole world with a torch and finds nothing, and while she searches, she stops doing her actual job. Nothing grows. People start starving. Even the gods notice when the crops fail.',
      'Zeus finally intervenes, but Persephone has eaten six pomegranate seeds in the underworld, and eating the food of the dead is a binding contract down there. The compromise: six months with Hades, six months back with her mother. Winter is Demeter grieving. Spring is Demeter getting her daughter back. The Eleusinian Mysteries, one of the most secret and most attended religious rites in the ancient world, were built around this exact story, promising initiates a better fate after death the way Persephone gets a second act every single year.',
    ],
  },
  {
    id: 'athena',
    name: 'Athena',
    roman: 'Minerva',
    epithet: 'Goddess of wisdom and war',
    domain: 'Wisdom, strategy, crafts',
    symbols: ['Owl', 'Aegis', 'Olive tree'],
    myth: [
      'Zeus swallows her mother, Metis, whole after a prophecy warns him a child of hers could overthrow him, the same fear that has been driving this entire family since Ouranos. It does not work the way he plans. Athena grows inside his skull instead, and when the headache gets bad enough, Hephaestus splits it open with an axe and she steps out fully grown, fully armed, already a goddess of strategy rather than blind rage.',
      'She never loses a fight she plans for. She beats Poseidon for the naming rights to Athens with an olive tree. She weaves better than the mortal Arachne and, depending which version you read, either turns her into a spider out of pity or out of spite for a girl too proud to lose gracefully. Strategy over strength, every time, which is exactly the point of her.',
    ],
  },
  {
    id: 'apollo',
    name: 'Apollo',
    roman: 'Apollo',
    epithet: 'God of light, music, prophecy',
    domain: 'The sun, music, prophecy, healing',
    symbols: ['Lyre', 'Laurel', 'Bow'],
    myth: [
      'Leto could not find anywhere willing to host her, every place terrified of Hera\'s temper, until one floating island named Delos finally said yes. Apollo grows up fast off that shaky start. He claims Delphi almost immediately, killing the serpent Python that guarded it and setting up the oracle that Greek and Roman leaders would keep consulting for the next thousand years.',
      'He is also, constantly, a cautionary tale about wanting things. He chases the nymph Daphne so relentlessly that she begs her river god father to save her, and he turns her into a laurel tree mid-sprint, close enough that Apollo still wears laurel leaves in her memory, having lost her permanently to his own persistence. He challenges the satyr Marsyas to a music contest, wins, and flays him alive for daring to compete. Beautiful and vicious are not opposites for Apollo. They are the same setting.',
    ],
  },
  {
    id: 'artemis',
    name: 'Artemis',
    roman: 'Diana',
    epithet: 'Goddess of the hunt',
    domain: 'The hunt, the moon, wild things',
    symbols: ['Bow', 'Deer', 'Crescent moon'],
    myth: [
      'Apollo\'s twin, and just as dangerous to be near. The hunter Actaeon stumbles on her bathing in the woods, sees what he was never meant to see, and Artemis turns him into a stag on the spot. His own hunting dogs, who do not recognize him anymore, tear him apart. He dies to the exact skill set he was proud of.',
      'Callisto, one of Artemis\'s own sworn attendants, gets pursued and impregnated by Zeus in a lie built specifically to get past her. Artemis, furious at the broken vow whether or not Callisto had any real choice in it, casts her out. Hera turns her into a bear soon after. Artemis protects fiercely and punishes without much interest in whose fault anything actually was. Purity and mercy are not the same virtue for her, and she has never pretended otherwise.',
    ],
  },
  {
    id: 'aphrodite',
    name: 'Aphrodite',
    roman: 'Venus',
    epithet: 'Goddess of love and desire',
    domain: 'Love, beauty, desire',
    symbols: ['Dove', 'Myrtle', 'Shell'],
    myth: [
      'Born from sea foam where Ouranos\'s severed parts hit the water, which means she is technically older than most of the Olympians and outranks half of them by sheer seniority. She takes lovers on her own schedule regardless of her marriage to Hephaestus: the mortal Anchises, with whom she has Aeneas, the future ancestor of Rome; the beautiful Adonis, whose death she mourns so completely that his memory gets its own dying-and-returning cult.',
      'She also enables Pygmalion, a sculptor who falls in love with a statue he carved because he had given up on real women, by simply bringing the statue to life. And her son Eros gets his own full love story: he falls for the mortal Psyche, loses her through a broken promise, and Psyche wins him back only after surviving a set of trials Aphrodite designs specifically to break her. Love, in this family, is never just a feeling. It is always also a test.',
    ],
  },
  {
    id: 'ares',
    name: 'Ares',
    roman: 'Mars',
    epithet: 'God of war',
    domain: 'War, bloodlust, violence',
    symbols: ['Spear', 'Helmet', 'Vulture'],
    myth: [
      'Nobody likes Ares, including his own father. Zeus tells him outright in the Iliad that he is the most hateful god on Olympus, all appetite for violence and no strategy behind it, the opposite of Athena in every way that matters. Even the Greeks who worshipped him mostly did it out of fear rather than love.',
      'His most famous moment is genuinely humiliating. He and Aphrodite, married to Hephaestus, carry on an affair they think is secret. Hephaestus is not fooled. He forges a net so fine it is invisible and rigs it over their bed, catching the two of them mid affair and inviting every other god to come laugh at the sight. Ares slinks off in disgrace. It is the one Ares story everyone actually remembers, and it is not about war at all.',
    ],
  },
  {
    id: 'hephaestus',
    name: 'Hephaestus',
    roman: 'Vulcan',
    epithet: 'God of the forge',
    domain: 'Fire, metalwork, craft',
    symbols: ['Hammer', 'Anvil', 'Fire'],
    myth: [
      'One or both of his parents could not stand looking at him, disabled from birth in a family that worships physical perfection. Some versions say Hera throws him off Olympus herself the moment she sees him. He survives the fall, gets raised by sea nymphs, and grows up into the single most skilled craftsman the gods have, better with his hands than any god who has full use of both legs.',
      'He builds Zeus\'s thunderbolt, Hermes\'s winged sandals, Achilles\'s armor later in this exhibition, automatons of gold that walk and think to help him work. When Aphrodite, his own wife, cheats on him with Ares, he does not rage. He engineers. That net over the bed is not brute strength solving a problem. It is precision, the one advantage Olympus can never take away from him.',
    ],
  },
  {
    id: 'hermes',
    name: 'Hermes',
    roman: 'Mercury',
    epithet: 'Messenger of the gods',
    domain: 'Travel, trade, thieves, the dead',
    symbols: ['Winged sandals', 'Caduceus', 'Lyre'],
    myth: [
      'Barely a day old and already the most productive god on Olympus. He crawls out of his cradle, finds a tortoise, guts the shell, strings it with cow gut, and invents the lyre before lunch. Then he sneaks out and steals Apollo\'s sacred cattle, walking them backward so the hoofprints point the wrong direction, and hides the evidence so well that Apollo cannot prove a thing.',
      'Caught eventually anyway, baby Hermes talks his way out of real punishment and gives Apollo the lyre as a peace offering, which Apollo loves so much he forgives the theft on the spot. From then on Hermes is the gods\' messenger, the patron of travelers and merchants and thieves alike, and the one god trusted to guide the newly dead down to the underworld and back out again when the story requires it. Fast, clever, impossible to fully pin down.',
    ],
  },
  {
    id: 'dionysus',
    name: 'Dionysus',
    roman: 'Bacchus',
    epithet: 'God of wine and ecstasy',
    domain: 'Wine, festivity, madness, theater',
    symbols: ['Thyrsus', 'Grapevine', 'Panther'],
    myth: [
      'The only Olympian with a mortal mother, which nearly costs him his existence before he is even born. Hera, jealous as always, tricks Semele into demanding Zeus reveal his true divine form. He warns her, she insists, and his full godhood incinerates her instantly. Zeus saves the unborn Dionysus by sewing him into his own thigh until he is ready to be born a second time.',
      'He grows up to be the god of wine, ritual madness, and theater itself, and he does not tolerate being dismissed. A crew of pirates try to kidnap him for ransom and he turns their ship into a jungle of vines and himself into a lion, driving the crew mad enough to leap overboard, where he turns them into dolphins instead of letting them drown. In Thebes, King Pentheus refuses to recognize his divinity and bans his worship. Dionysus lures him into the woods to spy on his own mother\'s ecstatic rites, and she, in a god sent frenzy, tears her own son apart with her bare hands, mistaking him for a lion. Dionysus does not do subtle warnings twice.',
    ],
  },
  {
    id: 'hestia',
    name: 'Hestia',
    roman: 'Vesta',
    epithet: 'Goddess of the hearth',
    domain: 'Home, hearth, family',
    symbols: ['Hearth fire', 'Kettle', 'Veil'],
    myth: [
      'Hestia has almost no myths, and that is the entire point of her. Both Poseidon and Apollo courted her. She swore off marriage permanently instead and asked Zeus to let her stay a virgin goddess forever, tending the hearth fire at the center of Olympus and every Greek home built after it. Zeus granted it, and gave her the first portion of every sacrifice as thanks for never once causing him a problem.',
      'She is present at every meal and every household and starts exactly zero of the wars, affairs, and grudges everyone else on this mountain is famous for. Some traditions even have her quietly give up her Olympian seat to Dionysus when he arrives, without protest, without a scene. In a family built entirely out of appetite and consequence, Hestia is the one god who simply declined to participate, and Greek households loved her for it.',
    ],
  },
]

export const hadesNote =
  'Hades is Zeus and Poseidon\'s brother by blood, which technically makes him Olympian. He does not get a seat on the mountain and never asked for one. He rules the dead, stays in his own kingdom, and shows up so rarely on Olympus that this exhibition gives him his own room entirely. Find him in the Underworld, where he actually lives.'

export const seatNote =
  'Twelve seats, thirteen family members listed here. Ancient sources cannot even agree on the roster: some drop Hestia for Dionysus once he arrives on Olympus, some keep her and leave Dionysus off entirely. Rather than pick a side in a fight the Greeks themselves never settled, this gallery just keeps everyone in the room.'
