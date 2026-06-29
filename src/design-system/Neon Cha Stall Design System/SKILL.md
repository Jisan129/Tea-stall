---
name: neon-cha-stall-design
description: Use this skill to generate well-branded interfaces and assets for the Neon Cha Stall concept — a cyberpunk Bangladeshi roadside tea-stall aesthetic (neon cyan/magenta signage, warm tungsten interior, rain-slicked night street, glitch HUD typography in Bangla + Latin). For production or throwaway prototypes/mocks. Contains colors, type, fonts, effects tokens, HUD components, a hero scene, and HUD overlay concepts.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation
- **Global CSS:** link `styles.css` (pulls in all tokens + fonts).
- **Signature look:** cold neon (cyan `#00E5FF` / magenta `#FF1E8E`) outside, warm bulb (`#FFB454`) inside, dark rain-slicked night, volumetric fog, wet reflections, CRT scanlines, RGB-split glitch headlines, chamfered glass HUD panels.
- **Type:** Tektur (glitch display) · Chakra Petch (UI/body) · Share Tech Mono (HUD readouts) · Hind Siliguri (Bangla signage). Always pair Bangla + Latin on signage.
- **Components:** `window.NeonChaStallDesignSystem_faa736` → GlitchText, NeonButton, NeonSign, HudPanel, NeonBadge, ScanFrame. Mount with React + the compiled `_ds_bundle.js`.
- **Reference screens:** `ui_kits/hero/index.html` (hero scene), `ui_kits/hud-overlays/index.html` (3 HUD concepts).
- **Tone:** terse, cinematic, machine-clipped; UPPERCASE wide-tracked mono for HUD; numbers/telemetry as sparse atmosphere; no emoji; geometric Unicode glyphs for icons.
