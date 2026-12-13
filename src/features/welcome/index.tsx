import { WelcomeStage } from './components/WelcomeStage'
import type { BatteryProduct } from '../../game/types'
import type { BatteryCarouselConfig } from './hooks/useBatteryCarousel'

export const BATTERIES: BatteryProduct[] = [
  { id: 'evolta', name: 'Evolta', image: '/mock-assets/batteries/evolta.png', descriptor: 'Sức mạnh bền bỉ', accent: 'gold' },
  { id: 'alkaline', name: 'Alkaline', image: '/mock-assets/batteries/alkaline.svg', descriptor: 'Năng lượng mỗi ngày', accent: 'yellow' },
  { id: 'super-saver-alkaline', name: 'Super Saver Alkaline', image: '/mock-assets/batteries/super-saver-alkaline.png', descriptor: 'Hiệu năng tiết kiệm', accent: 'yellow' },
  { id: 'eneloop-pro', name: 'eneloop pro', image: '/mock-assets/batteries/eneloop-pro.png', descriptor: 'Sẵn sàng cho cường độ cao', accent: 'navy' },
  { id: 'eneloop', name: 'eneloop', image: '/mock-assets/batteries/eneloop.png', descriptor: 'Pin sạc cho cuộc sống', accent: 'blue' },
  { id: 'button-cell', name: 'Pin nút', image: '/mock-assets/batteries/button-cell.png', descriptor: 'Nhỏ gọn, chính xác', accent: 'silver' },
]

const carouselConfig: BatteryCarouselConfig = {
  referenceSize: { width: 1280, height: 720 },
  initialSlotOrder: [4, 0, 2, 5, 3, 1],
  anchors: [
    { x: 640, y: 295, height: 282, scale: 1, rotation: 0, opacity: 1 },
    { x: 232, y: 30, height: 168, scale: 1, rotation: -18, opacity: 0.96 },
    { x: 350, y: 462, height: 174, scale: 1, rotation: -12, opacity: 0.95 },
    { x: 875, y: 503, height: 155, scale: 1, rotation: -8, opacity: 0.95 },
    { x: 1140, y: 465, height: 184, scale: 1, rotation: 22, opacity: 0.95 },
    { x: 1030, y: 107, height: 166, scale: 1, rotation: 17, opacity: 0.96 },
  ],
  paths: [
    { control1: [526, 218], control2: [350, 140] },
    { control1: [128, 289], control2: [202, 430] },
    { control1: [476, 561], control2: [688, 574] },
    { control1: [976, 563], control2: [1097, 551] },
    { control1: [1220, 382], control2: [1160, 226] },
    { control1: [889, 170], control2: [760, 219] },
  ],
  holdDuration: 1.2,
  transitionDuration: 1.2,
  nameTransitionDuration: 0.3,
  maxHeight: 282,
  focusSizeIncrease: 100,
  reducedScale: 0.65,
  mobileLayout: {
    referenceSize: { width: 390, height: 520 },
    // A loose, layered composition gives the focused battery room to read
    // while the surrounding products can naturally bleed past the viewport.
    anchors: [
      { x: 195, y: 250, height: 258, scale: 1, rotation: 0, opacity: 1 },
      { x: 22, y: 132, height: 154, scale: 1, rotation: -18, opacity: 0.96 },
      { x: 56, y: 412, height: 160, scale: 1, rotation: -13, opacity: 0.95 },
      { x: 334, y: 416, height: 150, scale: 1, rotation: 13, opacity: 0.95 },
      { x: 368, y: 253, height: 174, scale: 1, rotation: 20, opacity: 0.96 },
      { x: 302, y: 96, height: 146, scale: 1, rotation: 15, opacity: 0.96 },
    ],
    paths: [
      { control1: [145, 187], control2: [42, 116] },
      { control1: [-30, 234], control2: [8, 350] },
      { control1: [112, 448], control2: [254, 450] },
      { control1: [396, 390], control2: [425, 314] },
      { control1: [435, 168], control2: [365, 100] },
      { control1: [248, 75], control2: [218, 152] },
    ],
    maxHeight: 258,
    focusSizeIncrease: 56,
    reducedScale: 0.65,
  },
}

const welcomeAssets = {
  mascot: '/mock-assets/mascot/mascot.png',
  background: '/mock-assets/backgrounds/welcome.svg',
}

export function WelcomeFeature({ onStart }: { onStart: () => void }) {
  return <WelcomeStage products={BATTERIES} assets={welcomeAssets} carouselConfig={carouselConfig} onStart={onStart} />
}
