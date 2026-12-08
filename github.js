// github.js — live GitHub data for z3nGENZ.
// Stats strip (elements with [data-gh]) and the Work page repo grid
// (#repoGrid) are populated from the public GitHub API, cached in
// localStorage for 1 hour. On any failure the UI shows an honest
// unavailable state — numbers are never fabricated.
(function () {
  "use strict";

  var USER = "z3nGENZ";
  var CACHE_KEY = "z3n_gh_cache_v1";
  var TTL = 60 * 60 * 1000; // 1 hour

  function readCache() {
    try {
      var raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      var data = JSON.parse(raw);
      if (!data || !data.t || (Date.now() - data.t) > TTL) return null;
      return data;
    } catch (e) { return null; }
  }

  function writeCache(user, repos) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), user: user, repos: repos }));
    } catch (e) { /* storage unavailable — live data still renders */ }
  }

  function fetchJSON(url) {
    return fetch(url, { headers: { "Accept": "application/vnd.github+json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("GitHub API " + res.status);
        return res.json();
      });
  }

  function load() {
    var cached = readCache();
    if (cached) return Promise.resolve(cached);
    return Promise.all([
      fetchJSON("https://api.github.com/users/" + USER),
      fetchJSON("https://api.github.com/users/" + USER + "/repos?per_page=100&sort=updated")
    ]).then(function (r) {
      var data = { t: Date.now(), user: r[0], repos: r[1] };
      writeCache(data.user, data.repos);
      return data;
    });
  }

  function setStat(name, value) {
    document.querySelectorAll('[data-gh="' + name + '"]').forEach(function (el) {
      el.textContent = value;
    });
  }

  function renderStats(data) {
    var repos = Array.isArray(data.repos) ? data.repos : [];
    setStat("repos", String(data.user.public_repos));
    setStat("followers", String(data.user.followers));
    var langs = {};
    repos.forEach(function (r) { if (r.language) langs[r.language] = true; });
    setStat("languages", String(Object.keys(langs).length));
    document.querySelectorAll("[data-gh-state]").forEach(function (el) {
      el.textContent = "live · github api";
    });
  }

  function failStats() {
    ["repos", "followers", "languages"].forEach(function (n) { setStat(n, "—"); });
    document.querySelectorAll("[data-gh-state]").forEach(function (el) {
      el.textContent = "github data unavailable right now";
    });
  }

  function relDate(iso) {
    var d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }

  function renderRepos(data) {
    var grid = document.getElementById("repoGrid");
    if (!grid) return;
    var repos = (Array.isArray(data.repos) ? data.repos : []).filter(function (r) { return !r.fork; });
    grid.textContent = "";
    if (!repos.length) {
      var empty = document.createElement("div");
      empty.className = "api-state";
      empty.textContent = "No public repositories returned by the GitHub API.";
      grid.appendChild(empty);
      return;
    }
    repos.forEach(function (r) {
      var card = document.createElement("article");
      card.className = "repo-card";

      var name = document.createElement("a");
      name.className = "repo-name";
      name.href = r.html_url;
      name.target = "_blank";
      name.rel = "noopener";
      name.textContent = r.name;
      card.appendChild(name);

      var desc = document.createElement("p");
      desc.className = "repo-desc";
      desc.textContent = r.description || "No description provided.";
      card.appendChild(desc);

      var meta = document.createElement("div");
      meta.className = "repo-meta";
      if (r.language) {
        var lang = document.createElement("span");
        var dot = document.createElement("span");
        dot.className = "lang-dot";
        lang.appendChild(dot);
        lang.appendChild(document.createTextNode(r.language));
        meta.appendChild(lang);
      }
      var stars = document.createElement("span");
      stars.textContent = "★ " + r.stargazers_count;
      meta.appendChild(stars);
      var forks = document.createElement("span");
      forks.textContent = "⑂ " + r.forks_count;
      meta.appendChild(forks);
      var upd = document.createElement("span");
      upd.textContent = "updated " + relDate(r.updated_at);
      meta.appendChild(upd);
      card.appendChild(meta);

      grid.appendChild(card);
    });
  }

  function failRepos() {
    var grid = document.getElementById("repoGrid");
    if (!grid) return;
    grid.textContent = "";
    var box = document.createElement("div");
    box.className = "api-state error";
    box.textContent = "GitHub data unavailable right now — the API could not be reached. " +
      "You can browse the repositories directly at github.com/" + USER + ".";
    grid.appendChild(box);
  }

  // Home page: compact list of the 5 most recently updated repos.
  // The API returns repos sorted by "updated", so order is preserved.
  function renderRecent(data) {
    var box = document.getElementById("recentRepos");
    if (!box) return;
    var repos = (Array.isArray(data.repos) ? data.repos : [])
      .filter(function (r) { return !r.fork; })
      .slice(0, 5);
    box.textContent = "";
    if (!repos.length) {
      var empty = document.createElement("div");
      empty.className = "api-state";
      empty.textContent = "No public repositories returned by the GitHub API.";
      box.appendChild(empty);
      return;
    }
    repos.forEach(function (r) {
      var item = document.createElement("a");
      item.className = "recent-item";
      item.href = r.html_url;
      item.target = "_blank";
      item.rel = "noopener";

      var name = document.createElement("span");
      name.className = "recent-name";
      name.textContent = r.name;
      item.appendChild(name);

      var meta = document.createElement("span");
      meta.className = "recent-meta";
      meta.textContent = (r.language ? r.language + " · " : "") + "updated " + relDate(r.updated_at);
      item.appendChild(meta);

      box.appendChild(item);
    });
  }

  function failRecent() {
    var box = document.getElementById("recentRepos");
    if (!box) return;
    box.textContent = "";
    var err = document.createElement("div");
    err.className = "api-state error";
    err.textContent = "GitHub activity unavailable right now — the API could not be reached. " +
      "Browse the repositories directly at github.com/" + USER + ".";
    box.appendChild(err);
  }

  var wantsStats = document.querySelector("[data-gh]");
  var wantsRepos = document.getElementById("repoGrid");
  var wantsRecent = document.getElementById("recentRepos");
  if (!wantsStats && !wantsRepos && !wantsRecent) return;

  load().then(function (data) {
    if (wantsStats) renderStats(data);
    if (wantsRepos) renderRepos(data);
    if (wantsRecent) renderRecent(data);
  }).catch(function () {
    if (wantsStats) failStats();
    if (wantsRepos) failRepos();
    if (wantsRecent) failRecent();
  });
})();
