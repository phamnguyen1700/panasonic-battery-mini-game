import { useLayoutEffect, useRef, useState, type RefObject } from 'react'
import { gsap } from 'gsap'
import { chooseRandomBattery } from '../../../game/engine'
import type { BatteryChargeFeatureProps } from '../index'

export const CHARGE_LEVELS = 6
export type ChargePhase = 'idle' | 'charging' | 'revealing'
const timing = { fill: 0.1, lift: 0.04, land: 0.07, reveal: 0.35, hold: 1.5 }

export function useBatteryCharge({ battery, onSelectBattery, onRevealComplete }: BatteryChargeFeatureProps, stage: RefObject<HTMLElement | null>) {
  const [level, setLevel] = useState(0)
  const [phase, setPhase] = useState<ChargePhase>('idle')
  const locked = useRef(false)
  const chargingTimeline = useRef<gsap.core.Timeline | null>(null)
  const callbacks = useRef({ onSelectBattery, onRevealComplete })

  useLayoutEffect(() => {
    callbacks.current = { onSelectBattery, onRevealComplete }
  }, [onSelectBattery, onRevealComplete])

  useLayoutEffect(() => () => { chargingTimeline.current?.kill() }, [])

  // Selection is committed to game state before the topic is animated and video starts.
  useLayoutEffect(() => {
    if (phase !== 'revealing' || !battery || !stage.current) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      gsap.timeline({ onComplete: () => callbacks.current.onRevealComplete() })
        .fromTo('.charge-topic',
          { autoAlpha: 0, y: reducedMotion ? 0 : 65, scale: reducedMotion ? 1 : 0.75 },
          { autoAlpha: 1, y: 0, scale: 1, duration: reducedMotion ? 0.1 : timing.reveal, ease: 'back.out(1.5)' })
        .to({}, { duration: timing.hold })
    }, stage)
    return () => ctx.revert()
  }, [phase, battery?.id, stage])

  const startCharging = () => {
    if (locked.current || !stage.current) return
    locked.current = true
    setPhase('charging')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const body = stage.current.querySelector('.charge-battery')
    const tl = gsap.timeline({ onComplete: () => {
      callbacks.current.onSelectBattery(chooseRandomBattery())
      setPhase('revealing')
    } })
    chargingTimeline.current = tl

    for (let nextLevel = 1; nextLevel <= CHARGE_LEVELS; nextLevel += 1) {
      tl.call(() => setLevel(nextLevel))
        .to({}, { duration: reducedMotion ? 0.2 : timing.fill })
      if (!reducedMotion && body) {
        tl.to(body, { y: -14, scaleX: 0.97, scaleY: 1.04, duration: timing.lift, ease: 'power2.out' })
          .to(body, { y: 0, scaleX: 1, scaleY: 1, duration: timing.land, ease: 'bounce.out' })
      }
    }
  }

  return { level, phase, startCharging }
}
