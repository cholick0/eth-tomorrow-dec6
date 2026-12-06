// ETH Tomorrow: Sharpest Price Call Wins $3 — make.fun entry
// u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0
// Node 22, standard library only. Writes one short ETH forecast for the
// next day (a price call, its thesis and an invalidation level, at most
// 600 characters) to entry.txt in the output folder, silently. The
// output folder is provided by the grader (MAKEFUN_OUTPUT_DIR stands in
// for /output locally); this program never creates or removes it.

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Spot reference at build time: ETH/USDT 1,399.87 on Binance via
// Finnhub, 2026-12-06 08:10:43 UTC (open 1,406.33, high 1,424.10;
// Sat 5 Dec close 1,413.27 after Fri 4 Dec flushed to 1,300).
const ENTRY =
  "ETH tomorrow (Mon 7 Dec): $1,465 — a short-covering bounce, not a reversal. Spot is ~$1,400 after Friday's flush to $1,300 cleared leveraged longs; ETH held $1,400 into the weekend (Sat close $1,413) instead of making a new low, so forced sellers are spent. Thin Sunday liquidity crowds shorts at the round number: breaking today's $1,424 high triggers stops into Monday's US and ETF reopen, lifting ETH toward $1,480 supply. Wrong on an hourly close below $1,357, Saturday's low, which reopens $1,300.";

const MAX_CHARS = 600;

// Gate checks, mirroring the sealed scorer: UTF-8 text of 1..600
// characters, not only white space. Count code points so a multi-byte
// character can never slip past the cap, and refuse anything that is
// not one committed call carrying a price target, a mechanism and a
// checkable invalidation level.
function validate(entry: string): void {
  const chars = [...entry].length;
  if (chars < 1 || chars > MAX_CHARS) throw new Error('entry length out of range');
  if (entry.trim().length === 0) throw new Error('entry is only white space');
  if (/[\r\n]/.test(entry)) throw new Error('entry must be one paragraph');
  if (!/\$\d/.test(entry)) throw new Error('entry must name a price target');
  if (!/tomorrow/i.test(entry)) throw new Error('entry must call tomorrow');
  if (!/Wrong on an hourly close below \$\d/.test(entry)) {
    throw new Error('entry must name a checkable invalidation level');
  }
  // The call must stay internally consistent with its own spot
  // reference: a bounce target above spot, an invalidation below it.
  const level = (re: RegExp): number => {
    const m = entry.match(re);
    if (!m) throw new Error('entry is missing a price level');
    return Number(m[1].replace(/,/g, ''));
  };
  const spot = level(/Spot is ~\$([\d,]+)/);
  const target = level(/tomorrow \(Mon 7 Dec\): \$([\d,]+)/);
  const invalidation = level(/hourly close below \$([\d,]+)/);
  if (!(target > spot)) throw new Error('bounce target must sit above spot');
  if (!(invalidation < spot)) throw new Error('invalidation must sit below spot');
}

validate(ENTRY);

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const text = ENTRY + '\n';
if ([...text].length > MAX_CHARS) throw new Error('written text exceeds the cap');

writeFileSync(join(out, 'entry.txt'), text, 'utf8');
