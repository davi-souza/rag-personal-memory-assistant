FROM node:22-trixie-slim

WORKDIR /app

RUN apt-get update \
  && apt-get install --yes --no-install-recommends curl ca-certificates zstd \
  && curl -fsSL https://ollama.com/install.sh | sh \
  && rm -rf /var/lib/apt/lists/*

COPY package.json package-lock.json ./
RUN npm ci

COPY . ./

EXPOSE 3000

ENTRYPOINT ["npm", "run", "start:dev"]
