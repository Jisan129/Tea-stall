import React from 'react';

export interface NeonButtonProps {
  children: React.ReactNode;
  /** Neon colourway. Default 'cool'. */
  variant?: 'cool' | 'hot' | 'warm' | 'ghost';
  /** Default 'md'. */
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  /** Optional leading glyph (string/node). */
  icon?: React.ReactNode;
  style?: React.CSSProperties;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

/**
 * Chamfered neon-outlined button; glow fills on hover, quick press inset.
 * @startingPoint section="Hud" subtitle="Chamfered neon action button" viewport="700x150"
 */
export function NeonButton(props: NeonButtonProps): JSX.Element;
