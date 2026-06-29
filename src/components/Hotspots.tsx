import { useRef, useState } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { COLORS } from '../constants/colors'

// ──────────────────────────────────────────────────────────────────────────────
// EDITABLE HOTSPOT POSITIONS
// The GLB contains a single unnamed mesh, so there are no mesh names to target.
// Move these [x, y, z] triples until the labels float over the right part of
// the model. The scene is normalised to ~5 units max-dimension, floor at y = 0.
// ──────────────────────────────────────────────────────────────────────────────

// চা কেটল — the kettle on the counter (centre-ish, upper half)
export const KETTLE_POS: [number, number, number]  = [ 0.0,  1.8,  0.5]

// ক্যাবিনেট — the orange display cabinet / biscuit jars (right side, lower)
export const CABINET_POS: [number, number, number] = [ 1.4,  0.9,  0.2]

// নিয়ন চিহ্ন — the neon signboard (top of the stall)
export const SIGN_POS: [number, number, number]    = [ 0.0,  3.2,  0.1]

// Sphere radius of the invisible hover target (world units)
const SPHERE_R = 0.38

// ──────────────────────────────────────────────────────────────────────────────
// Single Hotspot
// ──────────────────────────────────────────────────────────────────────────────

interface HotspotDef {
  position: [number, number, number]
  accent: string        // neon colour for the light + label
  lightDistance?: number
  sphere?: number
  label: { bn: string; en: string; readout: string }
  labelOffset?: [number, number, number]
}

function Hotspot({
  position,
  accent,
  lightDistance = 3.5,
  sphere = SPHERE_R,
  label,
  labelOffset = [0, 0.5, 0],
}: HotspotDef) {
  const { gl } = useThree()
  const [hovered, setHovered] = useState(false)
  const lightRef = useRef<THREE.PointLight>(null)

  // Pulse the point light: lerp toward a sine-modulated target when hovered,
  // lerp back to 0 when not hovered.
  useFrame((state, delta) => {
    if (!lightRef.current) return
    const pulse = 0.65 + Math.sin(state.clock.elapsedTime * 4.5) * 0.35
    const target = hovered ? 14 * pulse : 0
    lightRef.current.intensity = THREE.MathUtils.lerp(
      lightRef.current.intensity,
      target,
      delta * 10,
    )
  })

  return (
    <group position={position}>

      {/* ── Invisible hover sphere ───────────────────────────────────────── */}
      <mesh
        onPointerOver={(e) => {
          e.stopPropagation()
          gl.domElement.style.cursor = 'pointer'
          setHovered(true)
        }}
        onPointerOut={() => {
          gl.domElement.style.cursor = 'auto'
          setHovered(false)
        }}
      >
        <sphereGeometry args={[sphere, 8, 8]} />
        {/* Transparent — only here for raycasting */}
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>

      {/* ── Pulsing coloured light — illuminates nearby geometry ─────────── */}
      <pointLight
        ref={lightRef}
        color={accent}
        intensity={0}
        distance={lightDistance}
        decay={2}
      />

      {/* ── Floating label — only when hovered ───────────────────────────── */}
      {hovered && (
        <Html
          position={labelOffset}
          center
          distanceFactor={6}
          style={{ pointerEvents: 'none' }}
          zIndexRange={[20, 30]}
        >
          <div style={{
            background: 'rgba(6,9,16,0.90)',
            border: `1px solid ${accent}80`,
            borderRadius: '2px',
            padding: '8px 12px',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
            boxShadow: `0 0 20px ${accent}22, inset 0 0 14px rgba(0,0,0,0.5)`,
            whiteSpace: 'nowrap',
            minWidth: '150px',
            pointerEvents: 'none',
            // Chamfer top-left corner to match design system panels
            clipPath: 'polygon(8px 0, 100% 0, 100% 100%, 0 100%, 0 8px)',
          }}>

            {/* Bangla-leading header row */}
            <div style={{
              display: 'flex',
              alignItems: 'baseline',
              gap: '7px',
              paddingBottom: '5px',
              marginBottom: '5px',
              borderBottom: `1px solid ${accent}33`,
            }}>
              <span style={{
                fontFamily: 'var(--font-bangla)',
                fontSize: '14px',
                fontWeight: 600,
                color: accent,
                textShadow: `0 0 10px ${accent}`,
                lineHeight: 1,
              }}>
                {label.bn}
              </span>
              <span style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '9px',
                letterSpacing: '0.3em',
                color: `${accent}aa`,
                textTransform: 'uppercase',
              }}>
                · {label.en}
              </span>
            </div>

            {/* Telemetry readout */}
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: '10px',
              letterSpacing: '0.18em',
              color: 'var(--text-secondary)',
              textTransform: 'uppercase',
              lineHeight: 1.5,
            }}>
              {label.readout}
            </div>

          </div>
        </Html>
      )}

    </group>
  )
}

// ──────────────────────────────────────────────────────────────────────────────
// Exported component — add to Scene.tsx
// ──────────────────────────────────────────────────────────────────────────────

export default function Hotspots() {
  return (
    <>
      {/* চা কেটল · KETTLE */}
      <Hotspot
        position={KETTLE_POS}
        accent={COLORS.WARM_BULB}
        lightDistance={3.5}
        label={{ bn: 'চা কেটল', en: 'KETTLE', readout: '96°C · BREWING' }}
      />

      {/* ক্যাবিনেট · DISPLAY CABINET */}
      <Hotspot
        position={CABINET_POS}
        accent={COLORS.CYAN}
        lightDistance={3}
        label={{ bn: 'ক্যাবিনেট', en: 'CABINET', readout: '৳5 / CUP · QUEUE 07' }}
      />

      {/* নিয়ন চিহ্ন · NEON SIGN */}
      <Hotspot
        position={SIGN_POS}
        accent={COLORS.MAGENTA}
        lightDistance={4}
        sphere={0.5}
        label={{ bn: 'নিয়ন চিহ্ন', en: 'NEON SIGN', readout: 'OPEN · SIGNAL STRONG' }}
      />
    </>
  )
}
