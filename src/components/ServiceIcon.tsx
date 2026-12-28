import type { CSSProperties } from 'react'
import { serviceIcons, type ServiceId } from './serviceIcons'

type Props = {
  id: ServiceId
  className?: string
  style?: CSSProperties
}

export default function ServiceIcon({ id, className, style }: Props) {
  const icon = serviceIcons[id]
  return (
    <div
      className={className}
      style={{ position: 'relative', width: icon.size, height: icon.size, ...style }}
    >
      {icon.layers.map((layer) => (
        <img
          key={layer.src}
          src={layer.src}
          alt=""
          style={{ position: 'absolute', left: layer.left, top: layer.top }}
        />
      ))}
    </div>
  )
}
