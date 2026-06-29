import { Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import Scene from './components/Scene'
import Hud from './components/Hud'
import Hero from './components/Hero'
import { COLORS } from './constants/colors'

function CanvasLoader() {
  return (
    <Html center>
      <div style={{
        color: COLORS.CYAN,
        fontFamily: 'var(--font-mono, monospace)',
        fontSize: '11px',
        letterSpacing: '0.34em',
        textTransform: 'uppercase' as const,
        textShadow: `0 0 8px ${COLORS.CYAN}`,
      }}>
        LOADING // STALL
      </div>
    </Html>
  )
}

function StubSection({ id, label }: { id: string; label: string }) {
  return (
    <section
      id={id}
      style={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: COLORS.NIGHT,
        borderTop: '1px solid rgba(0,229,255,0.06)',
      }}
    >
      <span style={{
        fontFamily: 'var(--font-mono)',
        fontSize: '11px',
        letterSpacing: '0.34em',
        textTransform: 'uppercase' as const,
        color: 'rgba(0,229,255,0.22)',
      }}>
        ◢ {label} // COMING SOON ◣
      </span>
    </section>
  )
}

export default function App() {
  const experienceRef = useRef<HTMLElement>(null)
  const [inView, setInView] = useState(false)

  // Pause the canvas loop when the experience section is off-screen
  useEffect(() => {
    const el = experienceRef.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  // Hero CTA: scroll to #experience (camera enter-dolly wired here when built)
  const handleEnterStall = useCallback(() => {
    document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  return (
    <>
      {/* ── SECTION 1: HERO (100vh) ──────────────────────────────────── */}
      <Hero onEnterStall={handleEnterStall} />

      {/* ── SECTION 2: EXPERIENCE — live R3F (100vh) ─────────────────── */}
      <section
        id="experience"
        ref={experienceRef}
        style={{ position: 'relative', height: '100vh', overflow: 'hidden' }}
      >
        {/* Canvas — z-0 background layer */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0, background: COLORS.NIGHT }}>
          <Canvas
            camera={{ position: [0, 3.5, 6], fov: 58, near: 0.1, far: 100 }}
            gl={{ antialias: false, alpha: false }}
            dpr={[1, 2]}
            frameloop={inView ? 'always' : 'demand'}
            onCreated={({ gl }) => gl.setClearColor(COLORS.NIGHT)}
          >
            <Suspense fallback={<CanvasLoader />}>
              <Scene />
            </Suspense>
          </Canvas>
        </div>

        {/* HUD overlay — z-10, pointer-events:none so OrbitControls work beneath */}
        <div style={{
          position: 'absolute',
          inset: 0,
          zIndex: 10,
          pointerEvents: 'none',
        }}>
          <Hud />
        </div>
      </section>

      {/* ── STUB SECTIONS ────────────────────────────────────────────── */}
      <StubSection id="menu"    label="MENU" />
      <StubSection id="lore"    label="LORE" />
      <StubSection id="find-us" label="FIND US" />
    </>
  )
}
