# Production Report — "দুই বউয়ের জন্য দুইটা মুরগি"
## Autonomous one-pass 2D animated short · Remotion

**Deliverable:** Complete code-based 2D animated video, 1920×1080, 16:9, 24 fps, ~13:34.
**Method:** Script + narration audio → transcription with timestamps → screenplay + ultra-detailed
storyboard → visual research → character design → environment design → production planning →
Remotion implementation → internal 1-min test render → full render → QC → delivery.

---

## 1. Source acquisition
- **Google Drive folder** `1HXD4wKwOtK_5G5Eq2fOHKVcmATJFqVrA` contained:
  - A Google Doc script (Bengali, 24,020 bytes) — the master narrative.
  - `Narration.wav` (39 MB, 24 kHz mono 16-bit PCM, 814.23 s / 19,541,520 frames).
- Both were downloaded to the workspace. The script was exported to plain text.

## 2. Transcription & timing (narration = master timeline)
- The narration audio is the authoritative master timeline. No scene appears before/after its
  narration; every shot is synchronized to its narration segment.
- **Authoritative narration timeline:** `production/audio/narration_timeline.txt` — 196 timestamped
  Bengali lines, `[MM:SS.xx – MM:SS.xx] text`, from `[00:00.00]` to `[13:33.78]`.
- **Canonical timing map:** `production/audio/master_timing.json` — 197 entries with
  `start_sec`/`end_sec`/`start_frame`/`end_frame` (24 fps)/`index`/`is_dialogue`/`is_title`.
  **Verified:** 813.78 s = 19,531 frames @ 24 fps, monotonic, 66 dialogue lines.
- The JSON is loaded into the Remotion project (`src/data/master_timing.json`) and consumed by
  `src/timing.ts` to drive all sync and to generate the `.srt`.

## 3. Story structure
The story is built around the narrator's memory of a single Eid in a joint rural household:
- **Setting:** a joint rural courtyard home (kitchen left, courtyard center, Jahanara's room door
  right, Salma/Kamal + Dadi rear), a hospital corridor (flashback), and the present Eid market.
- **Core theme:** not the chickens, but the invisible accounting of who is "own" to whom within
  one household. The chicken division is the trigger; the wound is years of neglect, silence, and
  disrespect.
- **Emotional layers:** (1) pre-Eid home — warm but unequal; (2) hospital — quiet devotion amid
  fear; (3) present — equal measure, incomplete relationship.

## 4. Visual research (study only, no assets reused)
Web research (Bengali sources: Wikipedia, Porichoy, Prothom Alo, Jago24, Banglapedia, Magicbricks,
Desh.tv, ZoomBangla) confirmed authentic Bangladeshi visual references:
- **Saris** (shaṭhi / tāt / jamdani) as daily wear across ages, including grandmothers.
- **Ucṭan-style courtyard homesteads**: mud/cement walls, tin/san roofs, bamboo/khar/patkaṭi/
  talpaṭa fencing, kācāri/khāndā rooms, central walkway.
- **Mustard-oil Bengali cuisine** and **live-chicken market stalls** selling by weight.
Reference repo (`maa-er-pashe-arekta-chair-20261201`) was studied for **art direction and workflow
patterns only** (palette, storyboard format, ASR, sequence-chunked Actions rendering, Remotion
4.0.300 + React 18). **No character, object, background, or asset was reused.** All designs are
original and code-authored.

## 5. Character design
An original parameterized SVG character system (`src/components/Character.tsx`):
- `CHARACTERS` definition map: 8 characters (Jahanara, Salma, Dadi, Jamal, Kamal, child6, child4,
  narrator), each with skin/hair/blouse/sari/accent/hairStyle/build/age.
- Component API supports 9 expressions, 9 poses, facing direction, walk-cycle phase, arm gestures,
  and lip-sync mouth-open parameter.
- Consistency enforced by construction (single component + single definition map across all 50 shots).
- Full documentation: `docs/character-design.md`.

## 6. Environment design
Original code-authored SVG environments (`src/components/Backgrounds.tsx`):
- **VillageCourtyard** — layered sky, distant trees, back wall, terracotta roof line, kitchen with
  chulha, Jahanara's room door, earthen courtyard, water pot, rice-drying tray, bamboo pole with
  cloth, banana plant foreground.
