FROM debian:trixie-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install --yes --no-install-recommends curl ca-certificates zstd \
  && curl -fsSL https://ollama.com/install.sh | sh \
  && rm -rf /var/lib/apt/lists/*

RUN ollama serve & \
  OLLAMA_PID=$!; \
  until ollama list >/dev/null 2>&1; do sleep 1; done; \
  ollama pull llama3.2:3b; \
  ollama pull nomic-embed-text; \
  kill $OLLAMA_PID

EXPOSE 11434

ENTRYPOINT ["ollama", "serve"]
