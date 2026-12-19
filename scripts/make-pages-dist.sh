#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────
# make-pages-dist.sh — Undangan Egi & Tabah
#
# Bikin folder `deploy-ke-cloudflare/` SIAP UPLOAD (Direct Upload /
# drag & drop) ke Cloudflare Pages — pola sama dengan pages-dist di
# repo celestialblue:
#   1. Static export Next.js (out/)
#   2. deploy/worker.mjs → _worker.js  (API /api/* via Turso HTTP,
#      TANPA npm dependency)
#   3. _routes.json → cuma /api/* yang lewat worker
# ─────────────────────────────────────────────────────────────────
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "── [1/5] Pindahkan src/app/api + patch next.config.ts (output: export) ──"
rm -rf /tmp/api-backup-egi
mv src/app/api /tmp/api-backup-egi
cp next.config.ts /tmp/next.config.ts.bak
python3 - <<'EOF'
p = "next.config.ts"
s = open(p, encoding="utf-8").read()
assert 'output: "standalone"' in s, "marker output standalone tidak ditemukan"
s = s.replace('output: "standalone"', 'output: "export"')
open(p, "w", encoding="utf-8").write(s)
print("next.config.ts -> output: export")
EOF

echo "── [2/5] next build (static export) ──"
rm -rf out
npx next build

echo "── [3/5] Restore api routes + next.config.ts ──"
rm -rf src/app/api
cp -r /tmp/api-backup-egi src/app/api
cp /tmp/next.config.ts.bak next.config.ts

echo "── [4/5] Rakit deploy-ke-cloudflare/ ──"
rm -rf deploy-ke-cloudflare
cp -r out deploy-ke-cloudflare
cp deploy/worker.mjs deploy-ke-cloudflare/_worker.js
printf '{"version":1,"include":["/api/*"],"exclude":[]}' > deploy-ke-cloudflare/_routes.json

echo "── [5/5] Selesai ──"
ls deploy-ke-cloudflare | head -20
du -sh deploy-ke-cloudflare
