# Neon Cha Stall — Design System

A cyberpunk concept system for a **traditional Bangladeshi roadside tea (cha) stall reimagined in Blade Runner / Cyberpunk 2077 register**. Corrugated tin roof, an aluminium kettle on a clay stove, glass biscuit jars, a wooden bench and hanging snack packets — relocated to a rain-slicked neon night street in the year 2089. Warm tungsten bulb inside, cold cyan/magenta neon outside, volumetric fog, wet reflective ground, glitching HUD typography in Bangla and Latin.

This is a **concept / mood system**, not a recreation of an existing product. It was authored from a written brief — there is **no source codebase or Figma**. The deliverables it ships:

1. **One hero frame** — a full website hero scene → `ui_kits/hero/index.html`
2. **A hex palette** → `tokens/colors.css` + the Colors cards in `guidelines/`
3. **3 HUD-style UI overlay concepts** with glitch typography → `ui_kits/hud-overlays/index.html`

---

## Content fundamentals

The voice is **terse, cinematic, machine-clipped** — like subtitles on a HUD, not marketing copy.

- **Bilingual by default.** Bangla (বাংলা) leads as the emotional/signage layer; Latin follows as the technical/translation layer. Signs read `চা` then `CHA · TEA`. Never drop the Bangla — it is the soul of the brand.
- **Casing.** HUD/labels/system text are **UPPERCASE, wide-tracked, mono** (`STALL // 04`, `KETTLE 96°C`). Headlines are display-weight, can be Bangla or Latin. Body copy is sentence case.
- **Person.** Impersonal/system voice ("STALL ONLINE", "SIGNAL LOST") for HUD; second person sparingly for CTAs ("Enter the Stall").
- **Numbers & telemetry as texture.** Temperatures, queue counts, coordinates, frame numbers — used as *atmosphere*, kept plausible and sparse, never slop. Lat/lon point at Dhaka (≈23.81° N, 90.41° E).
- **Punctuation motifs.** `//` as a separator, `·` as a mid-dot, `◢ ◣` brackets, `▸ ◎ +` as glyph affordances.
- **Tone.** Nostalgic-future. The romance of an analog cha stall surviving in a neon dystopia. Warm where it's human (bulb, kettle, tea), cold where it's the machine (HUD, street, rain).
- **No emoji.** Iconography is geometric glyphs / Unicode marks only (see Iconography).

**Examples**
> `// Last analog stall on a wet street`
> `এক কাপ চা / One Cup Cha`
> `Warm bulb inside. Cold neon outside.`
> `KETTLE 96°C · QUEUE 07 · RAIN HEAVY · FOG 0.62`

---

## Visual foundations

**Colour.** Three-temperature system. *Cold neon* (cyan `#00E5FF` + magenta `#FF1E8E`, violet `#9D5BFF` accent) is the street/signage. *Warm interior* (bulb `#FFB454`, ember, clay, brass, cream) is the human core inside the stall. *Night structural* darks (`#04060B → #161D2C`) are the rain-slicked architecture. Atmosphere greys (steam/rain/fog) sit between. HUD signal colours (ok/warn/alert) for status only. Imagery vibe: **cool-dominant, warm-focal**, high contrast, wet specular highlights, slight grain + CRT scan.

**Type.** `Tektur` (900) for glitch display headlines; `Chakra Petch` for all UI/body (angular, engineered); `Share Tech Mono` for HUD readouts/telemetry; `Hind Siliguri` for Bangla signage. Display is tightly tracked (−0.01em); HUD labels are widely tracked (0.34em) and uppercase. *(All four are Google Fonts substitutions chosen for the brief — see Caveats.)*

**Glow is the core motif.** Everything neon blooms: layered `text-shadow`/`box-shadow` tokens (`--glow-cyan`, `--glow-magenta`, `--glow-warm`, `--glow-violet`). Warm interior uses a radial bloom gradient.

**Glitch typography.** Headlines render an RGB-split: cyan ghost shifted left, magenta ghost shifted right, both jittering on a `steps(2)` timeline (`glitch-shift` keyframe). Neon signs **flicker** like failing tubes (`neon-flicker`).

