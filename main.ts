import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const draft =
  "Each morning, flag top-50 Solana tokens with absolute 24h moves of 8%+. For pools under 24h old, require >$50k liquidity and holders up 20% in 6h. Score each flag: +3 momentum, +3 qualifying pool, +4 when top-20 profitable wallets' net flow exceeds $25k/6h in the move's direction. Alert at 7+, listing values behind earned points. Next morning, grade 24h direction; weekly adjust cutoffs to improve accuracy on the last 30 alerts, preserving minimum floors.";

if (draft.length < 1 || draft.length > 600 || /[\r\n]/.test(draft)) {
  throw new Error("Entry text must be a single line of 1 to 600 characters.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${draft}\n`, "utf8");
