import { useCallback, useLayoutEffect, useRef } from 'react'
import type { MutableRefObject } from 'react'
import type { BatteryProduct } from '../../../game/types'
import type { BatteryCarouselConfig } from '../hooks/useBatteryCarousel'
import { useBatteryCarousel } from '../hooks/useBatteryCarousel'
import { ActiveBatteryName } from './ActiveBatteryName'
import { BatteryCarouselItem } from './BatteryCarouselItem'

type BatteryCarouselProps = {
  products: BatteryProduct[]
  config: BatteryCarouselConfig
  onStopRef: MutableRefObject<(() => void) | null>
}

export function BatteryCarousel({ products, config, onStopRef }: BatteryCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const itemRefs = useRef<(HTMLDivElement | null)[]>([])
  const nameRef = useRef<HTMLHeadingElement>(null)
  const registerItem = useCallback((index: number, element: HTMLDivElement | null) => {
    itemRefs.current[index] = element
  }, [])
  const registerName = useCallback((element: HTMLHeadingElement | null) => {
    nameRef.current = element
  }, [])
  const { activeIndex, stop } = useBatteryCarousel({ products, config, containerRef, itemRefs, nameRef })
  const activeProduct = products[activeIndex] ?? products[0]

  useLayoutEffect(() => {
    onStopRef.current = stop
    return () => {
      if (onStopRef.current === stop) onStopRef.current = null
    }
  }, [onStopRef, stop])

  return (
    <div ref={containerRef} className="battery-carousel">
      {activeProduct && <ActiveBatteryName product={activeProduct} registerName={registerName} />}
      <div className="battery-carousel-track" role="group" aria-label="Sáu dòng pin Panasonic">
        {products.map((product, index) => (
          <BatteryCarouselItem key={product.id} product={product} index={index} registerItem={registerItem} />
        ))}
      </div>
    </div>
  )
}
