# Character Design — "দুই বউয়ের জন্য দুইটা মুরগি"
## Original code-authored SVG character system (no AI-generated images)

All characters are rendered as parameterized SVG built in `src/components/Character.tsx`.
Each character is defined by a `CHARACTERS` record: skin tone, hair, blouse/sari colours,
accent, hair style, build, and age. The same `Character` component renders every shot,
guaranteeing visual consistency. No assets were reused from any reference repository.

**Art direction:** warm Bengal "lived-in storybook" look. Deep teal-charcoal line work
(`#283B42`), cream grounds, muted teal-greens, amber accents. Rounded, consistent line
weights. Expressive but grounded characters — working hands, lived-in fabrics, no cartoon
exaggeration.

---

## Character Definitions

### JAHANARA — elder bouchie (বড় চাচি)
- **Age:** ~35–40 at the Eid event; later an elder (same facial identity, posture/hair age).
- **Skin:** `#D8A878` (warm medium), shadow `#B8815A`.
- **Hair:** neat bun (`hairStyle: "bun"`), dark brown `#3A2A1A`.
- **Attire:** simple cotton sari for household work — earth/olive tones (`sari: earth`, `blouse: olive`). Visible weave folds and use-marks. On Eid day, clean but not extra ornate.
- **Build:** slender, dignified (`build: "slim"`).
- **Key props:** old ledger, needle-thread, pot lid.
- **Body language:** hands quick and precise at work; at the moment of humiliation the hand
  stops, the shoulder stiffens slightly, but she never shouts — she lowers her eyes. Dignity
  is preserved; she does not act for pity.

### SALMA — younger bouchie, narrator's mother (ছোট বউ)
- **Age:** ~28–33.
- **Skin:** `#DEB088`, shadow `#C0925F`.
- **Hair:** long, loose (`hairStyle: "long"`), dark `#2E2018`.
- **Attire:** clean, practical cotton sari — red blouse/sari (`sari: red`, `blouse: red`) as the
  younger bouchie, subtly brighter to mark Dadi's doting difference.
- **Build:** slender (`build: "slim"`).
- **Body language:** eyes lowered in unease; keeps working to hold the household together; at
  guilt the hand stops. The window-gazing beat is key. Avoidant, not cruel.

### HASONA BEGUM (DADI) — grandmother (দাদী)
- **Age:** ~60–68.
- **Skin:** `#D2A070`, shadow `#B0804E`.
- **Hair:** neat bun (`hairStyle: "bun"`), grey-streaked `#5A4A3A`.
- **Attire:** teal sari (`sari: teal`), stout elder build (`build: "stout"`).
- **Body language:** commands with a pointing hand; when vexed, lips pressed, brows drawn.
  When doting on the granddaughter, her face softens. Not a one-dimensional antagonist — she
  genuinely loves the granddaughter but cannot see the elder bouchie's pain.

### JAMAL — elder son, Jahanara's husband
- **Age:** ~38–43.
- **Skin:** `#C89868`, shadow `#A87A4A`.
- **Hair:** short (`hairStyle: "short"`), brown `#3A2818`.
- **Attire:** dhoti/pullover, earth tones.
- **Build:** medium (`build: "medium"`).
- **Body language:** looks away when spoken to; busies himself with the dhoti/work to avoid
  the words; does not open his mouth at decisive moments. His silence is the failure — not
  cruelty.

### KAMAL — younger son, Salma's husband
- **Age:** ~33–38.
- **Skin:** `#CC9A6A`, shadow `#AC7A48`.
- **Hair:** short (`hairStyle: "short"`), olive-brown `#382818`.
- **Attire:** olive-brown.
- **Build:** medium (`build: "medium"`).
- **Body language:** hands on hips or on the knee; jaw tight when answering; defensive, but
  no overt physical aggression. Takes his mother's decisions as normal.

### CHILD6 — the narrator at 6 (the Eid event)
- **Skin:** `#E0B890`, shadow `#C09868`.
- **Hair:** short child cut (`hairStyle: "child"`), dark.
- **Attire:** teal, slim (`build: "slim"`).
- **Body language:** curious, secure, innocent — does not grasp the adults' relationship.
  Many shots are from her low POV. Her questions are simple, never over-emotional.

### CHILD4 — the narrator at 4 (hospital flashback)
- **Skin:** `#E2BA98`, shadow `#C29868`.
- **Hair:** child cut, light.
- **Attire:** light teal, slim.
- **Body language:** small, weak, in bed. Pale hand on the sheet.

### NARRATOR (adult, present)
- **Skin:** `#D8A878`, shadow `#B8815A`.
- **Hair:** short (`hairStyle: "short"`), slate.
- **Attire:** slate, slim.
- **Body language:** restrained. Her presence is shown through hands, the market bag, the
  phone, the chicken-delivery preparation, and sitting beside her mother — full face is not
  mandatory.

---

## Component API

```tsx
<Character
  def={CHARACTERS.jahanara}   // character definition record
  expression="quiet"          // neutral | smile | sad | thinking | angry | quiet | soft | worried | resigned
  pose="standTalk"            // idle | walk | standTalk | sit | sewing | holding | pointing | handOnHead | armsDown
  facing="right"              // left | right | front
  walkPhase={frame * 0.25}    // walk-cycle phase (leg/arm swing + body bob)
  armGesture="forward"        // down | up | forward | sewing | onHead | pointing
  mouthOpen={0.5}             // lip-sync parameter (0 = closed, ~0.5 = open)
  scale={0.8}
  x={820} y={820}
  opacity={1}
/>
```

## Expression & animation notes
- **Mouth:** lip-sync only during quoted dialogue (limited, narration-syllable-aligned).
  Idle mouth flap is closed at all other times — no arbitrary mouth movement.
- **Eyes:** gaze stays on the conversation partner; under pain, the gaze drops or turns away.
- **Walk cycle:** foot lifts, swings forward, makes ground contact; foot shadow travels with
  the character; hip shift and arm counter-swing; body does not slide as a whole.
- **Hands:** strict continuity — a hand holding a pot lid does not simultaneously do another
  task. Needle, ledger, chicken, plate positions match shot-to-shot.
- **Aging:** Jahanara's three life-stage versions keep one facial identity; only posture,
  hair, face lines, and clothing change. The 4- and 6-year-old narrator are the same child
  at different sizes.
- **No spawn/despawn:** characters enter/exit within frame or via motivated cuts.

## Consistency guarantees
- Height ratio, face shape, hair, clothing, skin tone, accessories, and silhouette are
  identical across all 50 shots by construction (single component + single definition map).
- Left/right screen direction is fixed to the joint-household geography (kitchen left,
  courtyard center, Jahanara's door right) and never reversed arbitrarily.
