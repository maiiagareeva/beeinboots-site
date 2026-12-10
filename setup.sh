#!/usr/bin/env bash
# One-time setup: OpenSpec + the prepared changes + a local git repo. Safe to re-run.
set -euo pipefail
cd "$(dirname "$0")"

if ! command -v node >/dev/null; then echo "Install Node.js 20+ first (https://nodejs.org)"; exit 1; fi
if ! command -v openspec >/dev/null; then
  echo "Installing OpenSpec..."; npm install -g @fission-ai/openspec@latest
fi

if [ ! -d openspec ]; then
  openspec init --tools claude
fi

cp openspec-seed/config.yaml openspec/config.yaml
mkdir -p openspec/changes
for c in openspec-seed/changes/*/; do
  name=$(basename "$c")
  if [ -d "openspec/changes/$name" ] || ls -d openspec/changes/archive/*"$name" >/dev/null 2>&1; then
    continue   # already copied or already archived
  fi
  cp -R "$c" "openspec/changes/$name"
done

if [ ! -d .git ]; then
  git init -b main
  git add -A
  git commit -m "chore: design handoff + OpenSpec setup" >/dev/null
fi

echo; echo "Validating changes..."
openspec validate --changes || echo ">> Some changes did not validate. In Claude Code say: 'Run openspec validate --changes and fix the format of the change files without changing their meaning.'"
echo; openspec list
echo; echo "Done. Now run:  claude   and type:  /opsx:apply 01-scaffold-astro"
