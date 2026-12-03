import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const SmokeTest2D: React.FC = () => {
  const frame = useCurrentFrame();
  const {durationInFrames, fps, width, height} = useVideoConfig();

  const opacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(frame, [0, durationInFrames - 1], [80, -80], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const rotation = interpolate(frame, [0, durationInFrames - 1], [0, 180], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const progressPct = interpolate(frame, [0, durationInFrames - 1], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0F172A',
        color: '#F8FAFC',
        fontFamily: 'sans-serif',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 24,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 32,
          fontSize: 16,
          fontWeight: 700,
          letterSpacing: 1,
          color: '#38BDF8',
          opacity,
        }}
      >
        REMOTION 2D SMOKE TEST
      </div>

      <div
        style={{
          width: 110,
          height: 110,
          borderRadius: 18,
          backgroundColor: '#38BDF8',
          border: '4px solid #E0F2FE',
          transform: `translateY(${translateY}px) rotate(${rotation}deg)`,
          opacity,
        }}
      />

      <div
        style={{
          position: 'absolute',
          bottom: 56,
          width: '80%',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          alignItems: 'center',
        }}
      >
        <div
          style={{
            width: '100%',
            height: 10,
            backgroundColor: '#1E293B',
            borderRadius: 999,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressPct}%`,
              height: '100%',
              backgroundColor: '#22C55E',
            }}
          />
        </div>
        <div style={{fontSize: 12, color: '#CBD5E1'}}>
          Frame {frame}/{durationInFrames - 1} | {width}x{height} @ {fps}fps
        </div>
      </div>
    </AbsoluteFill>
  );
};
