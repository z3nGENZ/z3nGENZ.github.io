// lab.js — Systems Lab live checks.
// Deployment status: each service is probed from the visitor's
// browser with a no-cors fetch. An opaque resolved response means
// the service answered; a rejection/timeout means it could not be
// reached. The check confirms reachability only — it cannot read
// the service's health endpoint — and the UI says exactly that.
(function () {
  "use strict";

  var list = document.getElementById("svcList");
  if (!list) return;

  var SERVICES = [
    { name: "DeviceLab dashboard", url: "https://rex.tail739afc.ts.net", desc: "DEVH DeviceLab v1.0.0 · live device dashboard" },
    { name: "Hardware Intelligence dashboard", url: "https://rex.tail739afc.ts.net:8443", desc: "Linux Hardware Intelligence v0.1.0 · host monitoring" },
    { name: "AndroLink console", url: "https://rex.tail739afc.ts.net:10000", desc: "AndroLink · full-control device console" }
  ];
  var TIMEOUT = 7000;

  var rows = SERVICES.map(function (svc) {
    var row = document.createElement("div");
    row.className = "svc";

    var info = document.createElement("div");
    info.className = "svc-info";
    var name = document.createElement("div");
    name.className = "svc-name";
    name.textContent = svc.name;
    var desc = document.createElement("div");
    desc.className = "svc-url";
    desc.textContent = svc.desc;
    var url = document.createElement("div");
    url.className = "svc-url";
    url.textContent = svc.url;
    info.appendChild(name);
    info.appendChild(desc);
    info.appendChild(url);

    var status = document.createElement("span");
    status.className = "svc-status st-checking";
    status.textContent = "checking…";

    var open = document.createElement("a");
    open.className = "btn btn-ghost";
    open.href = svc.url;
    open.target = "_blank";
    open.rel = "noopener";
    open.textContent = "Open ↗";
    open.style.padding = "7px 13px";
    open.style.fontSize = "13.5px";

    row.appendChild(info);
    row.appendChild(status);
    row.appendChild(open);
    list.appendChild(row);
    return { svc: svc, status: status };
  });

  var lastCheckedEl = document.getElementById("lastChecked");

  function checkOne(row) {
    row.status.className = "svc-status st-checking";
    row.status.textContent = "checking…";
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, TIMEOUT);
    var sep = row.svc.url.indexOf("?") === -1 ? "?" : "&";
    return fetch(row.svc.url + sep + "_ping=" + Date.now(), {
      method: "GET",
      mode: "no-cors",
      cache: "no-store",
      signal: ctrl.signal
    }).then(function () {
      clearTimeout(timer);
      row.status.className = "svc-status st-up";
      row.status.textContent = "● Reachable";
    }).catch(function () {
      clearTimeout(timer);
      row.status.className = "svc-status st-down";
      row.status.textContent = "● Unavailable";
    });
  }

  function checkAll() {
    Promise.all(rows.map(checkOne)).then(function () {
      if (lastCheckedEl) {
        lastCheckedEl.textContent = "last checked " +
          new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
      }
    });
  }

  var btn = document.getElementById("recheckBtn");
  if (btn) btn.addEventListener("click", checkAll);
  checkAll();
})();
