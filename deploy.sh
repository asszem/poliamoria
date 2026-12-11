#!/usr/bin/env bash
set -euo pipefail

if (( $# > 1 )); then
  printf 'Usage: %s [branch]\n' "${0##*/}" >&2
  exit 2
fi

if ! command -v gh >/dev/null 2>&1; then
  printf 'Install GitHub CLI (gh) and authenticate with gh auth login.\n' >&2
  exit 1
fi

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
branch=${1:-$(git branch --show-current)}

if [[ -z "$branch" ]]; then
  printf 'Pass a branch name when HEAD is detached.\n' >&2
  exit 2
fi

printf 'Starting GitHub Pages deployment from remote branch %s.\n' "$branch"
exec gh workflow run pages.yml --repo asszem/feltekenyseg --ref="$branch"
