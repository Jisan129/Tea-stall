import React from 'react';

/**
 * ScanFrame — targeting bracket frame for any content. Animated corner brackets,
 * optional sweeping scan line + a top reticle label. Wraps imagery / HUD targets.
 */
export function ScanFrame({
  children,
  accent = 'cyan',
  label = '',
  sweep = true,
  style = {},
  ...rest
}) {
  const map = { cyan: 'var(--neon-cyan)', magenta: 'var(--neon-magenta)', violet: 'var(--neon-violet)', warm: 'var(--warm-bulb)' };
  const c = map[accent] || map.cyan;
  const L = 22;
  const corner = (pos) => ({
    position: 'absolute', width: `${L}px`, height: `${L}px`, borderColor: c, pointerEvents: 'none',
    ...(pos.includes('t') ? { top: 0, borderTop: '2px solid' } : { bottom: 0, borderBottom: '2px solid' }),
    ...(pos.includes('l') ? { left: 0, borderLeft: '2px solid' } : { right: 0, borderRight: '2px solid' }),
    filter: `drop-shadow(0 0 4px ${c})`,
  });
  return (
    <div style={{ position: 'relative', display: 'inline-block', ...style }} {...rest}>
      {children}
      <span style={corner('tl')} /><span style={corner('tr')} />
      <span style={corner('bl')} /><span style={corner('br')} />
      {label && (
        <span style={{
          position: 'absolute', top: '-9px', left: '50%', transform: 'translateX(-50%)',
          padding: '2px 10px', background: 'var(--night-900)', color: c,
          font: `var(--fw-bold) var(--fs-hud)/1 var(--font-mono)`, letterSpacing: 'var(--tracking-hud)',
          textTransform: 'uppercase', border: `1px solid ${c}66`,
        }}>{label}</span>
      )}
      {sweep && (
        <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
          <div style={{
            position: 'absolute', left: 0, right: 0, height: '40%',
            background: `linear-gradient(180deg, transparent, ${c}22, transparent)`,
            animation: 'scan-sweep 3.2s linear infinite',
          }} />
        </div>
      )}
    </div>
  );
}
