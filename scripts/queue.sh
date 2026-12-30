#!/usr/bin/env bash
set -euo pipefail
ref=refs/heads/chatgpt-queue
mkdir -p inbox
# The queue branch is provisioned. Never interpret a failed fetch as an empty queue.
git fetch --no-tags --depth=1 origin "$ref"
parent=$(git rev-parse FETCH_HEAD)
if [[ "$1" == plan ]]; then
  day_key=$(TZ=Africa/Nairobi date +%F)
else
  day_key="$1"
fi
for day in "$day_key" "$(date -u -d "$day_key -1 day" +%F)"; do
  rm -f "inbox/$day.json"
  if git cat-file -e "$parent:$day.json" 2>/dev/null; then
    git show "$parent:$day.json" > "inbox/$day.json"
  fi
done
if [[ "$1" == plan ]]; then
  python3 scripts/release.py plan "$day_key"
  exit 0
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
