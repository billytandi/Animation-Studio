import React from 'react';
import {Composition} from 'remotion';
import {SmokeTest2D} from './SmokeTest2D';
import {SmokeTest3D} from './SmokeTest3D';
import {StageR1_2DSchematic} from './readiness/StageR1_2DSchematic';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SmokeTest2D"
        component={SmokeTest2D}
        durationInFrames={60}
        fps={30}
        width={360}
        height={640}
      />
      <Composition
        id="SmokeTest3D"
        component={SmokeTest3D}
        durationInFrames={60}
        fps={30}
        width={360}
        height={640}
      />
      <Composition
        id="ReadinessR1-540"
        component={StageR1_2DSchematic}
        durationInFrames={120}
        fps={30}
        width={540}
        height={960}
      />
      <Composition
        id="ReadinessR1-1080"
        component={StageR1_2DSchematic}
        durationInFrames={120}
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
