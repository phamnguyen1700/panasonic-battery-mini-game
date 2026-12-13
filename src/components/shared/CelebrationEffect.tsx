import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'

export function CelebrationEffect() {
  const root = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.confetti-piece', root.current).forEach((piece, index) => {
        const fall = gsap.timeline({
          repeat: -1,
          repeatDelay: gsap.utils.random(0.05, 0.45),
          delay: (index % 12) * 0.11,
        })
        fall
          .set(piece, { y: -24, x: 0, rotation: 0, autoAlpha: 0 })
          .to(piece, { autoAlpha: 1, duration: 0.16 })
          .to(piece, {
            y: () => window.innerHeight + 32,
            x: gsap.utils.random(-100, 100),
            rotation: gsap.utils.random(-360, 360),
            duration: gsap.utils.random(2.4, 3.8),
            ease: 'none',
          })
          .to(piece, { autoAlpha: 0, duration: 0.18 })
      })
    }, root)
    return () => ctx.revert()
  }, [])
  return <div className="celebration-effect" ref={root} aria-hidden="true">{Array.from({ length: 42 }, (_, i) => <i key={i} className="confetti-piece" style={{ left: `${(i * 37) % 100}%` }}/>)}</div>
}
