import type { BatteryProduct } from '../../../game/types'

type ActiveBatteryNameProps = {
  product: BatteryProduct
  registerName: (element: HTMLHeadingElement | null) => void
}

export function ActiveBatteryName({ product, registerName }: ActiveBatteryNameProps) {
  return (
    <h2
      ref={registerName}
      className="battery-active-name"
      aria-live="polite"
    >
      {product.name}
    </h2>
  )
}
