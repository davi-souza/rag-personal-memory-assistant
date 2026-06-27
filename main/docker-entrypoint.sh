#!/bin/sh
set -eu

ollama serve &
ollama_pid=$!

shutdown_ollama() {
  kill "$ollama_pid" 2>/dev/null || true
}

trap shutdown_ollama EXIT INT TERM

until ollama list >/dev/null 2>&1; do
  sleep 1
done

exec npm run start:dev
