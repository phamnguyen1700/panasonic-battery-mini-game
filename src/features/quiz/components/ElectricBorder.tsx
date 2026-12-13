import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'

type ElectricBorderProps = {
  children: ReactNode
  color?: string
  speed?: number
  thickness?: number
  borderRadius?: number
  active?: boolean
}

export function ElectricBorder({ children, color = '#7df9ff', speed = 1, thickness = 2, borderRadius = 16, active = true }: ElectricBorderProps) {
  const filterId = `electric-border-${useId().replace(/:/g, '')}`
  const root = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState({ width: 0, height: 0 })
  const speedValue = Math.max(speed, 0.2)
  const style = {
    '--electric-border-color': color,
    '--electric-border-speed': `${speedValue}s`,
    '--electric-border-speed-slow': `${speedValue * 1.4}s`,
    '--electric-border-speed-fast': `${speedValue * 0.58}s`,
    '--electric-border-glow-thickness': `${thickness * 2.8}px`,
    '--electric-border-core-thickness': `${thickness * 0.9}px`,
    '--electric-border-spark-thickness': `${thickness * 1.2}px`,
    borderRadius,
  } as CSSProperties

  useEffect(() => {
    const element = root.current
    if (!element) return
    const observer = new ResizeObserver(([entry]) => {
      setSize({ width: entry.contentRect.width, height: entry.contentRect.height })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return <div ref={root} className={`electric-border${active ? ' is-active' : ''}`} style={style}>
    {children}
    {active && size.width > 0 && size.height > 0 && <svg className="electric-border-svg" viewBox={`0 0 ${size.width} ${size.height}`} aria-hidden="true">
      <defs>
        <filter id={filterId} x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025 0.12" numOctaves="2" seed="8" result="noise">
            <animate attributeName="baseFrequency" values="0.025 0.12;0.06 0.2;0.025 0.12" dur="1.4s" repeatCount="indefinite" />
          </feTurbulence>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </defs>
      <rect className="electric-border-trace electric-border-trace-base" x="1.5" y="1.5" width={Math.max(0, size.width - 3)} height={Math.max(0, size.height - 3)} rx={Math.min(borderRadius, size.height / 2)} />
      <rect className="electric-border-trace electric-border-trace-glow" x="1.5" y="1.5" width={Math.max(0, size.width - 3)} height={Math.max(0, size.height - 3)} rx={Math.min(borderRadius, size.height / 2)} pathLength="100" filter={`url(#${filterId})`} />
      <rect className="electric-border-trace electric-border-trace-core" x="1.5" y="1.5" width={Math.max(0, size.width - 3)} height={Math.max(0, size.height - 3)} rx={Math.min(borderRadius, size.height / 2)} pathLength="100" />
      <rect className="electric-border-trace electric-border-trace-spark" x="1.5" y="1.5" width={Math.max(0, size.width - 3)} height={Math.max(0, size.height - 3)} rx={Math.min(borderRadius, size.height / 2)} pathLength="100" />
    </svg>}
  </div>
}
