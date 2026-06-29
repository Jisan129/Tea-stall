import { useLayoutEffect, useRef } from 'react'
import { useThree } from '@react-three/fiber'
import { useGLTF, OrbitControls, MeshReflectorMaterial } from '@react-three/drei'
import { EffectComposer, Bloom, ChromaticAberration, Vignette, Noise } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import * as THREE from 'three'
import { COLORS } from '../constants/colors'
import Rain from './Rain'
import Steam from './Steam'
import NeonFlicker from './NeonFlicker'
import Hotspots from './Hotspots'

useGLTF.preload('/models/cha-stall.glb')

// ── Fog ──────────────────────────────────────────────────────────────────────

function SceneFog() {
  const { scene } = useThree()
  useLayoutEffect(() => {
    scene.fog = new THREE.FogExp2(COLORS.NIGHT, 0.018)
    return () => { scene.fog = null }
  }, [scene])
  return null
}

// ── Model ────────────────────────────────────────────────────────────────────

function ChaStall() {
  const gltf = useGLTF('/models/cha-stall.glb', 'https://www.gstatic.com/draco/versioned/decoders/1.5.6/')
  const groupRef = useRef<THREE.Group>(null)

  useLayoutEffect(() => {
    const group = groupRef.current
    if (!group) return

    // Reset first so StrictMode's double-invoke doesn't measure a pre-scaled group
    group.scale.set(1, 1, 1)
    group.position.set(0, 0, 0)

    const box = new THREE.Box3().setFromObject(group)
    const size = new THREE.Vector3()
    box.getSize(size)

    const maxDim = Math.max(size.x, size.y, size.z)
    if (maxDim === 0) return

    const s = 5 / maxDim
    group.scale.setScalar(s)

    // Re-measure after scale so we can floor the model at y = 0
    box.setFromObject(group)
    const center = new THREE.Vector3()
    box.getCenter(center)
    group.position.set(-center.x, -box.min.y, -center.z)
  }, [gltf])

  return (
    <group ref={groupRef}>
      <primitive object={gltf.scene} />
    </group>
  )
}

// ── Ground ────────────────────────────────────────────────────────────────────

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
      <planeGeometry args={[24, 24]} />
      <MeshReflectorMaterial
        // Reflection quality — 512 is enough for smeared wet-stone look
        resolution={512}
        // Aggressive blur → reads as rough, wet pavement not a clean mirror
        blur={[400, 150]}
        mixBlur={1}
        // Mid-low strength: present but not dominating
        mixStrength={0.45}
        // 0 = no perfect-mirror component; all reflection comes from the blurred RT
        mirror={0}
        // High roughness for unpolished stone, slight metalness for wet-sheen
        roughness={0.85}
        metalness={0.25}
        // Depth-based blur — patches near the stall are sharper, edges dissolve
        depthScale={1.2}
        minDepthThreshold={0.25}
        maxDepthThreshold={1.6}
        // Tint dark so the ground stays night-black; neon shows as colour smears
        color={COLORS.NIGHT}
      />
    </mesh>
  )
}

// ── Lights ───────────────────────────────────────────────────────────────────

function SceneLights() {
  return (
    <>
      {/* Hemisphere: gives the whole model a cyan-sky / magenta-ground neon wash
          — the fastest way to get neon colour on every surface face */}
      <hemisphereLight
        args={[COLORS.CYAN, COLORS.MAGENTA, 0.35]}
      />

      {/* Warm tungsten bulb above the counter */}
      <pointLight
        position={[0, 4.5, 0.5]}
        color={COLORS.WARM_BULB}
        intensity={60}
        distance={0}
        decay={2}
      />

      {/* Cyan street-neon — front-left fill, low decay for reach */}
      <pointLight
        position={[-4, 3, 4]}
        color={COLORS.CYAN}
        intensity={80}
        distance={0}
        decay={1.5}
      />

      {/* Magenta rim — right-back edge */}
      <pointLight
        position={[4, 2.5, -2]}
        color={COLORS.MAGENTA}
        intensity={60}
        distance={0}
        decay={1.5}
      />

      {/* Violet shadow-fill */}
      <pointLight
        position={[-2.5, 1, -3]}
        color={COLORS.VIOLET}
        intensity={20}
        distance={0}
        decay={2}
      />
    </>
  )
}

// ── Post-processing ───────────────────────────────────────────────────────────

function PostFX() {
  return (
    <EffectComposer multisampling={4}>
      <Bloom
        luminanceThreshold={0.25}
        luminanceSmoothing={0.9}
        intensity={1.4}
        mipmapBlur
      />

      <ChromaticAberration
        offset={new THREE.Vector2(0.0014, 0.0014)}
        radialModulation={false}
        modulationOffset={0}
      />

      <Vignette
        eskil={false}
        offset={0.12}
        darkness={1.1}
      />

      <Noise
        blendFunction={BlendFunction.SCREEN}
        opacity={0.04}
      />
    </EffectComposer>
  )
}

// ── Scene root ────────────────────────────────────────────────────────────────

export default function Scene() {
  return (
    <>
      <SceneFog />
      <SceneLights />
      <Ground />
      <Rain />
      <Steam />
      <NeonFlicker />
      <Hotspots />
      <ChaStall />

      <OrbitControls
        autoRotate
        autoRotateSpeed={0.45}
        enableDamping
        dampingFactor={0.06}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.1}
        minDistance={3}
        maxDistance={14}
        target={[0, 0.8, 0]}
      />

      <PostFX />
    </>
  )
}
