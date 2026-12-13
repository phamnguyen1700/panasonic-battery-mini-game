import { ArrowRight } from 'lucide-react'
import { ActionButton } from '../../../components/shared/ActionButton'

type StartButtonProps = { onClick: () => void; disabled: boolean }

export function StartButton({ onClick, disabled }: StartButtonProps) {
  return (
    <ActionButton onClick={onClick} disabled={disabled} icon={<ArrowRight size={22} aria-hidden="true" />}>
      {'B\u1eaeT \u0110\u1ea6U'}
    </ActionButton>
  )
}
