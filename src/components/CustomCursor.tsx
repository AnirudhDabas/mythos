import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion'

const TRAIL_LENGTH = 6

/**
 * A small glowing gold point with a fading constellation tail behind it.
 * Grows into a soft ring over interactive elements. Never renders on touch,
 * since there is no cursor to chase there.
 */
export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const trailRefs = useRef<(HTMLDivElement | null)[]>([])
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canHover) return

    document.body.classList.add('cursor-none-fine')

    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 }
    const trail = Array.from({ length: TRAIL_LENGTH }, () => ({ x: pos.x, y: pos.y }))

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX
      pos.y = e.clientY
    }
    window.addEventListener('pointermove', onMove)

    const onOver = (e: PointerEvent) => {
      const target = e.target as HTMLElement
      const interactive = target.closest('a, button, [data-cursor-hover], input, textarea')
      dotRef.current?.classList.toggle('mythos-cursor-hover', Boolean(interactive))
    }
    window.addEventListener('pointerover', onOver)

    let raf = 0
    const render = () => {
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%)`
      }
      let leadX = pos.x
      let leadY = pos.y
      trail.forEach((p, i) => {
        const ease = reduced ? 1 : 0.32
        p.x += (leadX - p.x) * ease
        p.y += (leadY - p.y) * ease
        const el = trailRefs.current[i]
        if (el) {
          el.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`
          el.style.opacity = String(0.5 - i * (0.5 / TRAIL_LENGTH))
        }
        leadX = p.x
        leadY = p.y
      })
      raf = requestAnimationFrame(render)
    }
    raf = requestAnimationFrame(render)

    return () => {
      document.body.classList.remove('cursor-none-fine')
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] hidden hover-fine:block" aria-hidden="true">
      {Array.from({ length: TRAIL_LENGTH }).map((_, i) => (
        <div
          key={i}
          ref={(el) => {
            trailRefs.current[i] = el
          }}
          className="fixed top-0 left-0 rounded-full bg-gold-bright"
          style={{ width: 4 - i * 0.4, height: 4 - i * 0.4, willChange: 'transform' }}
        />
      ))}
      <div
        ref={dotRef}
        className="mythos-cursor-dot fixed top-0 left-0 h-2 w-2 rounded-full bg-gold shadow-[0_0_12px_2px_rgba(201,165,78,0.65)] transition-[width,height,box-shadow] duration-300 ease-out"
        style={{ willChange: 'transform' }}
      />
    </div>
  )
}
