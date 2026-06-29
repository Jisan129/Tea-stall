import React from 'react';

/**
 * HudPanel — chamfered glass panel with corner ticks + an optional label header.
 * The base container for every HUD overlay concept.
 */
export function HudPanel({
  children,
  label = '',
  accent = 'cyan',
  status = '',
  corners = true,
  scan = false,
  style = {},
  ...rest
}) {
  const map = {
    cyan: 'var(--neon-cyan)', magenta: 'var(--neon-magenta)',
    violet: 'var(--neon-violet)', warm: 'var(--warm-bulb)',
  };
  const c = map[accent] || map.cyan;
  const tick = (pos) => ({
    position: 'absolute', width: '12px', height: '12px', borderColor: c, pointerEvents: 'none',
    ...(pos.includes('t') ? { top: '-1px', borderTop: '2px solid' } : { bottom: '-1px', borderBottom: '2px solid' }),
    ...(pos.includes('l') ? { left: '-1px', borderLeft: '2px solid' } : { right: '-1px', borderRight: '2px solid' }),
  });
  const ch = 'var(--chamfer)';
  return (
    <div
      style={{
        position: 'relative', background: 'var(--glass-fill)', backdropFilter: 'var(--glass-blur)',
        WebkitBackdropFilter: 'var(--glass-blur)', border: `1px solid ${c}55`,
        clipPath: `polygon(${ch} 0, 100% 0, 100% calc(100% - ${ch}), calc(100% - ${ch}) 100%, 0 100%, 0 ${ch})`,
        boxShadow: `0 0 24px ${c}22, inset 0 0 30px rgba(0,0,0,0.35)`, color: 'var(--text-primary)',
        overflow: 'hidden', ...style,
      }}
      {...rest}
    >
      {scan && (
        <div aria-hidden="true" style={{
          position: 'absolute', inset: 0, background: 'var(--scanlines)', pointerEvents: 'none', opacity: 0.6,
        }} />
      )}
      {(label || status) && (
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          padding: '8px 14px', borderBottom: `1px solid ${c}33`,
          font: `var(--fw-bold) var(--fs-hud)/1 var(--font-mono)`, letterSpacing: 'var(--tracking-hud)',
          textTransform: 'uppercase', color: c, background: `${c}10`,
        }}>
          <span>{label}</span>
          {status && (
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-secondary)' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: c, boxShadow: `0 0 8px ${c}`, animation: 'hud-blink 1.6s steps(2) infinite' }} />
              {status}
            </span>
          )}
        </div>
      )}
      <div style={{ padding: '14px', position: 'relative' }}>{children}</div>
      {corners && (<>
        <span style={tick('tl')} /><span style={tick('tr')} />
        <span style={tick('bl')} /><span style={tick('br')} />
      </>)}
    </div>
  );
}
