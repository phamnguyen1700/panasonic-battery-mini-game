import type { GameAction, GameState } from './types'

export const initialGameState: GameState = { currentScene: 'welcome', selectedBatteryId: null, submittedAnswers: [] }
const transitions: Record<GameState['currentScene'], GameState['currentScene'][]> = { welcome: ['battery-charge'], 'battery-charge': ['video'], video: ['quiz'], quiz: ['quiz', 'welcome'] }
const canTransition = (state: GameState, next: GameState['currentScene']) => transitions[state.currentScene].includes(next)

export function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'START_GAME': return canTransition(state, 'battery-charge') ? { ...state, currentScene: 'battery-charge' } : state
    case 'SELECT_BATTERY': return state.currentScene === 'battery-charge' && !state.selectedBatteryId ? { ...state, selectedBatteryId: action.batteryId } : state
    case 'REVEAL_COMPLETE': return state.currentScene === 'battery-charge' && state.selectedBatteryId && canTransition(state, 'video') ? { ...state, currentScene: 'video' } : state
    case 'VIDEO_COMPLETE': return state.currentScene === 'video' && state.selectedBatteryId && canTransition(state, 'quiz') ? { ...state, currentScene: 'quiz' } : state
    case 'SUBMIT_ANSWER': {
      if (state.currentScene !== 'quiz' || state.submittedAnswers.some((item) => item.questionId === action.answer.questionId)) return state
      const submittedAnswers = [...state.submittedAnswers, action.answer]
      return { ...state, submittedAnswers }
    }
    case 'RETRY_ANSWER': {
      if (state.currentScene !== 'quiz') return state
      const lastAnswer = state.submittedAnswers[state.submittedAnswers.length - 1]
      if (!lastAnswer || lastAnswer.isCorrect) return state
      const submittedAnswers = state.submittedAnswers.slice(0, -1)
      return { ...state, submittedAnswers }
    }
    case 'RESET_GAME': return canTransition(state, 'welcome') ? initialGameState : state
    default: return state
  }
}
