import { useEffect, useRef, useState } from 'react'
import { clienteConfig } from '../config/cliente'

type WheelItem = {
  option: string
  image: { uri: string; sizeMultiplier?: number; offsetY?: number }
}

type Props = {
  data: WheelItem[]
  mustSpin: boolean
  prizeIndex: number
  onSpinEnd: () => void
}

const SIZE = 800
const CENTER = SIZE / 2
const RADIUS = 360
/** Grosor del aro amarillo; el trazo va mitad adentro / mitad afuera de r=RADIUS. */
const OUTER_RING_STROKE = 22
/** Radio hasta donde llegan las líneas blancas (antes del borde amarillo). */
const DIVIDER_END_R = RADIUS - OUTER_RING_STROKE / 2 
const HUB_RADIUS = 44
const ICON_BASE = 580
const FULL_TURNS = 6
const SPIN_DURATION = 4000

/** Puntero fijo arriba (12 en punto) → 270° en el mismo sistema que cos/sin (90° = abajo). */
const POINTER_DEG = 270

export default function WheelSVG({
  data,
  mustSpin,
  prizeIndex,
  onSpinEnd,
}: Props) {
  const [rotation, setRotation] = useState(0)
  const rotationRef = useRef(0)
  const { accentColorHex } = clienteConfig.theme

  const sliceAngle = 360 / data.length

  useEffect(() => {
    if (!mustSpin) return

    const currentRotation = rotationRef.current % 360
    const sliceCenter = prizeIndex * sliceAngle + sliceAngle / 2

    const delta =
      FULL_TURNS * 360 +
      (POINTER_DEG - sliceCenter - currentRotation)

    const newRotation = rotationRef.current + delta
    rotationRef.current = newRotation
    setRotation(newRotation)

    const timer = setTimeout(onSpinEnd, SPIN_DURATION)
    return () => clearTimeout(timer)
  }, [mustSpin, prizeIndex, sliceAngle, onSpinEnd])

  return (
    <div className="relative w-full h-full">
      <svg
        viewBox={`0 0 ${SIZE} ${SIZE}`}
        className="w-full h-full"
        style={{
          transform: `rotate(${rotation}deg)`,
          transition: mustSpin
            ? `transform ${SPIN_DURATION}ms cubic-bezier(0.25, 0.1, 0.25, 1)`
            : 'none',
        }}
      >
        <circle
          cx={CENTER}
          cy={CENTER}
          r={RADIUS}
          fill="none"
          stroke={accentColorHex}
          strokeWidth={OUTER_RING_STROKE}
        />

        {data.map((item, index) => {
          const angle = index * sliceAngle
          const iconAngle = angle + sliceAngle / 2
          const pull = item.image.offsetY ?? 0
          const iconR = RADIUS - 122 - pull

          const x =
            CENTER + Math.cos((iconAngle * Math.PI) / 180) * iconR
          const y =
            CENTER + Math.sin((iconAngle * Math.PI) / 180) * iconR

          const mult = item.image.sizeMultiplier ?? 0.7
          const side = ICON_BASE * mult

          return (
            <g key={item.option}>
              <line
                x1={CENTER}
                y1={CENTER}
                x2={
                  CENTER +
                  Math.cos((angle * Math.PI) / 180) * DIVIDER_END_R
                }
                y2={
                  CENTER +
                  Math.sin((angle * Math.PI) / 180) * DIVIDER_END_R
                }
                stroke="#ffffff"
                strokeWidth={6.5}
              />

              <image
                href={item.image.uri}
                x={x - side / 2}
                y={y - side / 2}
                width={side}
                height={side}
                transform={`rotate(${iconAngle + 90} ${x} ${y})`}
              />
            </g>
          )
        })}

        <circle
          cx={CENTER}
          cy={CENTER}
          r={HUB_RADIUS}
          fill={accentColorHex}
          stroke="none"
        />
      </svg>
    </div>
  )
}
