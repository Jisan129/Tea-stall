import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

// Name fragments that identify neon/signage/lamp materials in the GLB
const SIGN_KEYWORDS = ['neon', 'sign', 'light', 'lamp', 'glow', 'tube', 'led', 'bulb', 'emissive']

interface FlickerState {
  timer: number   // seconds until next state change
  value: number   // current intensity multiplier [0, 1]
  base: number    // the material's original emissiveIntensity (restored on unmount)
}

export default function NeonFlicker() {
  const { scene } = useGLTF('/models/cha-stall.glb')

  // Collect target materials once after the model loads
  const targets = useMemo<THREE.MeshStandardMaterial[]>(() => {
    const seen = new Set<THREE.MeshStandardMaterial>()

    scene.traverse((node) => {
      if (!(node instanceof THREE.Mesh)) return
      const mats = Array.isArray(node.material) ? node.material : [node.material]

      mats.forEach((m) => {
        if (!(m instanceof THREE.MeshStandardMaterial) || seen.has(m)) return
        const name = m.name.toLowerCase()
        const isNamedSign = SIGN_KEYWORDS.some((kw) => name.includes(kw))
        const hasEmissive   = m.emissiveIntensity > 0 &&
                              !m.emissive.equals(new THREE.Color(0, 0, 0))
        if (isNamedSign || hasEmissive) seen.add(m)
      })
    })

    return [...seen]
  }, [scene])

  const states = useRef<FlickerState[]>([])

  useLayoutEffect(() => {
    // Stagger initial timers so materials don't all flicker in sync
    states.current = targets.map((m) => ({
      timer: Math.random() * 0.6,
      value: 1,
      base: m.emissiveIntensity,
    }))
    // Cleanup: restore original intensities on unmount
    return () => {
      targets.forEach((m, i) => {
        m.emissiveIntensity = states.current[i]?.base ?? m.emissiveIntensity
      })
    }
  }, [targets])

  useFrame((_, delta) => {
    targets.forEach((mat, i) => {
      const s = states.current[i]
      if (!s) return

      s.timer -= delta
      if (s.timer > 0) return

      // State machine: weighted toward "on", with rare stutters
      const r = Math.random()
      if (r < 0.04) {
        // Hard cut — brief near-off (failing tube)
        s.value = 0.04 + Math.random() * 0.08
        s.timer = 0.03 + Math.random() * 0.07
      } else if (r < 0.14) {
        // Dim buzz
        s.value = 0.35 + Math.random() * 0.30
        s.timer = 0.04 + Math.random() * 0.10
      } else if (r < 0.22) {
        // Subtle flicker — small dip
        s.value = 0.72 + Math.random() * 0.18
        s.timer = 0.02 + Math.random() * 0.06
      } else {
        // Normal on — slight shimmer
        s.value = 0.90 + Math.random() * 0.10
        s.timer = 0.10 + Math.random() * 0.50
      }

      mat.emissiveIntensity = s.base * s.value
    })
  })

  return null
}
