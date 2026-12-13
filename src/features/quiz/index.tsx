import type { BatteryProduct, SubmittedAnswer } from '../../game/types'
import { getQuestion } from './questions'
import { QuizStage } from './components/QuizStage'

const quizAssets = { background: '/mock-assets/backgrounds/quiz.svg' }

export { getQuestions } from './questions'

export function QuizFeature({ battery, submittedAnswers, onSubmit, onRetry, onReplay }: { battery: BatteryProduct; submittedAnswers: SubmittedAnswer[]; onSubmit: (answer: SubmittedAnswer) => void; onRetry: () => void; onReplay: () => void }) {
  const question = getQuestion(battery.id)
  return <QuizStage battery={battery} question={question} submittedAnswers={submittedAnswers} assets={quizAssets} onSubmit={onSubmit} onRetry={onRetry} onReplay={onReplay} />
}
