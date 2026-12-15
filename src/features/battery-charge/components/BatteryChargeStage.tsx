import { useRef } from 'react'
import { GuidedMascot } from '../../../components/shared/GuidedMascot'
import { BATTERY_TOPICS } from '../../../game/batteryTopics'
import type { BatteryChargeFeatureProps } from '../index'
import { CHARGE_LEVELS, useBatteryCharge } from '../hooks/useBatteryCharge'
import { ChargeBattery } from './ChargeBattery'
import { ChargeEnergy } from './ChargeEnergy'

export function BatteryChargeStage(props: BatteryChargeFeatureProps) {
  const stage = useRef<HTMLElement>(null)
  const { level, phase, startCharging } = useBatteryCharge(props, stage)
  const busy = phase !== 'idle'
  const topic = props.battery ? BATTERY_TOPICS[props.battery.id] : ''

  return <section ref={stage} className={`charging-scene is-${phase}`}>
    <GuidedMascot className="mascot-wrap charge-mascot" bubbleClassName="welcome-guide-bubble"
      src="/mock-assets/mascot/mascot.png" alt="Panasonic mascot"
      guideText="Chạm để sạc pin và khám phá đề tài nhé!" />
    <div className="charge-heading">
      <h1>Sạc pin khám phá đề tài</h1>
      <p>{busy ? 'Nạp đầy năng lượng để khám phá!' : 'Chạm vào pin để bắt đầu'}</p>
    </div>
    <div className="charge-stage">
      <div className="charge-topic" role="status" aria-live="polite">
        {phase === 'revealing' && <><span>Đề tài của bạn</span><strong>{topic}</strong></>}
      </div>
      <div className="charge-aura" aria-hidden="true" />
      {busy && <ChargeEnergy layer="back" />}
      <button className="charge-button" type="button" onClick={startCharging} disabled={busy} aria-label="Chạm để bắt đầu sạc pin">
        <ChargeBattery level={level} />
      </button>
      {busy && <ChargeEnergy layer="front" />}
      <div className="charge-shadow" aria-hidden="true" />
      <div className="charge-readout" role="progressbar" aria-label="Mức sạc pin" aria-valuemin={0} aria-valuemax={CHARGE_LEVELS} aria-valuenow={level} aria-valuetext={`${level} trên ${CHARGE_LEVELS} vạch`}>
        <strong>{level}<span> / {CHARGE_LEVELS}</span></strong>
        <p>{phase === 'revealing' ? 'Sẵn sàng khám phá!' : busy ? 'Đang sạc năng lượng…' : 'Sạc đầy pin để mở đề tài'}</p>
      </div>
    </div>
  </section>
}
