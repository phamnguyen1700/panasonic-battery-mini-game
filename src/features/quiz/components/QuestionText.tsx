import type { QuizQuestion } from '../../../game/types'

export function QuestionText({ question }: { question: QuizQuestion }) {
  return <header className="question-copy"><h1>{question.question}</h1></header>
}
