import { useEffect, useRef } from 'react'

type LottieAnimation = {
  destroy: () => void
  goToAndPlay: (frame: number, isFrame: boolean) => void
}

type LottieRuntime = {
  loadAnimation: (options: {
    container: HTMLElement
    renderer: 'svg'
    loop: boolean
    autoplay: boolean
    path: string
  }) => LottieAnimation
}

declare global {
  interface Window {
    lottie?: LottieRuntime
  }
}

let runtimePromise: Promise<LottieRuntime> | null = null

function loadLottieRuntime() {
  if (window.lottie) return Promise.resolve(window.lottie)
  if (runtimePromise) return runtimePromise

  runtimePromise = new Promise<LottieRuntime>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/bodymovin/5.12.2/lottie.min.js'
    script.async = true
    script.onload = () => window.lottie ? resolve(window.lottie) : reject(new Error('Lottie runtime did not initialize'))
    script.onerror = () => reject(new Error('Lottie runtime could not be loaded'))
    document.head.appendChild(script)
  })
  return runtimePromise
}

export function LottieWand({ active }: { active: boolean }) {
  const container = useRef<HTMLDivElement>(null)
  const animation = useRef<LottieAnimation | null>(null)
  const activeRef = useRef(active)

  useEffect(() => {
    activeRef.current = active
    if (active && animation.current) animation.current.goToAndPlay(0, true)
  }, [active])

  useEffect(() => {
    let cancelled = false
    let player: LottieAnimation | null = null

    loadLottieRuntime()
      .then((runtime) => {
        if (cancelled || !container.current) return
        player = runtime.loadAnimation({
          container: container.current,
          renderer: 'svg',
          loop: false,
          autoplay: false,
          path: '/mock-assets/magic-hat/wand.json',
        })
        animation.current = player
        if (activeRef.current) player.goToAndPlay(0, true)
      })
      .catch(() => {
        // Keep the supplied wand asset as the only design; do not substitute a different fallback.
      })

    return () => {
      cancelled = true
      player?.destroy()
      animation.current = null
    }
  }, [])

  return <div className={`magic-wand${active ? ' is-active' : ''}`} aria-hidden="true"><div ref={container} className="magic-wand-animation" /></div>
}
