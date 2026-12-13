import type { BatteryId } from './types'

export const BATTERY_TOPICS: Record<BatteryId, string> = {
  evolta: 'Pin mạnh nhất',
  alkaline: 'Pin an toàn nhất cho thiết bị',
  'super-saver-alkaline': 'Pin tin cậy qua thời gian',
  'eneloop-pro': 'Pin phù hợp nhất với thiết bị',
  eneloop: 'Pin an toàn cho môi trường',
  'button-cell': 'Pin an toàn cho trẻ em',
}
