import { createPortal } from 'react-dom'
import type { AriaAttributes, HTMLAttributes, ReactNode } from 'react'

type PortalOverlayProps = {
  children: ReactNode
  className: string
  role?: HTMLAttributes<HTMLDivElement>['role']
  ariaLive?: AriaAttributes['aria-live']
  ariaModal?: AriaAttributes['aria-modal']
  ariaLabel?: AriaAttributes['aria-label']
}

export function PortalOverlay({ children, className, role = 'status', ariaLive, ariaModal, ariaLabel }: PortalOverlayProps) {
  return createPortal(
    <div className={className} role={role} aria-live={ariaLive} aria-modal={ariaModal} aria-label={ariaLabel}>
      {children}
    </div>,
    document.body,
  )
}
