// Christmas Day Bitcoin Call — entry program (program/v1, node22).
//
// Writes a short, evidence-based Bitcoin outlook to /output/entry.txt.
// The analysis is fixed text authored for 7 Dec 2026: every figure below
// was checked against live market data on that date (see the comments).
// No network, no secrets, no input files: everything the run needs is here.

import { mkdirSync, writeFileSync } from "node:fs";

// --- Market snapshot, 7 Dec 2026 (verified against live sources) --------
// BTC ~$46,300, +7% in 24h (Finnhub/Binance tape: $47,453 at 04:52 UTC,
// +7.24%; CoinMarketCap ~$46,250, +6.3%). The weekend washout: BTC closed
// $59,696 on 1 Dec, then fell to $40,953 over 5-6 Dec, its lowest since
// January 2024, on AI/quantum encryption fears, before rebounding to an
// intraday high of $47,640 on 7 Dec. Fear & Greed index: 8 (extreme fear).
// Nasdaq -2.37% the same day, so the sell-off was broad risk-off.
// Standard Chartered cut its end-2027 BTC target to $100,000 from $200,000.
// Post-halving (Apr 2024) issuance is ~450 BTC/day and has not changed.

const SENTENCES: string[] = [
  "Bitcoin trades near $46,300 on 7 Dec, up 7% in 24 hours but down 23% on the week.",
  "BTC closed at $59,696 on 1 Dec, then crashed to $40,953 over the weekend \u2014 its lowest since January 2024 \u2014 on AI/quantum encryption fears, before rebounding to $47,640.",
  "Fear & Greed reads 8, extreme fear, and the Nasdaq fell 2.4% the same day: broad risk-off, not a Bitcoin-only break.",
  "Supply is unchanged, with post-halving issuance near 450 BTC a day, and Standard Chartered cut its end-2027 target to $100,000 from $200,000 \u2014 a de-rating, not an exit.",
  "Expect the panic to fade into a grind higher, capped by year-end selling.",
  "Call: $52,000 on Christmas Day 2026, range $44,000\u2013$58,000, confidence 55%.",
  "Wrong if BTC closes below $41,000 before 20 Dec, or a quantum break \u2014 not another headline \u2014 arrives.",
];

const MAX_CHARS = 800;

function buildEntry(): string {
  return SENTENCES.join(" ");
}

function main(): void {
  const entry = buildEntry();
  const length = [...entry].length; // code points, matching the gate's UTF-8 count closely enough for ASCII text
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(`entry.txt must be 1-${MAX_CHARS} characters, got ${length}`);
  }
  if (!/\$52,000/.test(entry) || !/Christmas Day 2026/.test(entry)) {
    throw new Error("entry must end with a concrete Christmas Day 2026 price call");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", entry, "utf8");
  console.log(`wrote /output/entry.txt (${length} characters)`);
}

main();
