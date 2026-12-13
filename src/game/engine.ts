import type { BatteryId, QuizQuestion, SubmittedAnswer } from './types'

export const BATTERY_IDS: BatteryId[] = ['evolta', 'alkaline', 'super-saver-alkaline', 'eneloop-pro', 'eneloop', 'button-cell']

export function chooseRandomBattery(random = Math.random): BatteryId {
  return BATTERY_IDS[Math.min(BATTERY_IDS.length - 1, Math.floor(random() * BATTERY_IDS.length))]
}

export function getQuestionsForBattery<T extends Record<BatteryId, QuizQuestion[]>>(questions: T, batteryId: BatteryId): QuizQuestion[] {
  return questions[batteryId]
}

export function validateAnswer(question: QuizQuestion, selectedId: string): boolean {
  return question.correctAnswerId === selectedId
}

export function calculateScore(answers: SubmittedAnswer[]): number {
  return answers.reduce((total, answer) => total + Number(answer.isCorrect), 0)
}
