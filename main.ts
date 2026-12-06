import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One price call for 00:00 UTC on 8 December 2026, with the causal chain
// behind the level: liquidation flush, defended support, short covering
// into overhead supply that caps the move below a breakout.
const entry =
  "Bitcoin trades at $44,720 at 00:00 UTC on 8 December 2026: $962M of long liquidations cleared the leverage overhang, repeated bids defend $42,000, and short covering lifts price into the $45,500 supply shelf, where sellers cap it just short of a breakout.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
