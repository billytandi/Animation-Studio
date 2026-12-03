import React from 'react';
import {READINESS_COLORS, SHORTS_SAFE_ZONE} from '../tokens';

export const ShortsSafeZoneGuide: React.FC<{visible?: boolean}> = ({
  visible = true,
}) => {
  if (!visible) return null;

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    >
      <rect
        x={1080 * SHORTS_SAFE_ZONE.leftPct}
        y={1920 * SHORTS_SAFE_ZONE.topPct}
        width={1080 * (SHORTS_SAFE_ZONE.rightPct - SHORTS_SAFE_ZONE.leftPct)}
        height={1920 * (SHORTS_SAFE_ZONE.bottomPct - SHORTS_SAFE_ZONE.topPct)}
        fill="none"
        stroke={READINESS_COLORS.safeZoneBorder}
        strokeWidth={2}
        strokeDasharray="10 10"
        opacity={0.3}
      />
    </svg>
  );
};
