import { useReducer } from 'react'
import { gameReducer, initialGameState } from './reducer'

export function useGameState() {
  return useReducer(gameReducer, initialGameState)
}
