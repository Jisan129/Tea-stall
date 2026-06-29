import { useEffect, useRef, useState } from 'react'
// @ts-ignore
import { NeonButton } from '../design-system/Neon Cha Stall Design System/components/hud/NeonButton'
// @ts-ignore
import { GlitchText } from '../design-system/Neon Cha Stall Design System/components/hud/GlitchText'
import './Hero.css'

const COLS = ['var(--neon-cyan)', 'var(--neon-magenta)', 'var(--neon-violet)', 'var(--warm-bulb)']

function RenderSlot() {
  const [failed, setFailed] = useState(false)
  if (failed) {
    return (
      <div className="hero-render-placeholder">◢ DROP 3D STALL RENDER ◣</div>
    )
  }
  return (
    <img
      src="/images/stall-still.png"
      alt="Neon Cha Stall"
      className="hero-render-img"
      onError={() => setFailed(true)}
    />
  )
}

interface HeroProps {
  onEnterStall?: () => void
}

export default function Hero({ onEnterStall }: HeroProps) {
  const skylineRef = useRef<HTMLDivElement>(null)
  const rainRef    = useRef<HTMLDivElement>(null)
  const stageRef   = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const sky   = skylineRef.current
    const stage = stageRef.current
    const rain  = rainRef.current

    const created: HTMLElement[] = []

    if (sky) {
      for (let i = 0; i < 14; i++) {
        const t = document.createElement('div')
        t.className = 'hero-tower'
        t.style.height = (28 + Math.random() * 72) + '%'
        t.style.color  = COLS[i % COLS.length]
        sky.appendChild(t)
        created.push(t)
      }
    }

    if (stage) {
      for (let i = 0; i < 8; i++) {
        const b = document.createElement('div')
        b.className = 'hero-bokeh'
        const s = 8 + Math.random() * 22
        b.style.width      = s + 'px'
        b.style.height     = s + 'px'
        b.style.left       = (Math.random() * 100) + '%'
        b.style.top        = (10 + Math.random() * 40) + '%'
        b.style.background = COLS[i % COLS.length]
        stage.appendChild(b)
        created.push(b)
      }
    }

    if (rain) {
      for (let i = 0; i < 70; i++) {
        const r = document.createElement('i')
        r.style.left              = (Math.random() * 100) + '%'
        r.style.animationDuration = (0.5 + Math.random() * 0.5) + 's'
        r.style.animationDelay   = (-Math.random() * 2) + 's'
        r.style.opacity           = String(0.3 + Math.random() * 0.5)
        rain.appendChild(r)
        created.push(r)
      }
    }

    return () => created.forEach(el => el.remove())
  }, [])

  return (
    <div className="hero-stage" ref={stageRef}>

      {/* Skyline towers */}
      <div className="hero-skyline" ref={skylineRef} />

      {/* Fog layers */}
      <div className="hero-fog hero-fog-far" />

      {/* CSS rain streaks */}
      <div className="hero-rain" ref={rainRef} />

      {/* Floating neon signage */}
      <div className="hero-sign hero-s-cha">
        <span className="sign-bn">নিয়ন চা</span>
        <span className="sign-en">Neon Cha · 24 Hr</span>
      </div>
      <div className="hero-sign hero-s-bis">
        <span className="sign-bn">বিস্কুট</span>
        <span className="sign-en">Biscuit Jar</span>
      </div>
      <div className="hero-sign hero-s-open">
        <span className="sign-bn">খোলা</span>
        <span className="sign-en">Open</span>
      </div>

      {/* Stall: tin roof + warm bloom + render slot */}
      <div className="hero-stall">
        <div className="hero-roof" />
        <div className="hero-bulb-bloom" />
        <div className="hero-render-slot">
          <RenderSlot />
        </div>
      </div>

      {/* Low fog + wet ground reflections */}
      <div className="hero-fog hero-fog-low" />
      <div className="hero-ground">
        <div className="hero-reflect" />
        <div className="hero-reflect hero-reflect-cyan" />
        <div className="hero-reflect hero-reflect-mag" />
      </div>

      {/* HUD overlay */}
      <div className="hero-hud">

        {/* Top bar: brand + nav + ghost CTA */}
        <div className="hero-topbar">
          <div className="hero-brand">
            <span className="hero-brand-mark" />
            NEON CHA // SECTOR-07
          </div>
          <nav className="hero-nav">
            <a href="#menu">Menu</a>
            <a href="#experience">The Stall</a>
            <a href="#lore">Lore</a>
            <a href="#find-us">Find Us</a>
          </nav>
          <NeonButton variant="ghost" size="sm">Order ▸</NeonButton>
        </div>

        {/* Centre: kicker + glitch headline + sub + CTAs */}
        <div className="hero-center">
          <div className="hero-kicker">// Last analog stall on a wet street</div>
          <GlitchText as="div" size="clamp(44px,7.5vw,96px)" intensity="med">
            এক কাপ চা
          </GlitchText>
          <p className="hero-sub">
            Warm bulb inside. Cold neon outside. A clay stove, an aluminium kettle,
            and rain on the tin roof — rendered for the year 2089.
          </p>
          <div className="hero-cta">
            <NeonButton variant="cool" size="lg" icon="▸">Order Cha</NeonButton>
            <NeonButton variant="hot" size="lg" onClick={onEnterStall}>
              Enter the Stall
            </NeonButton>
          </div>
        </div>

        {/* Corner telemetry */}
        <div className="hero-corner hero-c-bl">
          <div><span className="hero-dot" />STALL ONLINE</div>
          KETTLE <b>96°C</b> · QUEUE <b>07</b><br />
          RAIN <b>HEAVY</b> · FOG <b>0.62</b>
        </div>
        <div className="hero-corner hero-c-br">
          LAT <b>23.81° N</b><br />
          LON <b>90.41° E</b><br />
          FRAME <b>01 / 04</b>
        </div>

      </div>

      {/* CRT overlays */}
      <div className="hero-scan" />
      <div className="hero-vig" />

    </div>
  )
}
