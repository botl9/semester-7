export type Thing = {
  cie: number | null;
  at: number | null;
  st: number | null;
  total: number;
  filled: boolean;
};

type CieRow = { examNo: number; marksObtained: number | null };
type AssignRow = { assignmentNo: number; marks: number | null };
type TestRow = { testNo: string; marks: number | null };

// Internal marks are two cycles of CIE + assignment + surprise test, each out of
// 40, averaged. The third attempt replaces the weaker cycle (or fills a cycle with
// no attempt at all), so averaging the two things equals "best 2 of 3".
function pairUp(m1: number | null, m2: number | null, m3: number | null): [number | null, number | null] {
  if (m3 == null) return [m1, m2];
  if (m1 == null) return [m3, m2];
  if (m2 == null) return [m1, m3];
  if (m1 <= m2) return m3 > m1 ? [m3, m2] : [m1, m2];
  return m3 > m2 ? [m1, m3] : [m1, m2];
}

export function scoreInternal(
  cie: CieRow[],
  assignments: AssignRow[],
  tests: TestRow[]
): { thing1: Thing; thing2: Thing; internalTotal: number } {
  const cieAt = (no: number) => cie.find((c) => c.examNo === no)?.marksObtained ?? null;
  const assignAt = (no: number) => assignments.find((a) => a.assignmentNo === no)?.marks ?? null;
  const testAt = (no: string) => tests.find((t) => t.testNo === no)?.marks ?? null;

  const [at1, at2] = pairUp(assignAt(1), assignAt(2), assignAt(3));
  const [st1, st2] = pairUp(testAt('1'), testAt('2'), testAt('3'));

  const cycle = (no: number, at: number | null, st: number | null): Thing => {
    const c = cieAt(no);
    return {
      cie: c,
      at,
      st,
      total: (c ?? 0) + (at ?? 0) + (st ?? 0),
      filled: c != null || at != null || st != null,
    };
  };

  const thing1 = cycle(1, at1, st1);
  const thing2 = cycle(2, at2, st2);
  const filled = [thing1, thing2].filter((t) => t.filled);
  const internalTotal = filled.length
    ? filled.reduce((s, t) => s + t.total, 0) / filled.length
    : 0;

  return { thing1, thing2, internalTotal };
}
