export const heroLine = 'One choice, the whole time.'

export const heroParagraph =
  'Live long and die a nobody, or burn out at Troy and be remembered forever. His mother tells him outright which fates are on the table, before the war even starts. He picks forever. The entire Iliad is one furious man living inside that decision, and it might be the best thing anyone ever wrote about being alive and knowing exactly when you are going to die.'

export type ChoiceOption = {
  id: 'quiet' | 'blazing'
  label: string
  body: string
}

export const choiceOptions: ChoiceOption[] = [
  {
    id: 'quiet',
    label: 'The long, quiet life',
    body: 'Go home. Grow old on Phthia, rule your father\'s land, watch your own children grow up. No epic gets written about you. In a hundred years, nobody outside your own family remembers your name.',
  },
  {
    id: 'blazing',
    label: 'The short, blazing glory',
    body: 'Stay at Troy. Die young, probably before thirty, definitely before this war ends. Your name gets sung by poets for the next three thousand years and counting. Nobody who ever hears it forgets it.',
  },
]

export const revealQuiet =
  'That is not the choice Achilles made, and the poem does not pretend otherwise. He knew this option was sitting right there the entire time. A ship home, waiting. He looked at a long forgettable life and could not make himself want it. That refusal is the whole tragedy, and the whole point.'

export const revealBlazing =
  'This is the one he picked, and the Iliad is what that decision costs. Not a clean, easy glory. A war that takes his best friend first, a body he drags through the dirt in grief he cannot control, and an early death he walks toward with his eyes open the entire time. He got forever. He also got every single thing forever actually costs.'
