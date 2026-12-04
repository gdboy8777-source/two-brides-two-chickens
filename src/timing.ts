// =============================================================================
// TIMING — authoritative sync map loaded from master_timing.json
// All scenes read their start/end frames from here. Narration is master.
// =============================================================================
import masterTiming from "./data/master_timing.json";

export type TimingEntry = {
  index: number;
  start_sec: number;
  end_sec: number;
  start_frame: number;
  end_frame: number;
  is_dialogue: boolean;
  is_title: boolean;
  text: string;
};

const rawEntries = (masterTiming as { entries: TimingEntry[] }).entries;

export const TIMING: TimingEntry[] = rawEntries;
export const FPS = 24;
export const TOTAL_FRAMES = TIMING.length > 0
  ? TIMING[TIMING.length - 1].end_frame
  : 19531;
export const TOTAL_DURATION = TOTAL_FRAMES / FPS; // 813.78s

// Map a scene's narration range to frames
export const framesFor = (startSec: number, endSec: number): [number, number] => {
  return [Math.round(startSec * FPS), Math.round(endSec * FPS)];
};

// Get the timing entry at a given global frame (closest by start_frame)
export const entryAtFrame = (frame: number): TimingEntry | null => {
  for (const e of TIMING) {
    if (frame >= e.start_frame && frame < e.end_frame) return e;
  }
  return null;
};

// Concatenated narration text for a frame range
export const narrationTextFor = (startFrame: number, endFrame: number): string => {
  const parts = TIMING.filter(
    (e) => e.end_frame > startFrame && e.start_frame < endFrame
  );
  return parts.map((p) => p.text).join(" ");
};

// Dialogue text (only dialogue entries) in a frame range
export const dialogueTextFor = (startFrame: number, endFrame: number): string => {
  const parts = TIMING.filter(
    (e) => e.is_dialogue && e.end_frame > startFrame && e.start_frame < endFrame
  );
  return parts.map((p) => p.text).join(" ");
};

// Total number of entries
export const TIMING_COUNT = TIMING.length;
