import { GuidedMascot } from '../../../components/shared/GuidedMascot'

type MascotProps = { src: string }

export function Mascot({ src }: MascotProps) {
  return <GuidedMascot className="mascot-wrap" bubbleClassName="welcome-guide-bubble" imageClassName="welcome-mascot" src={src} alt="Panasonic mascot" guideText={"Ch\u00e0o b\u1ea1n! B\u1ea5m B\u1eaeT \u0110\u1ea6U \u0111\u1ec3 ch\u01a1i nh\u00e9!"} />
}
