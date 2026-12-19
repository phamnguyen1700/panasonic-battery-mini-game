import { useEffect, useRef, useState } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

type ActionButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  icon?: ReactNode
}

export function ActionButton({ children, className = '', icon, type = 'button', disabled, onPointerDown, onPointerUp, onPointerCancel, onPointerLeave, ...buttonProps }: ActionButtonProps) {
  const [pressed, setPressed] = useState(false)
  const releaseTimer = useRef<number | null>(null)

  useEffect(() => () => {
    if (releaseTimer.current !== null) window.clearTimeout(releaseTimer.current)
  }, [])

  const clearReleaseTimer = () => {
    if (releaseTimer.current !== null) window.clearTimeout(releaseTimer.current)
    releaseTimer.current = null
  }

  return (
    <button
      {...buttonProps}
      type={type}
      disabled={disabled}
      className={`start-button${pressed ? ' is-pressed' : ''}${className ? ` ${className}` : ''}`}
      onPointerDown={(event) => {
        onPointerDown?.(event)
        if (!disabled) setPressed(true)
      }}
      onPointerUp={(event) => {
        onPointerUp?.(event)
        clearReleaseTimer()
        releaseTimer.current = window.setTimeout(() => setPressed(false), 180)
      }}
      onPointerCancel={(event) => {
        onPointerCancel?.(event)
        clearReleaseTimer()
        setPressed(false)
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        clearReleaseTimer()
        setPressed(false)
      }}
    >
      <span className="start-button-face">
        <span>{children}</span>
        {icon}
      </span>
    </button>
  )
}
