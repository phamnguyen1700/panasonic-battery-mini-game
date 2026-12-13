import { AssetImage } from '../../../components/shared/AssetImage'
import type { BatteryProduct } from '../../../game/types'

type BatteryCarouselItemProps = {
  product: BatteryProduct
  index: number
  registerItem: (index: number, element: HTMLDivElement | null) => void
}

export function BatteryCarouselItem({ product, index, registerItem }: BatteryCarouselItemProps) {
  return (
    <div
      ref={(element) => registerItem(index, element)}
      className="battery-carousel-item"
      data-battery-id={product.id}
      aria-hidden="true"
    >
      <AssetImage src={product.image} alt="" draggable={false} />
    </div>
  )
}
