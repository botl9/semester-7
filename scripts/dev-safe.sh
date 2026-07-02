#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DIR"

echo "Running doctor..."
if ! bash scripts/doctor.sh; then
  echo "Doctor failed. Fix issues above and try again."
  exit 1
fi

echo ""
echo "Checking if database is seeded..."

RESULT=$(node -e "
  const { createClient } = require('@libsql/client');
  const c = createClient({ url: process.env.TURSO_DATABASE_URL || 'file:./data.db', authToken: process.env.TURSO_AUTH_TOKEN });
  c.execute('SELECT COUNT(*) as cnt FROM subjects').then(r => {
    console.log(r.rows[0].cnt);
    process.exit(0);
  }).catch(() => process.exit(1));
" 2>/dev/null || echo "0")

if [[ "$RESULT" =~ ^[0-9]+$ ]] && [ "$RESULT" -gt 0 ]; then
  echo "Database has $RESULT subjects — good."
else
  echo "Database not seeded. Running reset-db..."
  bash scripts/reset-db.sh
fi

echo ""
echo "Starting dev server..."
exec bun run dev
