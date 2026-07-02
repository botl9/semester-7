#!/bin/bash
set -e

OUT_DIR="scripts"
BROWSER_PORT=4322
APP_PORT=4321

echo "=== Pomodoro History Preview Generator ==="

# Kill anything already on our ports
lsof -ti:$APP_PORT 2>/dev/null | xargs kill -9 2>/dev/null || true
lsof -ti:$BROWSER_PORT 2>/dev/null | xargs kill -9 2>/dev/null || true

# Clean up previous preview DB
rm -f preview.db

# Push schema to preview DB
echo "Pushing schema..."
TURSO_DATABASE_URL="file:./preview.db" bun run db:push 2>/dev/null

# Seed preview data
echo "Seeding ~50 pomodoro sessions across 6 months..."
TURSO_DATABASE_URL="file:./preview.db" bun tsx scripts/seed-pomodoro-preview.ts

# Remove old previews
rm -f "$OUT_DIR/history-preview.pdf" "$OUT_DIR/history-preview.png"

# Start dev server with preview DB
echo "Starting preview server..."
TURSO_DATABASE_URL="file:./preview.db" bun run dev > /dev/null 2>&1 &
DEV_PID=$!

# Wait for server
for i in $(seq 1 30); do
  if curl -s http://localhost:$APP_PORT > /dev/null 2>&1; then
    echo "Server ready"
    break
  fi
  sleep 1
done

# Use Playwright to sign in and capture the history page
echo "Capturing preview..."

cat > /tmp/preview-script.mjs << 'EOF'
import { chromium } from 'playwright';

const APP_PORT = 4321;
const OUT_DIR = 'scripts';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const ctx = await browser.newContext({ deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  // Sign in
  await page.goto(`http://localhost:${APP_PORT}/signin`);
  await page.fill('input[name="username"]', 'admin');
  await page.fill('input[name="pin"]', '1234');
  await page.click('button[type="submit"]');
  await page.waitForURL('**/dashboard');

  // Go to history
  await page.goto(`http://localhost:${APP_PORT}/pomodoro/history`);
  await page.waitForLoadState('networkidle');

  // PDF
  await page.pdf({
    path: `${OUT_DIR}/history-preview.pdf`,
    format: 'A4',
    printBackground: true,
    margin: { top: '10mm', bottom: '10mm', left: '10mm', right: '10mm' },
  });
  console.log('PDF saved to ' + OUT_DIR + '/history-preview.pdf');

  // Full-page screenshot
  await page.screenshot({
    path: `${OUT_DIR}/history-preview.png`,
    fullPage: true,
  });
  console.log('Screenshot saved to ' + OUT_DIR + '/history-preview.png');

  await browser.close();
})();
EOF

bun /tmp/preview-script.mjs 2>&1

# Cleanup
kill $DEV_PID 2>/dev/null || true
rm -f preview.db /tmp/preview-script.mjs

echo "=== Done! Check $OUT_DIR/history-preview.pdf and $OUT_DIR/history-preview.png ==="
