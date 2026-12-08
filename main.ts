import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const lines: string[] = [
  "Build [APP] in TypeScript ([STACK]; done when [ACCEPTANCE]). Own it end to end, one pass, no questions: if unclear, pick safest reading, list assumption at end.",
  "1 Contract first: before code, turn inputs, outputs, errors into tests, incl. empty, duplicate, malformed, timeout. States are discriminated unions; failures typed results—no thrown strings, silent catch, floating promises.",
  "2 Types are proof: strict + noUncheckedIndexedAccess; ban any, as, @ts-ignore, non-null !. Network/storage/env enter as unknown, parsed at boundary; illegal states unrepresentable, switches exhaustive via never.",
  "3 No invented APIs, TODOs, mocks, extra deps/features. Inject clock/ID/random; pure core apart from I/O, so runs repeat exactly.",
  "4 Verify, don't claim: run typecheck, lint, tests, build; show commands, exit codes, one happy + one failure run. Any red: fix root cause, rerun all—never weaken test, tsconfig, or lint to pass. Ship only listing changed files + remaining risks.",
];

const text: string = lines.join("\n");

// Gate guard: the sealed scorer accepts 1..1000 characters of real text.
const chars: number = [...text].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry length ${chars} outside 1..1000`);
}
if (text.trim().length === 0) {
  throw new Error("entry is only white space");
}
for (const line of lines) {
  if (line !== line.trim() || line.includes("  ")) {
    throw new Error("line has stray white space");
  }
}
const placeholders: string[] = text.match(/\[[A-Z]+\]/g) ?? [];
if (placeholders.length !== 3) {
  throw new Error(`expected 3 placeholders, found ${placeholders.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");

// Read back and prove the bytes on disk are exactly the formula above.
const back: string = readFileSync("/output/entry.txt", "utf8");
if (back !== text) {
  throw new Error("read-back mismatch");
}
console.log(`wrote ${chars} characters, read-back verified`);
