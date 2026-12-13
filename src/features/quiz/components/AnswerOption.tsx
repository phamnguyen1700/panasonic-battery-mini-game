import type { QuizAnswer, AnswerId } from '../../../game/types'
import { ElectricBorder } from './ElectricBorder'

export function AnswerOption({ option, selected, locked, result, onSelect }: { option: QuizAnswer; selected: boolean; locked: boolean; result?: 'correct' | 'wrong' | 'muted'; onSelect: (id: AnswerId) => void }) {
  const button = <button type="button" className={`answer-option ${selected ? 'selected' : ''} ${result ? `answer-${result}` : ''}`} onClick={() => onSelect(option.id)} disabled={locked} aria-pressed={selected}>
    <span className="answer-letter">{option.id}</span><span className="answer-copy">{option.text}</span><span className="answer-light" aria-hidden="true"/>{selected && !locked && <svg className="answer-electric" viewBox="0 0 520 80" preserveAspectRatio="none" aria-hidden="true">
      <g className="electric-back" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-30 25 C15 2 45 4 78 31 S139 66 174 39 234 8 270 34 332 65 365 39 427 8 462 34 510 61 550 30"/>
        <path d="M-30 54 C10 70 42 66 77 45 S139 17 174 42 235 68 270 45 333 15 366 43 425 66 463 44 513 18 550 49"/>
      </g>
      <g className="electric-front" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <path d="M-30 25 C15 2 45 4 78 31 S139 66 174 39 234 8 270 34 332 65 365 39 427 8 462 34 510 61 550 30"/>
        <path d="M-30 54 C10 70 42 66 77 45 S139 17 174 42 235 68 270 45 333 15 366 43 425 66 463 44 513 18 550 49"/>
        <path d="M124 50 136 40 143 47 153 25 160 31 171 16"/>
        <path d="M340 27 350 37 357 30 368 52"/>
      </g>
    </svg>}</button>
  return result === 'correct' ? <ElectricBorder color="#ffd43b" speed={0.75} thickness={2.1} borderRadius={14} active>{button}</ElectricBorder> : button
}
