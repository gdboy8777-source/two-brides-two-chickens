// Character showcase — plain background, all characters in different poses/expressions
import React from "react";
import { Composition, AbsoluteFill } from "remotion";
import { Character, CHARACTERS } from "./components/Character";
import { PALETTE } from "./design/palette";

const BG = "#FBF7EE";

const Row: React.FC<{
  y: number;
  items: { def: typeof CHARACTERS[string]; pose: any; expression: any; facing: any; walk?: number; arm?: any; mouth?: number; scale?: number }[];
}> = ({ y, items }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
    <div style={{ display: "flex", gap: 240, alignItems: "flex-end" }}>
      {items.map((it, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ width: 200, height: 320, display: "flex", alignItems: "flex-end", justifyContent: "center" }}>
            <Character
              def={it.def}
              pose={it.pose}
              expression={it.expression}
              facing={it.facing}
              walkPhase={it.walk ?? 0}
              armGesture={it.arm ?? "down"}
              mouthOpen={it.mouth ?? 0}
              scale={it.scale ?? 1.3}
              x={0}
              y={0}
            />
          </div>
          <div style={{ marginTop: 12, fontSize: 22, fontFamily: "sans-serif", color: PALETTE.ink, textAlign: "center" }}>
            {it.def.id}
          </div>
        </div>
      ))}
    </div>
  </AbsoluteFill>
);

export const Showcase: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BG }}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ overflow: "visible" }}>
        <text x="960" y="56" textAnchor="middle" fontSize="34" fontFamily="sans-serif" fill={PALETTE.ink} fontWeight="bold">
          CHARACTER DESIGN — simple basic shapes
        </text>
        {/* Row 1: Jahanara, Salma, Dadi — standing, various expressions */}
        <g transform="translate(140 220)">
          <Character def={CHARACTERS.jahanara} pose="standTalk" expression="quiet" facing="right" armGesture="forward" scale={1.5} x={120} y={0} />
          <text x={120} y={360} textAnchor="middle" fontSize={24} fontFamily="sans-serif" fill={PALETTE.ink}>jahanara · quiet</text>
        </g>
        <g transform="translate(760 220)">
          <Character def={CHARACTERS.salma} pose="standTalk" expression="soft" facing="left" armGesture="down" scale={1.5} x={120} y={0} />
          <text x={120} y={360} textAnchor="middle" fontSize={24} fontFamily="sans-serif" fill={PALETTE.ink}>salma · soft</text>
        </g>
        <g transform="translate(1380 220)">
          <Character def={CHARACTERS.dadi} pose="standTalk" expression="angry" facing="right" armGesture="pointing" scale={1.5} x={120} y={0} />
          <text x={120} y={360} textAnchor="middle" fontSize={24} fontFamily="sans-serif" fill={PALETTE.ink}>dadi · angry</text>
        </g>

        {/* Row 2: poses — walk, holding, pointing, handOnHead, sit */}
        <g transform="translate(140 620)">
          <Character def={CHARACTERS.jamal} pose="walk" expression="quiet" facing="right" walkPhase={0.25} armGesture="down" scale={1.4} x={120} y={0} />
          <text x={120} y={340} textAnchor="middle" fontSize={24} fontFamily="sans-serif" fill={PALETTE.ink}>jamal · walk</text>
        </g>
        <g transform="translate(560 620)">
          <Character def={CHARACTERS.kamal} pose="holding" expression="quiet" facing="right" armGesture="forward" scale={1.4} x={120} y={0} />
          <text x={120} y={340} textAnchor="middle" fontSize={24} fontFamily="sans-serif" fill={PALETTE.ink}>kamal · holding</text>
        </g>
        <g transform="translate(980 620)">
          <Character def={CHARACTERS.narrator} pose="pointing" expression="soft" facing="right" armGesture="pointing" scale={1.4} x={120} y={0} />
          <text x={120} y={340} textAnchor="middle" fontSize={24} fontFamily="sans-serif" fill={PALETTE.ink}>narrator · pointing</text>
        </g>
        <g transform="translate(1380 620)">
          <Character def={CHARACTERS.child6} pose="handOnHead" expression="soft" facing="right" armGesture="onHead" scale={1.4} x={120} y={0} />
          <text x={120} y={340} textAnchor="middle" fontSize={24} fontFamily="sans-serif" fill={PALETTE.ink}>child · handOnHead</text>
        </g>
      </svg>
    </AbsoluteFill>
  );
};

export const CharacterShowcase = () => (
  <Composition
    id="character-showcase"
    component={Showcase}
    durationInFrames={1}
    fps={24}
    width={1920}
    height={1080}
  />
);
