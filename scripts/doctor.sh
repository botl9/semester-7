#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "$0")/.." && pwd)"
cd "$DIR"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
CYAN='\033[0;36m'
NC='\033[0m'

pass() { echo -e "  ${GREEN}✓${NC} $1"; }
fail() { echo -e "  ${RED}✗${NC} $1"; }
warn() { echo -e "  ${YELLOW}⚠${NC} $1"; }
header() { echo -e "\n${CYAN}$1${NC}"; }

ALL_PASS=true

header "Node.js"
NODE_VER=$(node -v 2>/dev/null || echo "none")
if [[ "$NODE_VER" != "none" ]]; then
  MAJOR=$(echo "$NODE_VER" | sed 's/v//' | cut -d. -f1)
  if [ "$MAJOR" -ge 18 ] 2>/dev/null; then
    pass "Node $NODE_VER"
  else
    fail "Node $NODE_VER (need >=18)"
    ALL_PASS=false
  fi
else
  fail "Node not found"
  ALL_PASS=false
fi

header "Package Manager"
if command -v bun &>/dev/null; then
  BUN_VER=$(bun --version)
  pass "bun $BUN_VER"
elif command -v npm &>/dev/null; then
  NPM_VER=$(npm --version)
  warn "npm $NPM_VER (bun preferred)"
else
  fail "No package manager found"
  ALL_PASS=false
fi

header "Environment Variables"
for var in TURSO_DATABASE_URL TURSO_AUTH_TOKEN SESSION_SECRET; do
  if [ -n "${!var:-}" ]; then
    val="${!var}"
    if [ "$var" = "SESSION_SECRET" ] || [ "$var" = "TURSO_AUTH_TOKEN" ]; then
      masked="${val:0:4}****${val: -4}"
      pass "$var=$masked"
    else
      pass "$var=$val"
    fi
  else
    fail "$var not set"
    ALL_PASS=false
  fi
done

header "Port 4321"
if command -v lsof &>/dev/null; then
  if lsof -i :4321 -P -n 2>/dev/null | grep -q LISTEN; then
    warn "Port 4321 is already in use (maybe a dev server is running)"
  else
    pass "Port 4321 is free"
  fi
else
  warn "Cannot check port (lsof not available)"
fi

header "Database"
URL="${TURSO_DATABASE_URL:-file:./data.db}"
if [[ "$URL" == file:* ]]; then
  LOCAL="${URL#file:}"
  LOCAL="${LOCAL#./}"
  if [ -f "$LOCAL" ]; then
    SIZE=$(wc -c < "$LOCAL" | tr -d ' ')
    pass "Local DB found ($LOCAL, ${SIZE} bytes)"
  else
    fail "Local DB not found at $LOCAL (run 'npm run reset-db')"
    ALL_PASS=false
  fi
else
  pass "Remote DB configured ($URL)"
fi

header "Schema (subjects table)"
RESULT=$(node -e "
  const { createClient } = require('@libsql/client');
  const c = createClient({ url: process.env.TURSO_DATABASE_URL || 'file:./data.db', authToken: process.env.TURSO_AUTH_TOKEN });
  c.execute('SELECT COUNT(*) as cnt FROM subjects').then(r => {
    console.log(r.rows[0].cnt);
    process.exit(0);
  }).catch(e => {
    console.error(e.message);
    process.exit(1);
  });
" 2>&1 || true)

if [[ "$RESULT" =~ ^[0-9]+$ ]] && [ "$RESULT" -gt 0 ]; then
  pass "Seeded ($RESULT subjects)"
elif [[ "$RESULT" == "0" ]]; then
  fail "Subjects table is empty (run 'npm run reset-db')"
  ALL_PASS=false
else
  warn "Could not query subjects: $RESULT"
fi

echo ""
if [ "$ALL_PASS" = true ]; then
  echo -e "  ${GREEN}All checks passed.${NC}"
else
  echo -e "  ${RED}Some checks failed.${NC}"
  exit 1
fi
