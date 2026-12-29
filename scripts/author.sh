#!/usr/bin/env bash
set -euo pipefail
export OLLAMA_HOST=127.0.0.1:11434 OLLAMA_NO_CLOUD=1
export OLLAMA_MODELS="$RUNNER_TEMP/models"
app="$RUNNER_TEMP/author"
mkdir -p "$app"
curl --retry 3 -fsSL https://github.com/ollama/ollama/releases/download/v0.40.21/ollama-linux-amd64.tar.zst -o "$app/package.zst"
echo "cd138f8e33433ad7d5c227859e7dc04f6333e69fb1ad1729da5d972602064d7b  $app/package.zst" | sha256sum -c -
tar --zstd -xf "$app/package.zst" -C "$app" --exclude='*/cuda*' --exclude='*/rocm*'
rm "$app/package.zst"
export OLLAMA_MAX_LOADED_MODELS=1 OLLAMA_NUM_PARALLEL=1
export PATH="$app/bin:$PATH"
ollama serve > "$RUNNER_TEMP/author.log" 2>&1 &
pid=$!
trap 'kill "$pid" || true' EXIT
curl --retry 10 --retry-connrefused --retry-delay 2 -fsS "http://$OLLAMA_HOST/api/version"
pull_model() {
  ollama pull "$1" > "$RUNNER_TEMP/pull.log" 2>&1 || { tail -c 900 "$RUNNER_TEMP/pull.log"; exit 1; }
}
pull_model "$(PYTHONPATH=scripts python3 -c 'import editor; print(editor.REVIEWER)')"
if [[ "$1" == probe ]]; then
  python3 -u scripts/probe.py
else
  pull_model "$(PYTHONPATH=scripts python3 -c 'import editor; print(editor.WRITER)')"
  python3 -u scripts/story.py write "$1" "$2"
fi
