// Remotion entry point — registers the compositions.
import React from "react";
import { registerRoot, Composition } from "remotion";
import { RemotionRoot } from "./Root";
import { Showcase } from "./Showcase";
import { FPS } from "./timing";

const Root = () => (
  <>
    <Composition
      id="two-brides-two-chickens"
      component={RemotionRoot}
      durationInFrames={19531}
      fps={FPS}
      width={1920}
      height={1080}
    />
    <Composition
      id="character-showcase"
      component={Showcase}
      durationInFrames={1}
      fps={24}
      width={1920}
      height={1080}
    />
  </>
);

registerRoot(Root);
