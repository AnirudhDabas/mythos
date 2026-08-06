export const judgmentParagraphs = [
  'It starts at a wedding nobody wanted to ruin. Every god gets invited except Eris, discord herself, and she gets her revenge by tossing a golden apple into the party inscribed simply "to the fairest." Hera, Athena, and Aphrodite all claim it instantly, and Zeus, wisely, refuses to be the one who picks. He hands the job to a Trojan prince named Paris instead.',
  'All three goddesses bribe him. Hera offers power, rule over Europe and Asia. Athena offers wisdom and victory in every war. Aphrodite offers the most beautiful woman alive. Paris picks Aphrodite, and the most beautiful woman alive turns out to be Helen, who is already married to a Spartan king named Menelaus. That is the entire cause of the Trojan War, in one sentence: a beauty contest with the worst possible bribe accepted.',
]

export const wrathParagraphs = [
  'The Iliad does not open with the war. It opens nine years in, with a single word in the original Greek: rage. Specifically the rage of Achilles, the greatest fighter on the Greek side, after Agamemnon publicly humiliates him by seizing his war prize, a captive woman named Briseis, to replace one he was forced to give up. Achilles does not storm off the battlefield out of cowardice. He does it because honor is the only currency that means anything to a man who already knows he is going to die at Troy, and Agamemnon just spent it without asking.',
  'Achilles sits out the fighting entirely and lets the Greeks lose, badly, on purpose, so that Agamemnon will feel exactly how much he needs him. This is not a subplot. This is the actual plot of the Iliad. Not the whole ten year war, just this: one furious man\'s decision, and everyone who dies while he refuses to change his mind.',
]

export const patroclusParagraphs = [
  'What finally moves him is not Agamemnon\'s apology. It is his closest companion, Patroclus, begging to wear Achilles\'s armor into battle just to scare the Trojans back from the ships. Achilles agrees, on one condition: drive them back, then stop. Patroclus does not stop. He gets swept up in the momentum of the counterattack and Hector kills him at the walls of Troy, believing for a moment that he has just killed Achilles himself.',
  'Achilles receives the news and the poem does not soften it. He collapses in the ashes, and the sound he makes is described as loud enough that his mother, the sea goddess Thetis, hears it from the bottom of the ocean. Whatever Achilles was holding onto before this, honor, pride, the argument with Agamemnon, all of it stops mattering. What replaces it is worse: a grief that only wants one thing, and that thing is Hector.',
]

export const hectorParagraphs = [
  'Hector is, by every reasonable measure, the most sympathetic man in the entire poem. He fights not for glory but because Troy is his home and his father is too old to defend it himself. He knows the city will fall. He says so, out loud, to his wife Andromache, in one of the most quietly devastating scenes in ancient literature, and he goes out to fight anyway because someone has to.',
  'Achilles chases him three times around the walls of Troy before the gods let the fight actually happen, and it is not close. Achilles kills him, then ties his body to the back of a chariot and drags it in the dirt in front of the whole city, day after day, refusing every ritual that would let Hector\'s family grieve properly. It is the ugliest thing Achilles does in the entire poem, and the poem does not excuse it.',
]

export const priamParagraphs = [
  'Priam, Hector\'s father and the king of Troy, does something almost nobody else in this exhibition manages. He walks alone, at night, into the enemy camp, straight to the tent of the man who killed his son and has been desecrating the body for days, and kisses the hands that did it. He begs, not for revenge, just for his son back so he can be buried properly.',
  'Achilles looks at this old man kneeling in front of him and, for the first time in the entire poem, actually sees someone else\'s grief instead of only his own. He thinks of his own father, who will lose Achilles too, soon, to this same war. He gives Hector\'s body back. The Iliad, a poem that opens on rage, ends on two enemies crying together in the same tent. That is the whole argument of the epic in one scene.',
]

export const endgameParagraphs = [
  'The Trojan Horse and the fall of Troy happen after the Iliad actually ends, told in later sources: the Greeks pretend to sail home, leaving behind a massive wooden horse as a supposed offering, hollow and packed with soldiers. The Trojans drag it inside their own walls despite warnings from Cassandra, cursed to always tell the truth and never be believed, and Laocoon, who throws a spear at it and is killed by sea serpents for the trouble. That night the hidden Greeks climb out and open the gates.',
  'Achilles does not live to see it. He dies before Troy falls, shot in his one vulnerable heel, the single spot his mother missed when she dipped him in the river Styx as an infant trying to make him immortal. The arrow, in most versions, is guided by Apollo and fired by Paris, the same man whose judgment started all of this. The greatest warrior at Troy is killed by the least impressive one, guided by a god with a long memory.',
]

export const homerNote =
  'None of this survives because someone wrote it down first. It survives because it was performed, for centuries, by oral poets working in dactylic hexameter, a rhythm built from stock phrases and formulas, "swift footed Achilles," "the wine dark sea", that let a performer improvise an entire epic from memory without dropping the meter. Whether one poet named Homer composed it, or generations of performers built it together and one finally wrote it down, is still argued over today. In 1870, the amateur archaeologist Heinrich Schliemann, convinced the Iliad was describing a real place, started digging at a mound in modern Turkey called Hisarlik and found a genuine Bronze Age city underneath, burned, with walls, in roughly the right layer of history. Nobody can prove it is the actual Troy of the poem. But it means the poem was never pointing at nothing.'

export type Character = {
  name: string
  tag: string
  blurb: string
}

export const characters: Character[] = [
  { name: 'Achilles', tag: 'Greek, unmatched', blurb: 'Half divine, entirely mortal, and furious about it. Everything in this exhibition orbits his decision to trade a long life for a remembered one.' },
  { name: 'Hector', tag: 'Trojan, defender', blurb: 'Fights for home, not glory. Dies for it, and the poem never lets you forget the cost.' },
  { name: 'Patroclus', tag: 'Greek, closest friend', blurb: 'Achilles\'s companion, killed wearing Achilles\'s own armor. His death is the hinge the entire second half of the Iliad turns on.' },
  { name: 'Agamemnon', tag: 'Greek, commander', blurb: 'Leads the whole expedition and still cannot manage the one man he actually needs. Sacrifices his own daughter to get here in the first place.' },
  { name: 'Helen', tag: 'Spartan, then Trojan', blurb: 'Blamed for a war she did not start alone. Homer gives her more self awareness about her own myth than almost anyone else in it.' },
  { name: 'Priam', tag: 'Trojan, king', blurb: 'Loses nearly everything and still finds the dignity to beg for his son\'s body instead of his own revenge.' },
  { name: 'Odysseus', tag: 'Greek, strategist', blurb: 'The clever one. Gets the horse built, gets everyone else home eventually, gets his own epic next.' },
  { name: 'Paris', tag: 'Trojan, prince', blurb: 'Started this by picking Aphrodite\'s bribe. Ends it by putting an arrow in the one heel that mattered.' },
]
