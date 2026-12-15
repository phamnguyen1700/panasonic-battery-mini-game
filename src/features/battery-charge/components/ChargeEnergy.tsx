import { useId } from 'react'

const orbitPath = 'M 50 200 A 190 65 0 1 1 430 200 A 190 65 0 1 1 50 200'

// Matching front/back layers let the trails pass behind the opaque battery body.
export function ChargeEnergy({ layer }: { layer: 'back' | 'front' }) {
  const clipId = useId().replace(/:/g, '')
  return <svg className={`charge-energy charge-energy-${layer}`} viewBox="0 0 480 400" aria-hidden="true">
    <defs>
      <clipPath id={clipId}>
        <rect x="0" y={layer === 'back' ? 0 : 200} width="480" height="200" />
      </clipPath>
    </defs>
    {[-22, 24].map((angle, index) => <g key={angle} transform={`rotate(${angle} 240 200)`}>
      <g clipPath={`url(#${clipId})`}>
        <path className="charge-orbit-guide" d={orbitPath} />
        <path className={`charge-orbit-trail charge-orbit-trail-${index}`} d={orbitPath} />
        <circle className="charge-orbit-spark" r="5">
          <animateMotion path={orbitPath} dur={index === 0 ? '1.4s' : '1.9s'} repeatCount="indefinite" />
        </circle>
      </g>
    </g>)}
  </svg>
}
