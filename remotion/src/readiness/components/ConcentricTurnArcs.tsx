import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import {READINESS_COLORS} from '../tokens';

const polarToCartesian = (
  cx: number,
  cy: number,
  r: number,
  angleDeg: number,
) => {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
};

const describeArc = (
  cx: number,
  cy: number,
  r: number,
  startDeg: number,
  endDeg: number,
) => {
  const start = polarToCartesian(cx, cy, r, startDeg);
  const end = polarToCartesian(cx, cy, r, endDeg);
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${r} ${r} 0 0 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
};

const SpokeGauge: React.FC<{
  cx: number;
  cy: number;
  r: number;
  rotationDeg: number;
  stroke: string;
  label: string;
}> = ({cx, cy, r, rotationDeg, stroke, label}) => {
  return (
    <g>
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="rgba(24, 33, 46, 0.85)"
        stroke={stroke}
        strokeWidth={6}
      />
      <g transform={`translate(${cx}, ${cy}) rotate(${rotationDeg})`}>
        {[0, 90, 180, 270].map((deg) => (
          <line
            key={deg}
            x1={0}
            y1={0}
            x2={Math.cos((deg * Math.PI) / 180) * (r - 8)}
            y2={Math.sin((deg * Math.PI) / 180) * (r - 8)}
            stroke={deg === 0 ? READINESS_COLORS.textPrimary : stroke}
            strokeWidth={deg === 0 ? 7 : 4}
            strokeLinecap="round"
          />
        ))}
        <circle cx={0} cy={0} r={10} fill={stroke} />
      </g>
      <text
        x={cx}
        y={cy + r + 34}
        textAnchor="middle"
        fill={READINESS_COLORS.textMuted}
        fontSize={24}
        fontWeight={700}
        fontFamily="system-ui, -apple-system, Segoe UI, sans-serif"
      >
        {label}
      </text>
    </g>
  );
};

export const ConcentricTurnArcs: React.FC = () => {
  const frame = useCurrentFrame();

  // Sweep from 0 deg (3 o'clock) to -75 deg (counter-clockwise upward-left turn)
  const sweepProgress = interpolate(frame, [10, 95], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cx = 140;
  const cy = 1220;
  const innerR = 320;
  const outerR = 580;
  const startDeg = 0;
  const maxEndDeg = -75;
  const currentDeg = startDeg + (maxEndDeg - startDeg) * sweepProgress;

  const innerArcLen = (innerR * 75 * Math.PI) / 180;
  const outerArcLen = (outerR * 75 * Math.PI) / 180;

  const innerPos = polarToCartesian(cx, cy, innerR, currentDeg);
  const outerPos = polarToCartesian(cx, cy, outerR, currentDeg);
  const carCenter = polarToCartesian(
    cx,
    cy,
    (innerR + outerR) / 2,
    currentDeg,
  );

  // Outer wheel turns proportionally faster than inner wheel in identical time
  const innerWheelRot = sweepProgress * 360;
  const outerWheelRot = sweepProgress * 360 * (outerR / innerR);

  const finishPulse = interpolate(frame, [95, 108, 120], [0.4, 1, 0.85], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{position: 'absolute', inset: 0, width: '100%', height: '100%'}}
    >
      {/* Turn center & radial guide lines */}
      <circle
        cx={cx}
        cy={cy}
        r={10}
        fill={READINESS_COLORS.steelLine}
        opacity={0.7}
      />
      <line
        x1={cx}
        y1={cy}
        x2={cx + outerR + 40}
        y2={cy}
        stroke={READINESS_COLORS.steelLine}
        strokeWidth={2}
        strokeDasharray="8 8"
        opacity={0.4}
      />
      <line
        x1={cx}
        y1={cy}
        x2={polarToCartesian(cx, cy, outerR + 40, maxEndDeg).x}
        y2={polarToCartesian(cx, cy, outerR + 40, maxEndDeg).y}
        stroke={READINESS_COLORS.cyanSpeed}
        strokeWidth={3}
        strokeDasharray="8 8"
        opacity={finishPulse}
      />

      {/* Base faint track arcs */}
      <path
        d={describeArc(cx, cy, innerR, startDeg, maxEndDeg)}
        fill="none"
        stroke={READINESS_COLORS.slateInner}
        strokeWidth={14}
        opacity={0.22}
      />
      <path
        d={describeArc(cx, cy, outerR, startDeg, maxEndDeg)}
        fill="none"
        stroke={READINESS_COLORS.cyanSpeed}
        strokeWidth={14}
        opacity={0.18}
      />

      {/* Animated drawn arcs */}
      <path
        d={describeArc(cx, cy, innerR, startDeg, maxEndDeg)}
        fill="none"
        stroke={READINESS_COLORS.slateInner}
        strokeWidth={16}
        strokeLinecap="round"
        strokeDasharray={innerArcLen}
        strokeDashoffset={innerArcLen * (1 - sweepProgress)}
      />
      <path
        d={describeArc(cx, cy, outerR, startDeg, maxEndDeg)}
        fill="none"
        stroke={READINESS_COLORS.cyanSpeed}
        strokeWidth={18}
        strokeLinecap="round"
        strokeDasharray={outerArcLen}
        strokeDashoffset={outerArcLen * (1 - sweepProgress)}
      />

      {/* Synchronized radial sweep arm */}
      <line
        x1={cx}
        y1={cy}
        x2={outerPos.x}
        y2={outerPos.y}
        stroke={READINESS_COLORS.textMuted}
        strokeWidth={3}
        opacity={0.65}
      />

      {/* Ghosted top-down car silhouette */}
      <g
        transform={`translate(${carCenter.x}, ${carCenter.y}) rotate(${currentDeg})`}
      >
        <rect
          x={-150}
          y={-75}
          width={300}
          height={150}
          rx={24}
          fill="rgba(43, 52, 66, 0.35)"
          stroke={READINESS_COLORS.steelLine}
          strokeWidth={3}
        />
        <line
          x1={-130}
          y1={0}
          x2={130}
          y2={0}
          stroke={READINESS_COLORS.textPrimary}
          strokeWidth={6}
        />
      </g>

      {/* Wheel highlight dots */}
      <circle
        cx={innerPos.x}
        cy={innerPos.y}
        r={18}
        fill={READINESS_COLORS.slateInner}
        stroke={READINESS_COLORS.textPrimary}
        strokeWidth={4}
      />
      <circle
        cx={outerPos.x}
        cy={outerPos.y}
        r={22}
        fill={READINESS_COLORS.cyanSpeed}
        stroke={READINESS_COLORS.textPrimary}
        strokeWidth={4}
      />

      {/* Top comparison spoke gauges inside safe band */}
      <SpokeGauge
        cx={330}
        cy={430}
        r={72}
        rotationDeg={innerWheelRot}
        stroke={READINESS_COLORS.slateInner}
        label="INNER WHEEL"
      />
      <SpokeGauge
        cx={680}
        cy={430}
        r={72}
        rotationDeg={outerWheelRot}
        stroke={READINESS_COLORS.cyanSpeed}
        label="OUTER WHEEL"
      />
    </svg>
  );
};
