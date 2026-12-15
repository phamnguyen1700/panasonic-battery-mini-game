export type BatteryId = 'evolta' | 'alkaline' | 'super-saver-alkaline' | 'eneloop-pro' | 'eneloop' | 'button-cell'
export type GameScene = 'welcome' | 'battery-charge' | 'video' | 'quiz'
export type AnswerId = 'A' | 'B' | 'C' | 'D'

export interface BatteryProduct {
  id: BatteryId
  name: string
  image: string
  descriptor: string
  accent: string
}

export interface QuizAnswer { id: AnswerId; text: string }
export interface QuizQuestion {
  id: string
  question: string
  options: QuizAnswer[]
  correctAnswerId: AnswerId
}
export interface SubmittedAnswer {
  questionId: string
  selectedAnswerId: AnswerId
  correctAnswerId: AnswerId
  isCorrect: boolean
}
export interface GameState {
  currentScene: GameScene
  selectedBatteryId: BatteryId | null
  submittedAnswers: SubmittedAnswer[]
}
export type GameAction =
  | { type: 'START_GAME' }
  | { type: 'SELECT_BATTERY'; batteryId: BatteryId }
  | { type: 'REVEAL_COMPLETE' }
  | { type: 'VIDEO_COMPLETE' }
  | { type: 'SUBMIT_ANSWER'; answer: SubmittedAnswer }
  | { type: 'RETRY_ANSWER' }
  | { type: 'RESET_GAME' }
