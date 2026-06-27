FROM postgres:16-alpine

ARG PGVECTOR_VERSION=0.8.2

RUN apk add --no-cache --virtual .build-dependencies \
    gcc \
    make \
    musl-dev \
  && wget -qO- "https://github.com/pgvector/pgvector/archive/refs/tags/v${PGVECTOR_VERSION}.tar.gz" | tar -xz -C /tmp \
  && make -C "/tmp/pgvector-${PGVECTOR_VERSION}" with_llvm=no \
  && make -C "/tmp/pgvector-${PGVECTOR_VERSION}" with_llvm=no install \
  && rm -rf "/tmp/pgvector-${PGVECTOR_VERSION}" \
  && apk del .build-dependencies

COPY initdb/ /docker-entrypoint-initdb.d/
