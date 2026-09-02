# RAG Project

A full-stack Retrieval-Augmented Generation (RAG) application built to store short memories, enrich them with LLM-generated metadata and embeddings, and answer natural-language questions from the stored content.

The system is made of three main parts:

- A **NestJS backend** that stores memories, classifies user intent, generates embeddings, and performs similarity search.
- A **React + Vite frontend** that provides a simple chat interface and a list of saved memories.
- A **PostgreSQL + pgvector + Ollama** stack that stores the data and powers the language and embedding models locally.

## What This Project Does

This application acts as a personal memory assistant.

When a user sends a message, the backend first classifies the intent with an LLM:

- **record**: the message should be stored as a new memory.
- **search**: the message is a question that should be answered from saved memories.
- **null**: the message is ambiguous, and the backend stores it as a memory by default.

When a memory is created, the backend emits an event and processes it asynchronously:

- generates an embedding with Ollama
- extracts structured metadata such as category, tags, sentiment, entities, contacts, and date
- updates the memory status in the database

When a search is requested, the backend:

- generates an embedding for the query
- retrieves the most similar memories using pgvector
- asks the LLM to answer using only the retrieved context

The frontend lets you:

- submit messages to the assistant
- view stored memories
- delete memories from the list
- see answers typed out progressively in the UI

## Architecture

```mermaid
flowchart LR
  User[User] --> FE[React Frontend]
  FE --> API[NestJS Backend]
  API --> DB[(PostgreSQL + pgvector)]
  API --> LLM[Ollama]
  API -->|embedding + metadata jobs| LLM
  API -->|store and retrieve memories| DB
```

### Backend Flow

1. A message arrives at `POST /memories/talk`.
2. The LLM classifies the intent.
3. If the intent is `search`, the backend retrieves similar memories and generates an answer from that context.
4. Otherwise, the backend stores the message as a new memory.
5. A domain event triggers asynchronous enrichment with embeddings and metadata.

### Storage Model

Each memory record contains:

- a UUID identifier
- the original text
- a vector embedding
- JSON metadata
- timestamps
- an LLM processing status

## Tech Stack

- **Frontend:** React 19, Vite, TypeScript
- **Backend:** NestJS 11, TypeScript, TypeORM
- **Database:** PostgreSQL 16 with `pgvector`
- **LLM Runtime:** Ollama
- **Models used:**
  - `llama3.2:3b` for intent classification, metadata extraction, and answer generation
  - `nomic-embed-text` for embeddings

## Repository Structure

- `frontend/` - React application with the chat UI and memories list
- `main/` - NestJS API, LLM integration, and persistence logic
- `postgres/` - PostgreSQL image and init script for the `pgvector` extension
- `ollama/` - Ollama image that preloads the required models

## Prerequisites

- Docker and Docker Compose
- A local `main/.env` file for the backend

## Environment Variables

The backend expects these variables:

- `DATABASE_HOST`
- `DATABASE_PORT`
- `DATABASE_NAME`
- `DATABASE_USER`
- `DATABASE_PASSWORD`

The frontend optionally supports:

- `VITE_API_BASE_URL`

If `VITE_API_BASE_URL` is not set, the frontend defaults to `http://0.0.0.0:3000/memories`.

## Running With Docker

1. Make sure `main/.env` contains the backend and database variables required by the project.

2. Start the full stack:

   ```bash
   docker compose up --build
   ```

3. Open the application:

   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost:3000`
   - Ollama: `http://localhost:11434`

The first startup may take longer because Ollama needs to download the models.

If you want to change the database credentials or hostnames, edit `main/.env` before starting the stack.

## Backend API

### `POST /memories`

Creates a memory directly.

### `POST /memories/talk`

Routes a user message through the intent classifier and either stores it or searches for an answer.

### `POST /memories/search`

Searches for similar memories and returns an LLM-generated answer.

### `GET /memories`

Returns the list of stored memories.

### `DELETE /memories/:id`

Deletes a memory.

## Notes!

- The backend enables CORS for the frontend running at `http://localhost:5173`.
- The application uses a local Ollama instance, so no external LLM API key is required.
- Search answers are constrained to the retrieved memories to reduce hallucinations.
