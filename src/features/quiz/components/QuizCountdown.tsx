import { PortalOverlay } from '../../../components/shared/PortalOverlay'

export function QuizCountdown({ count }: { count: number }) {
  return (
    <PortalOverlay className="quiz-countdown-overlay" ariaLive="assertive">
      <span>H&#227;y s&#7861;n s&#224;ng</span>
      <strong key={count}>{count}</strong>
    </PortalOverlay>
  )
}
