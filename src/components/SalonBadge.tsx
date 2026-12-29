import { brand } from '../data'
import './SalonBadge.css'

type Props = {
  /** The ring asset; its native width must equal 285.72 * scale */
  ringSrc: string
  scale?: number
}

const TEXT = 'We Don’t Keep Our Beauty Secrets'

// Geometry measured from the Figma "curve quote" group (full-size variant).
const BASE = {
  width: 338,
  height: 300,
  ringLeft: 25.53,
  ringTop: 38.21,
  nameTop: 167,
  nameSize: 28,
  cx: 168.4,
  cy: 168.1,
  rx: 151,
  ry: 146,
  dropY: 6,
  textSize: 21.885,
  tracking: 3.3,
}

export default function SalonBadge({ ringSrc, scale = 1 }: Props) {
  const s = (n: number) => n * scale
  const { cx, cy, rx, ry, dropY } = BASE
  const id = `badge-arc-${scale}`
  const arc = `M ${s(cx - rx)} ${s(cy + dropY)} A ${s(rx)} ${s(ry)} 0 0 1 ${s(cx + rx)} ${s(cy + dropY)}`

  return (
    <div className="badge" style={{ width: s(BASE.width), height: s(BASE.height) }}>
      <img
        className="badge__ring"
        src={ringSrc}
        alt=""
        style={{ left: s(BASE.ringLeft), top: s(BASE.ringTop) }}
      />
      <span
        className="badge__name"
        style={{ left: s(cx), top: s(BASE.nameTop), fontSize: s(BASE.nameSize) }}
      >
        {brand.name}
      </span>
      <svg
        className="badge__text"
        width={s(BASE.width)}
        height={s(BASE.height)}
        viewBox={`0 0 ${s(BASE.width)} ${s(BASE.height)}`}
        aria-label={TEXT}
        role="img"
      >
        <defs>
          <path id={id} d={arc} />
        </defs>
        <text fontSize={s(BASE.textSize)} letterSpacing={s(BASE.tracking)}>
          <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
            {TEXT}
          </textPath>
        </text>
      </svg>
    </div>
  )
}
