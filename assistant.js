// assistant.js — portfolio assistant (floating chat).
//
// Two modes, controlled by AI_CONFIG below:
//  - "knowledge" (default): answers are matched locally against
//    ASSISTANT_DATA (assistant-data.js) — verified portfolio facts
//    only. It is clearly labelled as a portfolio assistant, not a
//    general AI.
//  - "endpoint": if AI_CONFIG.endpoint is set to a backend URL
//    (see backend/README.md), messages are POSTed there as
//    {message, history} and the JSON {reply} is shown. If the
//    endpoint fails, it falls back to knowledge mode with a note.
//
// All rendering uses textContent — user input is never injected
// as HTML.
(function () {
  "use strict";

  var AI_CONFIG = { endpoint: "https://rex.tail739afc.ts.net/ai/chat", mode: "endpoint" };

  var DATA = window.ASSISTANT_DATA;
  if (!DATA) return;

  var history = []; // {role: "user"|"assistant", content: string}

  /* ---------- Build UI ---------- */

  var fab = document.createElement("button");
  fab.className = "ai-fab";
  fab.type = "button";
  fab.setAttribute("aria-haspopup", "dialog");
  fab.setAttribute("aria-expanded", "false");
  fab.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg><span class="fab-label">Ask about my work</span>';

  var panel = document.createElement("section");
  panel.className = "ai-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-modal", "false");
  panel.setAttribute("aria-label", "Portfolio assistant");

  var head = document.createElement("div");
  head.className = "ai-head";
  var avatar = document.createElement("div");
  avatar.className = "ai-avatar";
  avatar.textContent = "z3n";
  var headText = document.createElement("div");
  var h3 = document.createElement("h3");
  h3.textContent = "Portfolio Assistant";
  var sub = document.createElement("p");
  sub.textContent = AI_CONFIG.endpoint
    ? "AI mode · connected to portfolio backend"
    : "Answers from Keshav's verified project data";
  headText.appendChild(h3);
  headText.appendChild(sub);
  var closeBtn = document.createElement("button");
  closeBtn.className = "ai-close";
  closeBtn.type = "button";
  closeBtn.setAttribute("aria-label", "Close assistant");
  closeBtn.textContent = "✕";
  head.appendChild(avatar);
  head.appendChild(headText);
  head.appendChild(closeBtn);

  var msgs = document.createElement("div");
  msgs.className = "ai-msgs";
  msgs.setAttribute("aria-live", "polite");

  var typing = document.createElement("div");
  typing.className = "ai-typing";
  typing.setAttribute("aria-hidden", "true");
  typing.innerHTML = "<i></i><i></i><i></i>";

  var chips = document.createElement("div");
  chips.className = "ai-chips";

  var form = document.createElement("form");
  form.className = "ai-form";
  var input = document.createElement("input");
  input.className = "ai-input";
  input.type = "text";
  input.maxLength = 300;
  input.placeholder = "Ask about a project or skill…";
  input.setAttribute("aria-label", "Ask the portfolio assistant");
  input.autocomplete = "off";
  var send = document.createElement("button");
  send.className = "ai-send";
  send.type = "submit";
  send.textContent = "Send";
  form.appendChild(input);
  form.appendChild(send);

  var note = document.createElement("div");
  note.className = "ai-note";
  note.textContent = AI_CONFIG.endpoint
    ? "AI mode: answers come from the configured portfolio backend, grounded in Keshav's verified project data."
    : "Portfolio assistant — answers from Keshav's verified project data. Full AI mode activates when an API endpoint is configured (see the setup guide in the project repo, backend/README.md).";

  panel.appendChild(head);
  panel.appendChild(msgs);
  panel.appendChild(typing);
  panel.appendChild(chips);
  panel.appendChild(form);
  panel.appendChild(note);

  document.body.appendChild(fab);
  document.body.appendChild(panel);

  /* ---------- Rendering (textContent only) ---------- */

  function addMsg(text, who, isError) {
    var div = document.createElement("div");
    div.className = "ai-msg " + who + (isError ? " error" : "");
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }

  function showTyping(on) {
    typing.classList.toggle("show", on);
    if (on) msgs.appendChild(typing), msgs.scrollTop = msgs.scrollHeight;
  }

  /* ---------- Knowledge engine ---------- */

  function norm(s) { return " " + s.toLowerCase().replace(/[^a-z0-9+# ]/g, " ") + " "; }

  function projectById(id) {
    for (var i = 0; i < DATA.projects.length; i++) if (DATA.projects[i].id === id) return DATA.projects[i];
    return null;
  }

  function projectAnswer(p) {
    var lines = [p.name + (p.version ? " " + p.version : "") + " — " + p.summary, p.detail];
    lines.push("Stack: " + p.stack.join(" · "));
    lines.push("Status: " + p.status);
    lines.push("Repo: " + p.repo);
    if (p.live) lines.push("Live: " + p.live);
    return lines.join("\n");
  }

  function projectsUsing(term) {
    var t = term.toLowerCase();
    return DATA.projects.filter(function (p) {
      return p.stack.some(function (s) { return s.toLowerCase() === t; }) ||
             p.categories.indexOf(t) !== -1;
    });
  }

  function listAnswer(list, heading) {
    if (!list.length) return "";
    var lines = [heading];
    list.forEach(function (p) { lines.push("• " + p.name + " — " + p.summary); });
    return lines.join("\n");
  }

  function knowledgeAnswer(q) {
    var n = norm(q);
    var i, p;

    // Project name mentions first (most specific).
    var aliases = {
      anlr: ["anlr", "android native linux runtime", "debian on android"],
      devicelab: ["devicelab", "device lab", "devh"],
      lhi: ["hardware intelligence", "linux hardware", "lhi"],
      androlink: ["androlink", "andro link"],
      srcbeast: ["src beast", "srcbeast", "beast api", "license"]
    };
    for (var id in aliases) {
      for (i = 0; i < aliases[id].length; i++) {
        if (n.indexOf(" " + aliases[id][i]) !== -1 || n.indexOf(aliases[id][i] + " ") !== -1) {
          p = projectById(id);
          if (p) return projectAnswer(p);
        }
      }
    }

    // "which projects use X" / language questions.
    var langs = ["rust", "python", "go", "kotlin", "c", "javascript", "c11"];
    for (i = 0; i < langs.length; i++) {
      if (n.indexOf(" " + langs[i] + " ") !== -1) {
        var found = projectsUsing(langs[i] === "c11" ? "C11" : langs[i]);
        if (found.length && /(use|uses|using|built|written|project)/.test(n)) {
          return listAnswer(found, "Projects using " + langs[i].toUpperCase() + ":");
        }
      }
    }

    // Category listings.
    if (n.indexOf(" android ") !== -1 && /(project|show|list)/.test(n)) {
      return listAnswer(projectsUsing("android"), "Android-related projects:");
    }
    if (n.indexOf(" linux ") !== -1 && /(project|show|list)/.test(n)) {
      return listAnswer(projectsUsing("linux"), "Linux-related projects:");
    }
    if (/(all projects|list projects|his projects|projects does)/.test(n)) {
      return listAnswer(DATA.projects, "Keshav's five main projects:");
    }

    // Architecture questions route to the project detail.
    if (n.indexOf("architecture") !== -1) {
      if (n.indexOf("devicelab") !== -1 || n.indexOf("device lab") !== -1) return projectAnswer(projectById("devicelab"));
      if (n.indexOf("anlr") !== -1) return projectAnswer(projectById("anlr"));
      return "Each project's architecture is described on the Work page (expand \"Technical details\"). In short: ANLR = Rust core + Kotlin app + C/JNI PTY layer; DeviceLab = Python CLI + audit modules + live dashboard service; AndroLink = Go CLI with ADB/SSH transports and a SQLite audit log. Ask about one by name for details.";
    }

    // Intent scoring.
    var best = null, bestScore = 0;
    DATA.intents.forEach(function (intent) {
      var score = 0;
      intent.keywords.forEach(function (kw) { if (n.indexOf(kw) !== -1) score += kw.length; });
      if (score > bestScore) { bestScore = score; best = intent; }
    });
    if (best) return best.answer;

    return DATA.fallback;
  }

  /* ---------- Endpoint mode ---------- */

  function endpointAnswer(text) {
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, 20000);
    return fetch(AI_CONFIG.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: text, history: history.slice(-10) }),
      signal: ctrl.signal
    }).then(function (res) {
      clearTimeout(timer);
      if (!res.ok) throw new Error("backend " + res.status);
      return res.json();
    }).then(function (data) {
      if (!data || typeof data.reply !== "string") throw new Error("bad reply");
      return data.reply;
    });
  }

  /* ---------- Conversation ---------- */

  var greeted = false;
  function greet() {
    if (greeted) return;
    greeted = true;
    addMsg("Hi — I'm Keshav's portfolio assistant. I answer questions about his projects, skills and experience using verified data from this site. Try one of the suggestions, or ask about a project by name (ANLR, DeviceLab, AndroLink…).", "bot");
  }

  var suggestions = [
    "What is ANLR?",
    "Which projects use Rust?",
    "Show Android projects",
    "What Linux work has he done?",
    "How can I contact Keshav?"
  ];
  suggestions.forEach(function (s) {
    var b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = s;
    b.addEventListener("click", function () { ask(s); });
    chips.appendChild(b);
  });

  function ask(text) {
    var clean = (text || "").trim();
    if (!clean) return;
    addMsg(clean, "user");
    history.push({ role: "user", content: clean });
    send.disabled = true;
    showTyping(true);

    var finish = function (reply, isError) {
      showTyping(false);
      send.disabled = false;
      addMsg(reply, "bot", isError);
      history.push({ role: "assistant", content: reply });
      input.focus();
    };

    var localDelay = 450 + Math.random() * 400;
    if (AI_CONFIG.endpoint) {
      endpointAnswer(clean).then(function (reply) {
        setTimeout(function () { finish(reply, false); }, 250);
      }).catch(function () {
        setTimeout(function () {
          finish("The AI backend is unavailable right now, so here is an answer from the verified portfolio data instead:\n\n" + knowledgeAnswer(clean), false);
        }, localDelay);
      });
    } else {
      setTimeout(function () { finish(knowledgeAnswer(clean), false); }, localDelay);
    }
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var v = input.value;
    input.value = "";
    ask(v);
  });

  /* ---------- Open / close ---------- */

  function setOpen(open) {
    panel.classList.toggle("open", open);
    fab.setAttribute("aria-expanded", String(open));
    if (open) { greet(); input.focus(); }
    else fab.focus();
  }
  fab.addEventListener("click", function () {
    setOpen(!panel.classList.contains("open"));
  });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && panel.classList.contains("open")) setOpen(false);
  });
})();
