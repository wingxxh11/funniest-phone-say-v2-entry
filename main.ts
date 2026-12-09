// The Funniest Thing Your Phone Would Say — v2 revision.
//
// Round 1 verdict on v1 (882/1928, score 512518): the flashlight/charger
// grievance read as mild. Re-scoring v1 against the judge's brief, its
// first weak points are the laugh itself and the turn: using a phone as a
// flashlight to hunt a charger is an everyday scene, so the punchline is
// seen coming and merely nods. What v1 proved it can win is kept: one
// clear idea, and a phone that speaks about its own life with feelings.
// This revision keeps those two strengths and rebuilds the laugh around
// a mechanism only a phone can have — being shopped-for-replacement on
// its own screen.
//
// The judge weighs, most important first:
//   1. funniest line a phone could say; earns a laugh out loud
//   2. one clear idea, sayable in a sentence afterwards
//   3. a phone's voice: battery, screen, storage, owner's habits, feelings
//   4. an earned, surprising turn, believed the moment it lands
//   5. survives a second read; short and repeatable the same day
// First differing criterion decides, unless a later one differs by much
// more (here: by two points or more).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = {
  name: string;
  line: string;
  marks: [number, number, number, number, number];
  why: [string, string, string, string, string];
};

const drafts: Draft[] = [
  {
    name: "replacement-shopping",
    line: "You bought me a case, a charger, and a screen protector — then started shopping for my replacement in front of me. On me.",
    marks: [3, 3, 3, 3, 3],
    why: [
      "betrayal lands as a laugh, not a nod: care, then replacement, then the two-word sting",
      "one idea: the owner shops for a new phone on the old phone",
      "only a phone can say this; it watched the shopping happen on its own screen and feels it",
      "two-stage turn: 'in front of me' already sounds like the punchline, then 'On me' tops it — surprising, and believed at once",
      "the closing escalation is the part a friend repeats the same day",
    ],
  },
  {
    name: "do-not-disturb",
    line: "You put me on Do Not Disturb, then picked me up 47 times to check whether anyone was disturbing you.",
    marks: [2, 3, 3, 2, 3],
    why: [
      "a recognition laugh, warm rather than loud",
      "one idea: silencing the phone, then anxiously checking it",
      "the phone counts the owner's pickups and has feelings about them",
      "once Do Not Disturb is named, the checking contradiction is half expected",
      "short and quotable",
    ],
  },
  {
    name: "camera-roll-loyalty",
    line: "I've seen your camera roll. The fact that I still unlock for you is loyalty.",
    marks: [2, 3, 3, 3, 3],
    why: [
      "wry and tender; smiles more than it makes anyone laugh out loud",
      "one idea: the phone knows everything and stays anyway",
      "storage, secrets, and loyalty — a phone's inner life",
      "'unlock' turning into proof of loyalty is a genuine surprise",
      "two clean beats, easy to repeat",
    ],
  },
  {
    name: "one-percent-performance",
    line: "At 1% I don't die, I perform: ninety seconds to find a charger, or I become a paperweight with memories.",
    marks: [2, 2, 3, 3, 2],
    why: [
      "the paperweight image is funny, but the laugh arrives late",
      "two ideas compete: the performance and the paperweight",
      "battery panic in the phone's own voice",
      "'paperweight with memories' is earned and unexpected",
      "long enough that the repeat loses the middle",
    ],
  },
  {
    name: "charged-versus-rested",
    line: "You charge me to 100% every night and wake up at 12% yourself. One of us is being looked after.",
    marks: [2, 3, 3, 2, 3],
    why: [
      "a gentle comparison laugh, not a loud one",
      "one idea: the phone is cared for better than the owner",
      "battery percentages as the phone's measure of care",
      "the comparison is visible from the first percentage",
      "repeatable, though the sting is soft",
    ],
  },
  {
    name: "v1-flashlight-grievance (incumbent, round 1: 882/1928)",
    line: "You call me smart, then use me as a flashlight to find the charger you lost — while holding me.",
    marks: [1, 3, 2, 1, 2],
    why: [
      "round 1 proved it: mildly amusing, a nod rather than a laugh",
      "one clear idea — this strength is preserved in the revision",
      "a charger complaint, but the feeling is generic grievance, not a phone's lived noticing",
      "flashlight-hunting a charger is an everyday scene; the turn is seen coming",
      "the trailing clarification explains the joke instead of sharpening it",
    ],
  },
];

// Compare two drafts the way the brief instructs: walk the criteria in
// order; the first gap decides, unless a later gap of two or more
// outweighs a one-point earlier gap. Returns 1 if a wins, -1 if b wins,
// 0 when every mark matches.
function weigh(a: Draft, b: Draft): number {
  let firstGapAt = -1;
  let firstGapSign = 0;
  for (let i = 0; i < 5; i++) {
    const gap = a.marks[i] - b.marks[i];
    if (gap === 0) continue;
    if (firstGapAt === -1) {
      firstGapAt = i;
      firstGapSign = Math.sign(gap);
      if (Math.abs(gap) >= 2) return firstGapSign;
    } else if (Math.abs(gap) >= 2) {
      return Math.sign(gap);
    }
  }
  return firstGapSign;
}

let champion = drafts[0];
for (const challenger of drafts.slice(1)) {
  if (weigh(challenger, champion) > 0) champion = challenger;
}

for (const other of drafts) {
  if (other === champion) continue;
  if (weigh(champion, other) <= 0) {
    throw new Error(`gate failed: ${champion.name} does not beat ${other.name}`);
  }
}

const text = champion.line;
const length = [...text].length;
if (length < 1 || length > 200) throw new Error(`line length ${length} outside 1..200`);
if (text.includes("\n")) throw new Error("line must be a single line");
if (text.trim() === "") throw new Error("line must not be only whitespace");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), text, "utf8");
console.log(`winner: ${champion.name} (${length} chars)`);
console.log(text);
