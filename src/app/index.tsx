import { useEffect } from 'react'
import { useGameState } from '../game/hooks'
import { BATTERIES, WelcomeFeature } from '../features/welcome'
import { BatteryChargeFeature } from '../features/battery-charge'
import { VideoFeature } from '../features/video'
import { QuizFeature } from '../features/quiz'
import { GameLayout } from './components/GameLayout'
import { SceneTransition } from './components/SceneTransition'
import type { BatteryId } from '../game/types'

export default function App() {
  const [game, dispatch] = useGameState()
  const selectedBattery = game.selectedBatteryId ? BATTERIES.find((item) => item.id === game.selectedBatteryId) ?? null : null

  useEffect(() => {
    const criticalImages = ['/mock-assets/mascot/mascot.png', ...BATTERIES.map((item) => item.image)]
    criticalImages.forEach((src) => { const image = new Image(); image.crossOrigin = 'anonymous'; image.src = src })
  }, [])

  const selectBattery = (batteryId: BatteryId) => dispatch({ type: 'SELECT_BATTERY', batteryId })
  const scenes = {
    welcome: <WelcomeFeature onStart={() => dispatch({ type: 'START_GAME' })} />,
    'battery-charge': <BatteryChargeFeature battery={selectedBattery} onSelectBattery={selectBattery} onRevealComplete={() => dispatch({ type: 'REVEAL_COMPLETE' })} />,
    video: <VideoFeature battery={selectedBattery} onComplete={() => dispatch({ type: 'VIDEO_COMPLETE' })} />,
    quiz: selectedBattery ? <QuizFeature battery={selectedBattery} submittedAnswers={game.submittedAnswers} onSubmit={(answer) => dispatch({ type: 'SUBMIT_ANSWER', answer })} onRetry={() => dispatch({ type: 'RETRY_ANSWER' })} onReplay={() => dispatch({ type: 'RESET_GAME' })} /> : null,
  }

  return (
    <GameLayout scene={game.currentScene}>
      <SceneTransition scene={game.currentScene}>
        {scenes[game.currentScene]}
      </SceneTransition>
    </GameLayout>
  )
}
