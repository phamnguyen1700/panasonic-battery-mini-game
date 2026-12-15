import type { BatteryId, BatteryProduct } from '../../game/types'
import { BatteryChargeStage } from './components/BatteryChargeStage'

export type BatteryChargeFeatureProps = {
  battery: BatteryProduct | null
  onSelectBattery: (id: BatteryId) => void
  onRevealComplete: () => void
}

export function BatteryChargeFeature(props: BatteryChargeFeatureProps) {
  return <BatteryChargeStage {...props} />
}
