// terminal.js — the portfolio terminal on the home page.
// A command palette with canned, factual output about Keshav and his
// projects. It is NOT a real shell and executes nothing — it only
// looks up the commands below. Labelled as such in the UI.
(function () {
  "use strict";

  var root = document.querySelector("[data-terminal]");
  if (!root) return;

  var out = root.querySelector(".term-out");
  var form = root.querySelector(".term-form");
  var input = root.querySelector(".term-input");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var PROMPT_HTML = '<span class="t-green">keshav@z3n</span><span class="t-dim">:</span><span style="color:#22D3EE">~/portfolio</span><span class="t-dim">$</span>';

  var COMMANDS = {
    help: [
      "Available commands:",
      "  <span class='t-cmd'>about</span>     who Keshav is",
      "  <span class='t-cmd'>projects</span>  the five shipped projects",
      "  <span class='t-cmd'>skills</span>    languages, systems & DevOps stack",
      "  <span class='t-cmd'>github</span>    GitHub profile",
      "  <span class='t-cmd'>lab</span>       the Systems Lab page",
      "  <span class='t-cmd'>contact</span>   how to reach him",
      "  <span class='t-cmd'>clear</span>     clear the terminal"
    ],
    about: [
      "<span class='t-green'>Keshav Kumar</span> — student developer, Bihar, India.",
      "Class 12 (PCM) at Delhi Public School, graduating 2027.",
      "Builds Linux systems tooling, Android internals and DevOps",
      "automation — and ships all of it to production on his own server.",
      "Status: <span class='t-green'>open to internships</span>, mentorship & collaborations."
    ],
    projects: [
      "<span class='t-cmd'>01 ANLR</span> <span class='t-dim'>v0.3.0</span> — Debian 13 on Android. Rust · Kotlin · C/JNI",
      "<span class='t-cmd'>02 DEVH DeviceLab</span> <span class='t-dim'>v1.0.0</span> — Android diagnostics platform. Python",
      "<span class='t-cmd'>03 Linux Hardware Intelligence</span> <span class='t-dim'>v0.1.0</span> — hardware monitor engine. C11",
      "<span class='t-cmd'>04 AndroLink</span> — Linux ↔ Android device bridge. Go",
      "<span class='t-cmd'>05 SRC BEAST API</span> — license-key verification backend. Node",
      "<span class='t-dim'>Full details: work.html — live demos linked from there.</span>"
    ],
    skills: [
      "<span class='t-cyan'>Languages</span>  Python · Go · Rust · C · Kotlin",
      "<span class='t-cyan'>Systems</span>    Linux (Debian) · systemd · Android internals · ADB · Fastboot",
      "<span class='t-cyan'>DevOps</span>     GitHub Actions CI/CD · Git · packaging (.deb / APK)",
      "<span class='t-cyan'>Infra</span>      SSH · SFTP · Tailscale · Cloudflare · SQLite · REST APIs"
    ],
    github: [
      "github.com/z3nGENZ — every project above is public.",
      "CI on every repository, signed releases on GitHub Releases.",
      "<span class='t-dim'>Live repo list: work.html#github (fed by the GitHub API).</span>"
    ],
    lab: [
      "The <span class='t-cmd'>Systems Lab</span> (lab.html) shows the engineering, live:",
      "  · deployment status of the three production services",
      "  · a hardware report captured by Linux Hardware Intelligence",
      "  · a DeviceLab demo report from a real moto g67 power 5G",
      "  · the build → CI → release → deploy pipeline"
    ],
    contact: [
      "Email:    z3nxyron@gmail.com <span class='t-dim'>(fastest response)</span>",
      "GitHub:   github.com/z3nGENZ",
      "More:     contact.html — form, socials & résumé download."
    ]
  };
  COMMANDS.work = COMMANDS.projects;
  COMMANDS.whoami = COMMANDS.about;

  function scrollDown() { out.scrollTop = out.scrollHeight; }

  function printLines(lines) {
    lines.forEach(function (html) {
      var div = document.createElement("div");
      div.innerHTML = html;
      out.appendChild(div);
    });
    scrollDown();
  }

  function echoCommand(cmd) {
    var div = document.createElement("div");
    div.innerHTML = PROMPT_HTML + " ";
    var span = document.createElement("span");
    span.className = "t-cmd";
    span.textContent = cmd;
    div.appendChild(span);
    out.appendChild(div);
    scrollDown();
  }

  function typeLines(lines, done) {
    if (reduced) { printLines(lines); if (done) done(); return; }
    var li = 0;
    (function next() {
      if (li >= lines.length) { if (done) done(); return; }
      var div = document.createElement("div");
      out.appendChild(div);
      var html = lines[li];
      // Type plain-text content char by char; markup lines print whole.
      if (html.indexOf("<") === -1) {
        var i = 0;
        (function tick() {
          div.textContent = html.slice(0, ++i);
          scrollDown();
          if (i < html.length) setTimeout(tick, 9);
          else { li++; next(); }
        })();
      } else {
        div.innerHTML = html;
        scrollDown();
        li++;
        setTimeout(next, 60);
      }
    })();
  }

  var busy = false;
  function run(raw) {
    var cmd = raw.trim().toLowerCase();
    echoCommand(raw.trim());
    if (!cmd) return;
    if (cmd === "clear") { out.textContent = ""; return; }
    var lines = COMMANDS[cmd];
    if (!lines) {
      var div = document.createElement("div");
      var s = document.createElement("span");
      s.className = "t-dim";
      s.textContent = "command not found: " + cmd + " — try 'help'";
      div.appendChild(s);
      out.appendChild(div);
      scrollDown();
      return;
    }
    busy = true;
    input.disabled = true;
    typeLines(lines, function () {
      busy = false;
      input.disabled = false;
      input.focus();
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (busy) return;
    var v = input.value;
    input.value = "";
    run(v);
  });

  root.querySelector(".term-body").addEventListener("click", function () {
    if (window.getSelection().toString() === "") input.focus();
  });

  // Boot sequence.
  var boot = [
    "<span class='t-dim'>portfolio terminal — canned output only, not a real shell.</span>",
    "Type <span class='t-cmd'>help</span> to see what this terminal knows."
  ];
  typeLines(boot);
})();
