#!/usr/bin/env python3
"""
Portfolio AI backend for z3nGENZ.github.io.

A dependency-free (Python 3 standard library only) HTTP service that
powers the portfolio assistant's "endpoint mode":

    POST /chat   {"message": "...", "history": [{role, content}, ...]}
              -> {"reply": "..."}

It forwards the conversation to an OpenAI-compatible chat-completions
API. The API key is read from the environment variable AI_API_KEY and
is never sent to, or stored in, the browser.

Environment variables:
    AI_API_KEY      (required) API key for the provider.
    AI_API_BASE     Provider base URL. Default: https://api.openai.com/v1
    AI_MODEL        Model name.      Default: gpt-4o-mini
    ALLOWED_ORIGIN  CORS allowlist.  Default: https://z3ngenz.github.io
    PORT            Listen port.     Default: 8787

Abuse protection:
    - Per-IP rate limit: 20 requests per 10 minutes (in memory).
    - Message length capped at 1000 chars; history capped at 10 items.
    - JSON + content-type validation; CORS restricted to ALLOWED_ORIGIN.
    - The system prompt pins the assistant to portfolio topics.

Run:  AI_API_KEY=... python3 server.py
See README.md in this folder for full deployment instructions.
"""

import json
import os
import time
import urllib.request
import urllib.error
from collections import defaultdict, deque
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

API_KEY = os.environ.get("AI_API_KEY", "")
API_BASE = os.environ.get("AI_API_BASE", "https://api.openai.com/v1").rstrip("/")
MODEL = os.environ.get("AI_MODEL", "gpt-4o-mini")
ALLOWED_ORIGIN = os.environ.get("ALLOWED_ORIGIN", "https://z3ngenz.github.io")
PORT = int(os.environ.get("PORT", "8787"))

RATE_LIMIT = 20          # requests
RATE_WINDOW = 600        # seconds (10 minutes)
MAX_MESSAGE = 1000       # characters
MAX_HISTORY = 10         # items
MAX_HISTORY_CHARS = 2000  # per item

_hits = defaultdict(deque)  # ip -> deque[timestamps]

SYSTEM_PROMPT = """You are the portfolio assistant for Keshav Kumar (z3nGENZ), a student developer from Bihar, India (Class 12 PCM, Delhi Public School, graduating 2027) who builds Linux systems tooling, Android internals and DevOps automation.

Verified facts you may use:
- Projects: ANLR v0.3.0 (Debian 13 on Android; Rust core, Kotlin app, C/JNI PTY, hand-written xterm emulator, rootless PRoot, signed APKs); DEVH DeviceLab v1.0.0 (Python Android diagnostics: audits, 0-100 health score, JSON/HTML reports, live dashboard, .deb); Linux Hardware Intelligence v0.1.0 (C11/CMake hardware monitoring: CPU/GPU/SMART/PCI/USB/thermals, change detection, dashboard); AndroLink (Go Linux-Android bridge: multi-device ADB + SSH/SFTP, SQLite audit log, scheduler, web console); SRC BEAST API (Node license-key backend, Neon Postgres + Upstash Redis on Vercel).
- Skills: Python, Go, Rust, C, Kotlin; Linux (Debian), systemd, Android internals, ADB/Fastboot, SSH/SFTP, SQLite; GitHub Actions CI/CD, signed releases, Tailscale/Cloudflare tunnels, REST APIs.
- Deployment: projects run as systemd services on his own Debian server, public via secure tunnels; three dashboards are live.
- Contact: email z3nxyron@gmail.com, GitHub github.com/z3nGENZ. He is open to internships (software/Android/Linux/DevOps), mentorship and collaborations.

Rules: answer only questions about Keshav, his projects, skills, experience and contact details. If asked about anything else, politely decline and steer back. Never invent facts, statistics, employers, certifications or links. Keep answers concise and plain-text."""


def rate_limited(ip):
    now = time.time()
    q = _hits[ip]
    while q and now - q[0] > RATE_WINDOW:
        q.popleft()
    if len(q) >= RATE_LIMIT:
        return True
    q.append(now)
    return False


def call_provider(message, history):
    msgs = [{"role": "system", "content": SYSTEM_PROMPT}]
    for item in history[-MAX_HISTORY:]:
        role = item.get("role")
        content = item.get("content")
        if role in ("user", "assistant") and isinstance(content, str):
            msgs.append({"role": role, "content": content[:MAX_HISTORY_CHARS]})
    msgs.append({"role": "user", "content": message})

    payload = json.dumps({
        "model": MODEL,
        "messages": msgs,
        "temperature": 0.3,
        "max_tokens": 600,
    }).encode("utf-8")

    req = urllib.request.Request(
        API_BASE + "/chat/completions",
        data=payload,
        headers={
            "Content-Type": "application/json",
            "Authorization": "Bearer " + API_KEY,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=30) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    return data["choices"][0]["message"]["content"].strip()


class Handler(BaseHTTPRequestHandler):
    server_version = "PortfolioAI/1.0"

    def log_message(self, fmt, *args):  # keep logs terse
        pass

    def _cors(self):
        origin = self.headers.get("Origin", "")
        if origin == ALLOWED_ORIGIN:
            self.send_header("Access-Control-Allow-Origin", origin)
            self.send_header("Vary", "Origin")

    def _json(self, code, obj):
        body = json.dumps(obj).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json")
        self.send_header("Content-Length", str(len(body)))
        self._cors()
        self.end_headers()
        self.wfile.write(body)

    def do_OPTIONS(self):
        self.send_response(204)
        self._cors()
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Max-Age", "86400")
        self.end_headers()

    def do_GET(self):
        if self.path == "/health":
            self._json(200, {"ok": True, "configured": bool(API_KEY)})
        else:
            self._json(404, {"error": "not found"})

    def do_POST(self):
        if self.path != "/chat":
            self._json(404, {"error": "not found"})
            return
        if not API_KEY:
            self._json(503, {"error": "AI backend not configured: set AI_API_KEY"})
            return

        ip = self.client_address[0]
        if rate_limited(ip):
            self._json(429, {"error": "rate limit exceeded, try again later"})
            return

        ctype = self.headers.get("Content-Type", "")
        if "application/json" not in ctype:
            self._json(415, {"error": "Content-Type must be application/json"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            length = 0
        if length <= 0 or length > 65536:
            self._json(413, {"error": "request body missing or too large"})
            return

        try:
            data = json.loads(self.rfile.read(length).decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            self._json(400, {"error": "invalid JSON"})
            return

        message = data.get("message")
        if not isinstance(message, str) or not message.strip():
            self._json(400, {"error": "message is required"})
            return
        if len(message) > MAX_MESSAGE:
            self._json(400, {"error": "message too long (max %d chars)" % MAX_MESSAGE})
            return

        history = data.get("history", [])
        if not isinstance(history, list):
            self._json(400, {"error": "history must be a list"})
            return

        try:
            reply = call_provider(message.strip(), history)
        except urllib.error.HTTPError as e:
            self._json(502, {"error": "provider error (%d)" % e.code})
            return
        except Exception:
            self._json(502, {"error": "provider unreachable"})
            return

        if not reply:
            self._json(502, {"error": "empty provider reply"})
            return
        self._json(200, {"reply": reply})


if __name__ == "__main__":
    if not API_KEY:
        print("WARNING: AI_API_KEY is not set — /chat will return 503 until it is.")
    print("Portfolio AI backend listening on port %d (model %s)" % (PORT, MODEL))
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
