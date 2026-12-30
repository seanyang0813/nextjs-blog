'use client'

import { useState } from 'react'

interface ModeSpec {
  id: string
  n: number
  label: string
  formula: string
  note: string
}

const MODES: ModeSpec[] = [
  {
    id: 'kernel',
    n: 2,
    label: '⊢ hyperlean',
    formula: '467 / 467 · v4.38',
    note: 'zero-dep Rust Lean 4 kernel checker',
  },
  {
    id: 'twist',
    n: 3,
    label: 'E(1,1) twist',
    formula: 'Wₘ ∼ Wₙ ⇔ |m| = |n|',
    note: 'Matsumoto genus-2 power twists',
  },
  {
    id: 'chronos',
    n: 4,
    label: 'DE422 · 14C',
    formula: '1046 — 771 BCE',
    note: 'Western Zhou bronze chronology',
  },
  {
    id: 'play',
    n: 5,
    label: 'draft & sim',
    formula: '5v5 · 40 champs',
    note: 'strategy sims, audio toys & code art',
  },
]

function buildRibbonPath(twist: number, phase: number, amp: number): string {
  const width = 560
  const mid = 22
  const steps = 64
  const parts: string[] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const x = (t * width).toFixed(1)
    const envelope = Math.sin(Math.PI * t)
    const y = (mid + Math.sin(t * Math.PI * twist + phase) * amp * envelope).toFixed(2)
    parts.push(`${i === 0 ? 'M' : 'L'}${x},${y}`)
  }
  return parts.join(' ')
}

export default function FieldRibbon() {
  const [modeIndex, setModeIndex] = useState(0)
  const [hoverShift, setHoverShift] = useState(0)

  const mode = MODES[modeIndex]
  const phase = hoverShift * Math.PI * 0.65

  const primaryPath = buildRibbonPath(mode.n, phase, 13)
  const secondaryPath = buildRibbonPath(mode.n, phase + Math.PI, 10)
  const dotT = 0.25 + ((modeIndex + 1) / (MODES.length + 1)) * 0.5 + hoverShift * 0.14
  const clampedT = Math.max(0.08, Math.min(0.92, dotT))
  const dotX = clampedT * 560
  const dotY =
    22 + Math.sin(clampedT * Math.PI * mode.n + phase) * 13 * Math.sin(Math.PI * clampedT)

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const rel = (event.clientX - rect.left) / rect.width
    setHoverShift((rel - 0.5) * 1.4)
  }

  return (
    <div className="field-ribbon-wrap">
      <button
        id="field-ribbon-btn"
        type="button"
        className="field-ribbon"
        onClick={() => setModeIndex((i) => (i + 1) % MODES.length)}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHoverShift(0)}
        aria-label={`Interactive motif: ${mode.label} (${mode.note}). Click to cycle.`}
        title="Click to cycle through current obsessions"
      >
        <svg
          viewBox="0 0 560 44"
          className="field-ribbon-svg"
          aria-hidden="true"
          preserveAspectRatio="none"
        >
          <line x1="0" y1="22" x2="560" y2="22" className="ribbon-axis" />
          <path d={secondaryPath} className="ribbon-strand-muted" />
          <path d={primaryPath} className="ribbon-strand" />
          <circle cx={dotX} cy={dotY} r="3" className="ribbon-node" />
        </svg>

        <div className="field-ribbon-caption">
          <span className="ribbon-label">{mode.label}</span>
          <span className="ribbon-formula">{mode.formula}</span>
          <span className="ribbon-note">
            {mode.note} · {modeIndex + 1}/{MODES.length}
          </span>
        </div>
      </button>
    </div>
  )
}
