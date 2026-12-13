import { useEffect, useRef, useState } from 'react'

export function VideoPlayer({ src, onComplete, onPlaybackStart, onFrameRatioChange }: { src: string; onComplete: () => void; onPlaybackStart: () => void; onFrameRatioChange: (ratio: number) => void }) {
  const video = useRef<HTMLVideoElement>(null)
  const completed = useRef(false)
  const lastPlaybackTime = useRef(0)
  const [playbackError, setPlaybackError] = useState(false)

  const finish = () => {
    if (!completed.current) {
      completed.current = true
      onComplete()
    }
  }

  useEffect(() => {
    const element = video.current
    if (!element) return
    element.volume = 1
    element.muted = false
    void element.play().then(() => setPlaybackError(false)).catch(() => setPlaybackError(true))
  }, [src])

  const preventSeeking = () => {
    const element = video.current
    if (!element || Math.abs(element.currentTime - lastPlaybackTime.current) < 0.35) return
    element.currentTime = lastPlaybackTime.current
  }

  return <>
    <video
      ref={video}
      src={src}
      autoPlay
      controls={false}
      muted={false}
      playsInline
      preload="auto"
      disablePictureInPicture
      controlsList="nodownload noplaybackrate noremoteplayback"
      tabIndex={-1}
      onContextMenu={(event) => event.preventDefault()}
      onLoadedMetadata={() => {
        if (video.current) {
          video.current.volume = 1
          video.current.muted = false
          if (video.current.videoWidth && video.current.videoHeight) {
            onFrameRatioChange(video.current.videoWidth / video.current.videoHeight)
          }
        }
      }}
      onPlaying={onPlaybackStart}
      onTimeUpdate={() => {
        if (video.current) lastPlaybackTime.current = video.current.currentTime
      }}
      onSeeking={preventSeeking}
      onRateChange={() => {
        if (video.current && video.current.playbackRate !== 1) video.current.playbackRate = 1
      }}
      onEnded={finish}
      onError={() => setPlaybackError(true)}
      style={{ pointerEvents: 'none' }}
    />
    {playbackError && <p className="video-playback-error" role="status">Trình duyệt không thể tự phát video có âm thanh.</p>}
  </>
}
