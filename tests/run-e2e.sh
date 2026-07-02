#!/bin/bash
set -e

echo "=== Setting up test environment ==="

# Kill any existing dev server
lsof -ti:4321 2>/dev/null | xargs kill -9 2>/dev/null || true

# Remove old test DB
rm -f test.db

# Push schema to test DB
TURSO_DATABASE_URL="file:./test.db" bun run db:push

# Seed test data
bun tsx tests/e2e/seed.ts

# Start dev server with test DB in background (stdout silenced)
TURSO_DATABASE_URL="file:./test.db" bun run dev > /dev/null 2>&1 &
DEV_PID=$!

# Wait for server to be ready
echo "Waiting for dev server..."
for i in $(seq 1 30); do
  if curl -s http://localhost:4321 > /dev/null 2>&1; then
    echo "Dev server ready"
    break
  fi
  sleep 1
done

# Run Playwright tests
echo "=== Running tests ==="
bun playwright test "$@" || TEST_EXIT=$?

# Cleanup
kill $DEV_PID 2>/dev/null || true
rm -f test.db

exit ${TEST_EXIT:-0}
