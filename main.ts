import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe =
  "Moiselle-inspired 10ml ~20%: top drops FCF bergamot5 mandarin4 orange3 orange blossom2; heart Turkish rose4 jasmine3 ylang-ylang2 mimosa2; base patchouli4 white musk3 vanilla3 vetiver2 tonka2 opoponax1. +8ml perfumer's alcohol, shake,macerate dark 3-4wk.IFRA-safe oils;patch-test.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
