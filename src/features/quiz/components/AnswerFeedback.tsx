import { createPortal } from 'react-dom'
import { ArrowRight } from 'lucide-react'
import { ActionButton } from '../../../components/shared/ActionButton'
import { CelebrationEffect } from '../../../components/shared/CelebrationEffect'
import { PortalOverlay } from '../../../components/shared/PortalOverlay'

type AnswerFeedbackProps = {
  correct: boolean
  showCorrectResult: boolean
  onRetry: () => void
  onReplay: () => void
}

export function AnswerFeedback({ correct, showCorrectResult, onRetry, onReplay }: AnswerFeedbackProps) {
  if (correct && !showCorrectResult) return createPortal(<CelebrationEffect />, document.body)

  return (
    <PortalOverlay
      className="answer-result-overlay"
      role="alertdialog"
      ariaLive="assertive"
      ariaModal="true"
      ariaLabel={'K\u1ebft qu\u1ea3 tr\u1ea3 l\u1eddi'}
    >
      <strong>{correct ? 'Ch\u00ednh x\u00e1c!' : 'Ch\u01b0a ch\u00ednh x\u00e1c'}</strong>
      <div className="answer-result-actions">
        {!correct && (
          <ActionButton
            className="overlay-start-button"
            onClick={onRetry}
            icon={<ArrowRight size={20} aria-hidden="true" />}
          >
            {'Tr\u1ea3 l\u1eddi l\u1ea1i'}
          </ActionButton>
        )}
        <ActionButton
          className="overlay-start-button"
          onClick={onReplay}
          icon={<ArrowRight size={20} aria-hidden="true" />}
        >
          {'Ch\u01a1i l\u1ea1i'}
        </ActionButton>
      </div>
    </PortalOverlay>
  )
}
