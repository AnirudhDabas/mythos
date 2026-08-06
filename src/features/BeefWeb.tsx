import { useMemo, useState } from 'react'
import { SectionLabel } from '../components/SectionLabel'
import { nodes, edges, edgeLegend, type EdgeType } from '../content/beefWeb'

const typeColor: Record<EdgeType, string> = {
  family: '#7c8863',
  marriage: '#c9a54e',
  affair: '#9e3b2e',
  rivalry: '#e0c27a',
}

const typeDash: Record<EdgeType, string | undefined> = {
  family: undefined,
  marriage: undefined,
  affair: '4 3',
  rivalry: '1 3',
}

export function BeefWeb() {
  const [selected, setSelected] = useState<string | null>(null)

  const nodeById = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [])

  const connections = selected
    ? edges.filter((e) => e.from === selected || e.to === selected)
    : []

  return (
    <section id="beef-web" className="bg-ink px-6 py-28 text-bone xs:px-10 md:py-36">
      <div className="mx-auto max-w-3xl text-center">
        <SectionLabel eyebrow="Signature interactive" tone="dark" />
        <h2 className="mt-6 font-display text-4xl leading-[1.05] xs:text-5xl md:text-6xl">The Beef Web</h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-bone/60">
          The gods are a soap opera. Click a name and see who they married, fought, and could
          not stay away from.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {edgeLegend.map((l) => (
            <span key={l.type} className="label-carved flex items-center gap-2 text-bone/50">
              <span
                aria-hidden="true"
                className="h-px w-5"
                style={{
                  background: typeDash[l.type] ? 'transparent' : typeColor[l.type],
                  borderTop: typeDash[l.type] ? `2px dashed ${typeColor[l.type]}` : undefined,
                }}
              />
              {l.label}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto mt-16 grid max-w-5xl gap-10 lg:grid-cols-[3fr_2fr] lg:items-center">
        <div className="relative mx-auto aspect-square w-full max-w-2xl">
          <svg viewBox="0 0 100 100" className="h-full w-full overflow-visible">
            {edges.map((e, i) => {
              const a = nodeById[e.from]
              const b = nodeById[e.to]
              if (!a || !b) return null
              const isActive = selected && (e.from === selected || e.to === selected)
              const dimmed = selected && !isActive
              return (
                <line
                  key={i}
                  x1={a.x}
                  y1={a.y}
                  x2={b.x}
                  y2={b.y}
                  stroke={typeColor[e.type]}
                  strokeWidth={isActive ? 0.6 : 0.3}
                  strokeDasharray={typeDash[e.type]}
                  opacity={dimmed ? 0.08 : isActive ? 0.95 : 0.35}
                  style={{ transition: 'opacity 0.4s ease, stroke-width 0.4s ease' }}
                />
              )
            })}

            {nodes.map((n) => {
              const isSelected = n.id === selected
              const isConnected = connections.some((e) => e.from === n.id || e.to === n.id)
              const dimmed = selected && !isSelected && !isConnected
              const r = n.size === 'lg' ? 3.4 : n.size === 'sm' ? 2 : 2.7
              return (
                <g
                  key={n.id}
                  onClick={() => setSelected(n.id === selected ? null : n.id)}
                  className="cursor-pointer"
                  data-cursor-hover
                  style={{ opacity: dimmed ? 0.35 : 1, transition: 'opacity 0.4s ease' }}
                >
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={r}
                    fill={isSelected ? '#c9a54e' : '#0e1a24'}
                    stroke={isSelected ? '#e0c27a' : '#c9a54e'}
                    strokeWidth={0.4}
                  />
                  <text
                    x={n.x}
                    y={n.y - r - 1.6}
                    textAnchor="middle"
                    fontSize={n.size === 'sm' ? 2.6 : 3.2}
                    fill={isSelected ? '#e0c27a' : '#f4f1ea'}
                    fontFamily="var(--font-display)"
                  >
                    {n.name}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <div className="min-h-[16rem]">
          {selected ? (
            <div>
              <h3 className="font-display text-3xl text-gold-bright">{nodeById[selected]?.name}</h3>
              <ul className="mt-5 space-y-4">
                {connections.map((e, i) => {
                  const otherId = e.from === selected ? e.to : e.from
                  return (
                    <li key={i} className="border-l-2 pl-4" style={{ borderColor: typeColor[e.type] }}>
                      <p className="label-carved" style={{ color: typeColor[e.type] }}>
                        {nodeById[otherId]?.name}
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-bone/70">{e.label}</p>
                    </li>
                  )
                })}
              </ul>
            </div>
          ) : (
            <p className="text-sm text-bone/40">
              Click any name in the web to trace who they are tangled up with, and why.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
