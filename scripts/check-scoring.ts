import assert from 'node:assert';
import { scoreInternal } from '../src/lib/scoring';

const bestTwo = (marks: (number | null)[]) => {
  const v = marks.filter((m): m is number => m != null).sort((a, b) => b - a).slice(0, 2);
  return v.length ? v.reduce((s, m) => s + m, 0) / v.length : 0;
};
const cieRow = (marks: (number | null)[]) =>
  marks.map((m, i) => ({ examNo: i + 1, marksObtained: m }));
const asgRow = (marks: (number | null)[]) =>
  marks.map((m, i) => ({ assignmentNo: i + 1, marks: m }));
const testRow = (marks: (number | null)[]) =>
  marks.map((m, i) => ({ testNo: String(i + 1), marks: m }));

// With every cycle entered, the total must equal the old formula:
// (cie1+cie2)/2 + best 2 of 3 assignments + best 2 of 3 tests.
const values = [0, 5, 8, 10];
let cases = 0;
for (const c1 of [12, 18, 20]) {
  for (const c2 of [10, 16, 20]) {
    for (const a1 of values) for (const a2 of values) for (const a3 of values) {
      for (const s1 of values) for (const s2 of values) for (const s3 of values) {
        const { internalTotal } = scoreInternal(
          cieRow([c1, c2]),
          asgRow([a1, a2, a3]),
          testRow([s1, s2, s3])
        );
        const expected = (c1 + c2) / 2 + bestTwo([a1, a2, a3]) + bestTwo([s1, s2, s3]);
        assert.strictEqual(internalTotal, expected, `mismatch for ${[c1, c2, a1, a2, a3, s1, s2, s3]}`);
        cases++;
      }
    }
  }
}

// Third attempt replaces the weaker cycle.
const a = scoreInternal(cieRow([18, 16]), asgRow([9, 8, 10]), testRow([9, 7, 10]));
assert.deepStrictEqual([a.thing1.at, a.thing2.at], [9, 10]);
assert.deepStrictEqual([a.thing1.st, a.thing2.st], [9, 10]);
assert.strictEqual(a.internalTotal, 36);

// Only the first cycle is entered: total is that thing, not 40/40 from a
// half-filled second thing.
const b = scoreInternal(cieRow([18, null]), asgRow([9, null, null]), testRow([8, null, null]));
assert.deepStrictEqual([b.thing1.filled, b.thing2.filled], [true, false]);
assert.strictEqual(b.internalTotal, 35);

// A lone assignment 2 does not count as thing 1's AT.
const c = scoreInternal(cieRow([null, null]), asgRow([null, 8, null]), testRow([null, null, null]));
assert.deepStrictEqual([c.thing1.at, c.thing2.at], [null, 8]);

// Nothing entered.
assert.strictEqual(scoreInternal([], [], []).internalTotal, 0);

console.log(`ok — ${cases} combinations match best-2-of-3`);
