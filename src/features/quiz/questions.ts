import type { BatteryId, QuizQuestion } from '../../game/types'

// One question per randomly selected battery/topic. Source: Minigame.xlsx - Sheet3.csv.
export const QUESTIONS_BY_BATTERY: Record<BatteryId, QuizQuestion> = {
  evolta: {
    id: 'evolta-strongest-battery',
    question: 'S\u1eafp x\u1ebfp c\u00e1c lo\u1ea1i pin theo m\u1ee9c n\u0103ng l\u01b0\u1ee3ng t\u1eeb cao nh\u1ea5t \u0111\u1ebfn th\u1ea5p nh\u1ea5t.',
    options: [
      { id: 'A', text: 'Evolta - Alkaline - Super Saver Alkaline - Manganese' },
      { id: 'B', text: 'Alkaline - Evolta - Super Saver Alkaline - Manganese' },
      { id: 'C', text: 'Evolta - Super Saver Alkaline - Alkaline - Manganese' },
      { id: 'D', text: 'Manganese - Super Saver Alkaline - Alkaline - Evolta' },
    ],
    correctAnswerId: 'A',
  },
  alkaline: {
    id: 'alkaline-device-safety',
    question: 'C\u00f4ng ngh\u1ec7 n\u00e0o c\u1ee7a pin Panasonic Alkaline gi\u00fap b\u1ea3o v\u1ec7 thi\u1ebft b\u1ecb ho\u1ea1t \u0111\u1ed9ng \u1ed5n \u0111\u1ecbnh v\u00e0 tr\u01a1n tru?',
    options: [
      { id: 'A', text: 'C\u00f4ng ngh\u1ec7 ch\u1ed1ng r\u00f2 r\u1ec9' },
      { id: 'B', text: 'C\u00f4ng ngh\u1ec7 s\u1ea1c nhanh' },
      { id: 'C', text: 'L\u1edbp ph\u1ee7 c\u00f3 v\u1ecb \u0111\u1eafng' },
      { id: 'D', text: 'C\u00f4ng ngh\u1ec7 t\u1ef1 ng\u1eaft khi pin \u0111\u1ea7y' },
    ],
    correctAnswerId: 'A',
  },
  'eneloop-pro': {
    id: 'device-battery-match',
    question: 'C\u00e1ch ch\u1ecdn pin n\u00e0o ph\u00f9 h\u1ee3p nh\u1ea5t v\u1edbi t\u1eebng m\u1ee9c c\u00f4ng su\u1ea5t c\u1ee7a thi\u1ebft b\u1ecb?',
    options: [
      { id: 'A', text: 'C\u00f4ng su\u1ea5t cao: Evolta; trung b\u00ecnh: Alkaline; th\u1ea5p: pin than' },
      { id: 'B', text: 'C\u00f4ng su\u1ea5t cao: Alkaline; trung b\u00ecnh: pin than; th\u1ea5p: Evolta' },
      { id: 'C', text: 'C\u00f4ng su\u1ea5t cao: pin than; trung b\u00ecnh: Evolta; th\u1ea5p: Alkaline' },
      { id: 'D', text: 'C\u00f4ng su\u1ea5t cao: Super Saver Alkaline; trung b\u00ecnh: pin than; th\u1ea5p: Evolta' },
    ],
    correctAnswerId: 'A',
  },
  eneloop: {
    id: 'environment-friendly-battery',
    question: 'Pin than Panasonic an to\u00e0n v\u1edbi m\u00f4i tr\u01b0\u1eddng do kh\u00f4ng ch\u1ee9a nh\u1eefng ch\u1ea5t \u0111\u1ed9c h\u1ea1i n\u00e0o?',
    options: [
      { id: 'A', text: 'Ch\u00ec' },
      { id: 'B', text: 'Th\u1ee7y ng\u00e2n' },
      { id: 'C', text: 'Cadmium' },
      { id: 'D', text: 'Ch\u00ec, th\u1ee7y ng\u00e2n v\u00e0 cadmium' },
    ],
    correctAnswerId: 'D',
  },
  'button-cell': {
    id: 'button-cell-child-safety',
    question: 'C\u00f4ng ngh\u1ec7 n\u00e0o tr\u00ean pin n\u00fat Panasonic gi\u00fap t\u0103ng \u0111\u1ed9 an to\u00e0n cho tr\u1ebb em?',
    options: [
      { id: 'A', text: 'L\u1edbp ph\u1ee7 c\u00f3 v\u1ecb \u0111\u1eafng' },
      { id: 'B', text: 'Bao b\u00ec kh\u00f4ng m\u1edf \u0111\u01b0\u1ee3c b\u1eb1ng tay' },
      { id: 'C', text: 'Hai l\u1edbp b\u1ea3o v\u1ec7: l\u1edbp ph\u1ee7 v\u1ecb \u0111\u1eafng v\u00e0 bao b\u00ec ng\u0103n tr\u1ebb th\u00e1o m\u1edf pin' },
      { id: 'D', text: 'Pin t\u1ef1 ng\u1eaft khi tr\u1ebb ch\u1ea1m v\u00e0o' },
    ],
    correctAnswerId: 'C',
  },
  'super-saver-alkaline': {
    id: 'panasonic-battery-history',
    question: 'Panasonic b\u1eaft \u0111\u1ea7u s\u1ea3n xu\u1ea5t pin kh\u00f4 v\u00e0o n\u0103m n\u00e0o?',
    options: [
      { id: 'A', text: 'N\u0103m 1910' },
      { id: 'B', text: 'N\u0103m 1920' },
      { id: 'C', text: 'N\u0103m 1923' },
      { id: 'D', text: 'N\u0103m 1931' },
    ],
    correctAnswerId: 'D',
  },
}

export const getQuestion = (batteryId: BatteryId): QuizQuestion => QUESTIONS_BY_BATTERY[batteryId]
export const getQuestions = (batteryId: BatteryId): QuizQuestion[] => [getQuestion(batteryId)]
