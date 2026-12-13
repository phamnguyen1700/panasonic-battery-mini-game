import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { BatteryCarousel } from './BatteryCarousel'
import { GameTitle } from './GameTitle'
import { Mascot } from './Mascot'
import { StartButton } from './StartButton'
import type { BatteryProduct } from '../../../game/types'
import type { BatteryCarouselConfig } from '../hooks/useBatteryCarousel'

type Assets = { mascot: string; background: string }
type WelcomeStageProps = {
  products: BatteryProduct[]
  assets: Assets
  carouselConfig: BatteryCarouselConfig
  onStart: () => void
}

export function WelcomeStage({ products, assets, carouselConfig, onStart }: WelcomeStageProps) {
  const root = useRef<HTMLElement>(null)
  const [locked, setLocked] = useState(false)
  const stopCarouselRef = useRef<(() => void) | null>(null)

  useLayoutEffect(() => {
    if (!root.current) return

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } })
      intro
        .from('.welcome-title', { y: -26, autoAlpha: 0, duration: 0.65 })
        .from('.mascot-wrap', { x: -48, autoAlpha: 0, rotate: -8, duration: 0.8 }, '-=0.34')
        .from('.start-button', { y: 14, autoAlpha: 0, duration: 0.4 }, '-=0.3')
      gsap.to('.mascot-wrap', { y: -7, duration: 2.2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
    }, root)

    return () => context.revert()
  }, [])

  const start = () => {
    if (locked) return
    setLocked(true)
    stopCarouselRef.current?.()
    gsap.to(root.current, { scale: 1.025, autoAlpha: 0, duration: 0.35, onComplete: onStart })
  }

  return (
    <section ref={root} className="welcome-stage" style={{ backgroundImage: `url(${assets.background})` }}>
      <GameTitle />
      <div className="showcase-area">
        <Mascot src={assets.mascot} />
        <BatteryCarousel
          products={products}
          config={carouselConfig}
          onStopRef={stopCarouselRef}
        />
      </div>
      <StartButton onClick={start} disabled={locked} />
      <div className="welcome-footnote">Chạm để bắt đầu cuộc phiêu lưu</div>
    </section>
  )
}
