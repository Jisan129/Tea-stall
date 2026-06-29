import React from 'react';

export interface NeonSignProps {
  /** Bangla line (বাংলা). */
  bn?: string;
  /** Latin sub-line. */
  en?: string;
  /** Tube colour. Default 'cyan'. */
  color?: 'cyan' | 'magenta' | 'violet' | 'warm';
  /** Tube flicker animation. Default true. */
  flicker?: boolean;
  align?: 'left' | 'center';
  style?: React.CSSProperties;
}

/**
 * Glowing neon street-sign plate carrying Bangla + latin; the brand hero object.
 * @startingPoint section="Hud" subtitle="Bilingual neon street sign" viewport="700x200"
 */
export function NeonSign(props: NeonSignProps): JSX.Element;
