import type { BatteryProduct } from '../../game/types'
import { BATTERY_TOPICS } from '../../game/batteryTopics'
import { VideoStage } from './components/VideoStage'

const useMockVideo = false
const r2VideoBaseUrl = 'https://pub-de1e80ba8dc94cfe866d8138ee70a65c.r2.dev/videos'
const videoPaths: Record<string, string> = {
  evolta: `${r2VideoBaseUrl}/evolta-pin-manh-nhat.mp4`,
  alkaline: `${r2VideoBaseUrl}/alkaline-bao-ve-thiet-bi.mp4`,
  'super-saver-alkaline': `${r2VideoBaseUrl}/super-saver-alkaline-tin-cay-qua-thoi-gian.mp4`,
  'eneloop-pro': `${r2VideoBaseUrl}/eneloop-pro-chon-pin-dung-thiet-bi.mp4`,
  eneloop: `${r2VideoBaseUrl}/eneloop-an-toan-moi-truong.mp4`,
  'button-cell': `${r2VideoBaseUrl}/button-cell-an-toan-cho-tre-em.mp4`,
}
export function VideoFeature({ battery, onComplete }: { battery: BatteryProduct | null; onComplete: () => void }) {
  if (!battery) return null
  return <VideoStage battery={battery} title={`${battery.name} - ${BATTERY_TOPICS[battery.id]}`} videoPath={videoPaths[battery.id]} mock={useMockVideo} onComplete={onComplete} />
}
