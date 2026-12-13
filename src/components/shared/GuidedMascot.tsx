import { AssetImage } from './AssetImage'
import { MascotGuideBubble } from './MascotGuideBubble'

type GuidedMascotProps = {
  src: string
  alt: string
  guideText: string
  className: string
  bubbleClassName?: string
  imageClassName?: string
}

export function GuidedMascot({ src, alt, guideText, className, bubbleClassName, imageClassName }: GuidedMascotProps) {
  return (
    <div className={`guided-mascot ${className}`}>
      <MascotGuideBubble className={bubbleClassName}>{guideText}</MascotGuideBubble>
      <AssetImage className={imageClassName} src={src} alt={alt} />
    </div>
  )
}
