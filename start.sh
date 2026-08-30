#!/usr/bin/env bash
#
# Portfolio launcher.
#
#   ./start.sh              dev server with hot reload   (default)
#   ./start.sh prod         production build, then serve
#   ./start.sh build        production build only
#   ./start.sh check        lint + typecheck + build
#   ./start.sh contrast     WCAG AA audit of text over the live 3D backdrop
#   ./start.sh clean        remove .next and node_modules
#   ./start.sh deploy       deploy to Vercel (production)
#
#   PORT=4000 ./start.sh    run on a specific port
#
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"

MODE="${1:-dev}"
MIN_NODE=20

# ---------- pretty output ---------------------------------------------------
if [[ -t 1 ]]; then
  DIM=$'\033[2m'; BOLD=$'\033[1m'; CYAN=$'\033[36m'
  RED=$'\033[31m'; GREEN=$'\033[32m'; OFF=$'\033[0m'
else
  DIM=""; BOLD=""; CYAN=""; RED=""; GREEN=""; OFF=""
fi
# All logging goes to stderr so that command substitution — pick_port below —
# captures only the value it is supposed to return.
say()  { printf '%s\n' "${CYAN}${BOLD}▸${OFF} $*" >&2; }
note() { printf '%s\n' "  ${DIM}$*${OFF}" >&2; }
die()  { printf '%s\n' "${RED}✗${OFF} $*" >&2; exit 1; }
ok()   { printf '%s\n' "${GREEN}✓${OFF} $*" >&2; }

# ---------- prerequisites ---------------------------------------------------
command -v node >/dev/null 2>&1 || die "Node.js is not installed. Get it from https://nodejs.org (v${MIN_NODE}+)."
command -v npm  >/dev/null 2>&1 || die "npm is not installed."

NODE_MAJOR="$(node -p 'process.versions.node.split(".")[0]')"
if (( NODE_MAJOR < MIN_NODE )); then
  die "Node $(node -v) is too old — Next.js 16 needs v${MIN_NODE}+. Try: nvm install ${MIN_NODE}"
fi

# ---------- dependencies ----------------------------------------------------
install_deps() {
  if [[ ! -d node_modules ]]; then
    say "Installing dependencies (first run, this takes a minute)"
    npm install
  elif [[ package-lock.json -nt node_modules ]]; then
    say "Lockfile changed since the last install — syncing dependencies"
    npm install
  fi
}

# ---------- port ------------------------------------------------------------
# Pick the first free port at or after $PORT so a second run never dies on
# "address already in use".
pick_port() {
  local port="${PORT:-3000}"
  local tries=0
  while (( tries < 20 )) && lsof -iTCP:"$port" -sTCP:LISTEN >/dev/null 2>&1; do
    note "port $port is busy, trying $((port + 1))"
    port=$((port + 1))
    tries=$((tries + 1))
  done
  printf '%s' "$port"
}

# ---------- modes -----------------------------------------------------------
case "$MODE" in
  dev)
    install_deps
    PORT_TO_USE="$(pick_port)"
    say "Starting dev server"
    note "http://localhost:${PORT_TO_USE}   (ctrl-c to stop)"
    exec npm run dev -- --port "$PORT_TO_USE"
    ;;

  build)
    install_deps
    say "Building for production"
    npm run build
    ok "Build complete — output in .next/"
    ;;

  prod|start)
    install_deps
    say "Building for production"
    npm run build
    PORT_TO_USE="$(pick_port)"
    say "Serving the production build"
    note "http://localhost:${PORT_TO_USE}   (ctrl-c to stop)"
    exec npm run start -- --port "$PORT_TO_USE"
    ;;

  check)
    install_deps
    say "Linting"
    npm run lint
    say "Type-checking"
    npx tsc --noEmit
    say "Building"
    npm run build
    ok "Lint, types and build all clean"
    ;;

  contrast)
    install_deps
    if [[ ! -d node_modules/playwright ]]; then
      die "The contrast audit needs Playwright:
    npm i -D playwright && npx playwright install chromium"
    fi
    install_deps
    say "Building"
    npm run build
    PORT_TO_USE="$(pick_port)"
    npm run start -- --port "$PORT_TO_USE" >/dev/null 2>&1 &
    SERVER_PID=$!
    trap 'kill "$SERVER_PID" 2>/dev/null || true' EXIT
    sleep 5
    say "Auditing text contrast over the live WebGL backdrop"
    node tools/contrast-audit.mjs "http://localhost:${PORT_TO_USE}"
    ;;

  clean)
    say "Removing .next and node_modules"
    rm -rf .next node_modules
    ok "Clean. Run ./start.sh to reinstall and start."
    ;;

  deploy)
    install_deps
    say "Deploying to Vercel"
    note "first run will ask you to log in and link the project"
    npx --yes vercel@latest --prod
    ;;

  -h|--help|help)
    sed -n '3,13p' "$0" | sed 's/^# \{0,1\}//'
    ;;

  *)
    die "Unknown mode '$MODE'. Try: dev | prod | build | check | contrast | clean | deploy | help"
    ;;
esac
