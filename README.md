# Qdrant Menu Indexing Experiment

A TypeScript learning project that prepares restaurant menu items for semantic search in Qdrant.

## Implemented

[src/indexing.ts](src/indexing.ts) connects to Qdrant, creates an `items` collection with 384-dimensional cosine vectors, and uploads 30 sample menu items. Each point includes menu text, a model identifier, and descriptive payload fields.

**Current scope:** indexing only. A retrieval endpoint, generated answers, citations, a user interface, and retrieval-quality evaluation have not been implemented. This is an experiment toward a retrieval-augmented generation pipeline, not a finished RAG application.

## Requirements and configuration

- Node.js 24, which can execute this file's erasable TypeScript syntax.
- A Qdrant instance supporting the document-inference request used by the script.
- The `sentence-transformers/all-MiniLM-L6-v2` embedding model supported/configured by that service.

~~~sh
git clone https://github.com/Anant23452/Rag-pipeline.git
cd Rag-pipeline
npm ci
cp .env.example .env
~~~

Set `QDRANT_HOST` to your Qdrant endpoint and `QDRANT_API_KEY` to your own server-side key. Keep the populated environment file out of Git.

~~~sh
node src/indexing.ts
~~~

The current script creates the collection unconditionally. Re-running against an existing `items` collection may fail; use an appropriate development collection and inspect your service configuration. A connection string alone does not enable inference.

## Project map

- [src/indexing.ts](src/indexing.ts): sample menu records and indexing call.
- [.env.example](.env.example): required variable names with placeholders.
- [package.json](package.json): Qdrant client and dotenv dependencies.

## Next steps

- Make collection setup and repeated indexing idempotent.
- Validate required configuration and handle service failures.
- Add a query path and return the retrieved records.
- Add source-grounded answers only after retrieval works.
- Evaluate known queries with a small relevance dataset.

No automated test suite or deployed demo is included yet. The default npm test command is a placeholder.
