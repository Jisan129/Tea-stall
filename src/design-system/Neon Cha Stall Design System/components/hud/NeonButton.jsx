import React from 'react';

/**
 * NeonButton — chamfered neon-outlined action. Cool/hot/warm/ghost variants.
 * Glow intensifies on hover; presses with a quick inset.
 */
export function NeonButton({
  children,
  variant = 'cool',
  size = 'md',
  disabled = false,
  icon = null,
  style = {},
  ...rest
}) {
  const map = {
    cool:  { c: 'var(--neon-cyan)',    glow: 'var(--box-glow-cyan)',    tx: '#04141a' },
    hot:   { c: 'var(--neon-magenta)', glow: 'var(--box-glow-magenta)', tx: '#1a0410' },
    warm:  { c: 'var(--warm-bulb)',    glow: '0 0 0 1px rgba(255,180,84,0.5), 0 0 18px rgba(255,180,84,0.28)', tx: '#1c1206' },
    ghost: { c: 'var(--text-secondary)', glow: 'none', tx: 'var(--text-primary)' },
  };
  const v = map[variant] || map.cool;
  const pad = size === 'sm' ? '7px 14px' : size === 'lg' ? '15px 30px' : '11px 22px';
  const fs = size === 'sm' ? '12px' : size === 'lg' ? '17px' : '14px';
  const ch = 'var(--chamfer)';
  return (
    <button
      disabled={disabled}
      style={{
        position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '8px',
        font: `var(--fw-bold) ${fs}/1 var(--font-ui)`, letterSpacing: 'var(--tracking-ui)',
        textTransform: 'uppercase', padding: pad,
        color: variant === 'ghost' ? v.tx : v.c,
        background: variant === 'ghost' ? 'transparent' : 'rgba(8,12,20,0.6)',
        border: `var(--bw-line) solid ${v.c}`,
        clipPath: `polygon(${ch} 0, 100% 0, 100% calc(100% - ${ch}), calc(100% - ${ch}) 100%, 0 100%, 0 ${ch})`,
        boxShadow: v.glow, cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.4 : 1, transition: 'all var(--dur-fast) var(--ease-snap)',
        ...style,
      }}
      onMouseEnter={(e) => { if (!disabled && variant !== 'ghost') { e.currentTarget.style.background = v.c; e.currentTarget.style.color = v.tx; e.currentTarget.style.boxShadow = v.glow + ', 0 0 30px ' + v.c; } }}
      onMouseLeave={(e) => { if (!disabled) { e.currentTarget.style.background = variant === 'ghost' ? 'transparent' : 'rgba(8,12,20,0.6)'; e.currentTarget.style.color = variant === 'ghost' ? v.tx : v.c; e.currentTarget.style.boxShadow = v.glow; } }}
      onMouseDown={(e) => { if (!disabled) e.currentTarget.style.transform = 'translateY(1px) scale(0.99)'; }}
      onMouseUp={(e) => { if (!disabled) e.currentTarget.style.transform = 'none'; }}
      {...rest}
    >
      {icon && <span aria-hidden="true" style={{ fontFamily: 'var(--font-mono)' }}>{icon}</span>}
      {children}
    </button>
  );
}
