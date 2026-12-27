# Portfolio assistant API

The chat backend for the "Ask about Eman" button. The portfolio itself is static, so this small
service keeps the Claude API key private.

- `lib/profile.js`: the facts the assistant answers from. Update it when the portfolio changes.
- `lib/tools.js`: the assistant's tools (list GitHub repos, read a README, show link buttons).
- `api/chat.js`: the endpoint, with the assistant's instructions, origin check and rate limit.

## Run locally

```
npm install
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
npm run dev
```

Open http://localhost:3000.

## Deploy (Vercel)

1. In the Claude Console, create a workspace for this site, set a monthly spend limit on it, and
   create an API key in it. The endpoint is public, and its built-in rate limit is only
   per server instance, so the spend limit is what caps the cost.
2. In Vercel, import this repository and set **Root Directory** to `assistant-api`.
3. Add the environment variable `ANTHROPIC_API_KEY`.
4. After the deploy, set the address in `index.html` and publish the page:
   `<script src="js/assistant.js" data-endpoint="https://YOUR-PROJECT.vercel.app/api/chat"></script>`

Until `data-endpoint` is set, the button on the live site opens quick links instead of the chat.

Optional variables:

| Name | Default | Purpose |
|---|---|---|
| `ALLOWED_ORIGINS` | `https://emanshehta.github.io` | Comma-separated sites allowed to call the API |
| `ASSISTANT_MODEL` | `claude-opus-5-6` | Claude model |
| `GITHUB_TOKEN` | none | Raises GitHub's rate limit; use a token with no scopes |
