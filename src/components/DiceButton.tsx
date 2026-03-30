'use client'

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'

// ── Constants ────────────────────────────────────────────────────────────────

const SIZE = 112          // cube side in px
const HALF = SIZE / 2
const BASE_RX = -22       // isometric rest angle
const BASE_RY = 28
const ROLL_MS = 950

// ── Dot positions [top%, left%] per face ─────────────────────────────────────

const DOTS: Record<number, [number, number][]> = {
  1: [[50, 50]],
  2: [[27, 73], [73, 27]],
  3: [[22, 78], [50, 50], [78, 22]],
  4: [[27, 27], [27, 73], [73, 27], [73, 73]],
  5: [[27, 27], [27, 73], [50, 50], [73, 27], [73, 73]],
  6: [[22, 27], [50, 27], [78, 27], [22, 73], [50, 73], [78, 73]],
}

// Extra rotation delta (added to current) that brings each face to front
const FACE_DELTAS = [
  { rx: 0,    ry: 0   },   // face 1
  { rx: -90,  ry: 0   },   // face 2 (top)
  { rx: 0,    ry: -90 },   // face 3 (right)
  { rx: 0,    ry: 90  },   // face 4 (left)
  { rx: 90,   ry: 0   },   // face 5 (bottom)
  { rx: 0,    ry: 180 },   // face 6 (back)
]

// ── Face component ───────────────────────────────────────────────────────────

function Face({ dots, shade = 1 }: { dots: [number, number][]; shade?: number }) {
  return (
    <div style={{
      position: 'absolute', inset: 0,
      borderRadius: 18,
      background: `rgba(20, 16, 60, ${0.85 + shade * 0.1})`,
      border: `1.5px solid rgba(124,58,237,${0.3 + shade * 0.25})`,
      boxShadow: `inset 0 0 ${18 * shade}px rgba(124,58,237,${0.08 * shade})`,
      backfaceVisibility: 'hidden',
    }}>
      {dots.map(([top, left], i) => (
        <div key={i} style={{
          position: 'absolute',
          top: `${top}%`, left: `${left}%`,
          transform: 'translate(-50%, -50%)',
          width: 13, height: 13, borderRadius: '50%',
          background: `rgba(167,139,250,${0.4 + shade * 0.6})`,
          boxShadow: shade > 0.7 ? '0 0 7px rgba(167,139,250,.65)' : 'none',
        }} />
      ))}
    </div>
  )
}

// ── Public API ───────────────────────────────────────────────────────────────

export interface DiceHandle {
  roll: () => Promise<void>
}

interface DiceButtonProps {
  count: number
  onClick: () => void
  disabled: boolean
  hasDrawn: boolean
}

// ── Component ────────────────────────────────────────────────────────────────

