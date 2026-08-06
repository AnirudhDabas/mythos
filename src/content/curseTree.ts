export type CurseNode = {
  id: string
  name: string
  act: string
  detail: string
}

export type Lineage = {
  id: string
  label: string
  nodes: CurseNode[]
}

export const lineages: Lineage[] = [
  {
    id: 'thebes',
    label: 'House of Cadmus',
    nodes: [
      {
        id: 'cadmus',
        name: 'Cadmus',
        act: 'Founds Thebes on a killing',
        detail: 'Kills a sacred dragon and sows its teeth into the ground. Armed warriors grow from the soil and slaughter each other on sight.',
      },
      {
        id: 'laius',
        name: 'Laius',
        act: 'Assaults Chrysippus, is cursed for it',
        detail: 'Abducts Pelops\'s son. Pelops curses him to die at his own child\'s hands. Laius tries to have that child killed instead.',
      },
      {
        id: 'oedipus',
        name: 'Oedipus',
        act: 'Kills his father, marries his mother',
        detail: 'Survives the exposure, grows up elsewhere, and walks straight into the prophecy anyway without knowing any of the people involved.',
      },
      {
        id: 'brothers',
        name: 'Eteocles & Polyneices',
        act: 'Kill each other for the throne',
        detail: 'Brothers who agree to share power and then refuse to hand it back. The Seven Against Thebes ends with them killing each other in single combat.',
      },
      {
        id: 'antigone',
        name: 'Antigone',
        act: 'Buried alive for honoring her brother',
        detail: 'Defies Creon\'s order and buries Polyneices anyway, arguing some laws outrank a king\'s decree. Sealed in a tomb for it.',
      },
    ],
  },
  {
    id: 'atreus',
    label: 'House of Atreus',
    nodes: [
      {
        id: 'tantalus',
        name: 'Tantalus',
        act: 'Serves his son to the gods',
        detail: 'Tests the gods\' omniscience by cooking his own son Pelops and serving him at dinner. Sentenced to eternal hunger and thirst for it.',
      },
      {
        id: 'pelops',
        name: 'Pelops',
        act: 'Wins a bride by murder',
        detail: 'Restored to life, then wins a chariot race by sabotage and kills the man who helped him. Cursed with his dying breath.',
      },
      {
        id: 'atreus',
        name: 'Atreus',
        act: 'Feeds Thyestes his own sons',
        detail: 'Discovers his brother\'s affair with his wife and takes revenge by serving Thyestes his own children at a false reconciliation feast.',
      },
      {
        id: 'agamemnon',
        name: 'Agamemnon',
        act: 'Sacrifices his own daughter',
        detail: 'Kills Iphigenia on an altar to get favorable winds to Troy, lying to his wife about the reason she was brought there.',
      },
      {
        id: 'clytemnestra',
        name: 'Clytemnestra',
        act: 'Kills her husband in the bath',
        detail: 'Never forgives the death of her daughter. Murders Agamemnon the day he finally comes home from the war.',
      },
      {
        id: 'orestes',
        name: 'Orestes',
        act: 'Kills his own mother',
        detail: 'Caught between Apollo\'s order to avenge his father and the law against matricide. Chooses vengeance, then the Furies come for him.',
      },
      {
        id: 'trial',
        name: 'The Trial',
        act: 'Justice replaces the blood feud',
        detail: 'Athena convenes a jury to judge Orestes formally. He is acquitted, and a courtroom replaces the endless cycle of revenge killing for good.',
      },
    ],
  },
]
