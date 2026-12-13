import { useLayoutEffect, useRef, type PropsWithChildren } from 'react'
import { gsap } from 'gsap'
import type { GameScene } from '../../game/types'

export function SceneTransition({ scene, children }: PropsWithChildren<{ scene: GameScene }>) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    if (!ref.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => gsap.fromTo(ref.current, { autoAlpha: 0, y: 14, scale: 0.99 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: 'power3.out' }), ref)
    return () => ctx.revert()
  }, [scene])
  return <div ref={ref} className="transition-frame" key={scene}>{children}</div>
}
