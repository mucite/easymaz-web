#!/usr/bin/env bash
#
# Regenerates public/shots/ from a local Easymaz box: seed the demonstration
# restaurant, drive one service through the real products, capture ten screens,
# convert them to the widths the page draws them at.
#
# Local only. See README.md in this directory before running it.
set -euo pipefail

HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WEB="$(cd "$HERE/../.." && pwd)"
API="${EASYMAZ_API:-$WEB/../easymaz-api}"
PROJECT="${COMPOSE_PROJECT:-easymaz-capture}"
PASSWORD="${DEMO_PASSWORD:-Demo!2345}"
BASE="${BASE_URL:-http://localhost}"

command -v cwebp >/dev/null || { echo "cwebp not found: brew install webp" >&2; exit 1; }
command -v htpasswd >/dev/null || { echo "htpasswd not found (it ships with macOS)" >&2; exit 1; }
[ -d "$API" ] || { echo "easymaz-api not found at $API — set EASYMAZ_API" >&2; exit 1; }

# The box has to be answering before anything is seeded into it.
curl -sf "$BASE/health" >/dev/null || {
  echo "no box at $BASE — start one: (cd $API && docker compose -p $PROJECT up -d)" >&2
  exit 1
}

echo "==> seeding the demonstration restaurant"
HASH="$(htpasswd -bnBC 10 "" "$PASSWORD" | tr -d ':\n')"
sed "s|__PASSWORD_HASH__|$HASH|" "$HERE/seed.js" \
  | docker compose -p "$PROJECT" -f "$API/docker-compose.yml" exec -T mongodb \
      sh -lc 'cat > /tmp/easymaz-shots-seed.js'
docker compose -p "$PROJECT" -f "$API/docker-compose.yml" exec -T mongodb sh -lc \
  'mongosh -u "$MONGO_INITDB_ROOT_USERNAME" -p "$MONGO_INITDB_ROOT_PASSWORD" \
     --authenticationDatabase admin --quiet /tmp/easymaz-shots-seed.js; rm -f /tmp/easymaz-shots-seed.js'

# The menu is cached, and the seed replaced it underneath the cache.
docker compose -p "$PROJECT" -f "$API/docker-compose.yml" exec -T redis redis-cli FLUSHALL >/dev/null

echo "==> capturing"
cd "$WEB"
node scripts/shots/capture.mjs --base="$BASE" --password="$PASSWORD" --out=scripts/shots/out

echo "==> converting"
python3 scripts/shots/convert.py scripts/shots/out public/shots

echo "==> done; review the diff in public/shots/ before committing"
