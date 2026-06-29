import React from 'react';

export interface HudPanelProps {
  children: React.ReactNode;
  /** Header label (mono, wide-tracked). */
  label?: string;
  /** Accent colour. Default 'cyan'. */
  accent?: 'cyan' | 'magenta' | 'violet' | 'warm';
  /** Right-side status text with blinking dot. */
  status?: string;
  /** Show corner registration ticks. Default true. */
  corners?: boolean;
  /** Overlay CRT scanlines. Default false. */
  scan?: boolean;
  style?: React.CSSProperties;
}

/**
 * Chamfered glass HUD panel with corner ticks + optional header — base overlay container.
 * @startingPoint section="Hud" subtitle="Glass HUD panel w/ corner ticks" viewport="700x260"
 */
export function HudPanel(props: HudPanelProps): JSX.Element;
