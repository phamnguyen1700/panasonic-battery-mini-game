import { CHARGE_LEVELS } from '../hooks/useBatteryCharge'

export function ChargeBattery({ level }: { level: number }) {
  return <span className={`charge-battery${level === CHARGE_LEVELS ? ' is-charged' : ''}`} aria-hidden="true">
    <span className="charge-terminal" />
    <span className="charge-battery-body">
      <span className="charge-cells">
        {Array.from({ length: CHARGE_LEVELS }, (_, index) => (
          <span key={index} className={`charge-cell${index < level ? ' is-filled' : ''}`}>
            <span className="charge-cell-fill" />
          </span>
        ))}
      </span>
    </span>
  </span>
}
