// =============================================================================
// SHOT MANIFEST — 50 shots mapped to the authoritative storyboard timecodes
// Each shot: id, startSec, endSec, scene key, dialogue flag, summary.
// Root.tsx renders each as a <Sequence> with frames computed from these.
// =============================================================================
import { FPS } from "./timing";

export type Shot = {
  id: number;
  startSec: number;
  endSec: number;
  scene: SceneKey;
  dialogue: boolean;
  title: string;
};

export type SceneKey =
  | "chickensTopDown"
  | "courtyardWide"
  | "childPovPlate"
  | "courtyardEstablish"
  | "villageWomen"
  | "jahanaraDrying"
  | "ledgerKitchen"
  | "jamalAvoidance"
  | "salmaFeeding"
  | "jahanaraCaring"
  | "dadiChickensReturn"
  | "chickenDivision"
  | "dadiCounting"
  | "dadiIrritated"
  | "jahanaraProtest"
  | "dadiDismiss"
  | "twoPotsCooking"
  | "potOpen"
  | "jahanaraAsksSalma"
  | "jahanaraLeavesEating"
  | "dadiAsksAte"
  | "dadiLineChildAsks"
  | "jamalComfort"
  | "brothersArgument"
  | "afterEidCold"
  | "childSewingQuestion"
  | "jahanaraDeepQuestion"
  | "hospitalFlashback4"
  | "hospitalFeverRush"
  | "corridorBloodMismatch"
  | "jahanaraComesHospital"
  | "bloodDonation"
  | "jahanaraWeakAfter"
  | "salmaThanks"
  | "jahanaraSecretRequest"
  | "salmaSilenceMatch"
  | "salmaFearInternal"
  | "afterEidThreeTimes"
  | "twoHousesSchool"
  | "adultAsksMom"
  | "forgiveness"
  | "jahanaraOldMarket"
  | "equalChickensShop"
  | "carryEqualChickens"
  | "jahanaraCalls"
  | "jahanaraAsksMomInvite"
  | "momOneDay"
  | "threeMemoryBeats"
  | "jahanaraAffectionDistance"
  | "finalEqualChickens";

