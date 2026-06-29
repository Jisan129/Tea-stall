import React from 'react';

export interface NeonBadgeProps {
  children: React.ReactNode;
  /** Signal/colour tone. Default 'ok'. */
  tone?: 'ok' | 'warn' | 'alert' | 'cyan' | 'hot' | 'warm';
  /** Filled chip vs outline. Default false. */
  solid?: boolean;
  /** Leading status dot. Default true. */
  dot?: boolean;
  style?: React.CSSProperties;
}

/** Small mono status badge with glowing dot for HUD readouts. */
export function NeonBadge(props: NeonBadgeProps): JSX.Element;
