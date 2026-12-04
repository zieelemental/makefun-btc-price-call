// Bitcoin Price Call: One Number, One Case — hand-in program (Node 22, stdlib only).
//
// Writes one forecast of at most 280 characters to /output/entry.txt
// (MAKEFUN_OUTPUT_DIR stands in for /output outside the grader's container:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The judge brief (published in the kit) ranks forecasts on, most important
// first: (1) a specific BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December
// 2026 plus a reason for that number; (2) a definite call — one clear number,
// not a range or a hedge; (3) concrete reasoning — named drivers, levels or
// recent moves; (4) the path from reasoning to the number is easy to follow;
// (5) it handles risk (says what would change the call) and stays tight.
// Each candidate below is scored deterministically against those five
// criteria and the highest scorer wins; ties go to the earliest candidate.
// No network, no dependencies, no randomness: the same input always
// produces the same bytes.
//
// Market facts the call rests on (verified 4 Dec 2026, ~02:30 UTC / 09:30 WIB):
//   BTC ~$52,200-$52,750 after opening the day near $59,397 — a -12% crash
//   in 24h to a low near $50,730, triggered by a US quantum-encryption
//   warning that wiped ~$200B of crypto value and >$2.64B of liquidations.
//   Fear & Greed 6 (Extreme Fear), daily RSI 19 (oversold), support $51,176
//   then $50,671, resistance $54,759. US nonfarm payrolls land 4 Dec, before
//   the target hour (21:00 WIB 5 Dec 2026, ~36h out).

import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Scores are hand-set per candidate from the judge's five criteria:
//   definite: one clear number + the target timing, no range or hedge (0-3)
//   concrete: named drivers, levels or recent moves, not vague sentiment (0-3)
//   path: the reasoning visibly produces the number (0-3)
//   risk: says what would change the call (0-3)
//   tight: wastes no words (0-2)
type Candidate = {
  text: string;
  definite: number;
  concrete: number;
  path: number;
  risk: number;
  tight: number;
  why: string;
};

const CANDIDATES: Candidate[] = [
  {
    text: "Bitcoin $51,300 at 21:00 WIB 5 Dec 2026. After a -12% quantum-panic crash to $50,730 and RSI 19, selling exhausts but buyers won't chase $54,759 resistance — price grinds to $51,176 support. Wrong if BTC reclaims $54,759 or breaks $50,700.",
    definite: 3, concrete: 3, path: 3, risk: 3, tight: 2,
    why: 'one number and the exact target hour; concrete drivers (quantum panic, -12%, $50,730 low, RSI 19) and named levels ($54,759 resistance, $51,176 support); the path is explicit — exhausted sellers plus no reclaim means a grind down to support, and $51,300 sits just above it; both invalidation sides named.',
  },
  {
    text: "Bitcoin $52,400 at 21:00 WIB 5 Dec 2026. The -12% quantum-scare flush to $50,730 with RSI 19 and Fear & Greed 6 leaves sellers spent and buyers frozen — BTC coils near $52,200, too weak to test $54,759. Wrong if it reclaims $54,759 or breaks $50,700.",
    definite: 3, concrete: 3, path: 2, risk: 3, tight: 2,
    why: 'definite and concrete with both invalidation sides, but the path to $52,400 itself is weaker: "coils near $52,200" explains a stall, not why the print lands $200 higher.',
  },
  {
    text: "Bitcoin $50,900 at 21:00 WIB 5 Dec 2026. The quantum warning wiped $200B and $2.64B liquidated; with Fear & Greed at 6, forced selling drags BTC through $51,176 support toward $50,671. Wrong if BTC reclaims $54,759.",
    definite: 3, concrete: 3, path: 2, risk: 2, tight: 2,
    why: 'strong named drivers, but the number does not follow cleanly — if selling drags price toward $50,671, why does it stop at $50,900? — and only one invalidation side is named.',
  },
  {
    text: "Bitcoin $54,800 at 21:00 WIB 5 Dec 2026. RSI 19 after a -12% flush to $50,730 is the classic oversold snapback; shorts cover into Friday's payrolls calm and BTC reclaims $54,759 resistance. Wrong if it loses $50,700.",
    definite: 3, concrete: 2, path: 2, risk: 1, tight: 2,
    why: 'the contrarian snapback is a real thesis, but "classic snapback" leans on a pattern label rather than a named level path, and the risk line only covers the downside.',
  },
  {
    text: "Bitcoin $51,176 at 21:00 WIB 5 Dec 2026. The -12% quantum-panic drop to $50,730 leaves RSI 19 and Fear & Greed 6; sellers exhaust at first support, buyers step in there, no fuel to reach $54,759. Wrong if BTC breaks $50,671.",
    definite: 3, concrete: 3, path: 3, risk: 2, tight: 2,
    why: 'the cleanest evidence-to-number path of all — the call IS the named support level — but it names only the downside invalidation and never says what would flip it bullish.',
  },
];

function score(c: Candidate): number {
  // Judge order: definite first, then concrete, then the path, then risk,
  // then tightness.
  return c.definite * 3 + c.concrete * 3 + c.path * 3 + c.risk * 2 + c.tight * 1;
}

function pickWinner(): Candidate {
  let best = CANDIDATES[0];
  let bestScore = score(best);
  for (let i = 1; i < CANDIDATES.length; i++) {
    const s = score(CANDIDATES[i]);
    if (s > bestScore) { best = CANDIDATES[i]; bestScore = s; }
  }
  return best;
}

function validateEntry(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 280) {
    throw new Error(`gate: entry is ${chars} chars, must be 1-280`);
  }
  if (!text.trim()) throw new Error('gate: entry is only whitespace');
  if (text.includes('\n') || text.includes('\r')) {
    throw new Error('gate: entry must be a single line');
  }
  if (Buffer.from(text, 'utf8').toString('utf8') !== text) {
    throw new Error('gate: entry is not clean UTF-8');
  }
}

const winner = pickWinner();
validateEntry(winner.text);

mkdirSync(OUTPUT_DIR, { recursive: true });
const outPath = join(OUTPUT_DIR, 'entry.txt');
const expectedBytes = Buffer.from(winner.text, 'utf8');
writeFileSync(outPath, expectedBytes);

// Read-back verification: the file on disk must be byte-identical to the
// winning forecast. If the write was truncated, mangled, or tampered with,
// fail loudly instead of reporting a success that never happened.
const writtenBytes = readFileSync(outPath);
if (!writtenBytes.equals(expectedBytes)) {
  throw new Error(
    `verify: ${outPath} read back ${writtenBytes.length} bytes, ` +
    `expected ${expectedBytes.length} bytes of the winning forecast`,
  );
}

const sha = createHash('sha256').update(writtenBytes).digest('hex');
console.log(`wrote ${outPath}: ${[...winner.text].length} chars, sha256 ${sha}`);
console.log(`winner score ${score(winner)} — ${winner.why}`);
