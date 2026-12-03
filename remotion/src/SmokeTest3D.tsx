import React from 'react';
import {ThreeCanvas} from '@remotion/three';
import {AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const SmokeTest3D: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height, durationInFrames, fps} = useVideoConfig();

  const rotationY = interpolate(frame, [0, durationInFrames - 1], [0, Math.PI * 2], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const rotationX = interpolate(frame, [0, durationInFrames - 1], [0.35, 0.35 + Math.PI], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{backgroundColor: '#0B1120'}}>
      <ThreeCanvas
        width={width}
        height={height}
        camera={{position: [0, 0, 4], fov: 45}}
      >
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 5]} intensity={1.4} />
        <mesh rotation={[rotationX, rotationY, 0]}>
          <boxGeometry args={[1.4, 1.4, 1.4]} />
          <meshStandardMaterial color="#F97316" metalness={0.25} roughness={0.35} />
        </mesh>
      </ThreeCanvas>

      <div
        style={{
          position: 'absolute',
          top: 28,
          width: '100%',
          textAlign: 'center',
          fontFamily: 'sans-serif',
          fontSize: 15,
          fontWeight: 700,
          letterSpacing: 1,
          color: '#FDBA74',
        }}
      >
        REMOTION + THREE.JS SMOKE TEST
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 36,
          width: '100%',
          textAlign: 'center',
          fontFamily: 'sans-serif',
          fontSize: 12,
          color: '#CBD5E1',
        }}
      >
        Frame {frame}/{durationInFrames - 1} | {width}x{height} @ {fps}fps
      </div>
    </AbsoluteFill>
  );
};