export const DiceButton = forwardRef<DiceHandle, DiceButtonProps>(
  function DiceButton({ count, onClick, disabled, hasDrawn }, ref) {
    const isEmpty = count === 0
    const clickable = !isEmpty && !hasDrawn && !disabled

    // Accumulated rotation so each roll continues from the last
    const rotRef = useRef({ x: BASE_RX, y: BASE_RY })
    const [rot, setRot] = useState({ x: BASE_RX, y: BASE_RY })

    // Reference to the raw 3D cube DOM node
    const cubeRef = useRef<HTMLDivElement>(null)

    // Reference to active animation — cancelled after React syncs the style
    const animRef = useRef<Animation | null>(null)

    // Once React writes the new transform to the DOM, it's safe to cancel fill
    useEffect(() => {
      if (animRef.current) {
        animRef.current.cancel()
        animRef.current = null
      }
    }, [rot])

    // Expose roll() so AppClient can await it
    useImperativeHandle(ref, () => ({
      roll() {
        return new Promise<void>((resolve) => {
          const el = cubeRef.current
          if (!el) { setTimeout(resolve, ROLL_MS); return }

          const { x, y } = rotRef.current
          const delta = FACE_DELTAS[Math.floor(Math.random() * FACE_DELTAS.length)]
          const tx = x + 3 * 360 + delta.rx
          const ty = y + 3 * 360 + delta.ry

          const anim = el.animate(
            [
              { transform: `rotateX(${x}deg)   rotateY(${y}deg)   rotateZ(0deg)` },
              { transform: `rotateX(${x+130}deg) rotateY(${y+220}deg) rotateZ(28deg)`,  offset: 0.22 },
              { transform: `rotateX(${x+310}deg) rotateY(${y+460}deg) rotateZ(-20deg)`, offset: 0.45 },
              { transform: `rotateX(${x+570}deg) rotateY(${y+740}deg) rotateZ(16deg)`,  offset: 0.68 },
              { transform: `rotateX(${tx-10}deg) rotateY(${ty-7}deg)  rotateZ(3deg)`,   offset: 0.87 },
              { transform: `rotateX(${tx}deg)    rotateY(${ty}deg)    rotateZ(0deg)` },
            ],
            { duration: ROLL_MS, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' }
          )

          animRef.current = anim
          rotRef.current = { x: tx, y: ty }

          anim.onfinish = () => {
            // Update React state → triggers re-render with final transform
            // → useEffect cancels the animation fill cleanly
            setRot({ x: tx, y: ty })
            resolve()
          }
        })
      },
    }))

    return (
      <div style={{
        display: 'flex', flexDirection: 'column', alignItems: 'center',
        padding: '16px 0 4px', gap: 20,
      }}>

        {/* ── Clickable wrapper (filter lives here, NOT on preserve-3d) ── */}
        <div
          onClick={clickable ? onClick : undefined}
          role={clickable ? 'button' : undefined}
          tabIndex={clickable ? 0 : undefined}
          aria-label="Sortear tarefa"
          onKeyDown={clickable ? (e) => {
            if (e.key === 'Enter' || e.key === ' ') onClick()
          } : undefined}
          style={{
            width: SIZE + 64, height: SIZE + 64,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: clickable ? 'pointer' : (hasDrawn ? 'default' : 'not-allowed'),
            opacity: isEmpty ? 0.45 : 1,
            // ⚠️ filter must NOT be on an ancestor that has preserve-3d children
            filter: clickable
              ? 'drop-shadow(0 0 26px rgba(124,58,237,.55))'
              : 'drop-shadow(0 0 8px rgba(124,58,237,.15))',
            transition: 'filter .25s, opacity .2s',
          }}
        >
          {/* ── Perspective container ── */}
          <div style={{ perspective: 560, perspectiveOrigin: '50% 50%' }}>

            {/* ── Rotating cube — NO filter, NO overflow hidden here ── */}
            <div
              ref={cubeRef}
              style={{
                width: SIZE, height: SIZE,
                position: 'relative',
                transformStyle: 'preserve-3d',
                transform: `rotateX(${rot.x}deg) rotateY(${rot.y}deg)`,
              }}
            >
              {/* Front  – 1 (brightest, faces viewer) */}
              <div style={{ position: 'absolute', width: SIZE, height: SIZE, transform: `translateZ(${HALF}px)` }}>
                <Face dots={DOTS[1]} shade={1} />
              </div>
              {/* Back   – 6 */}
              <div style={{ position: 'absolute', width: SIZE, height: SIZE, transform: `rotateY(180deg) translateZ(${HALF}px)` }}>
                <Face dots={DOTS[6]} shade={0.5} />
              </div>
              {/* Right  – 3 */}
              <div style={{ position: 'absolute', width: SIZE, height: SIZE, transform: `rotateY(90deg) translateZ(${HALF}px)` }}>
                <Face dots={DOTS[3]} shade={0.75} />
              </div>
              {/* Left   – 4 */}
              <div style={{ position: 'absolute', width: SIZE, height: SIZE, transform: `rotateY(-90deg) translateZ(${HALF}px)` }}>
                <Face dots={DOTS[4]} shade={0.6} />
              </div>
              {/* Top    – 2 */}
              <div style={{ position: 'absolute', width: SIZE, height: SIZE, transform: `rotateX(90deg) translateZ(${HALF}px)` }}>
                <Face dots={DOTS[2]} shade={0.85} />
              </div>
              {/* Bottom – 5 */}
              <div style={{ position: 'absolute', width: SIZE, height: SIZE, transform: `rotateX(-90deg) translateZ(${HALF}px)` }}>
                <Face dots={DOTS[5]} shade={0.45} />
              </div>
            </div>
          </div>
        </div>

        {isEmpty && (
          <p style={{
            fontSize: 14, color: 'var(--t3)',
            textAlign: 'center', lineHeight: 1.6, marginTop: -8,
          }}>
            Adicione tarefas abaixo<br />para começar a sortear.
          </p>
        )}
      </div>
    )
  }
)
