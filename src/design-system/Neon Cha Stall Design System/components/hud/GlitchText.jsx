import React from 'react';

/**
 * GlitchText — RGB-split glitch headline. Renders a base layer plus cyan/magenta
 * ghost clones that jitter on a steps() timeline. Use for hero titles + HUD alerts.
 */
export function GlitchText({
  children,
  as = 'span',
  size = 'var(--fs-h1)',
  color = 'var(--text-primary)',
  active = true,
  intensity = 'med',
  font = 'var(--font-display)',
  style = {},
  ...rest
}) {
  const Tag = as;
  const dur = intensity === 'high' ? '420ms' : intensity === 'low' ? '1600ms' : '900ms';
  const ghost = (clr, off) => ({
    position: 'absolute', inset: 0, color: clr, mixBlendMode: 'screen',
    clipPath: 'inset(0)', pointerEvents: 'none',
    transform: `translate(${off}px,0)`,
    animation: active ? `glitch-shift ${dur} var(--ease-glitch) infinite` : 'none',
    animationDelay: off < 0 ? '0ms' : '120ms',
  });
  return (
    <Tag
      style={{
        position: 'relative', display: 'inline-block', font: `var(--fw-black) ${size}/1 ${font}`,
        letterSpacing: 'var(--tracking-display)', color, textShadow: '0 0 18px rgba(0,229,255,0.18)',
        ...style,
      }}
      {...rest}
    >
      <span aria-hidden="true" style={ghost('var(--neon-cyan)', -2)}>{children}</span>
      <span aria-hidden="true" style={ghost('var(--neon-magenta)', 2)}>{children}</span>
      <span style={{ position: 'relative' }}>{children}</span>
    </Tag>
  );
}
