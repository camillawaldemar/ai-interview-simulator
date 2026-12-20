# AI Job Interview Simulator (website version)

**Live site:** https://ai-interview-simulator.camillawaldemar.workers.dev

A simple website that interviews you for an entry-level business position involving AI.
It asks two questions, waits for your answer to each, and then gives feedback on strengths,
knowledge gaps, incorrect answers and what to review.

- **Model:** OpenAI `gpt-6.3-astra` through the Responses API.
- **Topics:** the concepts in the course knowledge base (`src/topics.js`). Each question gets a random topic;
  question 1 tests basic understanding, question 2 is harder (application, comparison or trade-off).
- **Hosting:** Cloudflare Workers. Pushing to `main` deploys the site automatically.
- **API key:** stored as the Cloudflare secret `OPENAI_API_KEY`. It is never in this repository.

## Files

| File | Purpose |
| --- | --- |
| `public/` | The website (chat interface) |
| `src/worker.js` | The API that calls OpenAI and controls the interview flow |
| `src/topics.js` | Interview topics and their course sources |
| `wrangler.jsonc` | Cloudflare configuration (model and reasoning effort) |
