// =============================================================================
// ROOT — composes all 50 shots into one composition, narration audio master.
// =============================================================================
import React from "react";
import {
  Composition,
  Sequence,
  Audio,
  staticFile,
  AbsoluteFill,
} from "remotion";
import { SHOTS, SHOT_START_FRAME, SHOT_DURATION, Shot } from "./shots";
import { SCENES } from "./scenes/Scenes";
import { FPS } from "./timing";

const WIDTH = 1920;
const HEIGHT = 1080;

// Total duration = last shot end frame
const TOTAL_FRAMES = SHOTS.length > 0
  ? SHOT_START_FRAME(SHOTS[SHOTS.length - 1]) + SHOT_DURATION(SHOTS[SHOTS.length - 1])
  : 19531;

const ShotScene: React.FC<{ shot: Shot }> = ({ shot }) => {
  const SceneComp = SCENES[shot.scene];
  return (
    <Sequence
      from={SHOT_START_FRAME(shot)}
      durationInFrames={SHOT_DURATION(shot)}
    >
      <AbsoluteFill style={{ backgroundColor: "#1a1a1a" }}>
        <SceneComp duration={SHOT_DURATION(shot)} />
      </AbsoluteFill>
    </Sequence>
  );
};

export const RemotionRoot: React.FC = () => {
  // Narration audio is the master timeline — plays from frame 0 continuously.
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>
      <Audio src={staticFile("narration.wav")} />
      {SHOTS.map((shot) => (
        <ShotScene key={shot.id} shot={shot} />
      ))}
    </AbsoluteFill>
  );
};

export const RemotionComposition = () => (
  <Composition
    id="two-brides-two-chickens"
    component={RemotionRoot}
    durationInFrames={TOTAL_FRAMES}
    fps={FPS}
    width={WIDTH}
    height={HEIGHT}
  />
);
