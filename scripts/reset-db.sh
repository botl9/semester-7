#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DIR"

URL="${TURSO_DATABASE_URL:-file:./data.db}"

if [[ "$URL" == libsql:://* ]] || [[ "$URL" == *turso* ]] || [[ "$URL" != file:* ]]; then
  echo "Warning: TURSO_DATABASE_URL points to a remote database: $URL"
  echo "This will DROP and recreate the remote database."
  read -rp "Are you sure? (yes/no): " confirm
  if [[ "$confirm" != "yes" ]]; then
    echo "Aborted."
    exit 1
  fi
fi

LOCAL="${URL#file:}"
LOCAL="${LOCAL#./}"

if [[ "$URL" == file:* ]] && [ -f "$LOCAL" ]; then
  echo "Removing local database: $LOCAL"
  rm -f "$LOCAL"
fi

echo "Pushing schema..."
npm run db:push

echo "Seeding data..."
npm run db:seed

echo "Done. Database is fresh and seeded."
