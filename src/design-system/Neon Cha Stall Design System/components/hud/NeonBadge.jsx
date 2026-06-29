import React from 'react';

/**
 * NeonBadge — small status pill / tag for HUD readouts. Glowing dot + mono label.
 */
export function NeonBadge({
  children,
  tone = 'ok',
  solid = false,
  dot = true,
  style = {},
  ...rest
}) {
  const map = {
    ok:    'var(--signal-ok)',
    warn:  'var(--signal-warn)',
    alert: 'var(--signal-alert)',
    cyan:  'var(--neon-cyan)',
    hot:   'var(--neon-magenta)',
    warm:  'var(--warm-bulb)',
  };
  const c = map[tone] || map.ok;
  return (
    <span
      style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        font: `var(--fw-bold) var(--fs-hud)/1 var(--font-mono)`, letterSpacing: 'var(--tracking-mono)',
        textTransform: 'uppercase', padding: '4px 9px',
        color: solid ? '#05080d' : c,
        background: solid ? c : `${c}14`,
        border: `1px solid ${c}${solid ? '' : '66'}`,
        borderRadius: 'var(--r-xs)', boxShadow: solid ? `0 0 14px ${c}66` : 'none',
        ...style,
      }}
      {...rest}
    >
      {dot && <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: solid ? '#05080d' : c, boxShadow: solid ? 'none' : `0 0 6px ${c}` }} />}
      {children}
    </span>
  );
}