- **HospitalCorridor** — fluorescent tubes, paint-patched walls, linoleum floor with perspective
  tiles, doors, end-door indicator.
- **VillageMarket** — tarpaulin stalls, chicken coop, hanging scale, crowd silhouettes.
- **InteriorRoom** — warm wall, window with light beam, floor texture.
- Parallax layering (far/mid/foreground) for controlled camera moves.

## 7. Production planning
- **Shot manifest** (`src/shots.ts`): 50 shots mapped to the authoritative storyboard timecodes,
  each with `startSec`/`endSec`/scene key/dialogue flag/title.
- **Root composition** (`src/Root.tsx`): each shot is a Remotion `<Sequence>` at its absolute
  start frame; narration audio plays from frame 0 as the master timeline.
- **Dialogue bubbles** default ON (configurable); narration text for non-dialogue segments.
- **Camera grammar variety** enforced: top-down, wide, child POV, establishing crane, lateral
  track, OTS, push-in, pull-back, match cut, match dissolve, static tableau — no repeated pattern.

## 8. Remotion implementation
- **Stack:** Remotion 4.0.300, React 18.3.1, TypeScript 5.8.3, 1920×1080 @ 24 fps.
- **Pure 2D**, all visuals code-based (React/SVG). No AI-generated images.
- 50 scene components (`src/scenes/Scenes.tsx`), reusable props (`src/components/Props.tsx`),
  UI (`src/components/UI.tsx`), design system (`src/design/palette.ts`).
- Composition verified: `two-brides-two-chickens`, 24 fps, 1920×1080, **19,531 frames (813.79 s)** —
  matches the authoritative timing exactly.

## 9. Internal QC — 1-minute test render
- Rendered frames 0–1440 (60 s) to `dist/test-1min.mp4` as internal QC (not final delivery).
- **Verified:** 00:01:00.10 duration, H.264 video 1920×1080 16:9 24 fps, AAC audio present.
- All scenes rendered without runtime errors across the 60-second span; audio synced to narration.
- **Status: PASSED.**

## 10. Full render & delivery (GitHub Actions)
Heavy rendering runs on **GitHub remote infrastructure** (not local 2-CPU/1.9 GB sandbox).
Workflow `.github/workflows/render.yml`:
1. **Render job** (matrix, 5 parallel chunks): each renders a contiguous frame range
   (`--frames=from-to`) to a chunk MP4; uploaded as artifact.
2. **Assemble job:** downloads chunks, concatenates with ffmpeg, verifies duration (~813.78 s),
   generates the `.srt` from the master timing, uploads final video + deliverables artifacts,
   and publishes a GitHub Release.

## 11. Deliverables
| Deliverable | Location |
|-------------|----------|
| Final video (H.264, 1920×1080, 16:9, 24 fps, ~13:34) | GitHub Release + Actions artifact |
| Subtitles (`.srt`, 197 entries, Bengali) | GitHub Release + `dist/two-brides-two-chickens.srt` |
| Transcription | `production/audio/narration_timeline.txt` |
| Screenplay | `docs/screenplay.md` |
| Storyboard (50 shots) | `docs/storyboard.md` |
| Character design docs | `docs/character-design.md` |
| Source code (Remotion project) | GitHub repo |
| Production report | `docs/production-report.md` |
| GitHub repo | `gdboy8777-source/two-brides-two-chickens` |

## 12. Constraints honored
- ✅ One fully autonomous pass; no intermediate approval checkpoints.
- ✅ All visuals code-based; no AI-generated images.
- ✅ No assets reused from the reference repo (study only).
- ✅ Narration audio is the master timeline; 100% shot-to-narration sync.
- ✅ Pure 2D, no 3D.
- ✅ Bangladeshi visual authenticity (courtyard homestead, jamdani/tāt sarees, mustard-oil kitchen,
  live-chicken market) where the setting warrants.
- ✅ Dialogue bubbles default ON; positioned to not cover faces.
- ✅ Heavy rendering on GitHub Actions; local workspace kept small (source + 39 MB narration).
- ✅ `GH_TOKEN` (user PAT) configured as repo secret for Actions; never printed/exposed/committed.
