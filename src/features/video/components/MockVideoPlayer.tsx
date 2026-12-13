import { useEffect, useRef, useState } from 'react'
import { Volume2 } from 'lucide-react'
import { AssetImage } from '../../../components/shared/AssetImage'
import type { BatteryProduct } from '../../../game/types'

export function MockVideoPlayer({ battery, onComplete }: { battery: BatteryProduct; onComplete: () => void }) {
  const [progress, setProgress] = useState(0)
  const completed = useRef(false)
  useEffect(() => {
    const startedAt = Date.now()
    const timer = window.setInterval(() => {
      const next = Math.min(100, ((Date.now() - startedAt) / 8000) * 100)
      setProgress(next)
      if (next >= 100) {
        window.clearInterval(timer)
        if (!completed.current) { completed.current = true; onComplete() }
      }
    }, 100)
    return () => window.clearInterval(timer)
  }, [onComplete])
  return <>
    <div className="mock-film"><div className="film-beam"/><div className="film-orbit orbit-left"/><div className="film-orbit orbit-right"/><div className="film-product"><AssetImage src={battery.image} alt={`Sản phẩm pin ${battery.name}`} /></div><div className="film-copy"><span>PIN PANASONIC</span><strong>{battery.name}</strong></div></div>
    <div className="video-progress"><span style={{ width: `${progress}%` }}/></div>
  </>
}
