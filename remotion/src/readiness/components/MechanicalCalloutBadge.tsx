import React from 'react';
import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {READINESS_COLORS} from '../tokens';

export interface MechanicalCalloutBadgeProps {
  label: string;
  accentColor: string;
  xPct: number;
  yPct: number;
  enterFrame: number;
}

export const MechanicalCalloutBadge: React.FC<MechanicalCalloutBadgeProps> = ({
  label,
  accentColor,
  xPct,
  yPct,
  enterFrame,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  const progress = spring({
    frame: frame - enterFrame,
    fps,
    config: {damping: 16, stiffness: 180, mass: 0.7},
  });

  const opacity = interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(progress, [0, 1], [0.85, 1]);
  const fontSize = Math.round(width * 0.028);
  const padX = Math.round(width * 0.022);
  const padY = Math.round(height * 0.007);

  return (
    <div
      style={{
        position: 'absolute',
        left: `${xPct * 100}%`,
        top: `${yPct * 100}%`,
        transform: `translate(-50%, -50%) scale(${scale})`,
        opacity,
        backgroundColor: 'rgba(15, 20, 27, 0.9)',
        border: `2px solid ${accentColor}`,
        borderRadius: Math.round(width * 0.012),
        padding: `${padY}px ${padX}px`,
        color: READINESS_COLORS.textPrimary,
        fontFamily: 'system-ui, -apple-system, Segoe UI, sans-serif',
        fontWeight: 700,
        fontSize,
        letterSpacing: '0.06em',
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  );
};
