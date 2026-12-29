#!/usr/bin/env bash
set -euo pipefail
ref=refs/heads/chatgpt-queue
mkdir -p inbox
if [[ -n "$(git ls-remote --heads origin "$ref")" ]]; then
  git fetch --no-tags --depth=1 origin "$ref"
  parent=$(git rev-parse FETCH_HEAD)
  for day in "$1" "$(date -u -d "$1 -1 day" +%F)"; do
    if git cat-file -e "$parent:$day.json" 2>/dev/null; then
      git show "$parent:$day.json" > "inbox/$day.json"
    fi
  done
fi
git config user.name "github-actions[bot]"
git config user.email "41898282+github-actions[bot]@users.noreply.github.com"
if [[ "$2" == stage ]]; then
  python3 scripts/release.py stage "$1"
  # A separate index stores JSON only. No checkouts of untrusted branches.
  (
    export GIT_INDEX_FILE="$RUNNER_TEMP/queue-index"
    parents=()
    if [[ -n "${parent:-}" ]]; then
      git read-tree "$parent"
      parents=(-p "$parent")
    else
      git read-tree --empty
    fi
    blob=$(git hash-object -w "inbox/$1.json")
    git update-index --add --cacheinfo "100644,$blob,$1.json"
    tree=$(git write-tree)
    if [[ -n "${parent:-}" && "$tree" == "$(git rev-parse "$parent^{tree}")" ]]; then exit 0; fi
    commit=$(git commit-tree "$tree" "${parents[@]}" -m "Queue drafts for ChatGPT review on $1")
    git push origin "$commit:$ref"
  )
fi
python3 scripts/release.py publish "$1"
git add -- daily.json
if git diff --cached --quiet; then exit 0; fi
git commit -m "Publish lessons approved by ChatGPT for the daily digest"
git push origin HEAD:main
