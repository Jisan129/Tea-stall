import { useEffect, useState } from 'react'
// Design-system HUD components — types come from sibling .d.ts files
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore - .jsx resolved by Vite; types from .d.ts companion
import { HudPanel }   from '../design-system/Neon Cha Stall Design System/components/hud/HudPanel'
// @ts-ignore
import { GlitchText } from '../design-system/Neon Cha Stall Design System/components/hud/GlitchText'
// @ts-ignore
import { NeonSign }   from '../design-system/Neon Cha Stall Design System/components/hud/NeonSign'
// @ts-ignore
import { NeonButton } from '../design-system/Neon Cha Stall Design System/components/hud/NeonButton'
// @ts-ignore
import { NeonBadge }  from '../design-system/Neon Cha Stall Design System/components/hud/NeonBadge'
// @ts-ignore
import { ScanFrame }  from '../design-system/Neon Cha Stall Design System/components/hud/ScanFrame'
import './Hud.css'

// ── Live clock ────────────────────────────────────────────────────────────────

function formatTime() {
  return new Date().toLocaleTimeString('en-GB', {
    hour: '2-digit', minute: '2-digit', second: '2-digit',
  })
}

function useClock() {
  const [t, setT] = useState(formatTime)
  useEffect(() => {
    const id = setInterval(() => setT(formatTime()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

// ── Shared readout style ──────────────────────────────────────────────────────

const readout: React.CSSProperties = {
  fontFamily: 'var(--font-mono)',
  fontSize: 'var(--fs-hud)',
  letterSpacing: 'var(--tracking-mono)',
  color: 'var(--text-secondary)',
  textTransform: 'uppercase',
  lineHeight: 1.7,
  marginTop: 5,
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function Hud() {
  const clock = useClock()

  return (
    /*
      ScanFrame used as the full-viewport shell:
      - Adds cyan corner brackets at the 4 viewport edges
      - style override: absolute + flex column to fill the fixed HUD parent
      - sweep={false}: no scan sweep at viewport scale — too distracting
    */
    <ScanFrame
      accent="cyan"
      sweep={false}
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >

      {/* ── TOP ROW ──────────────────────────────────────────────────────── */}
      <div className="hud-top">

        {/* ── TOP-LEFT: sector / location / atmosphere ─────────────────── */}
        <HudPanel
          label="◢ SECTOR // DHAKA-04"
          accent="cyan"
          status="ONLINE"
          style={{ minWidth: 230 }}
        >
          <NeonBadge tone="ok" solid>STALL ONLINE</NeonBadge>
          <div className="hud-readout">23.81°N &nbsp;·&nbsp; 90.41°E</div>
          <div className="hud-readout">FOG 0.62 &nbsp;·&nbsp; RAIN HEAVY</div>
        </HudPanel>

        {/* ── TOP-RIGHT: telemetry / time ──────────────────────────────── */}
        <div className="hud-panel-tr">
          <HudPanel
            label="TELEMETRY"
            accent="magenta"
            status={clock}
            style={{ minWidth: 230, textAlign: 'right' as const }}
          >
            <div className="hud-readout">KETTLE &nbsp;96°C &nbsp;·&nbsp; QUEUE &nbsp;07</div>
            <div className="hud-readout">SIGNAL &nbsp;◖◖◖◗◗ &nbsp;·&nbsp; ALT &nbsp;4M</div>
          </HudPanel>
        </div>

      </div>

      {/* ── SPACER: canvas visible here ─────────────────────────────────── */}
      <div className="hud-mid" />

      {/* ── BOTTOM-LEFT: brand / hero copy / CTA ────────────────────────── */}
      <div className="hud-brand">

        {/*
          NeonSign: Bangla leads (soul of the brand), Latin sub-label follows.
          Rule: চা first, CHA second. Separator: ·
        */}
        <NeonSign
          bn="নিয়ন চা"
          en="NEON CHA · চা স্টল // 04"
          color="cyan"
        />

        {/*
          GlitchText headline: Bangla, bilingual tradition — no Latin parallel needed here,
          the GlitchText IS the moment. clamp() keeps it readable at all widths.
        */}
        <GlitchText
          as="h1"
          size="clamp(1.8rem, 4.5vw, 3.2rem)"
          intensity="med"
          style={{ marginTop: 10 }}
        >
          এক কাপ চা
        </GlitchText>

        {/* Tagline: machine-clipped, mono, impersonal voice (readme rule) */}
        <p className="hud-tagline">
          // Last analog stall on a wet street
        </p>

        {/*
          NeonButton: pointer-events:auto so it intercepts clicks
          above the canvas. OrbitControls still works on the canvas
          everywhere else.
        */}
        <NeonButton
          variant="cool"
          icon="▸"
          style={{ marginTop: 14, pointerEvents: 'auto' }}
        >
          Enter the Stall
        </NeonButton>

      </div>

    </ScanFrame>
  )
}
