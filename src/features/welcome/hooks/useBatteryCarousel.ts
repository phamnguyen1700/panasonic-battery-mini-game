import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import type { MutableRefObject, RefObject } from 'react'
import type { BatteryProduct } from '../../../game/types'

type CarouselAnchor = {
  x: number
  y: number
  height: number
  scale: number
  rotation: number
  opacity: number
}

type CarouselPath = {
  control1: [number, number]
  control2: [number, number]
}

type CarouselLayout = {
  referenceSize: { width: number; height: number }
  anchors: CarouselAnchor[]
  paths: CarouselPath[]
  maxHeight: number
  focusSizeIncrease: number
  reducedScale: number
}

export interface BatteryCarouselConfig {
  referenceSize: { width: number; height: number }
  initialSlotOrder: number[]
  anchors: CarouselAnchor[]
  paths: CarouselPath[]
  holdDuration: number
  transitionDuration: number
  nameTransitionDuration: number
  maxHeight: number
  focusSizeIncrease: number
  reducedScale: number
  mobileLayout?: CarouselLayout
}

interface UseBatteryCarouselOptions {
  products: BatteryProduct[]
  config: BatteryCarouselConfig
  containerRef: RefObject<HTMLDivElement | null>
  itemRefs: MutableRefObject<(HTMLDivElement | null)[]>
  nameRef: RefObject<HTMLHeadingElement | null>
}

const smoothStep = (value: number) => value * value * (3 - 2 * value)
const lerp = (start: number, end: number, amount: number) => start + (end - start) * amount

function cubic(start: number, control1: number, control2: number, end: number, progress: number) {
  const inverse = 1 - progress
  return inverse ** 3 * start + 3 * inverse ** 2 * progress * control1 + 3 * inverse * progress ** 2 * control2 + progress ** 3 * end
}

export function useBatteryCarousel({ products, config, containerRef, itemRefs, nameRef }: UseBatteryCarouselOptions) {
  const [activeIndex, setActiveIndex] = useState(config.initialSlotOrder[0] ?? 0)
  const timelineRef = useRef<gsap.core.Timeline | null>(null)

  const stop = useCallback(() => {
    timelineRef.current?.kill()
    timelineRef.current = null
  }, [])

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container || products.length === 0 || config.anchors.length !== products.length) return

    const order = config.initialSlotOrder.slice(0, products.length)
    if (order.length !== products.length || new Set(order).size !== products.length || order.some((id) => id < 0 || id >= products.length)) return

    const render = (step: number, rawProgress: number) => {
      const width = container.clientWidth
      const height = container.clientHeight
      if (!width || !height) return

      const mobileLayout = config.mobileLayout
      const isMobileLayout = Boolean(mobileLayout && window.matchMedia('(max-width: 640px)').matches)
      const layout = isMobileLayout && mobileLayout ? mobileLayout : config

      const scaleX = width / layout.referenceSize.width
      const scaleY = height / layout.referenceSize.height
      const fitScale = Math.min(scaleX, scaleY)
      const progress = smoothStep(rawProgress)
      const outgoingFocusIndex = order[(products.length - step) % products.length]
      const incomingFocusIndex = order[(products.length - step - 1 + products.length) % products.length]
      const focusedProductIndex = rawProgress >= 0.82 ? incomingFocusIndex : outgoingFocusIndex

      itemRefs.current.forEach((item, productIndex) => {
        if (!item) return
        const startSlot = (order.indexOf(productIndex) + step) % products.length
        const endSlot = (startSlot + 1) % products.length
        const start = layout.anchors[startSlot]
        const end = layout.anchors[endSlot]
        const path = layout.paths[startSlot]
        const widthRatio = width / layout.referenceSize.width
        const heightRatio = height / layout.referenceSize.height
        const control1 = [path.control1[0] * widthRatio - width / 2, path.control1[1] * heightRatio]
        const control2 = [path.control2[0] * widthRatio - width / 2, path.control2[1] * heightRatio]
        const productFactor = productIndex === 5 ? layout.reducedScale : 1
        const focusBonus = (startSlot === 0 ? layout.focusSizeIncrease * (1 - progress) : 0) + (endSlot === 0 ? layout.focusSizeIncrease * progress : 0)
        const itemHeight = Math.min(layout.maxHeight + layout.focusSizeIncrease, lerp(start.height, end.height, progress) + focusBonus) * fitScale * productFactor + (isMobileLayout ? 20 : 120)
        const x = cubic(start.x * widthRatio - width / 2, control1[0], control2[0], end.x * widthRatio - width / 2, progress)
        const y = cubic(start.y * heightRatio, control1[1], control2[1], end.y * heightRatio, progress)

        gsap.set(item, {
          width: itemHeight,
          height: itemHeight,
          x,
          y,
          xPercent: -50,
          yPercent: -50,
          rotation: lerp(start.rotation, end.rotation, progress),
          scale: lerp(start.scale, end.scale, progress),
          opacity: lerp(start.opacity, end.opacity, progress),
          zIndex: Math.round(1000 - lerp(start.height, end.height, progress)),
          filter: 'none',
        })
        if (productIndex === focusedProductIndex && nameRef.current) {
          gsap.set(nameRef.current, { x, y: y + itemHeight / 2 + 14, xPercent: -50, yPercent: -50 })
        }
      })
    }

    render(0, 0)
    const resizeObserver = new ResizeObserver(() => {
      const timeline = timelineRef.current
      const currentStep = timeline ? Math.floor(timeline.time() / (config.holdDuration + config.transitionDuration)) % products.length : 0
      const localTime = timeline ? timeline.time() % (config.holdDuration + config.transitionDuration) : 0
      const progress = Math.max(0, Math.min(1, (localTime - config.holdDuration) / config.transitionDuration))
      render(currentStep, progress)
    })
    resizeObserver.observe(container)

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || products.length < 2) {
      return () => resizeObserver.disconnect()
    }

    const stepDuration = config.holdDuration + config.transitionDuration
    const timeline = gsap.timeline({ repeat: -1 })
    let announcedStep = -1
    for (let step = 0; step < products.length; step += 1) {
      const nextActiveIndex = order[(products.length - step - 1 + products.length) % products.length]
      const moveStart = step * stepDuration + config.holdDuration
      timeline.to({}, { duration: config.holdDuration })
      timeline.to({ progress: 0 }, {
        progress: 1,
        duration: config.transitionDuration,
        ease: 'none',
        onUpdate() {
          const animation = timeline.time() - moveStart
          const rawProgress = Math.max(0, Math.min(1, animation / config.transitionDuration))
          render(step, rawProgress)
          if (nameRef.current) {
            const fadeWindow = 0.18
            if (rawProgress >= 1 - fadeWindow && announcedStep !== step) {
              announcedStep = step
              setActiveIndex(nextActiveIndex)
            }
            const visibility = rawProgress < fadeWindow
              ? 1 - rawProgress / fadeWindow
              : rawProgress > 1 - fadeWindow
                ? (rawProgress - (1 - fadeWindow)) / fadeWindow
                : 0
            gsap.set(nameRef.current, { autoAlpha: visibility })
          }
        },
        onComplete() {
          if (announcedStep !== step) {
            announcedStep = step
            setActiveIndex(nextActiveIndex)
          }
          render(step + 1, 0)
          if (nameRef.current) gsap.set(nameRef.current, { autoAlpha: 1 })
        },
      })
      timeline.to({}, { duration: 0 })
    }

    timelineRef.current = timeline
    return () => {
      resizeObserver.disconnect()
      stop()
    }
  }, [config, containerRef, itemRefs, nameRef, products, stop])

  return { activeIndex, stop }
}
