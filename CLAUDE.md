# Neon Cha Stall — Project Brief

A Bangladeshi roadside tea stall rendered Blade Runner-style as a LIVE React Three Fiber
scene with a DOM HUD overlay. Cyberpunk 2089, rain-slicked neon night, warm tungsten bulb
inside vs. cold cyan/magenta neon outside.

---

## Stack

- Vite + React 18 + TypeScript
- `three` + `@react-three/fiber` + `@react-three/drei`
- `@react-three/postprocessing` + `postprocessing`

---

## Assets

- `pubic/models/cha-stall.glb` — tea stall model (note: folder is `pubic/`, Vite publicDir configured accordingly; served at `/models/cha-stall.glb`)
- `src/design-system/Neon Cha Stall Design System/` — design system export
  - `styles.css` — global entry; imports tokens + fonts (import this ONLY)
  - `tokens/` — colors.css, effects.css, typography.css, spacing.css, fonts.css
  - `components/hud/` — GlitchText, NeonButton, NeonSign, HudPanel, NeonBadge, ScanFrame
  - `ui_kits/hero/index.html` — DO NOT copy its CSS backdrop; the live canvas replaces it
  - `readme.md` — content rules: bilingual Bangla-leading, UPPERCASE HUD text, `//` separators

---

## Design Tokens — single source of truth

Shared TS constants at `src/constants/colors.ts`. Use EXACT hex values for BOTH Three.js lights and HUD CSS.

| Token        | Hex       | Usage                          |
|--------------|-----------|--------------------------------|
| CYAN         | `#00E5FF` | cold neon street / rim light   |
| MAGENTA      | `#FF1E8E` | cold neon rim / signage        |
| WARM_BULB    | `#FFB454` | tungsten interior point light  |
| VIOLET       | `#9D5BFF` | secondary neon accent          |
| NIGHT        | `#04060B` | fog color / base bg / deepest  |

---

## Architecture

```
<div style="position:fixed; inset:0; z-index:0">     ← full-viewport canvas bg
  <Canvas>
    <Scene />                                          ← 3D scene
    <EffectComposer>...</EffectComposer>
  </Canvas>
</div>

<div style="position:fixed; inset:0; z-index:10;      ← HUD overlay
             pointer-events:none">
  <HudComponents style="pointer-events:auto" />        ← only interactive children re-enable
</div>
```

OrbitControls sit inside the Canvas; pointer-events passthrough lets them work under the HUD.

---

## Build Phases

### Phase 1 (DONE) — Scene Foundation
- [x] Vite + React + TS scaffold
- [x] Design-system CSS imported globally
- [x] Full-screen Canvas; GLB loaded with useGLTF + Draco; centered + scaled
- [x] Cyberpunk lighting: low ambient, warm bulb (#FFB454), cyan (#00E5FF) + magenta (#FF1E8E) point lights, exponential fog (#04060B)
- [x] Post-processing: Bloom, ChromaticAberration, Vignette, Noise grain
- [x] OrbitControls: auto-rotate, constrained polar angles, damping
- [x] Suspense fallback while model loads

### Phase 2 — Rain + Steam (TODO)
### Phase 3 — HUD Overlay (TODO — use design-system components, bilingual Bangla-leading)

---

## Content Rules (from readme.md)

- Bilingual: Bangla leads (`চা`), Latin follows (`CHA · TEA`)
- HUD text: UPPERCASE · wide-tracked · mono · terse machine-voice
- Numbers as atmosphere: temperatures, queue counts, coordinates (Dhaka ≈23.81°N 90.41°E)
- Separators: `//` · `·` · `◢ ◣`
- No emoji; geometric Unicode glyphs only (`▸ ◎ + ◖◗`)
- Tone: nostalgic-future, warm=human, cold=machine

---

## Key File Paths

| Path | Role |
|------|------|
| `src/constants/colors.ts` | Shared color tokens (Three.js + HUD) |
| `src/App.tsx` | Canvas wrapper + HUD shell |
| `src/components/Scene.tsx` | 3D scene: model, lights, fog, controls, postprocessing |
| `src/main.tsx` | Entry; imports design-system CSS globally |
| `src/design-system/Neon Cha Stall Design System/styles.css` | CSS entry (tokens + fonts) |
| `vite.config.ts` | `publicDir: 'pubic'` to serve the GLB correctly |