export const SHOTS: Shot[] = [
  { id: 1, startSec: 0.00, endSec: 8.57, scene: "chickensTopDown", dialogue: false, title: "Two chickens, top-down" },
  { id: 2, startSec: 9.27, endSec: 21.39, scene: "courtyardWide", dialogue: false, title: "Courtyard wide, two pots" },
  { id: 3, startSec: 22.29, endSec: 35.22, scene: "childPovPlate", dialogue: false, title: "Child POV, meat pieces" },
  { id: 4, startSec: 36.21, endSec: 52.84, scene: "courtyardEstablish", dialogue: false, title: "Courtyard establishing, all" },
  { id: 5, startSec: 53.56, endSec: 71.85, scene: "villageWomen", dialogue: false, title: "Village women talking" },
  { id: 6, startSec: 73.04, endSec: 82.05, scene: "jahanaraDrying", dialogue: false, title: "Jahanara drying rice" },
  { id: 7, startSec: 83.24, endSec: 100.02, scene: "ledgerKitchen", dialogue: false, title: "Ledger in kitchen" },
  { id: 8, startSec: 101.04, endSec: 118.71, scene: "jamalAvoidance", dialogue: false, title: "Jamal avoidance" },
  { id: 9, startSec: 119.65, endSec: 137.38, scene: "salmaFeeding", dialogue: false, title: "Salma feeding child" },
  { id: 10, startSec: 138.58, endSec: 160.71, scene: "jahanaraCaring", dialogue: false, title: "Jahanara caring, three moments" },
  { id: 11, startSec: 161.72, endSec: 170.91, scene: "dadiChickensReturn", dialogue: false, title: "Dadi returns with chickens" },
  { id: 12, startSec: 171.95, endSec: 178.16, scene: "chickenDivision", dialogue: true, title: "Chicken division dialogue" },
  { id: 13, startSec: 179.14, endSec: 198.29, scene: "dadiCounting", dialogue: true, title: "Dadi counting people" },
  { id: 14, startSec: 199.17, endSec: 209.58, scene: "dadiIrritated", dialogue: true, title: "Dadi irritated" },
  { id: 15, startSec: 210.42, endSec: 224.35, scene: "jahanaraProtest", dialogue: true, title: "Jahanara protest, 13 years" },
  { id: 16, startSec: 225.27, endSec: 243.02, scene: "dadiDismiss", dialogue: true, title: "Dadi dismiss, Jahanara exits" },
  { id: 17, startSec: 244.17, endSec: 256.19, scene: "twoPotsCooking", dialogue: false, title: "Two pots cooking, handoff" },
  { id: 18, startSec: 257.02, endSec: 261.66, scene: "potOpen", dialogue: false, title: "Pot opened, Salma at door" },
  { id: 19, startSec: 262.73, endSec: 288.63, scene: "jahanaraAsksSalma", dialogue: true, title: "Jahanara asks Salma" },
  { id: 20, startSec: 289.80, endSec: 302.74, scene: "jahanaraLeavesEating", dialogue: false, title: "Jahanara leaves, family eating" },
  { id: 21, startSec: 303.83, endSec: 311.61, scene: "dadiAsksAte", dialogue: false, title: "Dadi asks if she ate" },
  { id: 22, startSec: 312.77, endSec: 340.19, scene: "dadiLineChildAsks", dialogue: true, title: "Dadi line, child asks" },
  { id: 23, startSec: 341.38, endSec: 361.16, scene: "jamalComfort", dialogue: true, title: "Jamal comfort attempt" },
  { id: 24, startSec: 362.21, endSec: 383.49, scene: "brothersArgument", dialogue: true, title: "Brothers argument" },
  { id: 25, startSec: 384.38, endSec: 396.44, scene: "afterEidCold", dialogue: false, title: "After Eid, cold courtyard" },
  { id: 26, startSec: 397.60, endSec: 415.46, scene: "childSewingQuestion", dialogue: true, title: "Child sewing question" },
  { id: 27, startSec: 416.26, endSec: 432.49, scene: "jahanaraDeepQuestion", dialogue: true, title: "Jahanara deep question" },
  { id: 28, startSec: 433.29, endSec: 445.14, scene: "hospitalFlashback4", dialogue: false, title: "Hospital flashback, age 4" },
  { id: 29, startSec: 446.49, endSec: 468.86, scene: "hospitalFeverRush", dialogue: false, title: "Hospital fever rush" },
  { id: 30, startSec: 469.96, endSec: 487.02, scene: "corridorBloodMismatch", dialogue: false, title: "Corridor, blood mismatch" },
  { id: 31, startSec: 488.09, endSec: 502.21, scene: "jahanaraComesHospital", dialogue: false, title: "Jahanara comes to hospital" },
  { id: 32, startSec: 503.24, endSec: 514.28, scene: "bloodDonation", dialogue: false, title: "Blood donation, operation" },
  { id: 33, startSec: 515.37, endSec: 523.25, scene: "jahanaraWeakAfter", dialogue: false, title: "Jahanara weak after" },
  { id: 34, startSec: 523.98, endSec: 545.56, scene: "salmaThanks", dialogue: true, title: "Salma thanks" },
  { id: 35, startSec: 546.53, endSec: 569.29, scene: "jahanaraSecretRequest", dialogue: true, title: "Jahanara secret request" },
  { id: 36, startSec: 570.14, endSec: 583.38, scene: "salmaSilenceMatch", dialogue: false, title: "Salma silence, match cut" },
  { id: 37, startSec: 584.15, endSec: 602.00, scene: "salmaFearInternal", dialogue: false, title: "Salma fear internal" },
  { id: 38, startSec: 603.78, endSec: 620.97, scene: "afterEidThreeTimes", dialogue: false, title: "After Eid, three times" },
  { id: 39, startSec: 622.35, endSec: 648.06, scene: "twoHousesSchool", dialogue: false, title: "Two houses, school" },
  { id: 40, startSec: 649.04, endSec: 675.58, scene: "adultAsksMom", dialogue: true, title: "Adult asks Mom" },
  { id: 41, startSec: 676.44, endSec: 699.03, scene: "forgiveness", dialogue: true, title: "Forgiveness" },
  { id: 42, startSec: 700.81, endSec: 712.27, scene: "jahanaraOldMarket", dialogue: false, title: "Jahanara old, market" },
  { id: 43, startSec: 712.84, endSec: 727.19, scene: "equalChickensShop", dialogue: true, title: "Equal chickens shop" },
  { id: 44, startSec: 727.98, endSec: 735.00, scene: "carryEqualChickens", dialogue: false, title: "Carry equal chickens home" },
  { id: 45, startSec: 735.88, endSec: 752.50, scene: "jahanaraCalls", dialogue: true, title: "Jahanara calls" },
  { id: 46, startSec: 753.23, endSec: 767.75, scene: "jahanaraAsksMomInvite", dialogue: true, title: "Jahanara asks Mom, invite" },
  { id: 47, startSec: 768.46, endSec: 777.60, scene: "momOneDay", dialogue: true, title: "Mom, one day" },
  { id: 48, startSec: 778.15, endSec: 790.97, scene: "threeMemoryBeats", dialogue: false, title: "Three memory beats" },
  { id: 49, startSec: 791.98, endSec: 799.72, scene: "jahanaraAffectionDistance", dialogue: false, title: "Jahanara affection, distance" },
  { id: 50, startSec: 800.72, endSec: 813.78, scene: "finalEqualChickens", dialogue: false, title: "Final equal chickens" },
];

export const SHOT_START_FRAME = (s: Shot) => Math.round(s.startSec * FPS);
export const SHOT_END_FRAME = (s: Shot) => Math.round(s.endSec * FPS);
export const SHOT_DURATION = (s: Shot) => SHOT_END_FRAME(s) - SHOT_START_FRAME(s);
