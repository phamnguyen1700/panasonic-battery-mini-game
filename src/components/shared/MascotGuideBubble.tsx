import { useEffect, useState } from 'react'

type MascotGuideBubbleProps = {
  children: string
  className?: string
}

export function MascotGuideBubble({ children, className = '' }: MascotGuideBubbleProps) {
  const [visibleText, setVisibleText] = useState('')

  useEffect(() => {
    let character = 0
    let timer: number

    const typeNext = () => {
      if (character <= children.length) {
        setVisibleText(children.slice(0, character))
        character += 1
        timer = window.setTimeout(typeNext, character > children.length ? 1100 : 48)
        return
      }

      character = 0
      setVisibleText('')
      timer = window.setTimeout(typeNext, 300)
    }

    timer = window.setTimeout(typeNext, 250)
    return () => window.clearTimeout(timer)
  }, [children])

  return (
    <div className={`mascot-guide-bubble ${className}`.trim()} role="note">
      <img src="/mascot-speech-bubble.webp" alt="" aria-hidden="true" />
      <div className="mascot-guide-text" aria-label={children}>{visibleText}</div>
    </div>
  )
}
