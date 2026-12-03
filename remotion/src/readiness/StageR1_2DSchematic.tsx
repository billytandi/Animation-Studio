import React from 'react';
import {AbsoluteFill} from 'remotion';
import {ConcentricTurnArcs} from './components/ConcentricTurnArcs';
import {MechanicalCalloutBadge} from './components/MechanicalCalloutBadge';
import {ShortsSafeZoneGuide} from './components/ShortsSafeZoneGuide';
import {READINESS_COLORS} from './tokens';

export const StageR1_2DSchematic: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 45%, ${READINESS_COLORS.bgSurface} 0%, ${READINESS_COLORS.bgBase} 78%)`,
      }}
    >
      <ConcentricTurnArcs />

      <MechanicalCalloutBadge
        label="INNER ARC"
        accentColor={READINESS_COLORS.slateInner}
        xPct={0.34}
        yPct={0.58}
        enterFrame={28}
      />
      <MechanicalCalloutBadge
        label="WIDER OUTER ARC"
        accentColor={READINESS_COLORS.cyanSpeed}
        xPct={0.62}
        yPct={0.47}
        enterFrame={42}
      />
      <MechanicalCalloutBadge
        label="SAME TIME"
        accentColor={READINESS_COLORS.textPrimary}
        xPct={0.47}
        yPct={0.34}
        enterFrame={90}
      />

      <ShortsSafeZoneGuide visible />
    </AbsoluteFill>
  );
};
