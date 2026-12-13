import type { ImgHTMLAttributes } from 'react'

export function AssetImage({ draggable = false, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  return <img {...props} draggable={draggable} />
}
