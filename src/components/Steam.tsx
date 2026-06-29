import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

// ── Emitter position — nudge these to sit over the kettle ────────────────────
export const STEAM_X =  0.0
export const STEAM_Y =  1.9   // height of the kettle spout (world units)
export const STEAM_Z =  0.0
// ─────────────────────────────────────────────────────────────────────────────

const COUNT    = 28
const SPREAD   = 0.07   // spawn radius at the spout
const RISE     = 0.28   // vy (units/s upward)
const DRIFT    = 0.05   // max XZ drift speed
const LIFE_MIN = 1.8    // seconds
const LIFE_MAX = 3.2

interface Particle {
  x: number; y: number; z: number
  vx: number; vy: number; vz: number
  life: number    // seconds remaining
  maxLife: number
}

function spawn(scatter: boolean): Particle {
  const maxLife = LIFE_MIN + Math.random() * (LIFE_MAX - LIFE_MIN)
  return {
    x:  (Math.random() - 0.5) * SPREAD,
    y:  scatter ? Math.random() * RISE * maxLife : 0,
    z:  (Math.random() - 0.5) * SPREAD,
    vx: (Math.random() - 0.5) * DRIFT,
    vy: RISE + Math.random() * 0.12,
    vz: (Math.random() - 0.5) * DRIFT,
    life: scatter ? Math.random() * maxLife : maxLife,
    maxLife,
  }
}

export default function Steam() {
  const particles = useRef<Particle[]>(
    Array.from({ length: COUNT }, () => spawn(true))
  )

  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(COUNT * 3), 3))
    return g
  }, [])

  useFrame((_, delta) => {
    const pos = geo.attributes.position as THREE.BufferAttribute
    const arr = pos.array as Float32Array

    particles.current.forEach((p, i) => {
      p.life -= delta
      if (p.life <= 0) Object.assign(p, spawn(false))

      p.x += p.vx * delta
      p.y += p.vy * delta
      p.z += p.vz * delta

      arr[i * 3 + 0] = p.x
      arr[i * 3 + 1] = p.y
      arr[i * 3 + 2] = p.z
    })
    pos.needsUpdate = true
  })

  return (
    // Group is the easy-to-move anchor — change STEAM_X/Y/Z above, not here
    <group position={[STEAM_X, STEAM_Y, STEAM_Z]}>
      <points geometry={geo}>
        <pointsMaterial
          color="#B8CFD8"
          size={0.14}
          transparent
          opacity={0.38}
          sizeAttenuation
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  )
}
