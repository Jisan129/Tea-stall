import { useMemo } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const COUNT     = 500   // drop count — lower if perf is tight
const SPREAD    = 18    // XZ radius of the rain volume (world units)
const HEIGHT    = 14    // spawn ceiling
const SPEED_MIN = 10    // units/s
const SPEED_MAX = 16
const STREAK    = 0.22  // vertical length of each streak

export default function Rain() {
  const { geo, vel } = useMemo(() => {
    // LineSegments buffer: 2 vertices per drop (top + bottom of streak)
    const pos = new Float32Array(COUNT * 6)
    const vel = new Float32Array(COUNT)

    for (let i = 0; i < COUNT; i++) {
      const x = (Math.random() - 0.5) * SPREAD
      const y = Math.random() * HEIGHT
      const z = (Math.random() - 0.5) * SPREAD
      pos[i * 6 + 0] = x;  pos[i * 6 + 1] = y;           pos[i * 6 + 2] = z
      pos[i * 6 + 3] = x;  pos[i * 6 + 4] = y - STREAK;  pos[i * 6 + 5] = z
      vel[i] = SPEED_MIN + Math.random() * (SPEED_MAX - SPEED_MIN)
    }

    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    return { geo, vel }
  }, [])

  useFrame((_, delta) => {
    const pos = geo.attributes.position as THREE.BufferAttribute
    const arr = pos.array as Float32Array

    for (let i = 0; i < COUNT; i++) {
      const drop = vel[i] * delta
      arr[i * 6 + 1] -= drop  // top y
      arr[i * 6 + 4] -= drop  // bottom y
      // Reset above when bottom passes the floor
      if (arr[i * 6 + 4] < -1) {
        const y = HEIGHT + Math.random() * 2
        arr[i * 6 + 1] = y
        arr[i * 6 + 4] = y - STREAK
      }
    }
    pos.needsUpdate = true
  })

  return (
    <lineSegments geometry={geo}>
      <lineBasicMaterial
        color="#A6BACE"
        transparent
        opacity={0.2}
        depthWrite={false}
      />
    </lineSegments>
  )
}
