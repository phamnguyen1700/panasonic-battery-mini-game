import type { PropsWithChildren } from 'react'
import type { GameScene } from '../../game/types'

export function GameLayout({ scene, children }: PropsWithChildren<{ scene: GameScene }>) {
  return <main className={`game-shell scene-${scene}`}>
    <div className="stage-grain" aria-hidden="true" />
    <div className="stage-halo" aria-hidden="true" />
    <header className="brand-header" aria-label="Panasonic Japan Quality">
      <img className="brand-panasonic-logo" src="/logos/panasonic-new.png" alt="Panasonic" />
      <div className="brand-header-right">
        <img className="brand-japan-quality-logo" src="/logos/japan-quality-new.png" alt="Japan Quality" />
        <img className="brand-health-logo" src="/logos/health-solution-new.png" alt="Giải pháp sức khỏe toàn diện" />
      </div>
    </header>
    <div className="scene-content">{children}</div>
  </main>
}
