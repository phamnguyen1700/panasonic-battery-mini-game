import type { BatteryProduct, BatteryId } from '../../game/types'
import { MagicHatStage } from './components/MagicHatStage'

const magicHatAssets = {
  background: '/mock-assets/backgrounds/magic-hat.svg',
  hat: '/mock-assets/magic-hat/magic-hat.svg',
  shadow: '/mock-assets/magic-hat/shadow.svg',
  particle: '/mock-assets/effects/particle.svg',
  spark: '/mock-assets/effects/spark.svg',
}

export function MagicHatFeature({ battery, onSelectBattery, onRevealComplete }: { battery: BatteryProduct | null; onSelectBattery: (id: BatteryId) => void; onRevealComplete: () => void }) {
  return <MagicHatStage assets={magicHatAssets} battery={battery} onSelectBattery={onSelectBattery} onRevealComplete={onRevealComplete} />
}
