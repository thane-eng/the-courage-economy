# Ask about the Courage Economy

The `/ask` page answers questions about The Courage Economy and Thane's OD perspectives,
using only his published work, with sources.

- `src/routes/ask.tsx`: the chat page.
- `server/api/ask.post.ts`: the API route. Retrieves passages, calls Claude, returns the answer and cited sources.
- `server/ask/prompt.ts`: the assistant's rules (scope, citations, what it declines).
- `server/ask/search.ts`: keyword (BM25) search over the passages. No external search service.
- `server/ask/corpus.generated.ts`: the source passages, **encrypted**. This repo is public and the
  set includes full book text, so the plain text is never committed.

## Environment variables (Vercel project settings)

| Name                 | Required | What                                                                |
| -------------------- | -------- | ------------------------------------------------------------------- |
| `ANTHROPIC_API_KEY`  | yes      | Claude API key. Set a monthly spend limit in the Anthropic Console. |
| `ASK_CORPUS_KEY`     | yes      | Decrypts the source passages. Kept outside the repo.                |
| `ASK_MODEL`          | no       | Defaults to `claude-sonnet-5-5`.                                    |
| `ASK_LIMIT_PER_HOUR` | no       | Questions per visitor per hour, per server instance. Default 20.    |

## Updating the sources

Which documents go in and which stay out is decided in `build-corpus.mjs`.

```
ASK_CORPUS_KEY=... node scripts/ask/build-corpus.mjs "/path/to/Thane Corpus" --report sources.md
```

Commit the regenerated `server/ask/corpus.generated.ts`. Don't commit the report.

## Testing

`node scripts/ask/run-tests.mjs https://<preview-url>` sends 20 test questions
(on topic, political, personal, invented quotes, prompt injection) and prints the answers.
