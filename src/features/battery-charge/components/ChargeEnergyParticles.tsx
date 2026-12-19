import type { CSSProperties } from 'react'

const PARTICLE_COUNT = 14

export function ChargeEnergyParticles() {
  return <div className="charge-energy-particles" aria-hidden="true">
    {Array.from({ length: PARTICLE_COUNT }, (_, index) => {
      const angle = (360 / PARTICLE_COUNT) * index
      const delay = `${(index % 5) * 0.035}s`
      const style = {
        '--particle-angle': `${angle}deg`,
        '--particle-delay': delay,
      } as CSSProperties

      return <span key={angle} className="charge-energy-particle" style={style}><i /></span>
    })}
  </div>
}
