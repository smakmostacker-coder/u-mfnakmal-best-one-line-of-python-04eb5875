// Best One Line of Python — make.fun bounty u-mfnakmal-best-one-line-of-python-04eb5875
// Writes one original line of Python to /output/entry.txt.
//
// The line is a whole quicksort in a single expression: a self-passing
// recursive lambda that sorts the letters of the word "quicksort" —
// quicksort sorting "quicksort". It runs as written and prints the
// sorted letters.
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: a one-expression quicksort over the word "quicksort".
// Sharper than the first draft (which sorted pi's digits): the input is
// the algorithm's own name, so the line is a joke about itself as well
// as a working sort — and it is 6 characters tighter.
const LINE =
  "print((lambda s:s(s,list('quicksort')))(lambda f,a:[]if not a else f(f,[x for x in a[1:]if x<=a[0]])+[a[0]]+f(f,[x for x in a[1:]if x>a[0]])))";

const MAX_CHARS = 500;

const length = [...LINE].length; // code-point count, as the gate counts characters
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
// One expression, not smuggled statements: no semicolons.
if (LINE.includes(";")) {
  throw new Error("entry must be a single expression, no semicolons");
}
// It must do something observable when run: a print call.
if (!/^print\(/.test(LINE) || !LINE.endsWith(")")) {
  throw new Error("entry must be a print(...) call");
}
// Self-contained: no imports, no file/network access, no eval/exec,
// no dunder tricks — the line stands on its own.
for (const banned of ["import", "eval(", "exec(", "open(", "__", "input("]) {
  if (LINE.includes(banned)) {
    throw new Error(`entry must not contain ${banned}`);
  }
}
// Balanced delimiters, so the line is syntactically whole.
const pairs: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
const stack: string[] = [];
for (const ch of LINE) {
  if (ch in pairs) stack.push(ch);
  else if (Object.values(pairs).includes(ch)) {
    const open = stack.pop();
    if (open === undefined || pairs[open] !== ch) {
      throw new Error(`entry has unbalanced delimiters near '${ch}'`);
    }
  }
}
if (stack.length !== 0) {
  throw new Error("entry has unclosed delimiters");
}
// The input word must actually appear, and the sort must be recursive.
if (!LINE.includes("quicksort")) {
  throw new Error("entry must sort the word 'quicksort'");
}
if (!LINE.includes("lambda")) {
  throw new Error("entry must use a lambda");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
console.log(`wrote ${length} chars to ${outPath}`);
