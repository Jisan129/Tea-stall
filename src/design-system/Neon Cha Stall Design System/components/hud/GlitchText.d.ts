import React from 'react';

export interface GlitchTextProps {
  children: React.ReactNode;
  /** Element/tag to render. Default 'span'. */
  as?: keyof JSX.IntrinsicElements;
  /** CSS font-size (token or value). Default 'var(--fs-h1)'. */
  size?: string;
  /** Base text colour. Default 'var(--text-primary)'. */
  color?: string;
  /** Run the jitter animation. Default true. */
  active?: boolean;
  /** Jitter speed. Default 'med'. */
  intensity?: 'low' | 'med' | 'high';
  /** Font-family token. Default 'var(--font-display)'. */
  font?: string;
  style?: React.CSSProperties;
}

/**
 * RGB-split glitch headline with cyan/magenta ghost clones.
 * @startingPoint section="Hud" subtitle="Glitch RGB-split headline" viewport="700x180"
 */
export function GlitchText(props: GlitchTextProps): JSX.Element;
