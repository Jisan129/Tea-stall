import React from 'react';

/**
 * NeonSign — glowing signage plate. Holds Bangla + latin, flickers like a tube.
 * The brand's signature street-sign object.
 */
export function NeonSign({
  bn = '',
  en = '',
  color = 'cyan',
  flicker = true,
  align = 'left',
  style = {},
  ...rest
}) {
  const map = {
    cyan:    { c: 'var(--neon-cyan)',    g: 'var(--glow-cyan)' },
    magenta: { c: 'var(--neon-magenta)', g: 'var(--glow-magenta)' },
    violet:  { c: 'var(--neon-violet)',  g: 'var(--glow-violet)' },
    warm:    { c: 'var(--warm-bulb)',    g: 'var(--glow-warm)' },
  };
  const v = map[color] || map.cyan;
  return (
    <div
      style={{
        display: 'inline-flex', flexDirection: 'column', alignItems: align === 'center' ? 'center' : 'flex-start',
        gap: '2px', textAlign: align, padding: '4px 2px',
        animation: flicker ? 'neon-flicker 4s var(--ease-glitch) infinite' : 'none',
        ...style,
      }}
      {...rest}
    >
      {bn && (
        <span style={{
          font: `var(--fw-bold) 1.9em/1 var(--font-bangla)`, color: v.c,
          textShadow: v.g, letterSpacing: '0.01em',
        }}>{bn}</span>
      )}
      {en && (
        <span style={{
          font: `var(--fw-med) 0.62em/1 var(--font-ui)`, color: v.c,
          textShadow: v.g, letterSpacing: 'var(--tracking-hud)', textTransform: 'uppercase',
          opacity: 0.92,
        }}>{en}</span>
      )}
    </div>
  );
}
