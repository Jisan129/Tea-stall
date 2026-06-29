import React from 'react';

export interface ScanFrameProps {
  children: React.ReactNode;
  /** Bracket colour. Default 'cyan'. */
  accent?: 'cyan' | 'magenta' | 'violet' | 'warm';
  /** Top reticle label. */
  label?: string;
  /** Animated sweeping scan line. Default true. */
  sweep?: boolean;
  style?: React.CSSProperties;
}

/**
 * Targeting-bracket frame with corner reticles + sweeping scan line; wraps imagery/HUD targets.
 * @startingPoint section="Hud" subtitle="Targeting bracket scan frame" viewport="700x300"
 */
export function ScanFrame(props: ScanFrameProps): JSX.Element;
