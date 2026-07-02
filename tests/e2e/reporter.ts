import type { Reporter, TestCase, TestResult, FullConfig, Suite } from '@playwright/test';
import pc from 'picocolors';

interface SuiteStats {
  passed: number;
  failed: number;
  skipped: number;
  tests: { name: string; status: string; duration: number }[];
}

export default class TableReporter implements Reporter {
  private suites = new Map<string, SuiteStats>();
  private startTime = 0;

  onBegin(_config: FullConfig, _suite: Suite) {
    this.startTime = Date.now();
  }

  onTestEnd(test: TestCase, result: TestResult) {
    const titlePath = test.titlePath();
    const suiteKey = titlePath.length >= 5
      ? titlePath[3]
      : `${titlePath[1]} › ${titlePath[2]}`;

    if (!this.suites.has(suiteKey)) {
      this.suites.set(suiteKey, { passed: 0, failed: 0, skipped: 0, tests: [] });
    }

    const suite = this.suites.get(suiteKey)!;
    if (result.status === 'passed') suite.passed++;
    else if (result.status === 'failed' || result.status === 'timedOut') suite.failed++;
    else suite.skipped++;

    suite.tests.push({
      name: test.title,
      status: result.status,
      duration: result.duration,
    });
  }

  onEnd() {
    const totalDuration = Date.now() - this.startTime;
    let totalPassed = 0;
    let totalFailed = 0;
    let totalSkipped = 0;

    console.log();

    for (const [name, suite] of this.suites) {
      const count = suite.passed + suite.failed + suite.skipped;
      console.log(`  ${pc.bold(pc.cyan(name.toUpperCase()))} ${pc.dim(`(${count})`)}`);

      const maxNameLen = Math.max(...suite.tests.map(t => t.name.length), 0);
      const colWidth = Math.min(maxNameLen, 65);

      for (const t of suite.tests) {
        const statusIcon = t.status === 'passed' ? pc.green('✓') : pc.red('✗');
        const paddedName = t.name.padEnd(colWidth);
        const duration = pc.dim(`${t.duration}ms`.padStart(7));
        console.log(`  ${statusIcon}  ${paddedName} ${duration}`);
      }

      const line = '─'.repeat(Math.max(colWidth + 15, 40));
      const suiteDuration = (suite.tests.reduce((s, t) => s + t.duration, 0) / 1000).toFixed(1);
      const summary = `${suite.passed} passed` +
        (suite.failed > 0 ? `, ${pc.red(`${suite.failed} failed`)}` : '') +
        (suite.skipped > 0 ? `, ${pc.yellow(`${suite.skipped} skipped`)}` : '');
      console.log(pc.dim(`  ${line}`));
      console.log(`  ${pc.green(summary)} ${pc.dim(`(${suiteDuration}s)`)}`);
      console.log();

      totalPassed += suite.passed;
      totalFailed += suite.failed;
      totalSkipped += suite.skipped;
    }

    const total = totalPassed + totalFailed + totalSkipped;
    const finalBadge = totalFailed > 0
      ? pc.bgRed(pc.white(` ${totalFailed} FAILED `))
      : pc.bgGreen(pc.white(` ${totalPassed} PASSED `));

    console.log(finalBadge);
    const parts = [
      pc.green(`${totalPassed} passed`),
      totalFailed > 0 ? pc.red(`${totalFailed} failed`) : '',
      totalSkipped > 0 ? pc.yellow(`${totalSkipped} skipped`) : '',
      pc.dim(`${(totalDuration / 1000).toFixed(1)}s`),
    ].filter(Boolean);
    console.log(`  ${parts.join(' · ')}`);
    console.log();
  }

  printsToStdio() {
    return true;
  }
}
