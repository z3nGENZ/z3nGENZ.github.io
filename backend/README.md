# Portfolio AI backend — setup guide

The portfolio assistant on z3ngenz.github.io has two modes:

| Mode | How it works | Needs |
| --- | --- | --- |
| **Knowledge** (default, already live) | Answers are matched in the browser against `assistant-data.js` — verified portfolio facts only. No network calls, no keys. | Nothing |
| **Endpoint** (full AI) | The browser POSTs `{message, history}` to this backend, which calls an OpenAI-compatible chat API with the key kept server-side. | This backend + an API key |

Knowledge mode is honest about what it is: the chat UI labels itself
"Portfolio assistant — answers from Keshav's verified project data."
Endpoint mode is a drop-in upgrade; if the endpoint is unreachable the
site automatically falls back to knowledge mode.

## 1. Run the backend

Requirements: Python 3.9+ (standard library only — nothing to install).

```bash
cd backend
AI_API_KEY="sk-..." python3 server.py
# listens on http://127.0.0.1:8787
```

Configuration (environment variables):

| Variable | Default | Purpose |
| --- | --- | --- |
| `AI_API_KEY` | — (required) | Provider API key. **Never** put this in the website code or the repo. |
| `AI_API_BASE` | `https://api.openai.com/v1` | Any OpenAI-compatible base URL. |
| `AI_MODEL` | `gpt-4o-mini` | Model name. |
| `ALLOWED_ORIGIN` | `https://z3ngenz.github.io` | The only origin allowed by CORS. |
| `PORT` | `8787` | Listen port. |

Health check: `curl http://127.0.0.1:8787/health`
→ `{"ok": true, "configured": true}`

## 2. Run it as a service (systemd)

```ini
# /etc/systemd/system/portfolio-ai.service
[Unit]
Description=Portfolio AI backend
After=network.target

[Service]
ExecStart=/usr/bin/python3 /path/to/backend/server.py
Environment=AI_API_KEY=sk-...
Environment=AI_MODEL=gpt-4o-mini
Restart=on-failure
User=www-data

[Install]
WantedBy=multi-user.target
```

Put the service behind HTTPS (a reverse proxy such as Caddy or nginx,
or a tunnel) — the browser will refuse to call a plain-HTTP endpoint
from the HTTPS site.

## 3. Alternative: Cloudflare Worker

The same contract works as a Worker: accept `POST /chat` with
`{message, history}`, enforce the same limits (message ≤ 1000 chars,
history ≤ 10 items, per-IP rate limit via KV or the built-in rate
limiter), call the provider with the key stored as a Worker **secret**
(`wrangler secret put AI_API_KEY`), and return `{reply}` with the
`Access-Control-Allow-Origin: https://z3ngenz.github.io` header.

## 4. Point the website at it

In `assistant.js`, set:

```js
var AI_CONFIG = { endpoint: "https://your-backend.example/chat", mode: "endpoint" };
```

That's the only frontend change. The chat header switches to
"AI mode · connected to portfolio backend", and knowledge mode remains
as the automatic fallback.

## Security notes

- The API key exists **only** in the backend's environment — never in
  HTML/JS, never in git.
- CORS is locked to `https://z3ngenz.github.io`.
- Rate limit: 20 requests / 10 minutes per IP (in-memory; use the
  proxy/Worker limiter for multi-instance deployments).
- Inputs are validated and length-capped; the system prompt restricts
  the assistant to portfolio topics and verified facts.
- The frontend renders all chat text with `textContent`, so neither
  user input nor model output can inject HTML.