**Backgrounds.** Dark, full-bleed, radial night-sky gradient. Layered: distant abstract neon skyline → volumetric fog gradients → the stall (warm bloom + chamfered tin roof) → wet ground with mirrored neon reflections → animated rain streaks → CRT scanlines → vignette. **No flat colour fills** for hero surfaces; **no purple-blue web gradients** — the violet is a neon accent, never a background wash.

**Geometry & corners.** HUD prefers **chamfers over radii** — corners are cut with `clip-path` polygons (`--chamfer: 10px`), not rounded. Radii, when used, are tight (2–8px). Panels carry **corner registration ticks** and dashed dividers.

**Surfaces / cards.** "Glass HUD" panels: smoked translucent fill (`--glass-fill`) + backdrop blur + 1px neon-tinted border + faint inner shadow + outer glow. Optional scanline overlay. A mono header bar (label + blinking status dot) tops most panels.

**Borders & shadows.** Borders are thin neon-tinted (1–2px). No soft drop shadows — shadows are **glows** (coloured, blurred, additive) or hard inner darkening. 

**Motion.** Snappy `cubic-bezier(0.2,0.9,0.1,1)` for UI; `steps(2)` for glitch/flicker (intentionally digital, not smooth). Buttons fill on hover (glow intensifies) and inset slightly on press. Decorative loops: rain fall, scan sweep, neon flicker, status blink. Respect reduced-motion in production.

**Layout.** Fixed full-viewport hero stage; HUD elements pinned to corners; centered headline block. 1280px content container, 4px spacing base.

---

## Iconography

- **No icon font, no emoji, no illustration set.** Icons are **geometric Unicode glyphs** used inline in mono/UI type: `▸` (play/go), `◎` (locate/target), `+` (add), `◢ ◣` (corner brackets), `·` `//` (separators), `◖◗` (signal bars), `▲ ▼` (deltas).
- **Brand mark** = a small cyan **diamond/rhombus** (`clip-path: polygon(50% 0,100% 50%,50% 100%,0 50%)`) with cyan glow — see the hero top bar. It reads as a neon sign-board lozenge.
- **HUD furniture** (corner ticks, crosshairs, scan brackets, status dots) is drawn with **borders + clip-path**, not icon assets — see `ScanFrame` and `HudPanel`.
- If a richer icon set becomes necessary, substitute a **thin-stroke, squared** CDN set (e.g. Lucide at 1.5px) to match the engineered Chakra Petch feel — and flag the substitution. None is bundled today.
- **No raster/SVG illustration assets** were generated; the literal stall imagery is meant to be a **3D render dropped into the hero's `<image-slot>`** (`id="cha-render"`).

---

## Index / manifest

**Root**
- `styles.css` — global entry; `@import`s every token + font file. Consumers link this only.
- `readme.md` — this guide. · `SKILL.md` — portable Agent-Skill wrapper.

**`tokens/`** — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css` (glow/glass/scanline/glitch + keyframes).

**`components/hud/`** — reusable React primitives (namespace `window.NeonChaStallDesignSystem_faa736`):
- `GlitchText` — RGB-split glitch headline
- `NeonButton` — chamfered neon button (cool/hot/warm/ghost)
- `NeonSign` — bilingual flickering neon street sign
- `HudPanel` — chamfered glass HUD panel w/ corner ticks + header
- `NeonBadge` — mono status chip
- `ScanFrame` — targeting-bracket frame w/ scan sweep

**`guidelines/`** — foundation specimen cards (Colors, Type, Spacing/Effects) shown in the Design System tab.

**`ui_kits/`**
- `hero/index.html` — **the hero frame** (cyberpunk cha-stall website hero). Drop a 3D render into the `<image-slot>`.
- `hud-overlays/index.html` — **the 3 HUD overlay concepts**: Order Terminal, Stall Telemetry, Wayfinder.

---

## Caveats

- **Fonts are Google Fonts substitutions** (Tektur, Chakra Petch, Share Tech Mono, Hind Siliguri) chosen to fit the brief. Swap in licensed faces if required — the compiler currently reports 0 self-hosted `@font-face` because fonts load via Google's `@import`.
- **No literal 3D render exists.** The hero scene is composed in CSS (neon, fog, rain, wet reflection) as an evocative backdrop; the actual rendered stall is meant to be dropped into the hero's image slot.
- Bangla strings were chosen for meaning + signage feel; have a native speaker proof before production.
