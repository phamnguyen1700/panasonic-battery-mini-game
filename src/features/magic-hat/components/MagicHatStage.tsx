import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { AssetImage } from '../../../components/shared/AssetImage'
import { GuidedMascot } from '../../../components/shared/GuidedMascot'
import { chooseRandomBattery } from '../../../game/engine'
import { BATTERY_TOPICS } from '../../../game/batteryTopics'
import type { BatteryId, BatteryProduct } from '../../../game/types'
import { LottieWand } from './LottieWand'

type HatAssets = { background: string; hat: string; shadow: string; particle: string; spark: string }
const timing = { wandLead: 0.65, anticipation: 0.2, bounce: 0.8, emerge: 0.8, hold: 0.7 }
export function MagicHatStage({ assets, battery, onSelectBattery, onRevealComplete }: { assets: HatAssets; battery: BatteryProduct | null; onSelectBattery: (id: BatteryId) => void; onRevealComplete: () => void }) {
  const stage = useRef<HTMLDivElement>(null)
  const timeline = useRef<gsap.core.Timeline | null>(null)
  const [busy, setBusy] = useState(false)
  const [revealed, setRevealed] = useState(false)
  useLayoutEffect(() => {
    if (busy || !stage.current) return
    const ctx = gsap.context(() => {
      gsap.to('.hat-assembly', { y: -10, rotate: 1.2, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.hat-shadow', { scaleX: 1.08, opacity: 0.26, duration: 2, repeat: -1, yoyo: true, ease: 'sine.inOut' })
      gsap.to('.magic-particle', { y: -24, x: 'random(-12, 12)', opacity: 0.2, duration: 'random(1.2, 2.4)', repeat: -1, yoyo: true, stagger: { each: 0.18, from: 'random' }, ease: 'sine.inOut' })
    }, stage)
    return () => ctx.revert()
  }, [busy])
  useEffect(() => {
    return () => { timeline.current?.kill() }
  }, [])

  const activate = () => {
    if (busy) return
    setBusy(true)
    const pickedId = chooseRandomBattery()
    onSelectBattery(pickedId)
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: () => { setRevealed(true); onRevealComplete() } })
    timeline.current = tl
    const scoped = gsap.utils.selector(stage)
    if (reducedMotion) { tl.set(scoped('.battery-emerge'), { yPercent: -64, autoAlpha: 1 }).to({}, { duration: 0.1 }); return }
    tl.to({}, { duration: timing.wandLead })
      .to(scoped('.hat-assembly'), { scaleY: 0.84, scaleX: 1.09, duration: timing.anticipation, ease: 'power2.in' })
      .to(scoped('.hat-shadow'), { scaleX: 1.2, opacity: 0.42, duration: timing.anticipation }, '<')
      .to(scoped('.hat-assembly'), { y: -62, scaleY: 1.16, rotate: -3, duration: timing.bounce * 0.42, ease: 'power2.out' })
      .to(scoped('.hat-assembly'), { y: 0, scaleY: 0.95, rotate: 3, duration: timing.bounce * 0.32, ease: 'bounce.out' })
      .to(scoped('.hat-assembly'), { rotate: 0, scaleY: 1, duration: timing.bounce * 0.26 })
      .fromTo(scoped('.battery-emerge'), { yPercent: 44, autoAlpha: 0, scale: 0.68, rotate: -5 }, { yPercent: -62, autoAlpha: 1, scale: 1, rotate: 2, duration: timing.emerge, ease: 'back.out(1.3)' })
      .fromTo(scoped('.magic-particle'), { autoAlpha: 0, y: 12, scale: 0.25 }, { autoAlpha: 1, y: -42, scale: 1.15, duration: 0.55, stagger: { each: 0.012, from: 'random' }, ease: 'power2.out' }, '<')
      .to(scoped('.magic-particle'), { x: 'random(-95,95)', y: '+=125', scale: 0.35, autoAlpha: 0, duration: 1.1, stagger: { each: 0.02, from: 'random' }, ease: 'power1.in' }, '>-0.05')
      .to(scoped('.battery-emerge'), { y: -10, rotate: -1, duration: timing.hold * 0.48, repeat: 1, yoyo: true, ease: 'sine.inOut' }, '<')
      .to(stage.current, { autoAlpha: 0, scale: 1.03, duration: 0.32, delay: 0.12 })
  }
  return <section ref={stage} className="hat-scene" style={{ backgroundImage: `url(${assets.background})` }}>
        <GuidedMascot className="mascot-wrap hat-mascot" bubbleClassName="welcome-guide-bubble" src="/mock-assets/mascot/mascot.png" alt="Panasonic mascot" guideText={"Ch\u1ECDn 1 \u0111\u1ec1 t\u00e0i t\u1eeb trong chi\u1ebfc m\u0169 n\u00e0y nh\u00e9"} />
    <div className="scene-heading hat-heading"><h1>{battery ? `${battery.name} - ${BATTERY_TOPICS[battery.id]}` : 'Chi\u1ebfc m\u0169 \u0111\u1ec1 t\u00e0i'}</h1>{!battery && <p>Bấm vào để tiếp tục</p>}</div>
    <div className={`hat-stage${busy ? ' is-active' : ''}`}>
      <AssetImage className="hat-shadow" src={assets.shadow} alt="" aria-hidden="true" />
      <div className="magic-particle-field" aria-hidden="true">{Array.from({ length: 24 }, (_, i) => <AssetImage key={i} className={`magic-particle particle-${i % 8}`} src={i % 3 === 0 ? assets.spark : assets.particle} alt="" />)}</div>
      <button className={`hat-button ${busy ? 'is-busy' : ''}`} disabled={busy} onClick={activate} aria-label="Chạm để mở chiếc mũ phép thuật">
        <span className="hat-assembly">
          <AssetImage className="hat-illustration" src={assets.hat} alt="" aria-hidden="true" />
          <span className="battery-emerge">{battery && <AssetImage src={battery.image} alt={`Pin ${battery.name} vừa được rút ra từ chiếc mũ`} />}</span>
          <AssetImage className="hat-illustration hat-front" src={assets.hat} alt="" aria-hidden="true" />
        </span>
      </button>
      <LottieWand active={busy} />
      {revealed && battery && <div className="revealed-name" aria-live="polite"><span>PHÉP MÀU ĐÃ CHỌN</span><strong>{battery.name}</strong></div>}
      {!busy && <div className="hat-ring" aria-hidden="true"/>}
    </div>
  </section>
}
