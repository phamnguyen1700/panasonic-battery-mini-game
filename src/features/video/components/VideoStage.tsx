import { useState } from 'react'
import { GuidedMascot } from '../../../components/shared/GuidedMascot'
import type { BatteryProduct } from '../../../game/types'
import { MockVideoPlayer } from './MockVideoPlayer'
import { VideoPlayer } from './VideoPlayer'

export function VideoStage({ battery, title, videoPath, mock, onComplete }: { battery: BatteryProduct; title: string; videoPath: string; mock: boolean; onComplete: () => void }) {
  const [isPlaying, setIsPlaying] = useState(mock)
  const [frameRatio, setFrameRatio] = useState(16 / 9)
  return <section className={`video-scene${isPlaying ? ' is-playing' : ''}`}>
    <GuidedMascot className="mascot-wrap video-mascot" bubbleClassName="welcome-guide-bubble" src="/mock-assets/mascot/mascot.png" alt="Panasonic mascot" guideText={"Xem video \u0111\u1ec3 tr\u1ea3 l\u1eddi c\u00e2u h\u1ecfi nh\u00e9!"} />
    <header className="video-heading"><h1>{title}</h1></header>
    <div className="video-frame" style={{ aspectRatio: frameRatio }}>{mock ? <MockVideoPlayer battery={battery} onComplete={onComplete} /> : <VideoPlayer src={videoPath} onComplete={onComplete} onPlaybackStart={() => setIsPlaying(true)} onFrameRatioChange={setFrameRatio} />}</div>
  </section>
}
