// Single source of truth for the Neon Cha Stall color palette.
// Use these EXACT values for BOTH Three.js lights/materials AND CSS/HUD.
// They mirror the CSS custom properties in tokens/colors.css exactly.

export const COLORS = {
  CYAN:       '#00E5FF', // cold neon street — --neon-cyan
  MAGENTA:    '#FF1E8E', // cold neon rim    — --neon-magenta
  WARM_BULB:  '#FFB454', // tungsten interior — --warm-bulb
  VIOLET:     '#9D5BFF', // secondary accent  — --neon-violet
  NIGHT:      '#04060B', // fog / deepest bg  — --night-900
  NIGHT_800:  '#080B14', // base canvas       — --night-800
} as const

export type ColorKey = keyof typeof COLORS
