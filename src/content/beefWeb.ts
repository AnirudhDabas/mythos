export type WebNode = {
  id: string
  name: string
  x: number
  y: number
  size?: 'lg' | 'md' | 'sm'
}

export type EdgeType = 'family' | 'marriage' | 'affair' | 'rivalry'

export type WebEdge = {
  from: string
  to: string
  type: EdgeType
  label: string
}

export const nodes: WebNode[] = [
  { id: 'zeus', name: 'Zeus', x: 50, y: 10, size: 'lg' },
  { id: 'hera', name: 'Hera', x: 30, y: 14, size: 'lg' },
  { id: 'poseidon', name: 'Poseidon', x: 10, y: 30, size: 'md' },
  { id: 'hades', name: 'Hades', x: 8, y: 62, size: 'md' },
  { id: 'demeter', name: 'Demeter', x: 18, y: 85, size: 'md' },
  { id: 'persephone', name: 'Persephone', x: 30, y: 68, size: 'sm' },
  { id: 'hestia', name: 'Hestia', x: 40, y: 95, size: 'sm' },
  { id: 'athena', name: 'Athena', x: 62, y: 92, size: 'md' },
  { id: 'apollo', name: 'Apollo', x: 82, y: 82, size: 'md' },
  { id: 'artemis', name: 'Artemis', x: 92, y: 58, size: 'md' },
  { id: 'aphrodite', name: 'Aphrodite', x: 88, y: 28, size: 'md' },
  { id: 'ares', name: 'Ares', x: 68, y: 10, size: 'md' },
  { id: 'hephaestus', name: 'Hephaestus', x: 72, y: 45, size: 'md' },
  { id: 'hermes', name: 'Hermes', x: 48, y: 55, size: 'md' },
  { id: 'dionysus', name: 'Dionysus', x: 30, y: 42, size: 'md' },
  { id: 'heracles', name: 'Heracles', x: 55, y: 78, size: 'sm' },
]

export const edges: WebEdge[] = [
  { from: 'zeus', to: 'hera', type: 'marriage', label: 'Married. She spends most of it finding out about the others.' },
  { from: 'zeus', to: 'poseidon', type: 'family', label: 'Brothers. Split the cosmos by lot after the Titanomachy.' },
  { from: 'zeus', to: 'hades', type: 'family', label: 'Brothers. Hades got the one kingdom nobody else wanted.' },
  { from: 'zeus', to: 'demeter', type: 'family', label: 'Siblings, and together the parents of Persephone.' },
  { from: 'zeus', to: 'hestia', type: 'family', label: 'Siblings. She never once caused him a problem.' },
  { from: 'zeus', to: 'athena', type: 'family', label: 'Father, though she was born from his skull, not his marriage.' },
  { from: 'zeus', to: 'apollo', type: 'affair', label: 'Father, with Leto, while Hera hunted them across the world.' },
  { from: 'zeus', to: 'artemis', type: 'affair', label: 'Father, with Leto, born as Apollo\'s twin.' },
  { from: 'zeus', to: 'ares', type: 'family', label: 'Father, with Hera this time, legitimately.' },
  { from: 'zeus', to: 'dionysus', type: 'affair', label: 'Father, with the mortal Semele, sewn into his own thigh to survive being born.' },
  { from: 'zeus', to: 'hermes', type: 'affair', label: 'Father, with the nymph Maia, and Hermes was inventive within the day.' },
  { from: 'zeus', to: 'persephone', type: 'family', label: 'Father, with Demeter, and gave Hades permission to take her.' },
  { from: 'zeus', to: 'heracles', type: 'affair', label: 'Father, with the mortal Alcmene, disguised as her own husband to do it.' },
  { from: 'hera', to: 'ares', type: 'family', label: 'Mother and son, her one uncomplicated child.' },
  { from: 'hera', to: 'hephaestus', type: 'family', label: 'Mother and son. Some versions say she made him alone, out of spite.' },
  { from: 'hephaestus', to: 'aphrodite', type: 'marriage', label: 'Married. It does not stop her.' },
  { from: 'aphrodite', to: 'ares', type: 'affair', label: 'Caught together under a net Hephaestus forged specifically to catch them.' },
  { from: 'ares', to: 'hephaestus', type: 'rivalry', label: 'The husband and the lover. Hephaestus wins with engineering, not violence.' },
  { from: 'athena', to: 'poseidon', type: 'rivalry', label: 'Competed for the naming rights to Athens. She won with an olive tree.' },
  { from: 'apollo', to: 'artemis', type: 'family', label: 'Twins, both terrifying in exactly the same specific ways.' },
  { from: 'hades', to: 'persephone', type: 'marriage', label: 'Married after he simply took her. She now rules the underworld beside him.' },
  { from: 'demeter', to: 'persephone', type: 'family', label: 'Mother and daughter. The whole reason winter exists.' },
]

export const edgeLegend: { type: EdgeType; label: string }[] = [
  { type: 'family', label: 'Family' },
  { type: 'marriage', label: 'Married' },
  { type: 'affair', label: 'Affair' },
  { type: 'rivalry', label: 'Rivalry' },
]
