/* PHANTOMSignal console — renders docs/site.json (CTI) and docs/market.json (Market Desk). No dependencies. */
(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ext = 'target="_blank" rel="noopener noreferrer"';
  // Feed links come from third parties: only ever render http(s) URLs.
  const safe = (u) => /^https?:\/\//i.test(String(u || "").trim()) ? String(u).trim() : "#";
  const ET = "America/New_York";
  const fmtTime = (iso, opts) => { try { return new Date(iso).toLocaleString("en-US", { timeZone: ET, ...opts }); } catch { return ""; } };
  const ago = (iso) => {
    const h = (Date.now() - new Date(iso)) / 36e5;
    if (!isFinite(h)) return "";
    if (h < 1) return `${Math.max(1, Math.round(h * 60))}m ago`;
    if (h < 48) return `${Math.round(h)}h ago`;
    return `${Math.round(h / 24)}d ago`;
  };
  const money = (m) => m == null ? "—" : m >= 1000 ? `$${(m / 1000).toFixed(m >= 100000 ? 0 : 1).replace(/\.0$/, "")}B` : m >= 1 ? `$${Math.round(m)}M` : `$${Math.round(m * 1000)}K`;
  const sign = (n, d = 0) => n == null ? "—" : `${n > 0 ? "+" : ""}${Number(n).toFixed(d)}`;
  const cls = (n) => n > 0 ? "up" : n < 0 ? "down" : "flat";
  const fmtDay = (d) => { try { return new Date(d + "T12:00:00Z").toLocaleDateString("en-US", { month: "short", day: "numeric", timeZone: "UTC" }); } catch { return d; } };
  const plural = (n, w, pl) => `${n} ${n === 1 ? w : (pl || w.replace(/y$/, "ie") + "s")}`;
  const humanize = (s) => String(s || "").replace(/_/g, " ");

  let S = null; // site.json
  let M = null; // market.json
  const state = { hot: null, win: 7, lens: "seller", vendor: null, kev: null, pq: "", pf: "all", q: "", threat: null, industry: null, cohort: null, theme: null, limit: 60, deskTab: "overview", off: new Set(), sel: 0 };

  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1800); }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast("Copied to clipboard"); }
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); toast("Copied"); }
  }
  const head = (n, label, title, sub, meta = "") => `
    <div class="head"><div class="idx"><i>${n}</i>${esc(label)}</div><h2>${esc(title)}</h2>${sub ? `<p>${sub}</p>` : ""}${meta ? `<div class="meta">${meta}</div>` : ""}</div>`;

  /* ------------------------------------------------------------------ lookback window */
  const WIN_LABEL = { 1: "24 hours", 7: "7 days", 30: "30 days" };
  const WI = () => (S.windows && S.windows[state.win]) || { ids: S.items.map((i) => i.id), top: S.top, threat_counts: {}, industry_counts: {} };
  let _wc = {};
  function winItems() {
    if (_wc.k === state.win) return _wc.v;
    const set = new Set(WI().ids);
    _wc = { k: state.win, v: S.items.filter((i) => set.has(i.id)) };
    return _wc.v;
  }
  const winTop = () => WI().top || [];
  const winLabel = () => WIN_LABEL[state.win] || `${state.win} days`;
  const winCut = () => Date.now() - state.win * 864e5;
  const inWin = (iso) => new Date(iso).getTime() >= winCut();
  const mStories = () => (M ? M.stories.filter((x) => inWin(x.first_seen)) : []);
  function mKpis() {
    const ss = mStories(), c = (t) => ss.filter((x) => x.type === t);
    const sum = (arr) => arr.reduce((a, x) => a + (x.amount_musd || 0), 0);
    return { deals: c("acquisition").length, deal_value: sum(c("acquisition")), rounds: c("funding").length, raised: sum(c("funding")),
      earnings: c("earnings").length + c("stock").length, launches: c("product").length, incidents: c("incident").length, stories: ss.length };
  }
  function setWin(w) {
    state.win = w; _wc = {};
    try { localStorage.setItem("ps-win", String(w)); } catch (e) { /* storage unavailable */ }
    frameWin(); route();
  }

  /* ------------------------------------------------------------------ tiles */
  const ICONS = {
    pulse: '<path d="M3 12h4l2-6 4 12 2-6h6"/>', alert: '<path d="M12 3 2 20h20L12 3z"/><path d="M12 10v4M12 17v.5"/>',
    layers: '<path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/>', spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    dollar: '<path d="M12 3v18"/><path d="M17 7.5C17 5.6 14.8 5 12 5s-5 1-5 3 2 2.6 5 3.2 5 1.4 5 3.4-2.2 3.4-5 3.4-5-.8-5-2.6"/>',
    merge: '<circle cx="6" cy="6" r="2.5"/><circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="12" r="2.5"/><path d="M6 8.5v7M8.5 6c5 0 7 2 7 6"/>',
    rocket: '<path d="M5 19c1-3 3-5 5-6M14 4c4 0 6 2 6 6-3 4-6 6-9 7l-4-4c1-3 3-6 7-9z"/><circle cx="14.5" cy="9.5" r="1.5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14c2.4.2 4 1.8 4.5 4.5"/>',
    shield: '<path d="M12 3 4 6v6c0 4.5 3.4 7.8 8 9 4.6-1.2 8-4.5 8-9V6l-8-3z"/>', filter: '<path d="M3 5h18l-7 8v6l-4 1v-7L3 5z"/>',
    check: '<path d="m4 12 5 5L20 6"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  };
  const icon = (k) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ICONS.pulse}</svg>`;
  const tile = (ic, label, value, ctx = "", ctxCls = "", act = "") =>
    `<div class="tile ${act ? "go" : ""}" ${act ? `data-act="${esc(act)}" role="button" tabindex="0" aria-label="${esc(label)}: open details"` : ""}>${icon(ic)}<small>${esc(label)}</small><b>${value}</b>${ctx ? `<em class="${ctxCls}">${ctx}</em>` : ""}${act ? `<i class="go-arrow" aria-hidden="true">→</i>` : ""}</div>`;
  function resetFeed(extra = {}) { Object.assign(state, { q: "", threat: null, industry: null, cohort: null, theme: null, kev: null, hot: null, limit: 60 }, extra); }
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }
  /* Named vulnerabilities: show the common name ("NemesIIS") next to the CVE everywhere. */
  const cveName = (c) => ((S && S.cve_names) || {})[String(c || "").toUpperCase()] || null;
  /* Search that forgives stylized names: "nemesis" finds "NemesIIS", "citrix bleed" finds "CitrixBleed". */
  const squash = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9]+/g, "").replace(/(.)\1+/g, "$1");
  const hit = (hay, q) => hay.includes(q) || (squash(q).length >= 4 && squash(hay).includes(squash(q)));
  const nameCves = (t) => String(t || "").replace(/CVE-\d{4}-\d{4,7}/gi, (c) => cveName(c) ? `${cveName(c)} (${c.toUpperCase()})` : c);
  const cveLbl = (c) => { const n = cveName(c); return n ? `${c} (${n})` : String(c || ""); };
  function drawer(title, sub, body) {
    $("#drawer-t").textContent = title; $("#drawer-s").textContent = sub || ""; $("#drawer-b").innerHTML = body;
    $("#drawer").classList.add("on"); $("#drawer-x").focus();
  }
  const TILE_ACTIONS = {
    "feed": () => { resetFeed(); go("#/feed"); },
    "feed-hot": () => { resetFeed({ hot: 1 }); go("#/feed"); },
    "feed-kev": () => { resetFeed({ kev: 1 }); go("#/feed"); },
    "themes": () => go("#/themes"),
    "priority": () => go("#/priority"),
    "market-deals": () => { state.deskTab = "deals"; go("#/market"); },
    "market-earnings": () => { state.deskTab = "earnings"; go("#/market"); },
    "drawer-newcves": () => {
      const nov = ((S.forward_signals.novelty || {}).cves || []).filter((n) => inWin(n.first_published));
      drawer("Newly seen CVEs", `First seen by our feeds in the last ${winLabel()}`, nov.length ? `<div class="zebra">${nov.map((n) => {
        const it = winItems().filter((i) => i.cves.includes(n.value));
        return `<div class="drow"><b>${esc(/^CVE-/i.test(n.value) ? cveLbl(n.value) : n.value)}</b><span>first in ${esc(n.first_source)} · ${esc(fmtTime(n.first_published, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</span>
          ${it.map((i) => `<a href="${esc(safe(i.link))}" ${ext}>${esc(i.title)}</a>`).join("")}<em>${
          it.some((i) => i.kev && i.kev.cve === n.value) ? "On CISA's Known Exploited Vulnerabilities list."
          : it.some((i) => i.primary_cve === n.value && urgent(i)) ? "The source reports exploitation; not on CISA KEV."
          : "Exploitation status unknown in reviewed sources."}</em></div>`;
      }).join("")}</div>` : `<div class="empty">None in this window.</div>`);
    },
    "drawer-incidents": () => {
      const inc = mStories().filter((x) => x.type === "incident");
      drawer("SEC cyber-incident disclosures", `8-K Item 1.05 filings · last ${winLabel()}`, inc.length ? `<div class="zebra">${inc.map((x) => `<div class="drow"><b>${esc(x.primary || "")}</b><span>${esc(fmtTime(x.first_seen, { month: "short", day: "numeric" }))}</span><a href="${esc(safe((x.sources[0] || {}).link))}" ${ext}>${esc(x.headline)}</a></div>`).join("")}</div>` : `<div class="empty">No Item 1.05 filings in this window.</div>`);
    },
    "compete-bench": () => { const el = $(".bench"); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); },
    "compete-moves": () => { const el = $("#all-moves"); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); },
    "compete-dist": () => { state.cg = "dist"; viewCompete(); const el = $("#vendor-panel"); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); },
    "compete-upcoming": () => { const el = $("#upcoming"); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); },
  };
  function runTile(act) {
    if (act.startsWith("vendor:")) { state.vendor = act.slice(7); viewCompete(); const el = $("#vendor-panel"); el && el.scrollIntoView({ behavior: "smooth", block: "start" }); return; }
    (TILE_ACTIONS[act] || (() => {}))();
  }

  /* ------------------------------------------------------------------ data helpers */
  const byId = () => Object.fromEntries(S.items.map((i) => [i.id, i]));
  const urgent = (i) => i.urgency.some((u) => u === "actively_exploited" || u === "zero_day");
  function counts(list, f) { const c = new Map(); list.forEach((x) => [].concat(f(x) || []).forEach((k) => c.set(k, (c.get(k) || 0) + 1))); return [...c.entries()].sort((a, b) => b[1] - a[1]); }
  function tagsFor(i) {
    const t = [`<span class="tag ${urgent(i) ? "hot" : ""}">${esc(i.threat.label)}</span>`];
    i.urgency.filter((u) => u === "actively_exploited" || u === "zero_day").slice(0, 1).forEach((u) => t.push(`<span class="tag hot">${esc(humanize(u))}</span>`));
    if (i.kev) t.push(`<span class="tag hot" title="CISA Known Exploited Vulnerabilities: added ${esc(i.kev.added)}">KEV · due ${esc(fmtDay(i.kev.due))}${i.kev.ransomware ? " · ransomware" : ""}</span>`);
    if (i.epss) t.push(`<span class="tag ${i.epss >= 0.5 ? "hot" : "cy"}" title="FIRST EPSS: probability of exploitation in the next 30 days">EPSS ${Math.round(i.epss * 100)}%</span>`);
    i.cves.slice(0, 2).forEach((c) => t.push(`<span class="tag cy">${esc(cveLbl(c))}</span>`));
    i.industries.slice(0, 2).forEach((x) => t.push(`<span class="tag">${esc(x.label)}</span>`));
    return t.join("");
  }

  /* ------------------------------------------------------------------ frame */
  function frame() {
    const gen = new Date(S.generated_at);
    const ageH = (Date.now() - gen) / 36e5;
    const ageWords = ageH < 1 ? `${Math.max(1, Math.round(ageH * 60))} minutes` : ageH < 48 ? `${Math.round(ageH)} ${Math.round(ageH) === 1 ? "hour" : "hours"}` : `${Math.round(ageH / 24)} days`;
    const at = fmtTime(S.generated_at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });
    $("#ro-data").innerHTML = `<i class="dot ${ageH > 3 ? "stale" : ""}"></i>${ageH < 1 ? "<1H AGO" : `${Math.round(ageH)}H AGO`}`;
    DATA_AGE = `<i class="dot ${ageH > 3 ? "stale" : ""}"></i>${ageH > 3 ? `Data is ${ageWords} old` : `Data collected ${ageWords} ago`} <em>(last collected ${esc(at)} ET)</em>`;
    $("#ro-data").title = `Last successful collection: ${fmtTime(S.generated_at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} ET. Page built: ${fmtTime(S.built_at || S.generated_at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" })} ET.`;
    $("#ro-upd").textContent = fmtTime(S.generated_at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " ET";
    frameWin();
    document.addEventListener("click", (e) => { const c = e.target.closest("[data-refs]"); if (c) { openRefs(c.dataset.refs); return; } const t = e.target.closest(".tile[data-act], .read[data-act]"); if (t) runTile(t.dataset.act); });
    document.addEventListener("keydown", (e) => { const t = e.target.closest && e.target.closest(".tile[data-act], .read[data-act], .read[data-refs]"); if (t && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); t.dataset.refs ? openRefs(t.dataset.refs) : runTile(t.dataset.act); } if (e.key === "Escape") $("#drawer").classList.remove("on"); });
    $("#drawer-x").onclick = () => $("#drawer").classList.remove("on");
    $("#drawer").onclick = (e) => { if (e.target.id === "drawer") $("#drawer").classList.remove("on"); };
    const menu = (open) => { $("#snap-menu").classList.toggle("on", open); $("#snap-btn").setAttribute("aria-expanded", String(open)); };
    $("#snap-btn").onclick = (e) => { e.stopPropagation(); menu(!$("#snap-menu").classList.contains("on")); };
    $("#snap-menu").onclick = (e) => e.stopPropagation();
    document.addEventListener("click", () => menu(false));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });
    $$("#snap-menu button").forEach((b) => b.onclick = () => { menu(false); EXPORTS[b.dataset.x](); });
    $("#ro-src").textContent = `${S.sources.ok}/${S.sources.total} OK`;

    const tick = () => { $("#ro-clock").textContent = new Date().toLocaleTimeString("en-US", { hour12: false }); };
    tick(); setInterval(tick, 1000);

  }

  let DATA_AGE = "";
  function frameWin() {
    $("#ro-win").innerHTML = Object.entries(WIN_LABEL).map(([w, l]) => `<button class="wbtn ${+w === state.win ? "on" : ""}" data-w="${w}" title="Show the last ${l}">${w === "1" ? "24H" : `${w}D`}</button>`).join("");
    $$("#ro-win .wbtn").forEach((b) => b.onclick = () => setWin(+b.dataset.w));
    if ($("#hb-win")) {
      $("#hb-win").innerHTML = $("#ro-win").innerHTML;
      $$("#hb-win .wbtn").forEach((b) => b.onclick = () => setWin(+b.dataset.w));
      $("#hb-data").innerHTML = DATA_AGE;
    }
    const n = winItems().length;
    $("#ro-items").textContent = `${n} SIGNALS`;
    $("#bar-main").textContent = `CTI · last ${winLabel()} · ${n} deduplicated signals · ${S.themes.length} themes · ${S.sources.total} sources`;
    if ($("#hb-text")) $("#hb-text").textContent = `Showing the last ${winLabel()}: ${n} ${n === 1 ? "signal" : "signals"}`;
    $("#rail-fill").innerHTML = `WIN ${state.win === 1 ? "24H" : state.win + "D"}<br>SIG ${n}<br>THM ${S.themes.length}<br>SRC ${S.sources.ok}/${S.sources.total}${M ? `<br>MKT ${mStories().length}` : ""}`;
  }

  /* ------------------------------------------------------------------ 01 brief */
  /* Key developments: distinct events from the window's ranked list, each with what changed, who should act,
     the sourced action and evidence. Nothing is inferred beyond the sources: no exploitation evidence → say so. */
  const REM_LABEL = { patch_available: "Patch available", mitigation_only: "Mitigation only", vendor_managed: "Provider-managed",
    vendor_managed_or_mitigate: "Cloud service", unknown: "Fix status unknown" };
  // One development per event: the same story from several outlets counts once.
  const evOf = (i) => i.ev || i.id;
  const AUTH_C = { vendor_security_advisories: 0, government_authoritative: 1, threat_research_primary: 2, offensive_vulnerability_research: 3, software_supply_chain: 3,
    detection_response_operations: 4, cloud_identity_infrastructure: 4, ransomware_ecrime_financial_crime: 4, ai_security_agentic_risk: 5, vendor_research_secondary: 5,
    practitioner_analysis: 6, policy_strategy_geopolitics: 6, cyber_news_breach_reporting: 7, reddit_practitioner_osint: 9 };
  function eventGroups(list) {
    const m = new Map();
    list.forEach((i) => { const k = evOf(i); (m.get(k) || m.set(k, []).get(k)).push(i); });
    return [...m.values()].map((g) => {
      const lead = g.slice().sort((a, b) => (AUTH_C[a.cohort] ?? 8) - (AUTH_C[b.cohort] ?? 8) || (b.score || 0) - (a.score || 0))[0];
      return { lead, others: g.filter((x) => x !== lead), latest: g.map((x) => x.published || "").sort().pop() };
    }).sort((a, b) => b.latest.localeCompare(a.latest));
  }
  const evCount = (list) => new Set(list.map(evOf)).size;

  /* The article's own news: the first summary sentence that adds to the headline (no boilerplate, no restating). */
  function keySentence(i) {
    const tk = (t) => new Set((String(t || "").toLowerCase().match(/[a-z0-9]{3,}/g) || []));
    const tt = tk(i.title);
    const sents = String(i.summary || "").replace(/\s+/g, " ").split(/(?<=[.!?])\s+(?=[A-Z0-9“"'])/);
    for (const raw of sents) {
      const x = raw.trim();
      if (x.length < 40 || /appeared first on|^the post |read more|click here|continue reading|subscribe|^\[|^overview\b/i.test(x)) continue;
      const st = tk(x), fresh = [...st].filter((w) => !tt.has(w)).length;
      if (fresh >= 5) return x.length <= 280 ? x : x.slice(0, 277).replace(/\s+\S*$/, "") + "…";
    }
    return null;
  }
  /* One- or two-line excerpt for the feed: the sentence that adds to the headline, else the summary's opening. */
  function excerpt(i) {
    const ks = keySentence(i);
    if (ks) return ks.length > 240 ? ks.slice(0, 237).replace(/\s+\S*$/, "") + "…" : ks;
    const sm = String(i.summary || "").replace(/\s+/g, " ").replace(/(The post|The article) .{0,200}appeared first on.*$/i, "").trim();
    if (!sm || sm.toLowerCase().startsWith(String(i.title || "").toLowerCase().slice(0, 40))) return null;
    return sm.length > 240 ? sm.slice(0, 237).replace(/\s+\S*$/, "") + "…" : sm;
  }
  function developments(n = 5) {
    const ids = byId();
    return winTop().slice(0, n).map((id) => ids[id]).filter(Boolean).map((i) => {
      const k = i.kev, rem = i.remediation || {}, prod = k ? ((k.product || "").toLowerCase().startsWith((k.vendor || "").toLowerCase()) ? k.product : `${k.vendor}${k.product ? " " + k.product : ""}`) : "";
      const exploited = !!k || urgent(i);
      let head = i.title;
      if (k && rem.state === "mitigation_only") head = `Apply and verify the mitigation for ${prod} (${cveLbl(k.cve)})`;
      else if (k && rem.state === "patch_available") head = `Patch ${prod} (${cveLbl(k.cve)})`;
      else if (k && (rem.state || "").startsWith("vendor_managed")) head = `Check provider coverage for ${prod} (${cveLbl(k.cve)})`;
      else if (k) head = `${prod}: ${cveLbl(k.cve)} is being exploited`;
      const changed = k
        ? `CISA added ${cveLbl(k.cve)} to its Known Exploited Vulnerabilities list on ${fmtDay(k.added)}. Federal deadline: ${fmtDay(k.due)}.`
        : (() => { const ks = keySentence(i), ex = urgent(i) ? " The source reports active exploitation; it is not on CISA's KEV list." : ""; return ks ? `${ks}${ex}` : ex.trim() || null; })();
      const exploit = k ? `Confirmed by CISA (Known Exploited Vulnerabilities)${k.ransomware ? "; known use in ransomware campaigns" : ""}.`
        : urgent(i) ? "Reported by the source; not on CISA's KEV list. Confirm against a vendor or government advisory."
        : i.primary_cve ? "Unknown in reviewed sources." : null;
      const category = `${i.threat.label} · ${i.theme.label}`;
      return { i, head, changed, who: (i.cves.length || k) ? i.audience : null, action: rem.action || null, remLabel: REM_LABEL[rem.state] || null,
        exploit, category, exploited, context: (i.related_cves || []).filter((r) => r.kev_added).map((r) => `${cveLbl(r.cve)} is on CISA KEV (added ${fmtDay(r.kev_added)})`) };
    });
  }
  function evidenceLinks(i) {
    // One link per outlet (the lead article first); repeat coverage from the same outlet shows as a count.
    const seen = new Map();
    [i, ...(i.evidence || [])].forEach((x) => { const e = seen.get(x.source); if (e) e.n += 1; else seen.set(x.source, { x, n: 1 }); });
    return [...seen.values()].map(({ x, n }) => `<a href="${esc(safe(x.link))}" ${ext}>${esc(x.source)}</a>${n > 1 ? ` <span class="dim">(${n} articles)</span>` : ""}`).join(" · ");
  }
  // Bold the names a reader scans for: companies, products, agencies, actors and CVE IDs.
  // Terms come from the data itself (KEV entries, named actors, bench vendors, deal parties) plus a short fixed list.
  let NAME_RE = null;
  function nameRe() {
    if (NAME_RE) return NAME_RE;
    const T = new Set(["CISA", "KEV", "F5", "OWA", "IIS", "FBI", "NSA", "NCSC", "Microsoft", "Google", "AWS", "Amazon", "Apple", "Cisco", "Fortinet", "Palo Alto Networks",
      "CrowdStrike", "SentinelOne", "Okta", "Cloudflare", "Zscaler", "Wiz", "Akamai", "Check Point", "Proofpoint", "Rapid7", "CyberArk", "Ivanti",
      "Citrix", "VMware", "Broadcom", "Oracle", "SAP", "Atlassian", "GitHub", "OpenAI", "Anthropic", "Mandiant", "Splunk", "Exchange Server", "Microsoft Sentinel",
      "Microsoft Defender", "Entra ID", "Azure", "Drupal", "WordPress", "Acronis", "Mitel", "Danfoss", "Ping Identity"]);
    const add = (t) => { t = (t || "").trim(); if (t.length >= 3 && !/^(the|and|for|with|backup|server|series|manager|management)$/i.test(t)) T.add(t); };
    (S.kev_recent || []).forEach((k) => {
      add(k.vendor); add(`${k.vendor} ${k.product}`);
      const p = (k.product || "").replace(/^Microsoft /, "");
      if (/\s/.test(p) || /[A-Z].*[A-Z]/.test(p.slice(1))) add(p);
      add(p.replace(/ \([A-Z]+\)$/, ""));
    });
    (S.items || []).forEach((i) => (i.actors || []).forEach(add));
    if (M) {
      (M.stories || []).forEach((x) => { add(x.acquirer); add(x.target); });
      ((M.compete || {}).bench || []).forEach((b) => add(b.name));
    }
    const terms = [...T].sort((a, b) => b.length - a.length)
      .map((t) => esc(t).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    NAME_RE = new RegExp(`(?<![\\w-])(${terms.join("|")}|CVE-\\d{4}-\\d{4,7})(?![\\w-])`, "g");
    return NAME_RE;
  }
  const emph = (escaped) => String(escaped).replace(nameRe(), "<b class=\"nm\">$1</b>");
  const esb = (t) => emph(esc(t));

  function devCards(devs) {
    return devs.length ? `<div class="devs">${devs.map((d, n) => `<article class="dev ${d.exploited ? "hot" : ""}">
      <div class="dn">${String(n + 1).padStart(2, "0")}</div><div>
      <h4><a href="${esc(safe(d.i.link))}" ${ext}>${esc(d.head)}</a></h4>
      <dl>${d.changed ? `<dt>What changed</dt><dd>${esb(d.changed)}</dd>` : ""}
      ${d.who ? `<dt>Who should act</dt><dd>${esb(d.who)}</dd>` : ""}
      ${d.action ? `<dt>Action</dt><dd>${d.remLabel ? `<span class="tag ${d.exploited ? "hot" : "cy"}">${esc(d.remLabel)}</span> ` : ""}${esb(d.action)}</dd>` : ""}
      ${d.exploit ? `<dt>Exploitation</dt><dd>${esb(d.exploit)}</dd>` : `<dt>Category</dt><dd>${esc(d.category)}</dd>`}
      ${d.context.length ? `<dt>Context</dt><dd>${esb(d.context.join("; "))}</dd>` : ""}
      <dt>Evidence</dt><dd class="evd">${evidenceLinks(d.i)}</dd></dl>
      </div></article>`).join("")}</div>` : `<div class="empty">No distinct developments in the last ${winLabel()}.</div>`;
  }
  function devScript(devs) {
    const when = fmtTime(S.generated_at, { weekday: "long", month: "long", day: "numeric" });
    let t = `PHANTOMSignal — ${when} — last ${winLabel()}\n\n`;
    t += devs.length ? `${devs.length === 1 ? "One development" : `${devs.length} developments`} worth your attention.\n\n` : "No new developments worth briefing.\n";
    devs.forEach((d, n) => {
      t += `${n + 1}. ${d.head}.\n${d.changed || ""}${d.who ? ` This affects ${d.who.replace(/^Teams running /, "teams running ")}.` : ""}${d.action ? ` What to do: ${d.action}` : ""}${d.exploit ? ` Exploitation: ${d.exploit}` : ""}\n`;
      t += `Sources: ${[d.i, ...(d.i.evidence || [])].map((x) => `${x.source} ${x.link}`).join(" ; ")}\n\n`;
    });
    return t.trim() + "\n";
  }
  /* Ongoing watch: longer-running items, clearly labelled with their own time basis. */
  function watchRows() {
    const rows = [];
    const items = winItems();
    const tc = {}; items.forEach((i) => i.themes.forEach((k) => tc[k] = (tc[k] || 0) + 1));
    const t = S.themes.filter((x) => tc[x.key]).sort((a, b) => tc[b.key] - tc[a.key])[0];
    if (t) rows.push({ stat: tc[t.key], sl: `articles in the last ${winLabel()}`, h: t.label, b: `The largest cluster of coverage in this window (${plural(t.stories, "story")} across sources).`, sw: "" });
    const nov = ((S.forward_signals.novelty || {}).cves || []).filter((n) => inWin(n.first_published));
    if (nov.length) rows.push({ stat: nov.length, sl: "CVEs first seen by our feeds", h: "Newly seen in coverage",
      b: nov.slice(0, 3).map((n) => `${n.value} (first in ${n.first_source}, ${fmtTime(n.first_published, { month: "short", day: "numeric" })})`).join("; ") + ".",
      sw: "First seen by our feeds, not necessarily newly disclosed. Exploitation status unknown in reviewed sources unless flagged above.", swl: "NOTE" });
    (S.forward_signals.persistence || []).slice().sort((a, b) => b.weeks_observed - a.weeks_observed).slice(0, 2).forEach((p) =>
      rows.push({ stat: `${p.weeks_observed} wks`, sl: "in consecutive weekly coverage", h: `Ongoing: ${p.value}`, b: `${humanize(p.axis).replace(/_/g, " ")} seen in coverage for ${p.weeks_observed} straight weeks.`, sw: "" }));
    return rows;
  }
  function ctiBrief() { return developments().map((d) => ({ stat: d.i.kev ? "KEV" : d.exploited ? "Exploited" : "New", sl: d.remLabel || d.i.threat.label, h: d.head, b: `${d.changed || ""}${d.who ? ` Who: ${d.who}.` : ""}`, sw: d.action || d.exploit || "", swl: d.action ? "ACTION" : "EXPLOITATION" })); }
  function briefRows(rows) {
    return `<div class="brief">${rows.map((r) => `<div class="brow"><div><div class="stat">${esc(r.stat)}</div><div class="sl">${esc(r.sl)}</div></div>
      <div><h4>${esc(r.h)}</h4><p>${esb(r.b)}</p>${r.sw ? `<div class="sw"><b>${esc(r.swl || "NOTE")}</b>${esc(r.sw)}</div>` : ""}
      ${r.refs && r.refs.length ? `<ul class="pl brefs">${r.refs.map((x) => `<li>${(x.why || []).map((w) => `<span class="tag mat">${esc(w)}</span>`).join(" ")} <a href="${esc(safe(x.link))}" ${ext}>${esc(x.title)}</a><span class="sub"> · ${esc(srcName(x.source))}${x.date ? ` · ${esc(fmtTime(x.date, { month: "short", day: "numeric" }))}` : ""}${x.outlets > 1 ? ` · ${x.outlets} outlets` : ""}</span></li>`).join("")}</ul>` : ""}</div></div>`).join("")}</div>`;
  }
  const briefText = (rows, title) => `${title}\n\n` + rows.map((r) => `• ${r.h} — ${r.stat} ${r.sl}. ${r.b}${r.sw ? ` ${(r.swl || "Note").charAt(0) + (r.swl || "Note").slice(1).toLowerCase()}: ${r.sw}` : ""}`).join("\n");

  /* ------------------------------------------------------------------ executive summary */
  // A synthesis of every collected signal in the window, written from verified fields: dates, products,
  // remediation state and counts come from data; the practitioner framing is fixed per pattern.
  const SURFACES = [
    { k: "email", label: "email and collaboration servers", re: /exchange|outlook|\bowa\b|sharepoint|zimbra|roundcube|webmail|teams/i,
      note: "On-prem Exchange is still one of the most reliable ways into an enterprise, and a compromised mail server hands over credentials, tokens and sensitive conversations.",
      hunt: "Check OWA and IIS logs for unusual requests, and look for new mailbox forwarding rules" },
    { k: "identity", label: "identity systems", re: /entra|okta|ping ?(identity|idm)|pingidm|identity|\bsso\b|saml|active directory|ldap|\biam\b/i,
      note: "Identity is the control plane now. A foothold there looks like legitimate access, which is what makes it slow to detect.",
      hunt: "Review new app registrations, MFA changes and unusual token issuance" },
    { k: "cloud", label: "cloud management planes and APIs", re: /azure|\baws\b|amazon web services|google cloud|\bgcp\b|api management|\bapim\b|kubernetes/i,
      note: "Management-plane access exposes keys and secrets, and misuse tends to blend into normal API traffic.",
      hunt: "Review management-plane and API logs for unusual key, secret or role access" },
    { k: "edge", label: "network edge devices", re: /fortinet|fortios|fortigate|pan-os|globalprotect|ivanti|citrix|netscaler|sonicwall|\bvpn\b|firewall|big-ip|\basa\b|gateway/i,
      note: "Edge devices sit outside EDR coverage, which is exactly why ransomware crews and state actors keep going after them.",
      hunt: "Check edge devices for new admin accounts, config changes or implants" },
    { k: "backup", label: "backup, virtualization and hosting tools", re: /backup|veeam|acronis|vmware|vsphere|esxi|vcenter|cpanel|\bwhm\b|hyper-v/i,
      note: "Backup and virtualization platforms control recovery, so ransomware operators go after them early.",
      hunt: "Look for unexpected changes to backup jobs, snapshots and hypervisor admin access" },
    { k: "web", label: "public web applications", re: /drupal|wordpress|joomla|apache|tomcat|struts|roller|\bcms\b|php/i,
      note: "Internet-facing web apps are scanned constantly, and exploitation usually follows disclosure within days.",
      hunt: "Review web logs for exploitation attempts and newly written web shells" },
    { k: "os", label: "operating systems", re: /windows|linux kernel|\bkernel\b|macos|\bios\b|android/i,
      note: "OS and kernel flaws are usually step two of an intrusion: privilege escalation after the initial foothold.",
      hunt: "Look for privilege escalation on hosts that already raised initial-access alerts" },
    { k: "ai", label: "AI and developer tooling", re: /\bai\b|\bllm\b|copilot|github|\bnpm\b|pypi|pipeline|\bci\b/i,
      note: "AI and developer tooling is a growing route to source code, secrets and build pipelines.",
      hunt: "Audit the tokens and secrets used by CI pipelines and AI tooling" },
  ];
  const surfaceOf = (txt) => SURFACES.find((x) => x.re.test(txt || ""));
  const listJoin = (a) => a.length <= 1 ? (a[0] || "") : a.length === 2 ? `${a[0]} and ${a[1]}` : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`;
  function execSummary() {
    const arts = winItems(), items = eventGroups(arts).map((g) => g.lead), N = items.length, NA = arts.length, W = state.win; // events, not articles
    const etDay = (t) => new Date(t).toLocaleDateString("en-CA", { timeZone: ET });
    const today = etDay(Date.now());
    const kevDays = S.kev_recent_days || 14;
    const span = Math.min(W, kevDays);
    const spanLabel = span === W ? winLabel() : `${span} days`;
    const cutDay = etDay(Date.now() - span * 864e5);
    const KEV = S.kev_recent || [];
    const kev = KEV.filter((k) => (k.added || "") >= cutDay);
    // Same-length window before this one, when the data reaches back far enough
    const prevKev = 2 * span <= kevDays ? KEV.filter((k) => (k.added || "") >= etDay(Date.now() - 2 * span * 864e5) && (k.added || "") < cutDay).length : null;
    const kevLabel = (k) => (k.product || "").toLowerCase().startsWith((k.vendor || "").toLowerCase()) ? k.product : `${k.vendor} ${k.product}`;
    const remOf = (cve) => { const it = S.items.find((i) => i.kev && i.kev.cve === cve); return it ? (it.remediation || {}).state : null; };
    const mitK = kev.filter((k) => remOf(k.cve) === "mitigation_only");
    const cloudK = kev.filter((k) => (remOf(k.cve) || "").startsWith("vendor_managed"));
    const patched = kev.filter((k) => remOf(k.cve) === "patch_available").length;
    const unk = kev.length - mitK.length - cloudK.length - patched;
    const upcoming = kev.filter((k) => (k.due || "") >= today).sort((a, b) => a.due.localeCompare(b.due));
    const allOpen = KEV.filter((k) => (k.due || "") >= today).sort((a, b) => a.due.localeCompare(b.due));
    const overdue = kev.filter((k) => (k.due || "") < today);
    const ransomK = kev.filter((k) => k.ransomware);
    const vendors = Object.entries(kev.reduce((a, k) => (a[k.vendor] = (a[k.vendor] || 0) + 1, a), {})).sort((a, b) => b[1] - a[1]);
    // Attack surfaces: a KEV entry weighs 2, an exploitation report 1; examples come only from KEV fields
    const surf = new Map();
    const addS = (txt, label, w) => { const sf = surfaceOf(txt); if (!sf) return; const e = surf.get(sf.k) || { sf, ex: new Set(), n: 0 }; e.n += w; label && e.ex.add(label); surf.set(sf.k, e); };
    kev.forEach((k) => addS(`${k.vendor} ${k.product} ${k.name}`, kevLabel(k), 2));
    items.filter((i) => urgent(i) || i.kev).forEach((i) => addS(i.kev ? `${i.kev.vendor} ${i.kev.product}` : i.title, null, 1));
    const surfaces = [...surf.values()].sort((a, b) => b.n - a.n);
    // Coverage vs CISA: when did the collected sources first mention each newly confirmed CVE?
    const firstSeen = (cve) => S.items.filter((i) => (i.cves || []).includes(cve) || i.primary_cve === cve).map((i) => etDay(i.published)).sort()[0] || null;
    const cov = kev.map((k) => ({ k, first: firstSeen(k.cve) }));
    const silent = cov.filter((c) => !c.first), covered = cov.filter((c) => c.first);
    const cisaFirst = covered.filter((c) => c.first >= c.k.added).length;
    // Actors in the window, with targeting drift and persistence
    const actN = {}; items.forEach((i) => (i.actors || []).forEach((a) => actN[a] = (actN[a] || 0) + 1));
    const actors = Object.entries(actN).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
    const persistOf = (a) => (S.forward_signals.persistence || []).find((p) => p.axis === "actor_attribution" && p.value === a);
    const driftOf = (a) => (S.forward_signals.drift || []).find((d) => d.actor === a);
    const indLabel = (k) => ((S.industries || []).find((x) => x.key === k) || {}).label || k.replace(/_/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
    // Market and competition
    const ms = M ? mStories() : [];
    const deals = ms.filter((x) => x.type === "acquisition"), rounds = ms.filter((x) => x.type === "funding");
    const raised = rounds.reduce((a, x) => a + (x.amount_musd || 0), 0);
    const bigDeal = deals.slice().sort((a, b) => (b.amount_musd || 0) - (a.amount_musd || 0))[0];
    const aiRounds = rounds.filter((x) => (x.themes || []).includes("ai")).length;
    const earn = ms.filter((x) => x.type === "earnings");
    const earnUp = earn.filter((x) => x.guidance === "raised" || x.vs_estimates === "beat").length;
    const shift = M && M.compete && (M.compete.shifts || []).find((x) => /converging/i.test(x.headline));
    const dealName = (d) => d.acquirer && d.target ? `${d.acquirer} buying ${d.target}` : d.headline;
    const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);

    // ---------------- Plain-language helpers
    const NUM = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];
    const nw = (n) => n <= 10 ? NUM[n] : String(n);
    const Nw = (n) => cap(nw(n));
    const per = W === 1 ? { now: "in the last 24 hours", prev: "the day before" } : W === 7 ? { now: "this past week", prev: "the week before" } : { now: `in the past ${spanLabel}`, prev: null };
    const delta = prevKev == null || !per.prev ? "" : kev.length >= prevKev + 2 && kev.length >= prevKev * 1.5 ? `, up from ${nw(prevKev)} ${per.prev}` : kev.length + 2 <= prevKev ? `, down from ${nw(prevKev)} ${per.prev}` : prevKev === 0 ? `, after none ${per.prev}` : `, against ${nw(prevKev)} ${per.prev}`;
    const short = (k) => kevLabel(k).replace(/^Microsoft /, "").replace(/ \(([A-Z]+)\)$/, "");
    const names = (arr) => listJoin(arr.map(short));
    const incl = (arr, total) => total > arr.length ? `including ${names(arr)}` : names(arr);

    // ---------------- Bottom line: 3-4 bullets a leader can repeat
    const bottom = [];
    if (kev.length) {
      bottom.push(`<b>${Nw(kev.length)} newly exploited ${kev.length === 1 ? "flaw" : "flaws"}</b> added to CISA's KEV list ${per.now}${delta}${ransomK.length ? `, ${nw(ransomK.length)} tied to ransomware` : ""}.`);
      if (surfaces[0]) bottom.push(`Most of the activity targets <b>${listJoin(surfaces.slice(0, 2).map((x) => x.sf.label))}</b>.`);
      if (mitK.length) bottom.push(`<b>${mitK.length === kev.length ? (kev.length === 1 ? "It has" : "None has") : `${Nw(mitK.length)} ${mitK.length === 1 ? "has" : "have"}`} no patch yet</b>${mitK.length < kev.length ? ` (${incl(mitK.slice(0, 2), mitK.length)})` : ""}, so mitigations are carrying the load${upcoming[0] ? `. The nearest federal deadline is ${fmtDay(upcoming[0].due)}, for ${short(upcoming[0])}` : ""}.`);
      else if (upcoming[0]) bottom.push(`The nearest federal deadline is <b>${fmtDay(upcoming[0].due)}</b>, for ${short(upcoming[0])}.`);
    } else if (allOpen.length) bottom.push(`<b>No newly exploited flaws</b> ${per.now}. ${Nw(allOpen.length)} earlier KEV ${allOpen.length === 1 ? "deadline is" : "deadlines are"} still open, the next on ${fmtDay(allOpen[0].due)}.`);
    else bottom.push(`<b>A quiet stretch</b> for confirmed exploitation: no new KEV entries and no open deadlines.`);
    if (shift && aiRounds) bottom.push(`In the market, <b>money and competitors are both moving toward AI security</b>${bigDeal && bigDeal.amount_musd ? `; ${bigDeal.acquirer && bigDeal.target ? `${bigDeal.acquirer}'s ${money(bigDeal.amount_musd)} purchase of ${bigDeal.target}` : bigDeal.headline} is the biggest deal` : ""}.`);
    else if (bigDeal && bigDeal.amount_musd >= 500) bottom.push(`In the market, the biggest move is <b>${dealName(bigDeal)}</b> for ${money(bigDeal.amount_musd)}.`);

    // ---------------- Key reads
    const reads = [];
    if (kev.length) {
      const vnames = vendors.slice(0, 3).map(([v]) => v);
      const lead = vendors[0] && vendors[0][1] > 1 && vendors[1] && vendors[1][1] > 1 ? `Mostly ${vendors[0][0]} and ${vendors[1][0]}${vendors.length > 2 ? `, plus ${listJoin([...vendors.slice(2, 4).map((x) => x[0]), ...(vendors.length > 4 ? [`${vendors.length - 4} other vendors`] : [])])}` : ""}.`
        : vendors[0] && vendors[0][1] > 1 ? `${vendors[0][0]} leads with ${nw(vendors[0][1])}${vendors.length > 1 ? `; the rest span ${vendors.length - 1 === 1 ? vendors[1][0] : `${vendors.length - 1} other vendors`}` : ""}.`
        : vendors.length === 1 ? (kev.length === 1 ? `It's a ${vendors[0][0]} flaw.` : `All ${vendors[0][0]}.`)
        : `Spread across ${listJoin(vnames)}${vendors.length > 3 ? ` and ${vendors.length - 3} others` : ""}.`;
      reads.push({ tag: "Exploitation", act: "feed-kev",
        claim: `${Nw(kev.length)} newly exploited ${kev.length === 1 ? "flaw" : "flaws"}${delta}`,
        detail: `${lead} ${ransomK.length ? `CISA ties ${nw(ransomK.length)} to ransomware campaigns.` : (kev.length === 1 ? "CISA hasn't tied it to ransomware yet." : "CISA hasn't tied any of them to ransomware yet.")}` });
      if (mitK.length) reads.push({ tag: "Remediation gap", act: "feed-kev",
        claim: `${mitK.length === kev.length ? (kev.length === 1 ? "No patch yet" : "None has a patch yet") : `${Nw(mitK.length)} ${mitK.length === 1 ? "has" : "have"} no patch yet`}`,
        detail: `${mitK.length > 2 ? `They include ${names(mitK.slice(0, 2))}, all` : `${names(mitK)} ${mitK.length === 1 ? "is" : "are"}`} mitigation-only for now. Until the ${mitK.length === 1 ? "vendor ships a fix" : "vendors ship fixes"}, your exposure is only as good as your mitigation coverage.${cloudK.length ? ` ${Nw(cloudK.length)} more ${cloudK.length === 1 ? "is a cloud service" : "are cloud services"} the provider patches on its side.` : ""}` });
      else if (overdue.length) reads.push({ tag: "Remediation gap", act: "feed-kev",
        claim: `${Nw(overdue.length)} already past CISA's deadline`,
        detail: "CISA gives agencies days to a few weeks on these. Anything still unpatched past that point is what auditors and insurers will ask about." });
      else reads.push({ tag: "Remediation", act: "feed-kev",
        claim: patched === kev.length ? "Fixes exist for all of them" : `${Nw(unk)} without a confirmed fix`,
        detail: patched === kev.length ? "The risk is rollout speed, not fix availability." : "Check the vendor advisory before closing these out; don't assume a patch exists." });
    }
    if (surfaces[0]) { const s0 = surfaces[0], s1 = surfaces[1];
      reads.push({ tag: "Attack surface", act: "feed-hot",
        claim: `${cap(s0.sf.label)}${s1 ? ` and ${s1.sf.label}` : ""} are taking the brunt`,
        detail: s0.sf.note }); }
    if (kev.length && (silent.length || covered.length)) {
      if (silent.length && silent.length / kev.length >= 0.3) reads.push({ tag: "Visibility", act: "feed-kev",
        claim: `${silent.length === kev.length ? "None" : silent.length / kev.length >= 0.5 ? "Most" : "Many"} of these never made the news`,
        detail: `${Nw(silent.length)} of ${nw(kev.length)} never appeared in any of the ${S.sources.total} sources tracked here. If your patch queue isn't fed straight from KEV, these are easy to miss.` });
      else if (covered.length && cisaFirst / covered.length >= 0.5) reads.push({ tag: "Visibility", act: "feed-kev",
        claim: covered.length === 1 ? "CISA flagged it before the press did" : "CISA flagged these before the press did",
        detail: `${covered.length === 1 ? "The KEV listing came before any coverage." : `In ${nw(cisaFirst)} of ${nw(covered.length)} cases the KEV listing came first.`} If patch priority keys off news coverage, it's already running behind.` });
      else if (covered.length) reads.push({ tag: "Visibility", act: "feed-hot",
        claim: "Researchers spotted exploitation before CISA",
        detail: `Reporting came first in ${nw(covered.length - cisaFirst)} of ${nw(covered.length)} cases. Credible exploitation reports are worth acting on before the KEV listing lands.` });
    }
    if (actors.length) {
      const lead = actors.find((a) => { const d = driftOf(a); return d && (d.new_industries.length || d.new_products.length); }) || actors[0];
      const d = driftOf(lead), p = persistOf(lead);
      const newInd = d ? d.new_industries.map((k) => indLabel(k).toLowerCase().replace(/ & industrial$/, "")) : [], newProd = d ? d.new_products : [];
      const others = actors.filter((a) => a !== lead).slice(0, 2).map((a) => { const dd = driftOf(a); return dd && dd.new_products.length ? `${a} is turning up against ${listJoin(dd.new_products.slice(0, 2))} targets` : `${a} is also active`; });
      reads.push({ tag: "Threat actors", act: "themes",
        claim: newInd.length ? `${lead} is branching into new sectors` : newProd.length ? `${lead} is going after new products` : `${lead} leads named-actor reporting`,
        detail: `${newInd.length ? `Reporting now links it to ${listJoin(newInd.slice(0, 3))}` : newProd.length ? `Reporting now links it to ${listJoin(newProd.slice(0, 2))}` : `Named in ${plural(actN[lead], "report")}`}${p ? `, and it's been in the news ${nw(p.weeks_observed)} weeks running` : ""}.${others.length ? ` ${others.join("; ")}.` : ""}` });
    }
    if (M && (deals.length || rounds.length || earn.length)) {
      const claim = shift && aiRounds ? "Money and competitors are moving toward AI security"
        : bigDeal ? `${dealName(bigDeal)} is the biggest move` : rounds.length ? `${Nw(rounds.length)} funding ${rounds.length === 1 ? "round" : "rounds"}${raised ? ` totaling ${money(raised)}` : ""}` : `${Nw(earn.length)} earnings ${earn.length === 1 ? "report" : "reports"}`;
      const bits = [];
      if (bigDeal && bigDeal.acquirer && bigDeal.target) bits.push(`${bigDeal.acquirer} is buying ${bigDeal.target}${bigDeal.amount_musd ? ` for ${money(bigDeal.amount_musd)}` : ""}`);
      if (rounds.length && aiRounds) bits.push(`${nw(aiRounds)} of ${nw(rounds.length)} funding ${rounds.length === 1 ? "round" : "rounds"} went to AI-related security`);
      if (earn.length) bits.push(earn.length === 1 ? (earnUp ? "the one earnings report beat or raised" : "the one earnings report missed") : earnUp === earn.length ? `all ${nw(earn.length)} earnings reports beat or raised` : `${nw(earnUp)} of ${nw(earn.length)} earnings reports beat or raised`);
      const comp = shift ? (() => { const m = shift.body.match(/^(.+?) all made moves in (.+?) in the last (\d+) days/); return m ? `${listJoin(m[1].split(/,\s*/))} all made ${m[2]} moves in the last ${m[3]} days.` : shift.body; })() : "";
      reads.push({ tag: "Market", act: bigDeal ? "market-deals" : "market-earnings", claim,
        detail: `${bits.length ? cap(listJoin(bits)) + ". " : ""}${comp}`.trim() });
    }

    // ---------------- Implications
    const ops = [], risk = [], biz = [];
    const nextUp = (upcoming.length ? upcoming : allOpen).slice(0, 2);
    if (nextUp.length) ops.push(upcoming.length
      ? (nextUp[1] && nextUp[1].due === nextUp[0].due ? `Get ${short(nextUp[0])} (${nextUp[0].cve}) and ${short(nextUp[1])} (${nextUp[1].cve}) patched or mitigated by ${fmtDay(nextUp[0].due)}.`
        : `Get ${short(nextUp[0])} (${nextUp[0].cve}) patched or mitigated by ${fmtDay(nextUp[0].due)}${nextUp[1] ? `, then ${short(nextUp[1])} (${nextUp[1].cve}) by ${fmtDay(nextUp[1].due)}` : ""}.`)
      : `Nothing new this period, but ${short(nextUp[0])} (${nextUp[0].cve}) is still due ${fmtDay(nextUp[0].due)}.`);
    if (mitK.length) ops.push(`Confirm the ${names(mitK.slice(0, 2))} ${mitK.length === 1 ? "mitigation is" : "mitigations are"} in place on every instance, and recheck after updates. Mitigations are easy to undo by accident.`);
    surfaces.slice(0, 2).forEach((x) => ops.push(`${x.sf.hunt}.`));
    if (mitK.length) risk.push(`Treat the ${mitK.length === 1 ? "mitigation-only exposure as a formal exception" : `${nw(mitK.length)} mitigation-only exposures as formal exceptions`}, with an owner and a date to revisit once the fix ships.`);
    if (overdue.length) risk.push(`${Nw(overdue.length)} of ${per.now === "this past week" ? "this week's" : "these"} entries ${overdue.length === 1 ? "is" : "are"} already past CISA's deadline. If any are running unpatched in your environment, expect it to come up in audits and insurance renewals.`);
    if (cloudK.length) risk.push(`For ${names(cloudK.slice(0, 2))}, get written confirmation that the provider's fix covers your tenant.`);
    if (vendors[0] && vendors[0][1] >= 2 && vendors[0][1] / kev.length >= 0.3) risk.push(`${vendors[0][0]} accounts for ${nw(vendors[0][1])} of the ${nw(kev.length)}. If it's central to your estate, its patch cadence is effectively your exposure window.`);
    if (silent.length && silent.length / Math.max(kev.length, 1) >= 0.3) risk.push("Ask whether patch priority comes from the KEV list or from the news cycle. This period shows what relying on the news misses.");
    if (surfaces[0]) biz.push(`Expect customers to ask about their exposure on ${surfaces[0].sf.label}. Lead with how to check and validate it, not with product features.`);
    if (bigDeal && bigDeal.target && bigDeal.amount_musd >= 300) biz.push(`${bigDeal.target} customers will be weighing renewals and roadmap under ${bigDeal.acquirer}, and some will shop around.`);
    if (aiRounds && rounds.length) biz.push(`With ${aiRounds === rounds.length ? "all" : `${nw(aiRounds)} of ${nw(rounds.length)}`} funding ${rounds.length === 1 ? "round" : "rounds"} going to AI-related security, buyers will want to know how their current tools govern AI agents before they add new ones.`);

    // ---------------- Watch next
    const watch = [];
    (upcoming.length ? upcoming : allOpen).slice(0, 2).forEach((k) => watch.push({ when: fmtDay(k.due), text: `Federal deadline for ${short(k)} (${cveLbl(k.cve)})` }));
    KEV.filter((k) => remOf(k.cve) === "mitigation_only" && (k.due || "") >= cutDay).slice(0, 1).forEach((k) => watch.push({ when: "Open", text: `A vendor fix for ${short(k)} (${cveLbl(k.cve)})` }));
    if (actors[0]) { const d = driftOf(actors[0]); watch.push({ when: "Ongoing", text: `${actors[0]}'s next victims${d && d.new_industries.length ? ", and whether it keeps moving into new sectors" : ""}` }); }
    if (bigDeal && bigDeal.target) watch.push({ when: "Next", text: `How ${bigDeal.target} customers and partners react to the ${bigDeal.acquirer} deal` });
    // ---------------- The 30-second read: a synthesis of every signal in the window, not just exploitation.
    // Storylines come from each item's own headline and source type (the coarse threat category over-tags).
    const pitch = [];
    const STORY = [
      ["supply", "Supply chain", /supply[- ]chain (attack|compromise)|malicious (packages?|npm|pypi|extensions?)|(compromis|poison|hijack|tamper|credential theft|backdoor)\w*.{0,50}(build (system|pipeline|server)|npm|pypi|packages?|ci\/cd|github actions?|software update|code signing)|(build (system|pipeline|server)|npm|pypi|packages?|ci\/cd|github actions?).{0,50}(compromis|poison|hijack|tamper|credential theft|backdoor)/i],
      ["breach", "Breaches", /\bbreach|data (leak|exposure|theft)|exposed\b.{0,40}\b(data|records|information)|\bhits?\b.{0,60}\b(customers|patients|students|members|staff|users)|(attack|incident|outage) (at|on|hits?|disrupts?)|discloses?.{0,30}(incident|attack)|vendor incident|stolen\b.{0,30}(data|records)|extortion/i],
      ["malware", "Malware", /malware|\brat\b|[a-z]rat\b|stealer|botnet|loader|backdoor|trojan|wiper|spyware|rootkit|mirai|ransomware (strain|family|variant|gang|group)/i],
      ["phish", "Phishing & fraud", /phish|social engineering|\bscam|smish|vishing|\bbec\b|fraud|impersonat/i],
      ["vuln", "Vulnerabilities", /vulnerab|\bcve-\d|flaw|zero-day|\bpatch|security update|advisory/i],
      ["policy", "Policy & enforcement", /\blaw\b|legislat|regulat|sanction|indict|arrest|charged|takedown|seiz|executive order|\bsec\b fine|court|sentenced|action plan|national (?:cyber )?strategy/i],
      ["ransom", "Ransomware & extortion", /ransomware|extortion|leak site|double extortion/i],
      ["identity", "Identity & cloud", /\b(oauth|sso|mfa|token theft|session hijack|account takeover|credential stuffing|entra|okta|identity provider|cloud (?:account|tenant)|iam\b|privilege escalation in (?:aws|azure|gcp))/i],
      ["ai", "AI security", /\b(ai agent|agentic|llm|prompt injection|model context protocol|\bmcp\b|genai|ai model|ai-powered attack|deepfake|jailbreak)\b/i],
    ];
    // The classifier's threat label decides first, so every item lands in the part of the landscape it belongs to.
    const BY_LABEL = { "Breach / Incident": "breach", "Ransomware / Extortion": "ransom", "Malware / Infrastructure": "malware", "Phishing / Social Engineering": "phish",
      "Identity / Cloud Abuse": "identity", "AI Security": "ai", "Policy / Strategy": "policy", "Vulnerability / Exploitability": "vuln", "Active Exploitation": "vuln" };
    const GUIDE = /^(how|why|when|what|top|\d+|five|four|three|ten)\b|\bguide\b|best practices|lessons|explained|playbook|checklist|bulletin \d{4}|statistics|year in review|predictions|week in review|weekly|roundup|round-up|recap|digest|newsletter|this week in|\b\d{1,2}(st|nd|rd|th) (january|february|march|april|may|june|july|august|september|october|november|december)\b|\bdefen[cs]e (during|against|for)|defending|protect(ing)? against|tips\b/i;
    const BOUNTY = /bounty|earns? \$|\$[\d,]+ (reward|payout)|pwn2own|award/i;
    const storyOf = (i) => {
      const t = `${i.title} ${(i.summary || "").slice(0, 200)}`;
      if (GUIDE.test(i.title)) return "guide";
      if (/supply[- ]chain|malicious (packages?|npm|pypi|extensions?)|npm|pypi|github actions?/i.test(i.title) && STORY[0][2].test(i.title)) return "supply";
      const byL = BY_LABEL[(i.threat || {}).label];
      if (byL) return byL;
      const RES = ["threat_research_primary", "offensive_vulnerability_research", "software_supply_chain", "detection_response_operations", "vendor_research_secondary"].includes(i.cohort);
      const hit = STORY.find(([, , re]) => re.test(i.title));
      if (hit) return hit[0];
      if (RES || BOUNTY.test(i.title)) return "research";
      const hit2 = STORY.find(([, , re]) => re.test(t));
      return hit2 ? hit2[0] : "other";
    };
    const groups = {}; items.forEach((i) => { const k = storyOf(i); (groups[k] = groups[k] || []).push(i); });
    Object.values(groups).forEach((g) => g.sort((a, b) => (b.score || 0) - (a.score || 0)));
    const LABEL = { ...Object.fromEntries(STORY.map(([k, l]) => [k, l])), breach: "Breaches & incidents", research: "Research", guide: "Guidance", other: "Other coverage" };
    const PHRASE = { breach: ["breach or data exposure", "breaches and data exposure"], supply: ["supply-chain compromise", "supply-chain compromises"], malware: ["malware report", "malware reports"],
      phish: ["phishing or fraud campaign", "phishing and fraud campaigns"], vuln: ["vulnerability disclosure", "vulnerability disclosures"], policy: ["policy or enforcement action", "policy and enforcement actions"],
      research: ["research piece", "research pieces"], guide: ["guidance piece", "guidance pieces"], other: ["other item", "other items"] };
    const ranked = Object.entries(groups).filter(([k]) => k !== "other" && k !== "guide").sort((a, b) => b[1].length - a[1].length);
    const NOUN = { breach: "breaches and incidents", supply: "supply-chain compromises", malware: "malware", phish: "phishing and fraud", vuln: "vulnerabilities",
      policy: "policy and enforcement", ransom: "ransomware", identity: "identity and cloud abuse", ai: "AI security", research: "research", guide: "guidance", other: "other coverage" };
    const ph = (k, n) => `${NOUN[k]} (${n})`;
    const head = (i) => { let t = i.title.replace(/\s+[-|–]\s+[^-|–]{2,40}$/, "").trim(); return t.length > 110 ? t.slice(0, 107).replace(/\s+\S*$/, "") + "…" : t; };
    const urgentNonKev = items.filter((i) => urgent(i) && !i.kev && !GUIDE.test(i.title) && !BOUNTY.test(i.title));
    // 1 · The picture
    const mix = ranked.slice(0, 3).map(([k, g]) => ph(k, g.length));
    pitch.push({ label: "The picture", key: "picture", refs: items.slice().sort((a, b) => (b.score || 0) - (a.score || 0)).slice(0, 10),
      text: `${Nw(N)} ${N === 1 ? "development" : "developments"} from ${NA} articles ${per.now}${mix.length ? `, led by ${listJoin(mix)}` : ""}. ${kev.length ? `${Nw(kev.length)} new ${kev.length === 1 ? "entry" : "entries"} on CISA's KEV list${delta}.` : `No new entries on CISA's KEV list${urgentNonKev.length ? `, though ${nw(urgentNonKev.length)} ${urgentNonKev.length === 1 ? "report flags" : "reports flag"} active exploitation or a zero-day` : ""}.`}` });
    // 2 · Exploitation, when there is any
    if (kev.length) pitch.push({ label: "Exploitation", key: "exploitation", text: `${surfaces[0] ? `Confirmed exploitation is concentrated on ${listJoin(surfaces.slice(0, 2).map((x) => x.sf.label))}` : `CISA confirmed ${nw(kev.length)} exploited ${kev.length === 1 ? "flaw" : "flaws"}`}.${mitK.length ? ` ${Nw(mitK.length)} ${mitK.length === 1 ? "has" : "have"} no patch yet (${mitK.length > 2 ? "including " : ""}${names(mitK.slice(0, 2))}).` : ""}${ransomK.length ? ` CISA ties ${nw(ransomK.length)} to ransomware.` : ""}` });
    else if (urgentNonKev.length) pitch.push({ label: "Exploitation", key: "exploitreports", refs: urgentNonKev.slice(0, 8), text: `Reported but not yet confirmed by CISA: ${urgentNonKev.slice(0, 2).map(head).join("; ")}.` });
    // 3 · Storylines, biggest first
    const mk = (n) => `⟦${n}⟧`;
    const victimOf = (t) => {
      let m = t.match(/^(?:the\s+)?(.{3,50}?)\s+(?:says|discloses?|confirms?|reports?|suffers?|hit by|hits?|warns|notif\w*|restricts|halts|suspends|shuts|investigates|takes .{0,20}offline|data breach|breach\b)/i)
        || t.match(/(?:attack|breach|incident|outage) (?:on|at) ((?:[A-Z][\w&.'-]*\s*){1,4})/);
      if (!m) return null;
      const v = m[1].replace(/[’']s$/, "").trim();
      return /^(a|an|new|hackers?|attackers?|researchers?|cisa|fbi|report|study)\b/i.test(v) || v.split(" ").length > 5 ? null : v;
    };
    const families = (g) => { const c = {}; g.forEach((i) => (i.title.match(/\b(?:[A-Z][a-z]+[A-Z][A-Za-z0-9]*|[A-Z][a-z]+(?:RAT|Stealer|Loader|Bot|Locker|Wiper)|Mirai|Emotet|Qakbot|Lumma|RedLine|Raccoon|AsyncRAT|Remcos|Cobalt Strike|Sliver)\b/g) || [])
        .filter((f) => !/^(GitHub|PowerShell|JavaScript|TypeScript|WordPress|YouTube|LinkedIn|OpenAI|ChatGPT|DeepSeek|iPhone|MacOS|SharePoint|OneDrive|FortiGate|PortSwigger|CrowdStrike|SentinelOne|HashiCorp|CloudSEK|ThreatLabz|LastPass|PayPal|TikTok|WhatsApp|FortiOS|NetScaler|VMware|BitLocker)$/i.test(f))
        .filter((f) => f.length >= 5 && !/^(IoT|iOS|OAuth|DevOps|SecOps|MacBook|McAfee|AirDrop|AirTag|PlayStation|JetBrains|GitLab|DocuSign|QuickBooks|Salesforce|ServiceNow|DoorDash|SmartCyber|BleepingComputer|SecurityWeek|HackerOne|BugCrowd|CloudFlare|NordVPN|ProtonMail)$/i.test(f))
        .forEach((f) => c[f] = (c[f] || 0) + 1)); return Object.entries(c).sort((a, b) => b[1] - a[1]).map((x) => x[0]); };
    const lead = (i) => { const h = head(i), v = victimOf(i.title); return v && h.startsWith(v) ? mk(v) + h.slice(v.length) : h; };
    const topProducts = (g, n) => { const c = {}; g.forEach((i) => (i.products || []).filter((p) => !/openai|chatgpt|anthropic|claude|gemini|copilot/i.test(p)).forEach((p) => c[p] = (c[p] || 0) + 1));
      return Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, n).map((x) => x[0]); };
    const scaleOf = (t) => { const m = t.match(/(\d[\d.,]*\s*(?:million|billion|thousand|[MBK]))\s+(people|users|customers|emails|records|patients|accounts|members|individuals|students)?/i); return m ? `${m[1].replace(/\s+/g, " ")}${m[2] ? " " + m[2].toLowerCase() : ""}` : null; };
    const VSTOP = /\b(ransomware|attacks?|weekly|monthly|report|infostealers?|threat|intelligence|cyber\w*|one|new|data|week|hackers?|researchers?|malware|security|breach(es)?|incidents?|million|billion|users|customers|dark web|(19|20)\d\d|january|february|march|april|may|june|july|august|september|october|november|december)\b/i;
    const victimsOf = (g, n) => { const out = []; g.filter((i) => !GUIDE.test(i.title)).forEach((i) => { const v = victimOf(i.title) || (i.title.match(/\b(?:at|on|hits?|by)\s+((?:[A-Z][\w&.'’-]*\s?){1,3})(?:\s+(?:data )?breach|\s+cyberattack|\s+attack)/) || [])[1];
        const vv = v ? v.trim().replace(/[’']s$/, "") : null;
        if (vv && /^[A-Z0-9]/.test(vv) && !VSTOP.test(vv) && !/\d{1,2}(st|nd|rd|th)\b|[–—]/.test(vv) && !out.some((o) => o.v === vv)) out.push({ v: vv, sc: scaleOf(i.title) }); }); return out.slice(0, n); };
    /* Lead each line with an actual attack or incident, not a product announcement or a guide. */
    const ATTACKY = /\b(attack|attacks|exploit\w*|abus\w+|hijack\w*|steal\w*|stole|breach\w*|compromis\w+|target\w*|campaign|leak\w*|poison\w*|jailbreak\w*|prompt injection|malicious|backdoor\w*|impersonat\w+|scam\w*|lure\w*)\b/i;
    const PROMO = /\b(launch\w*|introduc\w+|unveil\w*|announc\w+|partners? with|pairs|integrat\w+|now available|general availability|webinar|award)\b/i;
    const best = (g) => g.filter((i) => !GUIDE.test(i.title)).sort((a, b) => ((ATTACKY.test(b.title) && !PROMO.test(b.title)) - (ATTACKY.test(a.title) && !PROMO.test(a.title))) || (b.score || 0) - (a.score || 0))[0] || g[0];
    const vlist = (vs) => listJoin(vs.map((x) => `${mk(x.v)}${x.sc ? ` (${x.sc})` : ""}`));
    const STORYTEXT = {
      breach: (g) => { const v = victimsOf(g, 4);
        return v.length ? `${Nw(g.length)} disclosed ${g.length === 1 ? "incident" : "incidents"}: ${vlist(v)}${g.length > v.length ? `, and ${nw(g.length - v.length)} more` : ""}.` : `${Nw(g.length)} disclosed ${g.length === 1 ? "incident" : "incidents"}; the biggest: ${head(g[0])}.`; },
      ransom: (g) => { const grp = [...new Set(g.flatMap((i) => i.actors || []))].slice(0, 3), v = victimsOf(g, 3);
        return `${Nw(g.length)} ${g.length === 1 ? "report" : "reports"}${grp.length ? `, naming ${listJoin(grp.map(mk))}` : ""}${v.length ? `; victims include ${vlist(v)}` : `; the biggest: ${head(best(g))}`}.`; },
      identity: (g) => `${Nw(g.length)} ${g.length === 1 ? "report" : "reports"} of account, token or cloud-tenant abuse; the biggest: ${lead(best(g))}.`,
      ai: (g) => { const att = g.filter((i) => ATTACKY.test(i.title) && !PROMO.test(i.title)); return att.length ? `${Nw(att.length)} ${att.length === 1 ? "report" : "reports"} of attacks against or using AI${g.length > att.length ? ` (${nw(g.length - att.length)} more are product news)` : ""}; the biggest: ${lead(best(att))}.` : `${Nw(g.length)} ${g.length === 1 ? "item" : "items"}, all product and research news; no reported attacks this period.`; },
      supply: (g) => `${lead(best(g))}${g.length > 1 ? `, plus ${nw(g.length - 1)} more` : ""}.`,
      malware: (g) => { const f = families(g).slice(0, 3); return f.length ? `${Nw(g.length)} ${g.length === 1 ? "report" : "reports"}${f.length ? `, naming ${listJoin(f.map(mk))}` : ""}.` : `${head(g[0])}${g.length > 1 ? `, plus ${nw(g.length - 1)} more ${g.length === 2 ? "report" : "reports"}` : ""}.`; },
      phish: (g) => `${Nw(g.length)} ${g.length === 1 ? "campaign" : "campaigns"}; the biggest: ${lead(best(g))}.`,
      vuln: (g) => { const p = topProducts(g, 3); return `${Nw(g.length)} ${g.length === 1 ? "disclosure" : "disclosures"}${p.length ? `, most around ${listJoin(p.map(mk))}` : `, led by ${head(g[0])}`}.`; },
      policy: (g) => `${lead(best(g))}${g.length > 1 ? `, plus ${nw(g.length - 1)} more` : ""}.`,
      research: (g) => `${head(g[0])} (${mk(g[0].source)})${g.length > 1 ? `, among ${nw(g.length)} research pieces` : ""}.`,
    };
    // Every part of the landscape that has activity, always in the same order so the summary scans the same way each day.
    const ORDER = ["breach", "ransom", "malware", "phish", "supply", "identity", "ai", "vuln", "policy"];
    ORDER.filter((k) => groups[k] && groups[k].length && STORYTEXT[k] && !(k === "vuln" && kev.length))
      .forEach((k) => pitch.push({ label: LABEL[k], key: `story-${k}`, refs: groups[k].slice(0, 10), text: STORYTEXT[k](groups[k]) }));
    // 4 · Actors
    if (actors.length) {
      const lead = actors.find((a) => { const d = driftOf(a); return d && (d.new_industries.length || d.new_products.length); }) || actors[0];
      const d = driftOf(lead), pr = persistOf(lead);
      const ind = d ? d.new_industries.map((k) => indLabel(k).toLowerCase().replace(/ & industrial$/, "")) : [];
      const prod = d ? d.new_products : [];
      const other = actors.filter((a) => a !== lead).map((a) => ({ a, d: driftOf(a) })).find((o) => o.d && o.d.new_products.length);
      pitch.push({ label: "Threat actors", key: "actors", text: `${lead} is ${ind.length ? `branching into ${listJoin(ind.slice(0, 3))}` : prod.length ? `going after ${listJoin(prod.slice(0, 2))}` : "the most-reported actor"}${pr ? `, ${nw(pr.weeks_observed)} weeks running in the news` : ""}${other ? `; ${other.a} is turning up against ${listJoin(other.d.new_products.slice(0, 2))} targets` : ""}.` });
    }
    // Sectors: who is on the receiving end (industry tags on this window's developments)
    const secN = {}; items.forEach((i) => (i.industries || []).filter((x) => x.key !== "cross_industry").forEach((x) => (secN[x.label] = secN[x.label] || []).push(i)));
    const secs = Object.entries(secN).sort((a, b) => b[1].length - a[1].length).slice(0, 4);
    if (secs.length) pitch.push({ label: "Sectors hit", key: "sectors", refs: secs.flatMap(([, g]) => g.slice(0, 3)),
      text: `${listJoin(secs.map(([l, g]) => `${mk(l)} (${g.length})`))}; ${nw(items.filter((i) => !(i.industries || []).some((x) => x.key !== "cross_industry")).length)} more cut across industries.` });
    // The picture, rewritten as a plain-English blurb now that every storyline is known.
    {
      const pic = pitch.find((x) => x.key === "picture");
      const weeks = Math.max(1, span / 7), perWk = kev.length / weeks;
      const pace = prevKev != null && per.prev ? (kev.length >= prevKev * 1.5 && kev.length >= prevKev + 2 ? "busier than the period before" : kev.length * 1.5 <= prevKev ? "quieter than the period before" : "about as busy as the period before")
        : perWk >= 6 ? "a heavy stretch" : perWk >= 3 ? "a steady stretch" : perWk > 0 ? "a fairly light stretch" : "a quiet stretch";
      const subj = W === 1 ? "The last 24 hours" : W === 7 ? "This past week" : `The past ${spanLabel}`;
      const s1 = kev.length
        ? `${subj} ${W === 1 ? "were" : "was"} ${pace} for confirmed exploitation: CISA flagged ${nw(kev.length)} actively exploited ${kev.length === 1 ? "flaw" : "flaws"}${surfaces[0] ? `, mostly in ${listJoin(surfaces.slice(0, 2).map((x) => x.sf.label))}` : ""}${mitK.length ? `, and ${mitK.length === 1 ? "one still has" : `${nw(mitK.length)} still have`} no patch` : ""}.`
        : `${subj} brought no new confirmed exploitation from CISA${allOpen.length ? `, though ${nw(allOpen.length)} earlier ${allOpen.length === 1 ? "deadline is" : "deadlines are"} still open` : ""}.`;
      const bits = [];
      const bv = groups.breach ? victimsOf(groups.breach, 2) : [];
      if (groups.breach && groups.breach.length) bits.push(bv.length ? `${bv.length === 1 && groups.breach.length === 1 ? "a breach at" : "breaches at"} ${vlist(bv)}` : groups.breach.length === 1 ? "a disclosed breach" : `${nw(groups.breach.length)} disclosed breaches`);
      if (groups.ransom && groups.ransom.length) { const grp = [...new Set(groups.ransom.flatMap((i) => i.actors || []))].slice(0, 2); bits.push(grp.length ? `ransomware from ${listJoin(grp.map(mk))}` : groups.ransom.length === 1 ? "a ransomware report" : `${nw(groups.ransom.length)} ransomware reports`); }
      if (groups.supply && groups.supply.length) bits.push("supply-chain compromises");
      if (groups.phish && groups.phish.length >= 3) bits.push("phishing campaigns");
      const s2 = bits.length ? `${kev.length ? "Beyond patching, the news was driven by" : "The news was driven by"} ${listJoin(bits.slice(0, 3))}.` : "";
      const s3 = secs.length ? `${mk(secs[0][0])} took the most hits${secs[1] ? `, followed by ${mk(secs[1][0])}` : ""}.` : "";
      const s4 = `By the numbers: ${N} ${N === 1 ? "development" : "developments"} from ${NA} ${NA === 1 ? "article" : "articles"}; ${kev.length ? `${kev.length} new KEV ${kev.length === 1 ? "entry" : "entries"}${delta}` : "no new KEV entries"}.`;
      if (pic) pic.text = [s1, s2, s3, s4].filter(Boolean).join(" ");
    }
    // 5 · Market
    if (shift && aiRounds) pitch.push({ label: "Market", key: "market", text: `Money and competitors are both moving toward AI security${bigDeal && bigDeal.acquirer && bigDeal.target ? `; ${bigDeal.acquirer} is buying ${bigDeal.target}${bigDeal.amount_musd ? ` for ${money(bigDeal.amount_musd)}` : ""}` : ""}.` });
    else if (bigDeal && bigDeal.amount_musd >= 300) pitch.push({ label: "Market", key: "market", text: `The biggest move: ${dealName(bigDeal)} for ${money(bigDeal.amount_musd)}.` });
    // 6 · Act now: deadlines first, then the step the biggest non-KEV storyline calls for
    const STEP = { supply: "check whether your builds or packages touch the affected vendor, and rotate CI/CD secrets that do",
      breach: "check whether any named company is your supplier and, if so, ask for its incident notice",
      malware: "confirm EDR covers the named malware's platform and push the published detections",
      phish: "warn users about the reported lures and block the listed domains",
      vuln: "patch the named products, starting with anything internet-facing",
      policy: "check whether the new rules or actions change your reporting obligations" };
    const top = ranked.find(([k]) => STEP[k] && k !== "vuln");
    const parts = [];
    if (nextUp.length) parts.push(`${upcoming.length ? "patch or mitigate" : "close out"} ${nextUp[1] && nextUp[1].due === nextUp[0].due ? `${short(nextUp[0])} and ${short(nextUp[1])} by ${fmtDay(nextUp[0].due)}` : `${short(nextUp[0])} by ${fmtDay(nextUp[0].due)}${nextUp[1] ? ` and ${short(nextUp[1])} by ${fmtDay(nextUp[1].due)}` : ""}`}`);
    if (kev.length && surfaces[0]) parts.push(surfaces[0].sf.hunt.charAt(0).toLowerCase() + surfaces[0].sf.hunt.slice(1));
    else if (top) parts.push(STEP[top[0]]);
    if (parts.length) pitch.push({ label: "Act now", key: "act", text: `${parts.join("; then ")}.`.replace(/^./, (c) => c.toUpperCase()) });

    // ---------------- Sources behind each finding: CISA's KEV entry first, then the articles that reported it
    const art = (i, note) => ({ source: i.source, title: i.title, link: i.link, date: i.published, note });
    const kevRef = (k) => ({ source: "CISA KEV catalog", title: `${cveLbl(k.cve)}: ${k.name || kevLabel(k)}`,
      link: `https://www.cisa.gov/known-exploited-vulnerabilities-catalog?search_api_fulltext=${encodeURIComponent(k.cve)}`, date: `${k.added}T12:00:00Z`,
      note: `Added ${fmtDay(k.added)} · federal deadline ${fmtDay(k.due)}${k.ransomware ? " · known ransomware use" : ""}`, primary: true });
    // Articles whose main subject is the CVE; passing mentions only when nothing leads with it.
    const cveArts = (cve) => { const byDate = (a, b) => (a.published || "").localeCompare(b.published || "");
      const lead = S.items.filter((i) => i.primary_cve === cve).sort(byDate);
      return lead.length ? lead : S.items.filter((i) => (i.cves || []).includes(cve)).sort(byDate).map((i) => ({ ...i, _mention: true })); };
    const uniq = (list) => { const seen = new Set(); return list.filter((r) => r && r.link && !seen.has(r.link) && seen.add(r.link)); };
    const forKevs = (list, n = 16) => uniq(list.flatMap((k) => [kevRef(k), ...cveArts(k.cve).slice(0, 3).map((i) => art(i, `${i._mention ? "Mentions" : "Reports"} ${cveLbl(k.cve)}`))])).slice(0, n);
    const surfKevs = surfaces.slice(0, 2).flatMap((x) => kev.filter((k) => surfaceOf(`${k.vendor} ${k.product} ${k.name}`) === x.sf));
    const R = {
      exploitation: forKevs(kev.length ? kev : allOpen.slice(0, 6)),
      remediation: forKevs(mitK.length ? mitK : overdue.length ? overdue : kev),
      surface: uniq([...forKevs(surfKevs, 10), ...items.filter((i) => (urgent(i) || i.kev) && surfaces.slice(0, 2).some((x) => surfaceOf(i.kev ? `${i.kev.vendor} ${i.kev.product}` : i.title) === x.sf))
        .slice(0, 8).map((i) => art(i, i.kev ? `Reports ${cveLbl(i.kev.cve)}, on CISA KEV` : "Reports exploitation"))]).slice(0, 14),
      visibility: uniq(kev.map((k) => { const f = cveArts(k.cve)[0]; return { ...kevRef(k), note: `Added ${fmtDay(k.added)} · ${f ? `first article ${fmtDay(etDay(f.published))} (${f.source})` : "no article in the tracked sources named it"}` }; })),
      actors: uniq(items.filter((i) => (i.actors || []).some((a) => actors.slice(0, 3).includes(a))).sort((a, b) => (b.published || "").localeCompare(a.published || ""))
        .slice(0, 12).map((i) => art(i, `Names ${(i.actors || []).filter((a) => actors.slice(0, 3).includes(a)).join(", ")}`))),
      market: uniq([
        ...(bigDeal ? (bigDeal.sources || []).slice(0, 3).map((x) => ({ source: x.source, title: x.title, link: x.link, date: x.published, note: "Deal" })) : []),
        ...rounds.filter((x) => (x.themes || []).includes("ai")).flatMap((x) => (x.sources || []).slice(0, 1).map((y) => ({ source: y.source, title: y.title, link: y.link, date: y.published, note: "AI security funding" }))),
        ...((shift && M.compete) ? M.compete.moves.filter((m) => shift.body.includes(m.vendor) && shift.headline.includes(m.theme || "~")).slice(0, 6)
          .map((m) => ({ source: m.first_party_source || m.source, title: m.headline, link: m.first_party_link || m.link, date: m.date, note: `${vName(m.vendor)} move` })) : []),
      ]),
      act: uniq([...forKevs(nextUp, 10), ...(nextUp.length ? [] : [])]),
    };
    pitch.forEach((p) => { if (p.refs) R[p.key] = uniq(p.refs.map((i) => art(i, i.kev ? `On CISA KEV (${cveLbl(i.kev.cve)})` : urgent(i) ? "Reports active exploitation" : LABEL[storyOf(i)] || ""))); });
    const RK = { "Exploitation": "exploitation", "Remediation gap": "remediation", "Remediation": "remediation", "Attack surface": "surface",
      "Visibility": "visibility", "Threat actors": "actors", "Market": "market", "Act now": "act" };
    reads.forEach((r) => r.rk = RK[r.tag]);
    pitch.forEach((p) => { p.rk = p.refs ? p.key : (RK[p.label] || p.key); delete p.refs; });
    EXEC_REFS = { R, acts: Object.fromEntries(reads.map((r) => [r.rk, r.act])), titles: Object.fromEntries([...reads.map((r) => [r.rk, [r.tag, r.claim]]), ...pitch.map((p) => [p.rk, [p.label, ""]])]) };
    return { pitch, bottom, refs: R, reads: reads.slice(0, 6), imp: [{ who: "Security operations", items: ops.slice(0, 4) }, { who: "Risk and leadership", items: risk.slice(0, 3) }, { who: "Business and GTM", items: biz.slice(0, 3) }].filter((x) => x.items.length), watch: watch.slice(0, 4) };
  }
  const stripB = (t) => t.replace(/<\/?b>/g, "");
  const safeB = (t) => esc(t).replace(/&lt;(\/?)b&gt;/g, "<$1b>");
  let EXEC_REFS = { R: {}, acts: {}, titles: {} };
  function openRefs(key) {
    const refs = EXEC_REFS.R[key] || [], [tag, claim] = EXEC_REFS.titles[key] || [key, ""], act = EXEC_REFS.acts[key];
    drawer(`Sources: ${tag}`, claim || `${plural(refs.length, "source")} behind this finding`, (refs.length ? `<div class="refs">${refs.map((r, n) => `<div class="ref">
      <span class="rn">${n + 1}</span><div><div class="rm"><b>${esc(srcName(r.source))}</b>${r.date ? `<time>${esc(fmtTime(r.date, { month: "short", day: "numeric" }))}</time>` : ""}</div>
      <a href="${esc(safe(r.link))}" ${ext}>${esc(r.title)}</a>${r.note ? `<em>${esc(r.note)}</em>` : ""}</div></div>`).join("")}</div>`
      : `<div class="empty">No linked sources for this finding.</div>`) + (act ? `<div style="margin-top:16px"><button class="btn" data-goact="${esc(act)}">See related items in the feed</button></div>` : ""));
    const g = $("[data-goact]", $("#drawer")); if (g) g.onclick = () => { $("#drawer").classList.remove("on"); runTile(g.dataset.goact); };
  }
  const citeBtn = (rk, refs) => refs && refs.length ? `<button type="button" class="cite" data-refs="${esc(rk)}" aria-label="Show the ${refs.length} sources behind this line">Sources · ${refs.length}</button>` : "";
  function pitchHtml(x) {
    return `<div class="panel exec pitch"><ul class="pitchl">${x.pitch.map((p) => `<li><b>${esc(p.label)}</b><span>${esb(p.text).replace(/⟦(.+?)⟧/g, '<b class="nm">$1</b>').replace(/⟦|⟧/g, "")} ${citeBtn(p.rk, x.refs[p.rk])}</span></li>`).join("")}</ul></div>`;
  }
  function execHtml(x) {
    return `<div class="panel exec">
      <h5>Key reads</h5>
      <div class="reads" style="--cols:${x.reads.length <= 3 ? Math.max(1, x.reads.length) : x.reads.length === 4 ? 2 : 3};--cols2:${Math.min(2, Math.max(1, x.reads.length))}">${x.reads.map((r) => `<div class="read" data-refs="${esc(r.rk)}" role="button" tabindex="0" aria-label="${esc(r.tag)}: show the sources behind this finding"><span class="rtag">${esc(r.tag)}</span><b>${esc(r.claim)}</b><p>${esb(r.detail)}</p><span class="rsrc">${(x.refs[r.rk] || []).length ? `${plural(x.refs[r.rk].length, "source")} · ${esc([...new Set(x.refs[r.rk].map((y) => y.source))].slice(0, 3).join(", "))}` : "No linked sources"}</span><i class="go-arrow" aria-hidden="true">→</i></div>`).join("")}</div>
      <div class="exbottom ${x.watch.length ? "" : "nowatch"}">
        <div class="eximp" style="--cols:${Math.max(1, x.imp.length)}">${x.imp.map((g) => `<div class="excol"><h5>${esc(g.who)}</h5><ul>${g.items.map((t) => `<li>${esb(t)}</li>`).join("")}</ul></div>`).join("")}</div>
        ${x.watch.length ? `<div class="exwatch"><h5>Watch next</h5>${x.watch.map((w) => `<div class="wrow"><span class="when">${esc(w.when)}</span><span>${esb(w.text)}</span></div>`).join("")}</div>` : ""}
      </div></div>`;
  }
  const execText = (x) => `EXECUTIVE SUMMARY — PHANTOMSignal — last ${winLabel()} — ${fmtTime(S.generated_at, { month: "short", day: "numeric", year: "numeric" })}\n\nTHE 30-SECOND READ\n${x.pitch.map((p) => `• ${p.label}: ${p.text.replace(/⟦|⟧/g, "")}${(x.refs[p.rk] || []).length ? `\n  Sources: ${x.refs[p.rk].slice(0, 4).map((r) => `${r.source} ${r.link}`).join(" ; ")}` : ""}`).join("\n")}\n\nKEY READS\n${x.reads.map((r) => `• ${r.tag}: ${r.claim}. ${r.detail}`).join("\n")}\n\n${x.imp.map((g) => `${g.who.toUpperCase()}\n${g.items.map((t) => `• ${t}`).join("\n")}`).join("\n\n")}${x.watch.length ? `\n\nWATCH NEXT\n${x.watch.map((w) => `• ${w.when}: ${w.text}`).join("\n")}` : ""}\n`;

  // Brief sections: numbered header, one-line description, actions, then the content, with clear space between.
  const BSECS = [["summary", "Executive summary"], ["analysis", "Analysis"], ["glance", "At a glance"], ["priorities", "Priorities"], ["changes", "How priorities are changing"], ["watch", "Ongoing watch"]];
  function bsec(id, n, title, desc, actions, body) {
    return `<section class="bsec" id="sec-${id}" aria-labelledby="h-${id}"><header class="bsh"><span class="bnum">${n}</span><div class="bst"><h2 id="h-${id}">${title}</h2><p>${desc}</p></div>${actions ? `<div class="bact">${actions}</div>` : ""}</header>${body}</section>`;
  }
  function onPage(secs) {
    return `<nav class="onpage" aria-label="On this page"><span>On this page</span>${secs.map(([id, t], k) => `<button data-jump="sec-${id}"><i>${String(k + 1).padStart(2, "0")}</i>${t}</button>`).join("")}</nav>`;
  }
  function wireOnPage(root) {
    const btns = $$("[data-jump]", root);
    btns.forEach((b) => b.onclick = () => { const el = document.getElementById(b.dataset.jump); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (innerWidth > 860 ? 140 : 70), behavior: "smooth" }); });
    const secs = btns.map((b) => document.getElementById(b.dataset.jump)).filter(Boolean);
    const mark = () => { let cur = secs[0]; secs.forEach((el) => { if (el.getBoundingClientRect().top < 200) cur = el; }); btns.forEach((b) => b.classList.toggle("on", cur && b.dataset.jump === cur.id)); };
    window.removeEventListener("scroll", window.__psMark || (() => {})); window.__psMark = mark;
    window.addEventListener("scroll", mark, { passive: true }); mark();
  }

  function viewBrief() {
    const items = winItems();
    const hot = items.filter(urgent).length;
    const kevN = items.filter((i) => i.kev).length;
    const devs = developments(10);
    const watch = watchRows();
    const mk = M ? mKpis() : null;
    const tcount = new Set(items.flatMap((i) => i.themes)).size;
    const novel = ((S.forward_signals.novelty || {}).cves || []).filter((n) => inWin(n.first_published)).length;
    const ex = execSummary();
    $("#v-brief").innerHTML = head("01", "Brief", "Signal Brief",
      "Threat signal, not threat noise. Distinct developments from public sources, ranked, with the articles behind each one as evidence.",
      `<span>Window: last ${winLabel()}</span>${freshness()}`) + `
      ${onPage(BSECS.filter(([id]) => id !== "watch" || watch.length))}
      <div class="wrap">
        ${bsec("summary", "01", "Executive summary", `The 30-second read on the threat landscape over the last ${esc(winLabel())}, and what to do about it.`,
          `<button class="btn copy" id="copy-exec">Copy summary</button>`, pitchHtml(ex))}
        ${bsec("analysis", "02", "Analysis", "The evidence behind the summary, what it means for each team, and what to watch next. Click a card for the detail.", "", execHtml(ex))}
        ${bsec("glance", "03", "At a glance", "Counts for the window. Click any tile for the detail behind it.", "",
          `<div class="tiles">
          ${tile("pulse", "Developments", evCount(items), `from ${items.length} articles · last ${winLabel()}`, "", "feed")}
          ${tile("alert", "Exploited", hot, `actively exploited or zero-day${kevN ? ` · ${kevN} on CISA KEV` : ""}`, hot ? "down" : "", "feed-hot")}
          ${tile("layers", "Themes", tcount, `with coverage in the last ${winLabel()}`, "", "themes")}
          ${tile("spark", "Newly seen CVEs", novel, "first seen by our feeds", "", "drawer-newcves")}
          ${mk ? tile("dollar", "Security M&A", money(mk.deal_value), `${plural(mk.deals, "deal")} disclosed · last ${winLabel()}`, "", "market-deals") : ""}
        </div>`)}
        ${bsec("priorities", "04", "Priorities", `The top ${devs.length || 10} developments to act on from the last ${esc(winLabel())}, ranked by confirmed exploitation and source authority. One entry per event, with the action to take and the articles behind it.`,
          `<button class="btn copy" id="copy-brief">Copy talking points</button>`, devs.length ? `<div class="panel">${devCards(devs)}</div>` : `<div class="empty">No priority signals in the last ${esc(winLabel())}.</div>`)}
        ${bsec("changes", "05", "How priorities are changing", "The running record across the last 30 days: categories rising or cooling, federal deadlines coming due, and what entered or left the list.", "", pictureHtml(false))}
        ${watch.length ? bsec("watch", "06", "Ongoing watch", "Longer-running activity: the biggest coverage clusters, CVEs new to our feeds, and actors that keep coming back.", "",
          `<div class="panel">${briefRows(watch)}</div>`) : ""}
      </div>`;
    $("#copy-brief").onclick = () => copy(devScript(devs));
    $("#copy-exec").onclick = () => copy(execText(ex));
    wireOnPage($("#v-brief"));
  }
  function freshness() {
    const ok = new Date(S.generated_at), built = new Date(S.built_at || S.generated_at);
    const h = (Date.now() - ok) / 36e5;
    const age = h < 1 ? `${Math.max(1, Math.round(h * 60))} min` : h < 48 ? `${Math.round(h)} h` : `${Math.round(h / 24)} days`;
    return `<span class="${h > 3 ? "stale" : ""}">Last successful collection ${esc(fmtTime(ok, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))} ET (${age} ago)</span><span>Page built ${esc(fmtTime(built, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))} ET</span>`;
  }
  function itemCard(i, n) {
    const rem = i.remediation || {};
    return `<article class="item"><div class="rk ${n < 3 ? "top" : ""}">${String(n + 1).padStart(2, "0")}</div><div>
      <div class="im"><span>${esc(i.source)}</span><time datetime="${esc(i.published)}">${esc(ago(i.published))}</time><span>${esc(i.theme.label)}</span></div>
      <h3><a href="${esc(safe(i.link))}" ${ext}>${esc(i.title)}</a></h3><p>${esc(i.summary.slice(0, 320))}${i.summary.length > 320 ? "…" : ""}</p>
      <div class="tags">${tagsFor(i)}</div>
      ${rem.action ? `<div class="act"><b>${esc(REM_LABEL[rem.state] || "Action")}</b>${esc(rem.action)}${i.audience && (i.kev || i.cves.length) ? ` <span>· ${esc(i.audience)}</span>` : ""}</div>` : ""}
      ${(i.evidence || []).length ? `<div class="evd2">Evidence: ${evidenceLinks(i)}</div>` : ""}
      </div></article>`;
  }

  /* ------------------------------------------------------------------ 02 priority */
  // Still open: anything that made the priority list in the last 30 days and still needs action,
  // one entry per vulnerability, ordered by how soon the federal deadline lands.
  function stillOpen() {
    const today = new Date(new Date().toLocaleDateString("en-CA", { timeZone: ET }) + "T00:00:00Z");
    const dayDiff = (d) => Math.round((new Date(d + "T00:00:00Z") - today) / 864e5);
    const recent = (x, days) => Date.now() - new Date(x.last_prioritized) <= days * 864e5;
    const groups = new Map();
    (S.priority_log || []).forEach((x) => {
      const rem = (x.remediation || {}).state;
      const exploited = (x.urgency || []).some((u) => u === "actively_exploited" || u === "zero_day");
      const due = x.kev && x.kev.due ? dayDiff(x.kev.due) : null;
      const open = (x.kev && due >= -14) || ((rem === "mitigation_only" || rem === "vendor_managed_or_mitigate") && recent(x, 30)) || (exploited && !x.kev && recent(x, 14));
      if (!open) return;
      const key = (x.kev && x.kev.cve) || x.primary_cve || x.link;
      const g = groups.get(key) || { key, items: [], due, kev: x.kev, rem, exploited: false };
      g.items.push(x); g.exploited = g.exploited || exploited || !!x.kev;
      if (x.kev && !g.kev) { g.kev = x.kev; g.due = due; }
      if (!g.rem && rem) g.rem = rem;
      groups.set(key, g);
    });
    return [...groups.values()].map((g) => {
      const lead = g.items.slice().sort((a, b) => (a.authority ?? 9) - (b.authority ?? 9) || a.best_rank - b.best_rank)[0];
      const live = g.items.some((x) => x.live);
      const first = g.items.map((x) => x.first_prioritized).sort()[0];
      const last = g.items.map((x) => x.last_prioritized).sort().pop();
      const prod = g.kev ? ((g.kev.product || "").toLowerCase().startsWith((g.kev.vendor || "").toLowerCase()) ? g.kev.product : `${g.kev.vendor || ""}${g.kev.product ? " " + g.kev.product : ""}`.trim()) : "";
      let status, cls2;
      const dd = (n) => n === 1 ? "1 day" : `${n} days`;
      if (g.due != null && g.due < 0) { status = `Was due ${dd(-g.due)} ago`; cls2 = "over"; }
      else if (g.due != null && g.due <= 2) { status = g.due === 0 ? "Deadline today" : g.due === 1 ? "Deadline tomorrow" : `Deadline in ${dd(g.due)}`; cls2 = "soon"; }
      else if (g.due != null) { status = `Deadline in ${dd(g.due)}`; cls2 = "later"; }
      else { status = g.rem === "mitigation_only" ? "No fix yet" : "Exploited"; cls2 = "nofix"; }
      const head = g.kev ? `${prod || lead.title} (${cveLbl(g.kev.cve)})` : lead.title;
      const action = (lead.remediation || {}).action || (g.kev ? "Apply the vendor guidance listed in the KEV entry." : "Check the vendor advisory for fix status.");
      return { g, lead, live, first, last, status, cls2, head, action, prod,
        sources: [...new Set(g.items.flatMap((x) => [x.source, ...((x.evidence || []).map((e) => e.source))]))], articles: g.items.length };
    }).sort((a, b) => {
      const rank = (o) => o.cls2 === "soon" ? 0 : o.cls2 === "over" ? 1 : o.cls2 === "later" ? 2 : 3;
      return rank(a) - rank(b) || (a.g.due ?? 999) - (b.g.due ?? 999) || (b.last || "").localeCompare(a.last || "");
    });
  }
  /* How the priority picture is changing: patterns across 30 days of priorities, deadlines, and movement. */
  function pictureHtml(withHead = true) {
    const log = S.priority_log || [];
    const now = Date.now(), D = 864e5;
    const inRange = (x, a, b) => { const t = new Date(x.first_prioritized).getTime(); return t >= now - a * D && t < now - b * D; };
    const recent = log.filter((x) => inRange(x, 15, 0)), prior = log.filter((x) => inRange(x, 30, 15));
    const vendorOf = (x) => (x.kev && x.kev.vendor) || (x.audience || "").replace(/^Teams running /, "").split(" ")[0] || null;
    const count = (arr, f) => { const m = new Map(); arr.forEach((x) => [].concat(f(x) || []).forEach((k) => k && m.set(k, (m.get(k) || 0) + 1))); return m; };
    const rows = [];
    // 1. Category shifts, recent 15 days vs the 15 before — each row names the priorities behind it
    const cr = count(recent, (x) => x.threat), cp = count(prior, (x) => x.threat);
    const shifts = [...new Set([...cr.keys(), ...cp.keys()])].map((k) => ({ k, a: cr.get(k) || 0, b: cp.get(k) || 0, d: (cr.get(k) || 0) - (cp.get(k) || 0) }))
      .filter((x) => Math.abs(x.d) >= 2).sort((x, y) => Math.abs(y.d) - Math.abs(x.d)).slice(0, 3);
    const short = (t) => { t = nameCves(t || ""); return t.length > 90 ? t.slice(0, 87).replace(/\s+\S*$/, "") + "…" : t; };
    const day = (x) => fmtTime(x.first_prioritized, { month: "short", day: "numeric" });
    shifts.forEach((x) => {
      const ex = (x.d > 0 ? recent : prior).filter((y) => y.threat === x.k).sort((p, q) => (p.best_rank || 99) - (q.best_rank || 99)).slice(0, 2);
      const exTxt = ex.map((y) => `${short(y.title)} (${day(y)})`).join("; ");
      rows.push({ stat: `${x.d > 0 ? "+" : ""}${x.d}`, sl: "priorities vs the prior 15 days",
        h: `${x.k} is ${x.d > 0 ? "rising" : "cooling"}`,
        b: `${x.a} in the last 15 days, against ${x.b} in the 15 before. ${x.d > 0 ? "Leading now" : "The earlier ones"}: ${exTxt}.`,
        ...(x.d > 0 ? { sw: `Check detections and exposure for ${x.k.toLowerCase()} first.`, swl: "ACTION" } : {}) });
    });
    // 2. Vendor concentration over 30 days: only when one vendor really dominates, and name the issues
    const VENDORS = [["Microsoft", /\b(Microsoft|Windows|Exchange|Azure|SharePoint|Outlook|Entra|\.NET|ASP\.NET|IIS|Teams|Office|Intune|Hyper-V)\b/i], ["Google", /\b(Google|Chrome|Chromium|Android|Gemini)\b/i],
      ["Apple", /\b(Apple|iOS|iPadOS|macOS|Safari|WebKit)\b/i], ["Cisco", /\b(Cisco|Splunk|Webex)\b/i], ["Fortinet", /\b(Fortinet|FortiOS|FortiGate|FortiWeb|FortiManager|FortiClient)\b/i],
      ["Ivanti", /\bIvanti\b/i], ["Citrix", /\b(Citrix|NetScaler)\b/i], ["Palo Alto Networks", /\b(Palo Alto|PAN-OS|GlobalProtect)\b/i], ["Oracle", /\b(Oracle|WebLogic)\b/i],
      ["VMware/Broadcom", /\b(VMware|vCenter|ESXi|Broadcom)\b/i], ["SAP", /\bSAP\b/], ["Atlassian", /\b(Atlassian|Confluence|Jira)\b/i], ["SonicWall", /\bSonicWall\b/i],
      ["Juniper", /\b(Juniper|Junos)\b/i], ["Ping Identity", /\b(Ping Identity|PingIDM|PingFederate)\b/i], ["Linux", /\b(Linux|glibc|kernel|Ubuntu|Debian)\b/i], ["Adobe", /\bAdobe\b/i], ["Apereo", /\bApereo\b/i], ["nginx", /\bnginx\b/i], ["Acronis", /\bAcronis\b/i]];
    const vendorsOf = (x) => { if (/\b(week in review|roundup|round-up|recap|weekly|this week in|newsletter)\b/i.test(x.title || "")) return []; const t = `${x.title} ${(x.kev && (x.kev.vendor + " " + (x.kev.product || ""))) || ""}`; return VENDORS.filter(([, re]) => re.test(t)).map(([n]) => n); };
    const last30 = log.filter((x) => inRange(x, 30, 0));
    const evKey = (x) => x.ev || x.primary_cve || x.link;
    const uniq = [...new Map(last30.map((x) => [evKey(x), x])).values()];
    const vc = count(uniq, vendorsOf), ranked = [...vc.entries()].sort((a, b) => b[1] - a[1]);
    const [topV, topN] = ranked[0] || [], second = (ranked[1] || [])[1] || 0, total30 = uniq.length;
    if (topV && topN >= 4 && topN / total30 >= 0.1 && topN >= second + 2) {
      const hits = uniq.filter((x) => vendorsOf(x).includes(topV)).sort((p, q) => (q.kev ? 1 : 0) - (p.kev ? 1 : 0) || (p.best_rank || 99) - (q.best_rank || 99));
      const live = hits.filter((x) => x.kev && x.kev.due && x.kev.due >= new Date().toISOString().slice(0, 10));
      rows.push({ stat: `${topN}/${total30}`, sl: `priorities in the last 30 days involve ${topV}`, h: `${topV} leads the priority list this month`,
        b: `${topN} of ${total30} distinct priorities involve ${topV} products, ${topN - second} more than the next vendor. Top of the list: ${hits.slice(0, 3).map((x) => short(x.primary_cve ? `${x.title}` : x.title)).join("; ")}.`,
        sw: live.length ? `Open CISA deadlines: ${live.slice(0, 3).map((x) => `${cveLbl(x.kev.cve)} (${x.kev.product || x.kev.vendor}), due ${fmtDay(x.kev.due)}`).join("; ")}.` : `None of these has an open CISA deadline; confirm patch status for the ones above.`, swl: "ACTION" });
    }
    // 3. Exploitation share, recent vs prior
    const ex = (arr) => arr.filter((x) => x.kev || (x.urgency || []).some((u) => u === "actively_exploited" || u === "zero_day")).length;
    // Only compare periods where items carry exploitation data (older history lacks it).
    const hasEx = (x) => Array.isArray(x.urgency);
    const rE = recent.filter(hasEx), pE = prior.filter(hasEx);
    if (rE.length >= 5 && pE.length >= 5) {
      const a = Math.round(100 * ex(rE) / rE.length), b = Math.round(100 * ex(pE) / pE.length);
      rows.push({ stat: `${a}%`, sl: "of recent priorities are exploited", h: a > b ? "More of the top 10 is active exploitation" : a < b ? "Less of the top 10 is active exploitation" : "Exploitation share is steady",
        b: `${a}% of priorities in the last 15 days involve confirmed or reported exploitation, against ${b}% in the 15 days before.`, sw: "", swl: "" });
    }
    // 4. Turnover
    const hours = log.filter((x) => inRange(x, 30, 0) && (x.runs || 1) > 1).map((x) => (new Date(x.last_prioritized) - new Date(x.first_prioritized)) / 36e5).sort((a, b) => a - b);
    if (hours.length) {
      const med = hours[Math.floor(hours.length / 2)];
      const new24 = log.filter((x) => inRange(x, 1, 0)).length;
      rows.push({ stat: med < 1 ? "<1h" : med < 48 ? `${Math.round(med)}h` : `${Math.round(med / 24)}d`, sl: "typical time on the top 10", h: new24 >= 6 ? "The list is turning over fast" : "The list is fairly stable",
        b: `${plural(new24, "new signal")} entered the top 10 in the last 24 hours. Of the priorities seen in more than one build this month, half stayed on it for ${med < 1 ? "less than an hour" : med < 48 ? `${Math.round(med)} hours` : `${Math.round(med / 24)} days`} or less.`, sw: "", swl: "" });
    }
    // Deadlines strip (KEV due within 7 days or up to 7 days overdue)
    const dl = stillOpen().filter((o) => o.g.kev && o.g.due != null && o.g.due >= -7 && o.g.due <= 7);
    // Movement
    const fresh = log.filter((x) => inRange(x, 1, 0)).sort((a, b) => (b.first_prioritized || "").localeCompare(a.first_prioritized || ""));
    const todayD = new Date().toISOString().slice(0, 10);
    const dropped = log.filter((x) => !x.live && now - new Date(x.last_prioritized) <= 2 * D && !(x.kev && (x.kev.due || "") >= todayD)).sort((a, b) => (b.last_prioritized || "").localeCompare(a.last_prioritized || ""));
    const lasted = (x) => { const h = (new Date(x.last_prioritized) - new Date(x.first_prioritized)) / 36e5; const r = Math.round(h); return h < 1 ? "in 1 build" : h < 48 ? `on the list ${r} ${r === 1 ? "hour" : "hours"}` : `on the list ${Math.round(h / 24)} days`; };
    const line = (x, meta) => `<li><a href="${esc(safe(x.link))}" ${ext}>${esc(x.title)}</a><span>${meta}</span></li>`;
    return `${withHead ? `<div class="head" style="margin:44px 0 12px"><div class="idx"><i>02.2</i>How the priority picture is changing</div>
        <p style="margin-top:12px">Patterns across the last 30 days of priorities, federal deadlines coming due, and what entered or left the top 10.</p></div>` : ""}
      ${rows.length ? `<div class="panel"><div class="ptitle"><span class="pill">Shifts</span>Last 15 days vs the 15 before</div>${briefRows(rows)}</div>` : ""}
      ${dl.length ? `<div class="panel"><div class="ptitle"><span class="pill">Deadlines</span>CISA patch-by dates for federal agencies<small>coming due and recently passed</small></div>
        <p class="sub" style="margin:0 0 12px">When CISA adds a flaw to its Known Exploited Vulnerabilities list, US federal civilian agencies must fix it by a set date. Other organizations aren't bound by it, but every entry is confirmed exploited, so the date is a useful outside benchmark. A recent past deadline only means the federal date is behind us; it doesn't say whether anyone has patched.</p>
        ${(() => { const card = (o) => `
          <a class="dl ${o.cls2}" href="${esc(safe(o.lead.link))}" ${ext} title="Federal deadline ${esc(fmtDay(o.g.kev.due))}; added to KEV ${esc(fmtDay(o.g.kev.added))}"><b>${esc(o.g.due < 0 ? `Was due ${fmtDay(o.g.kev.due)}` : o.status)}</b><span>${esc(o.g.kev.cve)}</span>${cveName(o.g.kev.cve) ? `<strong class="nm">${esc(cveName(o.g.kev.cve))}</strong>` : ""}<em>${esc(o.prod || o.lead.title)}</em><i>${esc(o.g.due < 0 ? `${o.g.due === -1 ? "1 day" : `${-o.g.due} days`} ago` : fmtDay(o.g.kev.due))}${REM_LABEL[o.g.rem] ? ` · ${esc(REM_LABEL[o.g.rem])}` : ""}</i></a>`;
          const up = dl.filter((o) => o.g.due >= 0).sort((a, b) => a.g.due - b.g.due), past = dl.filter((o) => o.g.due < 0).sort((a, b) => b.g.due - a.g.due);
          return `${up.length ? `<h5 class="dlh">Coming due <span class="sub">next 7 days · ${up.length}</span></h5><div class="dlstrip">${up.map(card).join("")}</div>` : ""}
            ${past.length ? `<h5 class="dlh">Recent past deadlines <span class="sub">last 7 days · ${past.length}</span></h5><div class="dlstrip past">${past.map(card).join("")}</div>` : ""}`; })()}</div>` : ""}
      <div class="mv2">
        <div class="panel"><div class="ptitle"><span class="pill">New</span>Entered in the last 24 hours<small>${fresh.length}</small></div>
          ${fresh.length ? `<ul class="mlist zebra">${fresh.slice(0, 10).map((x) => line(x, `${esc(x.source)} · peaked at #${x.best_rank}${x.live ? " · on the list now" : ""}`)).join("")}</ul>` : `<div class="empty">Nothing new in the last 24 hours.</div>`}</div>
        <div class="panel"><div class="ptitle"><span class="pill">Dropped</span>Left the top 10 in the last 48 hours; anything still open on CISA's KEV list stays under Deadlines<small>${dropped.length}</small></div>
          ${dropped.length ? `<ul class="mlist zebra">${dropped.slice(0, 10).map((x) => line(x, `peaked at #${x.best_rank} · ${lasted(x)}${x.kev ? ` · KEV due ${esc(fmtDay(x.kev.due))}` : ""}`)).join("")}</ul>` : `<div class="empty">Nothing dropped off in the last 48 hours.</div>`}</div>
      </div>`;
  }


  /* ------------------------------------------------------------------ 03 themes */
  function viewThemes() {
    const fs = S.forward_signals || {};
    const maxA = Math.max(1, ...S.themes.map((t) => t.articles));
    const list = (arr, f) => arr.length ? `<ul>${arr.map(f).join("")}</ul>` : `<div class="empty">Nothing this run.</div>`;
    const sig = [
      ["Novelty", "first-time CVEs, actors, products", [...((fs.novelty || {}).cves || []), ...((fs.novelty || {}).actors || []), ...((fs.novelty || {}).products || [])],
        (n) => `<li><b>${esc(/^CVE-/i.test(n.value) ? cveLbl(n.value) : n.value)}</b><span>${esc(n.first_source || "")}</span></li>`],
      ["Convergence", "new pairings", [...new Map((fs.convergence || []).map((c) => [c.pair, c])).values()].slice(0, 8), (c) => `<li><b>${esc(c.pair)}</b><span>${c.first_observation ? "new" : ""}</span></li>`],
      ["Persistence", "weeks in coverage", (fs.persistence || []).slice(0, 8), (p) => `<li><b>${esc(p.value)}</b><span>${p.weeks_observed} wks</span></li>`],
      ["Drift", "actors on new targets", (fs.drift || []).slice(0, 8), (d) => `<li><b>${esc(d.actor)}</b><span>${esc([...(d.new_products || []), ...(d.new_industries || []).map(humanize)].slice(0, 2).join(", "))}</span></li>`],
      ["Velocity", "accelerating coverage", (fs.velocity || []).slice(0, 8), (v) => `<li><b>${esc(v.value || v.label || v.pair || "")}</b><span>${esc(v.ratio || v.count || "")}</span></li>`],
      ["Leading edge", "seen first in primary research", (fs.leading_edge || []).slice(0, 8), (v) => `<li><b>${esc(v.value || v.label || "")}</b><span>${esc(v.first_source || "")}</span></li>`],
    ];
    $("#v-themes").innerHTML = head("02", "Themes", "Detected Themes",
      "Stories from different sources clustered by shared CVEs, actors, products and techniques. Click a theme to see every article in it.") + `
      <div class="wrap"><div class="tcards">${S.themes.map((t) => {
        const f = t.features || {};
        const dd = [["Product", f.affected_products], ["Category", f.threat_categories], ["Industry", f.affected_industries], ["Actor", f.actor_attribution]]
          .filter(([, v]) => v && v.length).slice(0, 3);
        return `<button class="tcard" data-theme="${esc(t.key)}"><div class="tk"><span>${Math.round(t.cohesion * 100)}% cohesion</span><span>${t.stories} stories</span></div>
          <h4>${esc(t.label)}</h4><div class="meter"><i style="width:${Math.round(100 * t.articles / maxA)}%"></i></div><div class="ct">${plural(t.articles, "article")}</div>
          <dl>${dd.map(([k, v]) => `<dt>${k}</dt><dd>${esc(v.slice(0, 3).map(humanize).join(", "))}</dd>`).join("")}</dl></button>`;
      }).join("")}</div>
      <div class="head" style="margin-top:40px"><div class="idx"><i>03.2</i>Forward signals</div><p style="margin-top:12px">What's changing, not just what's loud: first sightings, new pairings, staying power and actors moving to new targets.</p></div>
      <div class="sig">${sig.map(([t, s, arr, f]) => `<div class="panel"><div class="ptitle"><span class="pill">${esc(t)}</span><small>${esc(s)}</small></div>${list(arr, f)}</div>`).join("")}</div></div>`;
    $$(".tcard", $("#v-themes")).forEach((b) => b.onclick = () => { Object.assign(state, { theme: b.dataset.theme, threat: null, industry: null, cohort: null, q: "" }); location.hash = "#/feed"; });
  }

  /* ------------------------------------------------------------------ 04 feed */
  function viewFeed() {
    const chipRow = (type, arr, labelOf) => arr.filter(([, , n]) => n).map(([k, label, n]) => `<button class="chip ${state[type] === k ? "on" : ""}" data-t="${type}" data-k="${esc(k)}">${esc(labelOf ? labelOf(label) : label)} <i>${n}</i></button>`).join("");
    const themeOpts = S.themes.map((t) => [t.key, t.label, t.articles]);
    $("#v-feed").innerHTML = head("03", "Feed", "Signal Feed", `Every kept item from the last ${winLabel()}, newest first. Search, or narrow by threat category, industry, source cohort, theme or known exploitation.`) + `
      <div class="wrap"><label class="search"><span class="sr">Search</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--t3)"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="q" type="search" placeholder="Search titles, summaries, CVEs, actors, sources" value="${esc(state.q)}"><kbd>Ctrl K</kbd></label>
      <div class="filters">
        <div class="fl"><b>Threat</b><div class="chips">${chipRow("threat", S.threat_categories.map((x) => [x.key, x.label, WI().threat_counts[x.key] || 0]))}</div></div>
        <div class="fl"><b>Industry</b><div class="chips">${chipRow("industry", S.industries.map((x) => [x.key, x.label, WI().industry_counts[x.key] || 0]))}</div></div>
        <div class="fl"><b>Cohort</b><div class="chips">${chipRow("cohort", Object.entries(S.cohorts).map(([k, c]) => [k, c.label, winItems().filter((i) => i.cohort === k).length]))}</div></div>
        <div class="fl"><b>Theme</b><div class="chips">${chipRow("theme", themeOpts)}</div></div>
        <div class="fl"><b>Exploited</b><div class="chips"><button class="chip ${state.hot ? "on" : ""}" data-t="hot" data-k="1">Actively exploited or zero-day <i>${winItems().filter(urgent).length}</i></button><button class="chip ${state.kev ? "on" : ""}" data-t="kev" data-k="1">On CISA KEV <i>${winItems().filter((i) => i.kev).length}</i></button></div></div>
      </div><div class="meta" id="feed-count"></div><div id="feed-list"></div></div>`;
    $("#q").oninput = (e) => { state.q = e.target.value; state.limit = 60; renderFeedList(); };
    $$(".chip", $("#v-feed")).forEach((c) => c.onclick = () => { const t = c.dataset.t; state[t] = state[t] === c.dataset.k ? null : c.dataset.k; state.limit = 60; viewFeed(); });
    renderFeedList();
  }
  function filtered() {
    const q = state.q.trim().toLowerCase();
    return winItems().filter((i) => (!state.threat || i.threat.key === state.threat)
      && (!state.industry || i.industries.some((x) => x.key === state.industry))
      && (!state.cohort || i.cohort === state.cohort)
      && (!state.theme || i.themes.includes(state.theme))
      && (!state.kev || i.kev)
      && (!state.hot || urgent(i))
      && (!q || hit([i.title, i.summary, i.source, ...i.cves, ...i.cves.map((c) => cveName(c) || ""), ...i.actors, ...i.products].join(" ").toLowerCase(), q)));
  }
  function renderFeedList() {
    const raw = filtered(), list = eventGroups(raw);
    const active = ["threat", "industry", "cohort", "theme", "kev", "hot"].filter((k) => state[k]);
    $("#feed-count").innerHTML = `<span>${list.length} ${list.length === 1 ? "development" : "developments"} from ${raw.length} of ${winItems().length} articles · last ${winLabel()}</span>${active.length || state.q ? `<button class="btn" id="clr" style="min-height:28px">Clear filters</button>` : ""}`;
    const c = $("#clr"); if (c) c.onclick = () => { resetFeed(); viewFeed(); };
    /* sortable table: one row per development */
    const exploitRank = (i) => i.kev ? 3 : urgent(i) ? 2 : (i.epss || 0) >= 0.1 ? 1 : 0;
    const SORTS = {
      when: (g) => Date.parse(g.lead.published) || 0,
      title: (g) => g.lead.title.toLowerCase(),
      source: (g) => g.lead.source.toLowerCase(),
      threat: (g) => g.lead.threat.label,
      industry: (g) => ((g.lead.industries.find((x) => x.key !== "cross_industry") || {}).label || "~"),
      exploit: (g) => exploitRank(g.lead) * 10 + (g.lead.epss || 0),
      outlets: (g) => new Set([g.lead.source, ...g.others.map((o) => o.source)]).size,
      score: (g) => g.lead.score || 0,
    };
    const sk = state.fsort || "when", sdir = state.fdir || (["title", "source", "threat", "industry"].includes(sk) ? 1 : -1);
    const sorted = list.slice().sort((a, b) => { const x = SORTS[sk](a), y = SORTS[sk](b); return (x < y ? -1 : x > y ? 1 : 0) * sdir || (SORTS.when(b) - SORTS.when(a)); });
    const th = (k, l, n) => `<th class="${n ? "n " : ""}sortable ${sk === k ? "on" : ""}" data-fs="${k}" aria-sort="${sk === k ? (sdir > 0 ? "ascending" : "descending") : "none"}">${l}${sk === k ? (sdir > 0 ? " ↑" : " ↓") : ""}</th>`;
    const exploitCell = (i) => {
      const bits = [];
      if (i.kev) bits.push(`<span class="tag hot" title="On CISA's Known Exploited Vulnerabilities list">KEV${i.kev.due ? ` · due ${esc(fmtTime(i.kev.due + "T12:00:00Z", { month: "short", day: "numeric" }))}` : ""}</span>`);
      else if (urgent(i)) bits.push(`<span class="tag hot">${i.urgency.includes("zero_day") ? "Zero-day" : "Exploited"}</span>`);
      if (i.epss != null) bits.push(`<span class="sub" title="FIRST EPSS: probability of exploitation in the next 30 days">EPSS ${Math.round(i.epss * 100)}%</span>`);
      return bits.length ? `<div class="f-ex">${bits.join("")}</div>` : `<span class="sub">—</span>`;
    };
    const cveCell = (i) => { const c = i.primary_cve || i.cves[0]; return c ? `${cveName(c) ? `<b class="nm">${esc(cveName(c))}</b><br>` : ""}<span class="mono cve">${esc(c)}</span>${i.cves.length > 1 ? `<span class="sub"> +${i.cves.length - 1}</span>` : ""}` : `<span class="sub">—</span>`; };
    const inds = (i) => i.industries.filter((x) => x.key !== "cross_industry").map((x) => esc(x.label)).join(", ") || `<span class="sub">Cross-industry</span>`;
    $("#feed-list").innerHTML = list.length ? `<div class="ftable-wrap"><table class="t ftable"><thead><tr>
        ${th("when", "When")}${th("title", "Development")}${th("source", "Source")}${th("threat", "Threat")}${th("industry", "Industry")}<th>CVE</th>${th("exploit", "Exploitation")}${th("outlets", "Outlets", 1)}${th("score", "Score", 1)}
      </tr></thead><tbody>${sorted.slice(0, state.limit).map(({ lead: i, others }) => `<tr>
        <td class="f-when"><time datetime="${esc(i.published)}">${esc(fmtTime(i.published, { month: "short", day: "numeric" }))}<span class="sub">${esc(fmtTime(i.published, { hour: "numeric", minute: "2-digit" }))}</span></time></td>
        <td class="f-dev"><a href="${esc(safe(i.link))}" ${ext}>${emph ? emph(esc(i.title)) : esc(i.title)}</a>${(() => { const x = excerpt(i); return x ? `<p class="f-ex-t">${esb(x)}</p>` : ""; })()}
          ${others.length ? `<div class="also"><b>Also covered by</b>${others.filter((o, k, arr) => o.source !== i.source && arr.findIndex((z) => z.source === o.source) === k).map((o) => `<a href="${esc(safe(o.link))}" ${ext} title="${esc(o.title)}">${esc(o.source)}</a>`).join("")}</div>` : ""}</td>
        <td class="f-src">${esc(i.source)}</td><td>${esc(i.threat.label)}</td><td>${inds(i)}</td><td>${cveCell(i)}</td><td>${exploitCell(i)}</td>
        <td class="n">${new Set([i.source, ...others.map((o) => o.source)]).size}</td><td class="n">${i.score || "—"}</td></tr>`).join("")}</tbody></table></div>
      ${sorted.length > state.limit ? `<button class="btn more" id="more">Show ${Math.min(60, sorted.length - state.limit)} more</button>` : ""}` : `<div class="empty">No signals match. Try clearing a filter.</div>`;
    $$("[data-fs]", $("#feed-list")).forEach((h) => h.onclick = () => {
      const k = h.dataset.fs;
      if (state.fsort === k || (!state.fsort && k === "when")) state.fdir = -sdir; else { state.fsort = k; state.fdir = null; }
      state.fsort = k; renderFeedList();
    });
    const m = $("#more"); if (m) m.onclick = () => { state.limit += 60; renderFeedList(); };
  }

  /* ------------------------------------------------------------------ 05 market desk */
  function viewMarket() {
    const v = $("#v-market");
    if (!M) { v.innerHTML = head("04", "Market", "Market Desk", "Market data has not been generated yet. It appears after the next pipeline run."); return; }
    const tabs = [["overview", "Overview"], ["segment", "Segment rundown"], ["brief", "Market brief"], ["deals", "Deal tape"], ["earnings", "Earnings & tape"], ["themes", "Theme momentum"], ["risk", "Headline risk"], ["method", "Method"]];
    const k = M.kpis, mk = mKpis();
    const d = (a, b) => `<em class="${cls(a - b)}">${sign(a - b)} vs prior week</em>`;
    v.innerHTML = head("04", "Market", "Market Desk",
      "The security market as a broadcast console: deals, funding, earnings, launches and the stocks behind them, with a segment rundown ready to read on air.",
      `<span>Showing the last ${winLabel()}</span><span>Updated ${esc(fmtTime(M.generated_at, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))} ET</span><span>${mk.stories} stories</span>${M.kpis.window.stories < 40 ? `<span class="note">Early data: read directions, not exact sizes</span>` : ""}`) + `
      <div class="wrap"><div class="tiles" style="margin-bottom:24px">
        ${tile("merge", "M&A deals", mk.deals, state.win === 7 ? `${sign(k.this_week.deals - k.prior_week.deals)} vs prior week` : `last ${winLabel()}`, state.win === 7 ? cls(k.this_week.deals - k.prior_week.deals) : "", "market-deals")}
        ${tile("dollar", "Disclosed M&A", money(mk.deal_value), `${plural(mk.deals, "deal")} · last ${winLabel()}`, "", "market-deals")}
        ${tile("rocket", "Funding rounds", mk.rounds, `${money(mk.raised)} raised`, "", "market-deals")}
        ${tile("chart", "Earnings stories", mk.earnings, `${plural(mk.launches, "launch").replace("launchs", "launches")}`, "", "market-earnings")}
        ${tile("shield", "SEC cyber incidents", mk.incidents, "8-K Item 1.05 disclosures", "", "drawer-incidents")}
      </div>
      <div class="tabs" role="tablist">${tabs.map(([key, l]) => `<button role="tab" data-tab="${key}" class="${state.deskTab === key ? "on" : ""}">${l}</button>`).join("")}</div>
      <div id="desk-body"></div></div>`;
    $$(".tabs button", v).forEach((b) => b.onclick = () => { state.deskTab = b.dataset.tab; viewMarket(); });
    ({ overview: deskOverview, segment: deskSegment, brief: deskBrief, deals: deskDeals, earnings: deskEarnings, themes: deskThemes, risk: deskRisk, method: deskMethod }[state.deskTab])();
  }
  /* Overview: what an analyst checks before building a segment. Tape, the week's numbers, league tables, pipeline. */
  function deskOverview() {
    const B = M.board;
    if (!B) { $("#desk-body").innerHTML = `<div class="empty">The overview appears after the next pipeline run.</div>`; return; }
    const pct = (x) => x == null ? "—" : `<span class="${cls(x)}">${sign(x, 1)}%</span>`;
    const lnk = (href, t) => href ? `<a href="${esc(safe(href))}" ${ext}>${esc(t)}</a>` : esc(t);
    const T = B.tape, L = B.league, P = B.pipeline;
    const top = (M.segment.blocks || []).filter((b) => b.slot !== "KICKER").slice(0, 3);
    const mover = (m) => `<tr><td><b class="nm">${esc(m.ticker)}</b><div class="sub">${esc(m.name)}</div></td><td class="n">${m.close != null ? "$" + m.close : "—"}</td><td class="n">${pct(m.d1)}</td><td class="n">${pct(m.d5)}</td>
      <td>${m.catalyst ? `${lnk(m.catalyst.link, m.catalyst.headline)}<div class="sub">${esc(m.catalyst.type || "")} · ${esc(fmtTime(m.catalyst.date, { month: "short", day: "numeric" }))}</div>` : `<span class="sub">No tracked story this week</span>`}</td></tr>`;
    const tape = T.all && T.all.length ? `
      <div class="ov-tape">
        <div class="ov-basket"><span class="ov-k">Cyber basket</span><b>${pct(T.basket.d5)}</b><span class="sub">5 days · ${T.basket.tickers} security stocks, equal weight</span>
          <div class="ov-mini"><span>1D ${pct(T.basket.d1)}</span><span>1M ${pct(T.basket.m1)}</span><span>1Y ${pct(T.basket.y1)}</span></div></div>
        <table class="t"><thead><tr><th>Benchmark</th><th class="n">1D</th><th class="n">5D</th><th class="n">1M</th><th class="n">1Y</th></tr></thead><tbody>
          ${T.benchmarks.map((b) => `<tr><td><b class="nm">${esc(b.ticker)}</b><span class="sub"> ${esc({ HACK: "ETFMG cyber ETF", CIBR: "First Trust cyber ETF", BUG: "Global X cyber ETF", QQQ: "Nasdaq-100" }[b.ticker] || "")}</span></td><td class="n">${pct(b.d1)}</td><td class="n">${pct(b.d5)}</td><td class="n">${pct(b.m1)}</td><td class="n">${pct(b.y1)}</td></tr>`).join("")}
        </tbody></table>
      </div>
      <div class="ov-two">
        <div><h5>Leading this week</h5><table class="t"><thead><tr><th>Stock</th><th class="n">Close</th><th class="n">1D</th><th class="n">5D</th><th>Catalyst</th></tr></thead><tbody>${T.up.map(mover).join("")}</tbody></table></div>
        <div><h5>Lagging this week</h5><table class="t"><thead><tr><th>Stock</th><th class="n">Close</th><th class="n">1D</th><th class="n">5D</th><th>Catalyst</th></tr></thead><tbody>${T.down.map(mover).join("")}</tbody></table></div>
      </div>` : `<div class="empty">No stock prices in this build. The Sources tab shows the quote feed's status; prices return on the next successful run.</div>`;
    const fmtN = (n, v) => v == null ? "—" : n.money ? money(v) : String(v);
    const numbers = `<table class="t nums"><thead><tr><th>This week</th><th class="n">Now</th><th class="n">Week before</th><th class="n">Change</th><th class="n">Sources</th></tr></thead><tbody>${B.numbers.map((n, k) => {
      const dlt = n.now != null && n.prev != null ? n.now - n.prev : null, cnt = (n.refs_now || []).length + (n.refs_prev || []).length;
      return `<tr data-num="${k}" ${cnt ? 'tabindex="0" role="button"' : ""}><td>${esc(n.label)}</td><td class="n">${fmtN(n, n.now)}</td><td class="n">${fmtN(n, n.prev)}</td><td class="n">${dlt == null ? "—" : `<span class="${cls(dlt)}">${dlt > 0 ? "+" : ""}${n.money ? money(Math.abs(dlt)).replace("$", dlt < 0 ? "−$" : "$") : dlt}</span>`}</td>
        <td class="n">${cnt ? `<button type="button" class="cite" data-num="${k}" aria-label="Show the ${cnt} stories behind ${esc(n.label)}">Sources · ${cnt}</button>` : `<span class="sub">none</span>`}</td></tr>`; }).join("")}</tbody></table>
      <p class="sub" style="margin:10px 0 0">Each figure counts distinct events, not articles: coverage of one deal or round from several outlets counts once. Open Sources to see every event behind a number and where it was reported.</p>`;
    const tbl = (head2, rows) => rows.length ? `<table class="t"><thead><tr>${head2.map((h, i) => `<th class="${i && i < head2.length - 1 && /^(Deals|Value|Raised|Valuation|Rounds|Days)$/.test(h) ? "n" : ""}">${h}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table>` : `<div class="empty">Nothing tracked yet.</div>`;
    $("#desk-body").innerHTML = `
      ${top.length ? `<div class="panel"><div class="ptitle"><span class="pill">Top of show</span>The three stories leading the rundown</div><div class="ov-top">${top.map((b, k) => `
        <div class="ov-card"><span class="rtag">${esc(b.slot)} · ${esc(b.type)}</span>${(b.material || []).map((w) => `<span class="tag mat">${esc(w)}</span>`).join(" ")}<b>${esc(b.headline)}</b>${(b.on_screen || []).slice(0, 2).map((o) => `<span class="ov-num">${esc(o.value)} <i>${esc(o.label)}</i></span>`).join("")}
        ${(b.sources || []).length ? `<span class="ov-src">${esc([...new Set(b.sources.map((x) => srcName(x.source)))].slice(0, 3).join(", "))} <button type="button" class="cite" data-top="${k}">Sources · ${b.sources.length}</button></span>` : ""}</div>`).join("")}</div></div>` : ""}
      ${breakoutHtml()}
      <div class="panel"><div class="ptitle"><span class="pill">Tape</span>Security stocks against the benchmarks<small>daily closes</small></div>${tape}</div>
      <div class="panel"><div class="ptitle"><span class="pill">Numbers</span>The week in deals, funding and listings<small>last ${B.momentum_days} days vs the ${B.momentum_days} before</small></div>${numbers}</div>
      <div class="ov-grid">
        <div class="panel"><div class="ptitle"><span class="pill">Acquirers</span>Most active buyers<small>last ${B.lookback_days} days</small></div>
          ${tbl(["Buyer", "Deals", "Value", "Targets"], L.acquirers.map((a) => `<tr><td><b class="nm">${esc(a.name)}</b></td><td class="n">${a.deals}</td><td class="n">${a.value ? money(a.value) : "—"}</td><td>${esc(a.targets.slice(0, 3).join(", "))}</td></tr>`))}</div>
        <div class="panel"><div class="ptitle"><span class="pill">Rounds</span>Biggest security rounds<small>last ${B.lookback_days} days</small></div>
          ${tbl(["Company", "Raised", "Valuation", "Detail"], L.rounds.map((r) => `<tr><td><b class="nm">${esc(r.name)}</b></td><td class="n">${money(r.amount)}</td><td class="n">${r.valuation ? money(r.valuation) : "—"}</td><td>${lnk(r.link, [r.round, r.investors.length ? "led by " + r.investors.join(", ") : ""].filter(Boolean).join(" · ") || "Story")}</td></tr>`))}</div>
        <div class="panel"><div class="ptitle"><span class="pill">Valuations</span>Highest disclosed valuations<small>last ${B.lookback_days} days</small></div>
          ${tbl(["Company", "Valuation", "Raised", "Story"], L.valuations.map((r) => `<tr><td><b class="nm">${esc(r.name)}</b></td><td class="n">${money(r.valuation)}</td><td class="n">${r.amount ? money(r.amount) : "—"}</td><td>${lnk(r.link, fmtTime(r.date, { month: "short", day: "numeric" }))}</td></tr>`))}</div>
        <div class="panel"><div class="ptitle"><span class="pill">Investors</span>Most active named investors<small>from round coverage</small></div>
          ${L.investors.length ? tbl(["Investor", "Rounds", "Companies"], L.investors.map((i) => `<tr><td><b class="nm">${esc(i.name)}</b></td><td class="n">${i.rounds}</td><td>${esc(i.companies.join(", "))}</td></tr>`))
            : `<div class="empty">Few rounds named their investors in the tracked coverage this period.</div>`}</div>
      </div>
      <div class="ov-grid">
        <div class="panel"><div class="ptitle"><span class="pill">Pending</span>Announced deals not yet reported closed<small>last 120 days</small></div>
          ${tbl(["Deal", "Value", "Days", "Coverage"], P.pending.map((d) => `<tr><td><b class="nm">${esc(d.acquirer)}</b> → <b class="nm">${esc(d.target)}</b></td><td class="n">${d.amount ? money(d.amount) : "—"}</td><td class="n">${d.days}</td><td>${lnk(d.link, d.followups ? `${d.followups} Form 425 ${d.followups === 1 ? "filing" : "filings"}` : "Announcement")}</td></tr>`))}</div>
        <div class="panel"><div class="ptitle"><span class="pill">IPOs</span>Listings filed, priced or pulled<small>last 60 days</small></div>
          ${tbl(["Company", "Status", "Size", "Story"], P.ipos.map((i) => `<tr><td><b class="nm">${esc(i.name)}</b></td><td><span class="tag ${i.status === "pulled" ? "hot" : "cy"}">${esc(i.status[0].toUpperCase() + i.status.slice(1))}</span></td><td class="n">${i.amount ? money(i.amount) : "—"}</td><td>${lnk(i.link, i.headline)}</td></tr>`))}</div>
      </div>`;
    const body = $("#desk-body");
    $$("tr[data-num]", body).forEach((r) => { const go = (e) => { if (e.target.closest("a")) return; const n = B.numbers[+r.dataset.num]; if ((n.refs_now || []).length + (n.refs_prev || []).length) numRefs(n); };
      r.onclick = go; r.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(e); } }; });
    $$("[data-top]", body).forEach((b) => b.onclick = () => { const blk = top[+b.dataset.top];
      drawer(`Sources: ${blk.slot}`, blk.headline, `<div class="refs">${blk.sources.map((r, j) => `<div class="ref"><span class="rn">${j + 1}</span><div><div class="rm"><b>${esc(srcName(r.source))}</b>${r.published ? `<time>${esc(fmtTime(r.published, { month: "short", day: "numeric" }))}</time>` : ""}</div><a href="${esc(safe(r.link))}" ${ext}>${esc(r.title)}</a></div></div>`).join("")}</div>`); });
  }
  const srcName = (x) => String(x || "").replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/+$/, "");
  function numRefs(n) {
    const list = (rs, label) => `<h5 class="dh">${label} <span class="sub">${plural(rs.length, "event")}</span></h5>` + (rs.length ? `<div class="refs">${rs.map((r, j) => `<div class="ref"><span class="rn">${j + 1}</span><div>
      <div class="rm"><b>${esc(r.source || "")}</b>${r.date ? `<time>${esc(fmtTime(r.date, { month: "short", day: "numeric" }))}</time>` : ""}${r.amount ? `<span class="mono">${money(r.amount)}</span>` : ""}${r.valuation ? `<span class="sub">at ${money(r.valuation)}</span>` : ""}${r.status ? `<span class="sub">${esc(r.status)}</span>` : ""}</div>
      <a href="${esc(safe(r.link))}" ${ext}>${esc(r.title)}</a>${r.outlets > 1 ? `<em>Reported by ${r.outlets} outlets; counted once</em>` : ""}</div></div>`).join("")}</div>` : `<div class="empty">None.</div>`);
    const how = { median: "The middle disclosed round size; rounds without a figure are left out.", deal_value: "Sum of deals that disclosed a price; undisclosed deals count in M&A deals but not here.",
      raised: "Sum of rounds that disclosed an amount.", ipos: "Stories reporting a filing, pricing or pulled listing; IPO commentary is excluded." }[n.key];
    drawer(`Sources: ${n.label}`, `${n.money ? money(n.now) : n.now} this week · ${n.money ? money(n.prev) : n.prev} the week before`,
      (how ? `<p class="sub" style="margin:0 0 14px">${esc(how)}</p>` : "") + list(n.refs_now || [], "This week") + `<div style="height:18px"></div>` + list(n.refs_prev || [], "Week before"));
  }
  function deskSegment() {
    const blocks = M.segment.blocks;
    const live = blocks.filter((_, i) => !state.off.has(i));
    const secs = live.reduce((a, b) => a + b.seconds, 0);
    const sel = blocks[state.sel] || blocks[0];
    const tickerTxt = Object.entries(M.quotes || {}).map(([t, q]) => `${t} ${q.close} ${sign(q.d1, 1)}%`).join("   ·   ") ||
      M.deals.slice(0, 6).map((s) => `${s.type_label.toUpperCase()}: ${s.headline}`).join("   ·   ");
    $("#desk-body").innerHTML = blocks.length ? `<div class="desk"><div class="blocks">${blocks.map((b, i) => `
      <section class="block ${state.off.has(i) ? "off" : ""} ${i === state.sel ? "sel" : ""}" data-i="${i}">
        <div class="bhead"><span class="slot">${esc(b.slot)}</span><span class="ty">${esc(b.type)}</span>${(b.material || []).map((w) => `<span class="tag mat">${esc(w)}</span>`).join("")}<span class="secs">${b.seconds}s</span>
          <label onclick="event.stopPropagation()"><input type="checkbox" data-i="${i}" ${state.off.has(i) ? "" : "checked"}> In rundown</label></div>
        <div class="bbody"><div class="chy">${esc(b.headline)}</div><div class="chyline"><b>Chyron</b><span>${esc(b.chyron)}</span></div>
          ${b.on_screen.length ? `<div class="ons">${b.on_screen.map((o) => `<div><b>${esc(o.value)}</b><span>${esc(o.label)}</span></div>`).join("")}</div>` : ""}
          ${b.talking_points.length ? `<ul class="tp">${b.talking_points.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
          ${b.questions.length ? `<div class="qs"><b>ASK</b>${b.questions.map(esc).join(" · ")}</div>` : ""}
          ${b.sources.length ? `<div class="srcs">${b.sources.map((s) => `<a href="${esc(safe(s.link))}" ${ext}>${esc(s.source)} ↗</a>`).join("")}</div>` : ""}
        </div></section>`).join("")}</div>
      <aside class="onair"><div class="panel" style="padding:18px">
        <div class="ptitle"><span class="pill">Preview</span>On air</div>
        <div class="screen"><span class="live">LIVE</span>
          ${M.number ? `<div class="num">${esc(M.number.value)}</div><div class="numl">${esc(M.number.label)}</div>` : ""}
          <div class="l3"><span class="top">${esc(sel.type)} · Cyber market</span><span class="main">${esc(sel.chyron)}</span></div>
          <div class="tick"><span>${esc(tickerTxt)}</span></div></div>
        <div class="runtime"><div><b>${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}</b></div><span>${live.length} of ${blocks.length} blocks · ${esc(M.segment.date)}</span></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn pri" id="copy-run">Copy rundown</button><button class="btn" id="copy-chy">Copy chyrons</button></div>
        ${M.number ? `<p style="margin:16px 0 0;font-size:13.5px;color:var(--t2)"><b style="color:var(--ink)">The number:</b> ${esc(M.number.value)} ${esc(M.number.label)} ${esc(M.number.context)}.</p>` : ""}
      </div></aside></div>` : `<div class="empty">No stories yet to build a segment from.</div>`;
    $$(".block").forEach((el) => el.onclick = () => { state.sel = +el.dataset.i; deskSegment(); });
    $$(".bhead input").forEach((c) => c.onchange = () => { const i = +c.dataset.i; c.checked ? state.off.delete(i) : state.off.add(i); deskSegment(); });
    const rc = $("#copy-run"); if (rc) rc.onclick = () => copy(rundownText());
    const cc = $("#copy-chy"); if (cc) cc.onclick = () => copy(blocks.filter((_, i) => !state.off.has(i)).map((b) => b.chyron).join("\n"));
  }
  function rundownText() {
    const blocks = M.segment.blocks.filter((_, i) => !state.off.has(i));
    const secs = blocks.reduce((a, b) => a + b.seconds, 0);
    let t = `CYBER MARKET DESK — ${M.segment.date} — run time ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}\n`;
    if (M.number) t += `THE NUMBER: ${M.number.value} ${M.number.label} (${M.number.context})\n`;
    blocks.forEach((b) => {
      t += `\n[${b.slot}] ${b.seconds}s · ${b.type}\nCHYRON: ${b.chyron}\n`;
      if (b.on_screen.length) t += `ON SCREEN: ${b.on_screen.map((o) => `${o.label} ${o.value}`).join(" | ")}\n`;
      b.talking_points.forEach((p) => t += `  • ${p}\n`);
      if (b.questions.length) t += `  ASK: ${b.questions.join(" / ")}\n`;
      if (b.sources.length) t += `  SOURCES: ${b.sources.map((s) => `${s.source} ${s.link}`).join(" ; ")}\n`;
    });
    return t;
  }
  /* Breakout themes: accelerating storylines (≥8 stories, at least double the week before) with what's driving them. */
  function breakoutHtml() {
    const BO = (M.board && M.board.breakouts) || [];
    if (!BO.length) return "";
    const item = (r) => `<li><a href="${esc(safe(r.link))}" ${ext}>${emph ? emph(esc(r.title)) : esc(r.title)}</a><span class="sub"> · ${esc(srcName(r.source))}${r.date ? ` · ${esc(fmtTime(r.date, { month: "short", day: "numeric" }))}` : ""}${r.amount ? ` · ${money(r.amount)}` : ""}${r.outlets > 1 ? ` · ${r.outlets} outlets` : ""}</span></li>`;
    return `<div class="panel bo"><div class="ptitle"><span class="pill">Breakout</span>Themes accelerating this week<small>at least double the week before</small></div>
      <div class="bo-grid ${BO.length === 1 ? "one" : ""}">${BO.map((b) => `<div class="bo-card">
        <div class="bo-head"><b>${esc(b.label)}</b><span class="bo-num">${b.this_week} <i>stories this week</i></span><span class="sub">${b.prior_week} the week before · ${b.prior_week ? `${(b.this_week / b.prior_week).toFixed(1)}×` : "new"}${b.money_musd ? ` · ${money(b.money_musd)} in rounds and deals` : ""}</span></div>
        ${b.framing ? `<p class="bo-frame">${esb(b.framing)}</p>` : ""}
        ${b.movers.length ? `<div class="bo-movers"><span class="sub">Moves named in the coverage</span>${b.movers.map((m) => `<a class="tag" href="${esc(safe(m.link))}" ${ext}><b>${esc(m.name)}</b> <span class="up">+${m.pct}%</span></a>`).join("")}</div>` : ""}
        ${b.drivers.map((d) => `<h5>${esc(d.label)} <span class="sub">${plural(d.count, "story", "stories")}</span></h5><ul class="pl">${d.items.slice(0, 3).map(item).join("")}</ul>`).join("")}
      </div>`).join("")}</div></div>`;
  }
  function deskBrief() {
    const rows = M.brief.map((b) => ({ stat: b.stat, sl: b.stat_label, h: b.headline, b: b.body, sw: b.so_what, swl: "ANGLE", refs: b.refs }));
    $("#desk-body").innerHTML = `${breakoutHtml()}<div class="panel"><div class="ptitle"><span class="pill">Market brief</span>The week in the security market<small><button class="btn" id="copy-mb">Copy talking points</button></small></div>${briefRows(rows)}</div>`;
    $("#copy-mb").onclick = () => copy(briefText(rows, `Cyber market brief — ${M.segment.date}`));
  }
  function storyTable(list, cols) {
    return list.length ? `<div class="panel" style="padding:8px 14px"><table class="t"><thead><tr>${cols.map((c) => `<th class="${c.n ? "n" : ""}">${c.h}</th>`).join("")}</tr></thead><tbody>${list.map((s) => `<tr>${cols.map((c) => `<td class="${c.n ? "n" : ""}">${c.f(s)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<div class="empty">Nothing in the window yet.</div>`;
  }
  const storyLink = (s) => `<a href="${esc(safe((s.sources[0] || {}).link || "#"))}" ${ext}>${esc(s.headline)}</a><div class="meta" style="margin-top:4px">${s.sources.slice(0, 3).map((x) => esc(x.source)).join(" · ")}${s.source_count > 1 ? ` · ${s.source_count} outlets` : ""}</div>`;
  const when = (s) => `<span class="mono" style="font-size:12px;color:var(--t3)">${esc(fmtTime(s.first_seen, { month: "short", day: "numeric" }))}</span>`;
  function deskDeals() {
    $("#desk-body").innerHTML = storyTable(M.deals.filter((x) => inWin(x.first_seen)), [
      { h: "Date", f: when }, { h: "Type", f: (s) => `<span class="tag">${esc(s.type_label)}</span>` },
      { h: "Story", f: storyLink },
      { h: "Parties", f: (s) => esc(s.acquirer && s.target ? `${s.acquirer} → ${s.target}` : s.primary || s.companies.slice(0, 2).join(", ")) },
      { h: "Value", n: 1, f: (s) => s.amount_musd ? money(s.amount_musd) : "undisclosed" },
      { h: "Valuation", n: 1, f: (s) => s.valuation_musd ? money(s.valuation_musd) : "—" },
    ]);
  }
  function deskEarnings() {
    const q = M.quotes || {};
    const tape = Object.keys(q).length ? `<div class="panel" style="padding:8px 14px"><div class="ptitle" style="margin:12px 0 4px"><span class="pill">Tape</span>Security stocks<small>daily closes · ${esc(Object.values(q)[0].date)}</small></div>
      <table class="t"><thead><tr><th>Ticker</th><th class="n">Close</th><th class="n">1 day</th><th class="n">5 days</th><th class="n">1 month</th><th class="n">1 year</th></tr></thead><tbody>
      ${Object.entries(q).sort((a, b) => (b[1].m1 ?? -999) - (a[1].m1 ?? -999)).map(([t, x]) => `<tr><td><b style="color:var(--ink)">${esc(t)}</b></td><td class="n">${x.close}</td>${["d1", "d5", "m1", "y1"].map((f) => `<td class="n ${cls(x[f])}">${sign(x[f], 1)}%</td>`).join("")}</tr>`).join("")}</tbody></table></div>`
      : `<div class="panel"><div class="ptitle"><span class="pill">Tape</span>Security stocks</div><p style="margin:0;color:var(--t2)">Prices come from Yahoo Finance (Stooq as backup) on each pipeline run. None were available in this build; the Sources tab shows the error.</p></div>`;
    $("#desk-body").innerHTML = storyTable(M.earnings.filter((x) => inWin(x.first_seen)), [
      { h: "Date", f: when }, { h: "Company", f: (s) => `<b style="color:var(--ink)">${esc(s.primary || "Sector")}</b>${s.tickers.length ? ` <span class="mono" style="color:var(--t3);font-size:12px">${esc(s.tickers.join(" "))}</span>` : ""}` },
      { h: "Story", f: storyLink },
      { h: "Growth", n: 1, f: (s) => s.growth_pct != null ? `+${s.growth_pct}%` : "—" },
      { h: "Guidance", f: (s) => s.guidance ? `<span class="tag ${s.guidance === "raised" ? "cy" : "hot"}">${esc(s.guidance)}</span>` : "—" },
      { h: "Shares", n: 1, f: (s) => s.move_pct != null ? `<span class="${cls(s.move_pct)}">${sign(s.move_pct)}%</span>` : "—" },
    ]) + tape;
  }
  function deskThemes() {
    const mx = Math.max(1, ...M.themes.map((t) => Math.max(t.this_week, t.prior_week)));
    $("#desk-body").innerHTML = `<div class="panel"><div class="ptitle"><span class="pill">Momentum</span>Where the market's attention is moving<small>stories per theme</small></div>
      <div class="legend"><span><i style="background:var(--cy)"></i>This week</span><span><i style="background:var(--L3)"></i>Prior week</span></div>
      ${M.themes.map((t) => `<div class="mom" title="${esc(t.framing || "")}"><div class="nm">${esc(t.label)}${t.money_musd ? `<div class="meta" style="margin:2px 0 0">${money(t.money_musd)} in deals &amp; rounds</div>` : ""}</div>
        <div class="bar2"><i style="width:${Math.max(1, 100 * t.this_week / mx)}%"></i><i class="prev" style="width:${Math.max(1, 100 * t.prior_week / mx)}%"></i></div>
        <div class="dl ${cls(t.delta)}">${sign(t.delta)}</div></div>`).join("")}</div>
      <div class="tcards">${M.themes.slice(0, 6).map((t) => `<div class="tcard" style="cursor:default"><div class="tk"><span>${t.window} stories · ${M.lookback_days}d</span><span class="${cls(t.delta)}">${sign(t.delta)} w/w</span></div><h4>${esc(t.label)}</h4><div class="ct">${esc(t.framing || "")}</div></div>`).join("")}</div>`;
  }
  function deskRisk() {
    $("#desk-body").innerHTML = `<p style="margin:0 0 16px;color:var(--t2);max-width:760px">Public companies named in this week's threat-intelligence stories. When a listed vendor's product is being exploited, customers patch in a hurry, and that becomes a stock story.</p>` +
      (M.headline_risk.length ? `<div class="cgrid">${M.headline_risk.map((r) => `<div class="cbox"><div style="display:flex;justify-content:space-between;align-items:baseline"><h4>${esc(r.name)}</h4><span class="mono" style="color:var(--cy)">${esc(r.ticker)}</span></div>
        <p>${plural(r.stories, "threat story")}${r.urgent ? ` · <span style="color:#FFB3C3">${r.urgent} exploited / zero-day</span>` : ""}${r.quote ? ` · 5d <span class="${cls(r.quote.d5)}">${sign(r.quote.d5, 1)}%</span>` : ""}</p>
        <ul>${r.examples.map((e) => `<li><a href="${esc(safe(e.link))}" ${ext}>${esc(e.title)}</a></li>`).join("")}</ul></div>`).join("")}</div>` : `<div class="empty">No public vendors named in this week's threat stories.</div>`);
  }
  function deskMethod() {
    const ss = M.source_status || [];
    $("#desk-body").innerHTML = `<div class="panel"><div class="ptitle"><span class="pill">Method</span>How the desk is built</div>
      <div style="color:var(--t2);max-width:820px;display:grid;gap:10px;font-size:14.5px">
      <p style="margin:0">Every hour the pipeline reads trade press, Google News queries, SEC 8-K filings for public security companies, daily closes from Yahoo Finance (Stooq as backup), and the CTI feed's own sources, which already carry vendor and deal news that the CTI views filter out.</p>
      <p style="margin:0">Each headline is sorted into M&amp;A, funding, IPO, earnings, layoffs, leadership, stock moves, launches or partnerships by fixed rules. Companies are matched against a watchlist with tickers; deal values, valuations, growth rates, guidance and share moves are pulled from the headline and summary. Stories that describe the same event are merged and kept in a ${M.lookback_days}-day window and a longer ledger, so the trends survive after news feeds roll over.</p>
      <p style="margin:0">Nothing on the desk is generated by a language model. The segment is ranked by deal size, public-company involvement, outlet count and recency; talking points use only extracted facts plus a fixed framing line per theme. Check the linked sources before going on air.</p></div></div>
      ${ss.length ? storyTable(ss.map((x) => ({ ...x })), [{ h: "Source", f: (x) => esc(x.name) }, { h: "Status", f: (x) => `<span class="st ${x.status === "ok" ? "ok" : "bad"}">${esc(x.status)}</span>` }, { h: "Items", n: 1, f: (x) => x.items ?? 0 }])
        : `<div class="panel"><p style="margin:0;color:var(--t2)">Source status appears after the first scheduled run. Inputs this build: ${esc(JSON.stringify(M.inputs || {}))}</p></div>`}`;
  }

  /* ------------------------------------------------------------------ 06 compete bench */
  const LENS_LABEL = { seller: "Seller", customer: "Customer", marketing: "Marketing", partner: "Partner" };
  const CGROUPS = [["all", "All moves"], ["dist", "Distribution"], ["buy", "New way to buy"], ["sell", "New way to sell or deliver"], ["switch", "New reason to switch or act"],
    ["adoption", "Evidence of adoption"], ["product", "Product"], ["corp", "Deals & numbers"]];
  const inGroup = (m, g) => g === "all" ? true : g === "corp" ? ["deal", "numbers", "news"].includes(m.group || "news") : g === "dist" ? ["buy", "sell", "adoption"].includes(m.group) : m.group === g;
  const vName = (n) => ({ Alphabet: "Google", Amazon: "AWS" })[n] || n;
  const QA = [["changed", "What changed"], ["who", "Who can sell or deliver"], ["buy", "How customers buy"], ["next", "Check next"]];
  function moveTags(m) {
    const t = [];
    if (m.group && m.group !== "news" && (M.compete.groups || {})[m.group]) t.push(`<span class="tag">${esc(M.compete.groups[m.group])}</span>`);
    t.push(`<span class="tag cy">${esc(m.play_label)}</span>`);
    if (m.effective_date) t.push(`<span class="tag hot" title="Date given by the source">${esc(m.effective_label || "Effective")} ${esc(fmtDay(m.effective_date))}</span>`);
    if (m.pair) t.push(`<span class="tag pair">${esc(m.pair)}</span>`);
    if (m.first_party) t.push(`<span class="tag fp" title="From the vendor's own release notes, blog, partner program or investor relations">First-party</span>`);
    (m.tags || []).forEach((x) => t.push(`<span class="tag">${esc(x)}</span>`));
    return t.join("");
  }
  function moveCard(m, lens) {
    const a = m.answers;
    return `<div class="mv"><div class="mvh"><time>${esc(fmtTime(m.date, { month: "short", day: "numeric" }))}</time>${moveTags(m)}${m.amount ? `<span class="mono" style="color:var(--ink);font-size:12px">${esc(m.amount)}</span>` : ""}</div>
      <a href="${esc(safe(m.first_party_link || m.link))}" ${ext}>${esc(m.headline)}</a><span class="mono" style="color:var(--t3);font-size:12px"> · ${esc(m.first_party_source || m.source || "")}</span>
      ${a ? `<dl class="qa">${QA.filter(([k]) => !(k === "changed" && (!a[k] || sameText(a[k], m.headline)))).map(([k, l]) => `<div><dt>${l}</dt><dd class="${a[k] ? "" : "ns"}">${a[k] ? esb(a[k]) : "Not stated in the source."}</dd></div>`).join("")}</dl>` : ""}
      ${(m.followups || []).length ? `<div class="fu">${m.followups.map((f) => `<a href="${esc(safe(f.link))}" ${ext}>${esc(f.label)}</a><time>${esc(fmtTime(f.date, { month: "short", day: "numeric" }))}</time>`).join("")}</div>` : ""}
      <p class="take"><b>${LENS_LABEL[lens].toUpperCase()}</b>${esc((m.lens || {})[lens] || (m.lens || {}).seller || "")}</p></div>`;
  }
  /* ------------------------------------------------------------------
     Stack planner: the user's org profile and security stack, a scenario of changes,
     and a projection — quantitative (multi-year cost, one-time migration, payback) and
     qualitative (live market and threat signals on every vendor involved, cited).
     Saved in this browser only; export/import as JSON to share.
     ------------------------------------------------------------------ */
  const PLAN_KEY = "ps-stack-v1";
  const SEG_THEME = { "Endpoint & XDR": "Endpoint", "SIEM & SecOps": "SecOps, SIEM & MDR", "Network & SASE": "Network, SASE & zero trust", "Cloud security": "Cloud security",
    "Identity": "Identity", "Data security": "Data security", "Email & human risk": "Email & human risk", "App & API security": "AppSec & supply chain",
    "AI security": "AI & agent security", "Exposure management": "Exposure & vuln management" };
  const SEG_HOURS = { "Endpoint & XDR": 400, "SIEM & SecOps": 1400, "Network & SASE": 900, "Cloud security": 300, "Identity": 900, "Data security": 500,
    "Email & human risk": 200, "App & API security": 300, "AI security": 200, "Threat intel & services": 100, "Exposure management": 250 };
  /* Effort estimator: segment baseline (a 5,000-employee org with established practices), scaled by
     org size (sub-linear), maturity and regulatory overhead. A planning starting point, not a quote. */
  const SEG_DUAL = { "Email & human risk": 3, "Endpoint & XDR": 2, "Network & SASE": 4, "Identity": 4, "SIEM & SecOps": 6, "Cloud security": 2, "Data security": 3 };
  const MATURITY = { early: ["Early: few runbooks, manual changes, little automation", 1.3, 1], established: ["Established: documented policies, some automation", 1, 0], advanced: ["Advanced: policy as code, strong automation, dedicated platform team", 0.8, 0] };
  const REGULATED = new Set(["Financial services", "Healthcare", "Government & public sector", "Energy & utilities"]);
  function estimate(seg, org) {
    const base = SEG_HOURS[seg] || 300, emp = Math.max(50, num(org.employees, 1000));
    const size = Math.min(3, Math.max(0.4, Math.sqrt(emp / 5000)));
    const [, mat, extraMo] = MATURITY[org.maturity || "established"] || MATURITY.established;
    const reg = REGULATED.has(org.industry) ? 1.15 : 1;
    const hours = Math.round(base * (0.4 + 0.6 * size) * mat * reg / 10) * 10;
    const dual = (SEG_DUAL[seg] || 2) + extraMo;
    return { hours, dual, lo: Math.round(hours * 0.7 / 10) * 10, hi: Math.round(hours * 1.4 / 10) * 10,
      why: `${base} baseline hours × size ${(0.4 + 0.6 * size).toFixed(2)} (${emp.toLocaleString()} employees) × maturity ${mat}${reg > 1 ? ` × regulated ${reg}` : ""}` };
  }
  const team = (org) => { const ppl = Math.max(1, num(org.people, 3)), rate = num(org.rate, 120), alloc = Math.min(100, Math.max(5, num(org.alloc, 50))) / 100;
    return { ppl, rate, alloc, perHour: ppl * rate, perWeek: ppl * 40 * alloc }; };
  const weeksFor = (hours, org) => hours / team(org).perWeek;
  function napkin(P) {
    const t = team(P.org), el = $("#napkin"); if (!el) return;
    el.innerHTML = `<b>${t.ppl} ${t.ppl === 1 ? "person" : "people"} × ${usd(t.rate)}/hr = ${usd(t.perHour)} an hour of team time.</b> At ${Math.round(t.alloc * 100)}% of their time, that's ${Math.round(t.perWeek)} team-hours a week, about ${usd(t.perWeek * t.rate)} a week.`;
  }
  function applyEstimates(P) { (P.changes || []).forEach((c) => { if (c.segment && c.auto !== false) { const e = estimate(c.segment, P.org); c.hours = e.hours; c.dual = e.dual; } }); }
  const INDUSTRIES = ["Financial services", "Healthcare", "Retail & eCommerce", "Manufacturing & industrial", "Government & public sector", "Technology & SaaS", "Energy & utilities", "Education", "Media & communications", "Professional services", "Other"];
  const PLAN_EXAMPLE = () => ({
    example: true, exv: 4,
    org: { name: "Example: regional bank", industry: "Financial services", employees: 6000, people: 3, rate: 120, alloc: 50, horizon: 3, maturity: "established" },
    stack: {
      "Endpoint & XDR": { vendor: "CrowdStrike", product: "Falcon Insight XDR", cost: 540000, renewal: "2027-03-31" },
      "SIEM & SecOps": { vendor: "Cisco", product: "Splunk Enterprise Security", cost: 1200000, renewal: "2027-06-30" },
      "Network & SASE": { vendor: "Zscaler", product: "ZIA + ZPA", cost: 780000, renewal: "2027-09-30" },
      "Identity": { vendor: "Okta", product: "Workforce Identity", cost: 360000, renewal: "2027-01-31" },
      "Email & human risk": { vendor: "Abnormal", product: "Inbound Email Security", cost: 280000, renewal: "2027-04-30" },
      "Cloud security": { vendor: "Wiz", product: "Wiz Cloud", cost: 420000, renewal: "2027-02-28" },
    },
    changes: [
      { segment: "Network & SASE", to: "Cloudflare", product: "Cloudflare One (SWG + ZTNA)", cost: 640000, auto: true, exit: 0, opsSaved: 0 },
    ],
  });
  /* What makes a switch in each segment easy or hard. Plain planning guidance, not live data. */
  const SEG_SWITCH = {
    "Email & human risk": [
      "Know which kind of tool you're moving between: API-based products connect to Microsoft 365 or Google Workspace without touching mail routing; gateways need an MX change and connector rules.",
      "The real risk is detection, not migration: run old and new side by side for 60–90 days and compare what each catches before switching off.",
      "User-reported phish triage and auto-remediation move to the new tool; budget analyst time to retune.",
    ],
    "SIEM & SecOps": ["The hardest switch in the stack: detections, parsers, dashboards and retention all move. Plan on dual running through at least one audit cycle."],
    "Network & SASE": [
      "Agent and policy rollout touches every user; phase by site or group and keep the old tunnels until the new ones are proven.",
      "Translate URL filtering, DLP and private-app access policies first; that's where most of the hours go.",
      "If the current vendor is being acquired, pricing, packaging and roadmap can change at renewal. If you stay, get price protection in writing; if you move, the deal is leverage either way.",
    ],
    "Identity": ["Every app integration (SAML/OIDC), MFA enrollment and lifecycle flow moves; inventory apps first. Expect the long tail to set the timeline."],
    "Endpoint & XDR": ["Agent swap per device; run both agents briefly on a pilot ring and watch for performance and exclusion conflicts."],
  };
  let PLAN = null;
  function planLoad() {
    if (PLAN) return PLAN;
    try { const raw = localStorage.getItem(PLAN_KEY); if (raw) PLAN = JSON.parse(raw); } catch (e) { /* storage unavailable */ }
    if (!PLAN || !PLAN.org || (PLAN.example && PLAN.exv !== 4)) PLAN = PLAN_EXAMPLE();
    if (PLAN.org.people == null) { PLAN.org.people = 3; PLAN.org.alloc = 50; }  // refresh an untouched older example
    PLAN.stack = PLAN.stack || {}; PLAN.changes = PLAN.changes || [];
    return PLAN;
  }
  const planSave = () => { try { localStorage.setItem(PLAN_KEY, JSON.stringify(PLAN)); } catch (e) { /* storage unavailable */ } };
  const usd = (n) => n == null || isNaN(n) ? "—" : Math.abs(n) >= 1e6 ? `${n < 0 ? "−" : ""}$${(Math.abs(n) / 1e6).toFixed(Math.abs(n) >= 1e7 ? 1 : 2).replace(/\.?0+$/, "")}M` : Math.abs(n) >= 1e3 ? `${n < 0 ? "−" : ""}$${Math.round(Math.abs(n) / 1e3)}K` : `${n < 0 ? "−" : ""}$${Math.round(Math.abs(n))}`;
  const num = (x, d = 0) => { const n = parseFloat(String(x).replace(/[^0-9.\-]/g, "")); return isNaN(n) ? d : n; };
  const vendorNames = () => { const C = M && M.compete; const names = (C ? C.bench.map((b) => b.name) : []); return [...new Set([...names, "Other"])]; };
  const vAliases = (v) => ({ Alphabet: ["Google", "Alphabet", "Mandiant", "Wiz"], Amazon: ["Amazon", "AWS"], Cisco: ["Cisco", "Splunk"], "Palo Alto Networks": ["Palo Alto Networks", "CyberArk"], Wiz: ["Wiz"], CyberArk: ["CyberArk"] }[v] || [v]);

  /* Live and baseline signals for one vendor, each with its source. */
  function vendorSignals(v) {
    const out = { flags: [], notes: [], score: 0 };
    if (!v || v === "Other" || !M || !M.compete) return out;
    if (!M.compete.bench.some((x) => x.name === v)) {
      const re = new RegExp(`\\b${v.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "i");
      const hits = winItems().filter((i) => re.test(i.title));
      if (hits.length) out.flags.push({ k: "In the news", t: `${plural(hits.length, "headline")} in the last ${winLabel()} name ${v}: ${hits[0].title}`, s: { t: hits[0].source, u: hits[0].link } });
      out.notes.push({ k: "Not on the Compete bench", t: `No reviewed profile for ${v}. Add it to the bench in market_feeds.yaml to track its moves.` });
      out.level = hits.some((i) => urgent(i)) ? "Medium" : "Low";
      return out;
    }
    const C = M.compete, P = C.profiles && C.profiles.vendors[v], b = C.bench.find((x) => x.name === v);
    const src = (i) => P && P.sources[i] ? { t: P.sources[i].t, u: P.sources[i].u } : null;
    if (P && /Part of|to be acquired/i.test(P.status)) { out.flags.push({ k: "Ownership change", t: P.status, s: src((P.watch[0] || [])[1] ?? 0) }); out.score += 2; }
    (P ? P.weaknesses : []).slice(0, 2).forEach(([t, i]) => { out.notes.push({ k: "Reported weakness", t, s: src(i) }); out.score += 1; });
    (P ? P.strengths : []).slice(0, 1).forEach(([t, i]) => out.notes.push({ k: "Reported strength", t, s: src(i), good: true }));
    if (b && b.risk) {
      const ex = (b.risk_items || [])[0];
      out.flags.push({ k: b.risk_urgent ? "Exploited-product headlines" : "Threat headlines", t: `${plural(b.risk, "threat story")} this week name ${vName(v)} products${b.risk_urgent ? `; ${b.risk_urgent} flagged exploited or zero-day` : ""}.`, s: ex ? { t: ex.title, u: ex.link } : null });
      out.score += b.risk_urgent ? 2 : 1;
      if (b.risk >= 20) out.notes.push({ k: "Context", t: `${vName(v)} ships so widely that it's named in many threat stories every week; weigh the exploited count, not the total.` });
    }
    const al = vAliases(v).map((x) => x.toLowerCase()), today = new Date().toISOString().slice(0, 10);
    const kev = (S.kev_recent || []).filter((k) => al.some((a) => (k.vendor || "").toLowerCase().includes(a) || (k.product || "").toLowerCase().includes(a)) && (k.due || "") >= today);
    if (kev.length) { out.flags.push({ k: "Open CISA KEV deadlines", t: `${plural(kev.length, "flaw")} in ${vName(v)} products with a federal deadline still ahead: ${kev.slice(0, 3).map((k) => cveLbl(k.cve)).join(", ")}.`, s: { t: "CISA KEV catalog", u: "https://www.cisa.gov/known-exploited-vulnerabilities-catalog" } }); out.score += 1; }
    const pend = ((M.board || {}).pipeline || {}).pending || [];
    pend.filter((d) => (vAliases(v).includes(d.acquirer) || vAliases(v).includes(d.target)) && !(vAliases(v).includes(d.target) && out.flags.some((f) => f.k === "Ownership change"))).slice(0, 2).forEach((d) => out.flags.push({ k: vAliases(v).includes(d.target) ? "Being acquired" : "Pending acquisition", t: `${d.acquirer} → ${d.target}${d.amount ? ` (${money(d.amount)})` : ""}, announced ${d.days} days ago, not yet closed.`, s: d.link ? { t: "Deal coverage", u: d.link } : null }));
    if (b && b.quote && b.quote.y1 != null) out.notes.push({ k: "Stock, 1 year", t: `${sign(b.quote.y1, 1)}%`, good: b.quote.y1 > 0 });
    out.level = out.score >= 4 ? "High" : out.score >= 2 ? "Medium" : "Low";
    return out;
  }
  function segMarket(seg) {
    const t = (M && M.themes || []).find((x) => x.label === SEG_THEME[seg]);
    return t ? `${t.window} market stories in ${M.lookback_days} days (${sign(t.delta)} week on week)${t.money_musd ? `, ${money(t.money_musd)} in deals and rounds` : ""}` : null;
  }
  function project(P) {
    const H = Math.max(1, num(P.org.horizon, 3)), rate = num(P.org.rate, 120), tpa = num(P.org.trainPerAdmin, 0);
    const segs = Object.keys(P.stack).filter((k) => P.stack[k] && P.stack[k].vendor);
    const curAnnual = segs.reduce((a, k) => a + num(P.stack[k].cost), 0);
    const rows = P.changes.filter((c) => c.segment).map((c) => {
      const cur = P.stack[c.segment] || {}, ca = num(cur.cost), na = num(c.cost);
      const labor = num(c.hours) * rate, dual = num(c.dual) * ca / 12, train = num(c.admins) * tpa, exit = num(c.exit);
      const one = labor + dual + train + exit, ops = num(c.opsSaved) * rate;
      const curT = ca * H, newT = na * H + one - ops * H, net = curT - newT, monthly = (ca - na + ops) / 12;
      return { c, cur, ca, na, labor, dual, train, exit, one, ops, curT, newT, net, payback: monthly > 0 ? one / monthly : null };
    });
    const changed = new Set(rows.map((r) => r.c.segment));
    const after = {}; segs.forEach((k) => { if (!changed.has(k)) after[k] = { vendor: P.stack[k].vendor, cost: num(P.stack[k].cost) }; });
    rows.forEach((r) => { after[r.c.segment] = { vendor: r.c.to, cost: r.na }; });
    const share = (st) => { const tot = Object.values(st).reduce((a, x) => a + x.cost, 0) || 1, by = {}; Object.values(st).forEach((x) => by[x.vendor] = (by[x.vendor] || 0) + x.cost); const top = Object.entries(by).sort((a, b) => b[1] - a[1])[0] || ["—", 0]; return { vendors: Object.keys(by).length, top: top[0], pct: Math.round(100 * top[1] / tot), total: tot }; };
    const before = share(Object.fromEntries(segs.map((k) => [k, { vendor: P.stack[k].vendor, cost: num(P.stack[k].cost) }])));
    const aft = share(after);
    const newAnnual = Object.values(after).reduce((a, x) => a + x.cost, 0);
    const oneT = rows.reduce((a, r) => a + r.one, 0), opsT = rows.reduce((a, r) => a + r.ops, 0);
    // monthly cumulative curves: one-time cost spread over each change's dual-run (or first) months
    const months = H * 12, cumCur = [], cumNew = []; let a = 0, b = 0;
    for (let m = 1; m <= months; m++) {
      a += curAnnual / 12;
      let mm = (curAnnual - rows.reduce((s, r) => s + r.ca, 0)) / 12;
      rows.forEach((r) => { const span = Math.max(1, num(r.c.dual)); mm += r.na / 12 - r.ops / 12 + (m <= span ? r.one / span : 0); });
      b += mm; cumCur.push(a); cumNew.push(b);
    }
    return { H, rate, rows, curAnnual, newAnnual, oneT, opsT, before, aft, cumCur, cumNew,
      curT: curAnnual * H, newT: cumNew[cumNew.length - 1] || 0, perEmpBefore: curAnnual / Math.max(1, num(P.org.employees, 1)), perEmpAfter: newAnnual / Math.max(1, num(P.org.employees, 1)) };
  }
  function costChart(pr) {
    const W = 760, Hh = 220, pad = 46, n = pr.cumCur.length, mx = Math.max(...pr.cumCur, ...pr.cumNew, 1);
    const x = (i) => pad + (W - pad - 12) * (i / Math.max(1, n - 1)), y = (v) => Hh - 26 - (Hh - 46) * (v / mx);
    const path = (arr) => arr.map((v, i) => `${i ? "L" : "M"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("");
    const ticks = [0, 0.5, 1].map((f) => mx * f);
    const yrs = Array.from({ length: pr.H }, (_, i) => (i + 1) * 12 - 1);
    const be = pr.cumNew.findIndex((v, i) => v <= pr.cumCur[i] && i > 0 && pr.cumNew[i - 1] > pr.cumCur[i - 1]);
    return `<svg viewBox="0 0 ${W} ${Hh}" class="pchart" role="img" aria-label="Cumulative cost, current stack versus scenario">
      ${ticks.map((t) => `<line x1="${pad}" x2="${W - 12}" y1="${y(t)}" y2="${y(t)}" class="gl"/><text x="${pad - 6}" y="${y(t) + 4}" text-anchor="end">${usd(t)}</text>`).join("")}
      ${yrs.map((i) => `<text x="${x(i)}" y="${Hh - 6}" text-anchor="middle">Year ${Math.round((i + 1) / 12)}</text>`).join("")}
      <path d="${path(pr.cumCur)}" class="lc"/><path d="${path(pr.cumNew)}" class="ln"/>
      ${be > 0 ? `<circle cx="${x(be)}" cy="${y(pr.cumNew[be])}" r="4" class="be"/><text x="${x(be) > W * 0.7 ? x(be) - 8 : x(be) + 8}" y="${y(pr.cumNew[be]) - 10}" text-anchor="${x(be) > W * 0.7 ? "end" : "start"}" class="bet">Break-even, month ${be + 1}</text>` : ""}
    </svg><div class="plegend"><span><i class="lc"></i>Current stack</span><span><i class="ln"></i>Scenario</span></div>`;
  }
  function sigList(sg) {
    const it = [...sg.flags, ...sg.notes];
    return it.length ? `<ul class="pl">${it.map((f) => `<li><b>${esc(f.k)}:</b> ${esb(f.t)}${f.s && f.s.u ? ` <a class="cn" href="${esc(safe(f.s.u))}" ${ext} title="${esc(f.s.t)}">src</a>` : ""}</li>`).join("")}</ul>` : `<p class="sub">No signals on file for this vendor.</p>`;
  }
  function planOut() {
    applyEstimates(PLAN); napkin(PLAN);
    const P = PLAN, pr = project(P), today = new Date();
    const qual = pr.rows.map((r) => {
      const from = vendorSignals(r.cur.vendor), to = vendorSignals(r.c.to), prof = (M.compete.profiles || { vendors: {} }).vendors[r.c.to];
      const notes = [];
      if (prof && !prof.portfolio[r.c.segment]) notes.push(`${vName(r.c.to)}'s reported portfolio doesn't list a ${r.c.segment} product. Confirm the capability before committing.`);
      if (r.cur.renewal) { const mo = Math.round((new Date(r.cur.renewal) - today) / 2.6298e9), need = Math.max(Math.ceil(weeksFor(num(r.c.hours), P.org) / 4.33), Math.max(1, num(r.c.dual)));
        const tm = team(P.org);
        notes.push(mo < 0 ? `The ${r.c.segment} contract renewal date has passed; check the current term.` : need > mo ? `Renewal is in ${mo} months but the migration needs about ${need} with ${tm.ppl} ${tm.ppl === 1 ? "person" : "people"} at ${Math.round(tm.alloc * 100)}% of their time. Add people, negotiate a short extension, or start now.` : `Renewal is in ${mo} months; the migration (about ${need} months with ${tm.ppl} ${tm.ppl === 1 ? "person" : "people"} at ${Math.round(tm.alloc * 100)}%) fits before it.`); }
      if (pr.aft.top === r.c.to && pr.aft.pct >= 50) notes.push(`After this scenario ${vName(r.c.to)} holds ${pr.aft.pct}% of the security spend. Concentration lowers integration cost but raises the impact of a single vendor's outage, breach or price rise.`);
      const mk = segMarket(r.c.segment); if (mk) notes.push(`Market activity in ${r.c.segment}: ${mk}.`);
      notes.unshift(...(SEG_SWITCH[r.c.segment] || []));
      return { r, from, to, notes };
    });
    const totNet = pr.curT - pr.newT, payAll = (pr.curAnnual - pr.newAnnual + pr.opsT) > 0 ? pr.oneT / ((pr.curAnnual - pr.newAnnual + pr.opsT) / 12) : null;
    $("#plan-out").innerHTML = `
      <div class="panel"><div class="ptitle"><span class="pill">Projection</span>${esc(P.org.name || "Your organization")}: ${plural(pr.rows.length, "change")} over ${pr.H} years<small>${P.example ? "example figures, replace with your contract numbers" : "your figures"}</small></div>
        <div class="tiles four">
          <div class="ptile"><span>Net over ${pr.H} years</span><b class="${cls(totNet)}">${usd(totNet)}</b><i>${totNet >= 0 ? "saved" : "added"} vs keeping the current stack</i></div>
          <div class="ptile"><span>One-time cost</span><b>${usd(pr.oneT)}</b><i>migration labor, dual running, exit fees</i></div>
          <div class="ptile"><span>Payback</span><b>${payAll == null ? "None" : `${Math.ceil(payAll)} mo`}</b><i>${payAll == null ? "run-rate doesn't fall" : "months of run-rate savings to recover it"}</i></div>
          <div class="ptile"><span>Annual run-rate</span><b>${usd(pr.newAnnual)}</b><i>from ${usd(pr.curAnnual)} · ${usd(pr.perEmpAfter)} per employee, was ${usd(pr.perEmpBefore)}</i></div>
        </div>
        ${costChart(pr)}
        <table class="t pt"><thead><tr><th>Change</th><th class="n">Annual now</th><th class="n">Annual after</th><th class="n">Labor</th><th class="n">Dual running</th><th class="n">Exit fee</th><th class="n">Ops saved / yr</th><th class="n">Net, ${pr.H} yrs</th><th class="n">Payback</th></tr></thead><tbody>
          ${pr.rows.map((r) => `<tr><td><b class="nm">${esc(r.c.segment)}</b><div class="sub">${esc(vName(r.cur.vendor || "—"))} → ${esc(vName(r.c.to))}${r.c.product ? ` (${esc(r.c.product)})` : ""}</div></td><td class="n" data-l="Annual now">${usd(r.ca)}</td><td class="n" data-l="Annual after">${usd(r.na)}</td><td class="n" data-l="Labor">${usd(r.labor)}</td><td class="n" data-l="Dual running">${usd(r.dual)}</td><td class="n" data-l="Exit fee">${usd(r.exit)}</td><td class="n" data-l="Ops saved / yr">${usd(r.ops)}</td><td class="n" data-l="Net"><b class="${cls(r.net)}">${usd(r.net)}</b></td><td class="n" data-l="Payback">${r.payback == null ? "None" : `${Math.ceil(r.payback)} mo`}</td></tr>`).join("")}
        </tbody></table>
        <div class="pshape"><div><span>Vendors</span><b>${pr.before.vendors} → ${pr.aft.vendors}</b></div><div><span>Largest vendor's share of spend</span><b>${esc(vName(pr.before.top))} ${pr.before.pct}% → ${esc(vName(pr.aft.top))} ${pr.aft.pct}%</b></div><div><span>Segments covered</span><b>${Object.keys(P.stack).filter((k) => P.stack[k] && P.stack[k].vendor).length} of ${(M.compete.profiles || { segments: [] }).segments.length || 11}</b></div></div>
        <p class="sub">How it's calculated: labor = migration hours × hourly rate per person (${usd(pr.rate)}/hr); dual running = months running both products × the current annual cost ÷ 12; ops saved = your team's hours saved a year × the hourly rate. Cost per employee divides the annual stack cost by total employees. One-time costs are spread over the dual-running months in the chart. Prices are yours to enter; the planner doesn't assume list prices.</p>
      </div>
      <div class="panel"><div class="ptitle"><span class="pill">Impact</span>What the signals say about each change<small>baseline profiles plus live market and threat evidence</small></div>
        ${qual.length ? qual.map((q) => `<div class="pq">
          <h4>${esc(q.r.c.segment)}: ${esc(vName(q.r.cur.vendor || "—"))} → ${esc(vName(q.r.c.to))}</h4>
          <div class="prof-grid">
            <div class="pcell"><h5>Leaving ${esc(vName(q.r.cur.vendor || "—"))} <span class="lvl">signal risk ${q.from.level || "n/a"}</span></h5>${sigList(q.from)}</div>
            <div class="pcell"><h5>Moving to ${esc(vName(q.r.c.to))} <span class="lvl">signal risk ${q.to.level || "n/a"}</span></h5>${sigList(q.to)}</div>
          </div>
          ${q.notes.length ? `<h5 class="dlh">How hard is this switch</h5><ul class="pl pnotes">${q.notes.map((n) => `<li>${esb(n)}</li>`).join("")}</ul>` : ""}
        </div>`).join("") : `<div class="empty">Add a change to the scenario to see its impact.</div>`}
        <p class="sub" style="margin-top:12px">Signal risk counts ownership changes and pending deals, exploited-product headlines this week, open CISA deadlines and reported weaknesses. It describes news exposure, not product quality.</p>
      </div>`;
  }
  function viewPlanner(v, tabs) {
    const P = planLoad(); applyEstimates(P);
    const segs = (M.compete.profiles || {}).segments || Object.keys(SEG_HOURS), vn = vendorNames();
    const vin = (attrs, cur) => `<input list="pv-list" ${attrs} value="${esc(cur || "")}" placeholder="Vendor">`;
    const opt = (cur, list) => `<option value="">—</option>` + list.map((x) => `<option value="${esc(x)}" ${x === cur ? "selected" : ""}>${esc(vName(x))}</option>`).join("");
    const f = (k, l, type = "text", extra = "", help = "") => `<label class="pf"><span>${l}</span><input data-org="${k}" type="${type}" value="${esc(P.org[k] ?? "")}" ${extra}>${help ? `<em>${help}</em>` : ""}</label>`;
    v.querySelector(".wrap").innerHTML = `${tabs}
      <div class="panel"><div class="ptitle"><span class="pill">Planner</span>Model a change to your security stack<small>saved in this browser only</small></div>
        <p class="sub" style="margin:0 0 12px">Describe your organization and what you run today, then add the changes you're weighing. The projection prices the move and pulls in live signals on every vendor involved: pending deals, exploited-product headlines, open CISA deadlines, cited strengths and weaknesses, and market momentum in the segment. ${P.example ? "<b>An example scenario is loaded.</b> Replace it with your own figures, or clear it." : ""}</p>
        <div class="pbtns"><button class="btn" data-pa="example">Load example</button><button class="btn" data-pa="clear">Start blank</button><button class="btn" data-pa="export">Download JSON</button><label class="btn">Import JSON<input type="file" accept="application/json" data-pa="import" hidden></label><button class="btn" data-pa="copy">Copy summary</button></div>
      </div>
      <div class="panel"><div class="ptitle"><span class="pill">Organization</span>How big the lift is</div>
        <div class="pform">${f("name", "Name")}<label class="pf"><span>Industry</span><select data-org="industry">${INDUSTRIES.map((x) => `<option ${x === P.org.industry ? "selected" : ""}>${esc(x)}</option>`).join("")}</select><em>Regulated industries add 15% effort for change control and audit evidence.</em></label>
          ${f("employees", "Organization size (total employees)", "number", 'min="1"', "Everyone in the company. Sets how much there is to move (users, devices, apps, policies), and the cost per employee.")}
          <label class="pf"><span>Security maturity</span><select data-org="maturity">${Object.entries(MATURITY).map(([k, [l]]) => `<option value="${k}" ${(P.org.maturity || "established") === k ? "selected" : ""}>${esc(l)}</option>`).join("")}</select><em>Early programs take longer to migrate; mature ones with automation move faster.</em></label>
          ${f("horizon", "Years to compare", "number", 'min="1" max="5"', "")}</div>
      </div>
      <div class="panel"><div class="ptitle"><span class="pill">Migration team</span>Who does the work, and what an hour of it costs</div>
        <div class="pform">
          ${f("people", "People on the migration", "number", 'min="1"', "Your staff plus any partner consultants working it.")}
          ${f("rate", "Hourly rate per person ($)", "number", 'min="0"', "Fully loaded: salary and overhead for staff, or the partner's bill rate.")}
          ${f("alloc", "Share of their time (%)", "number", 'min="5" max="100"', "Most teams migrate alongside their day jobs; 50% is typical.")}
        </div>
        <p class="napkin" id="napkin"></p>
      </div>
      <div class="panel"><div class="ptitle"><span class="pill">Current stack</span>What you run today, by segment<small>leave a segment's vendor blank if you don't have one</small></div>
        <div class="sgrid sgh"><span>Segment</span><span>Vendor</span><span>Product</span><span>Annual cost ($)</span><span>Renewal</span><span>Signals now</span></div>
        ${segs.map((sg) => { const r = P.stack[sg] || {}; const sgn = vendorSignals(r.vendor);
          return `<div class="sgrid"><b class="sgl">${esc(sg)}</b><label><i>Vendor</i>${vin(`data-st="${esc(sg)}" data-f="vendor"`, r.vendor)}</label><label><i>Product</i><input data-st="${esc(sg)}" data-f="product" value="${esc(r.product || "")}"></label>
            <label><i>Annual cost ($)</i><input class="nin" type="number" min="0" step="1000" data-st="${esc(sg)}" data-f="cost" value="${esc(r.cost ?? "")}"></label><label><i>Renewal</i><input type="date" data-st="${esc(sg)}" data-f="renewal" value="${esc(r.renewal || "")}"></label>
            <div class="sgs">${r.vendor ? (sgn.flags.length ? sgn.flags.map((x) => `<span class="tag ${/Exploited|KEV/.test(x.k) ? "hot" : ""}" title="${esc(x.t)}">${esc(x.k)}</span>`).join(" ") : `<span class="sub">None flagged</span>`) : ""}</div></div>`; }).join("")}
      </div>
      <div class="panel"><div class="ptitle"><span class="pill">Scenario</span>Changes you're considering<small>one card per segment you'd move</small></div>
        ${P.changes.map((c, i) => { const fld = (k, l, tip) => `<label title="${esc(tip)}"><i>${l}</i><input class="nin" type="number" data-ch="${i}" data-f="${k}" value="${esc(c[k] ?? "")}">${(k === "hours" || k === "dual") && c.segment ? `<span class="est">${c.auto !== false ? "estimated" : `<button class="lnk" data-reest="${i}">your figure · re-estimate</button>`}</span>` : ""}</label>`;
          return `<div class="chg"><div class="chg-top"><label><i>Segment</i><select data-ch="${i}" data-f="segment">${opt(c.segment, segs)}</select></label><label><i>Move to</i>${vin(`data-ch="${i}" data-f="to"`, c.to)}</label><label class="wide"><i>Product</i><input data-ch="${i}" data-f="product" value="${esc(c.product || "")}"></label><button class="btn sm" data-del="${i}" aria-label="Remove this change">Remove</button></div>
            <div class="chg-nums">${fld("cost", "New annual ($)", "Annual cost of the new product")}${fld("hours", "Migration hours", "Total one-time effort across your staff and any partner")}${fld("dual", "Dual-run months", "Months you pay for both products")}${fld("exit", "Exit fee ($)", "Early-termination fees on the current contract")}${fld("opsSaved", "Ops hours saved / yr", "Your team's hours saved a year; negative means extra work")}</div></div>`; }).join("")}
        <button class="btn" data-pa="add" style="margin-top:12px">Add a change</button>
        ${P.changes.some((c) => c.segment) ? `<div class="estbox"><h5 class="dlh">How the effort is estimated</h5><ul class="pl">${P.changes.filter((c) => c.segment).map((c) => { const e = estimate(c.segment, P.org);
          const h = num(c.hours, e.hours), t = team(P.org), wk = weeksFor(h, P.org);
          return `<li><b>${esc(c.segment)}:</b> ${h.toLocaleString()} hours${c.auto !== false ? ` (estimated; likely ${e.lo.toLocaleString()}–${e.hi.toLocaleString()})` : " (your figure)"}.
            <div class="napkin-line">${h.toLocaleString()} h ÷ ${Math.round(t.perWeek)} team-hours a week ≈ <b>${Math.ceil(wk)} weeks</b> · ${h.toLocaleString()} h × ${usd(t.rate)} = <b>${usd(h * t.rate)}</b> in labor · plus ${num(c.dual, e.dual)} months paying for both products</div>
            <span class="sub">Estimate: ${esc(e.why)}.</span></li>`; }).join("")}</ul>
          <p class="sub">Baselines assume a 5,000-employee organization with established practices; effort grows more slowly than headcount. Regulated industries add 15% for change control and audit evidence. Type your own figure in any cell to override; "re-estimate" puts the estimate back.</p></div>` : ""}
        <p class="sub"><b>Migration hours:</b> total one-time effort to deploy, translate policies and cut over, across your staff and any partner. <b>Dual-run months:</b> how long you pay for both products. <b>Ops hours saved:</b> your security team's time each year after the move (negative means extra work). Hours are priced at the team's hourly rate per person.</p>

      </div>
      <datalist id="pv-list">${vn.filter((x) => x !== "Other").map((x) => `<option value="${esc(x)}">`).join("")}</datalist>
      <div id="plan-out"></div>`;
    const W = v.querySelector(".wrap");
    const touch = () => { PLAN.example = false; planSave(); planOut(); };
    $$("[data-org]", W).forEach((el) => { el.oninput = () => { const k = el.dataset.org; PLAN.org[k] = el.type === "number" ? num(el.value) : el.value; touch(); };
      el.onchange = () => { el.oninput(); if (["employees", "industry", "maturity", "people", "rate", "alloc"].includes(el.dataset.org)) { const y = scrollY; viewCompete(); scrollTo(0, y); } }; });
    $$("[data-st]", W).forEach((el) => { el.oninput = () => { const sg = el.dataset.st; PLAN.stack[sg] = PLAN.stack[sg] || {}; PLAN.stack[sg][el.dataset.f] = el.type === "number" ? num(el.value) : el.value.trim(); touch(); };
      if (el.dataset.f === "vendor") el.onchange = () => { el.oninput(); viewCompete(); }; });
    $$("[data-reest]", W).forEach((el) => el.onclick = () => { PLAN.changes[+el.dataset.reest].auto = true; touch(); viewCompete(); });
    $$("[data-ch]", W).forEach((el) => el.onchange = el.oninput = (ev) => { const c = PLAN.changes[+el.dataset.ch]; c[el.dataset.f] = el.type === "number" ? num(el.value) : el.value.trim();
      if (el.dataset.f === "hours" || el.dataset.f === "dual") { c.auto = false; if (ev && ev.type === "change") { touch(); const y = scrollY; viewCompete(); scrollTo(0, y); return; } }
      if (el.dataset.f === "to" && ev && ev.type === "change") { touch(); viewCompete(); return; }
      if (el.dataset.f === "segment" && el.tagName === "SELECT") { c.auto = true; const cur = PLAN.stack[c.segment]; if (cur && cur.cost != null && !c.cost) c.cost = cur.cost; touch(); viewCompete(); return; } touch(); });
    $$("[data-del]", W).forEach((el) => el.onclick = () => { PLAN.changes.splice(+el.dataset.del, 1); touch(); viewCompete(); });
    $$("[data-pa]", W).forEach((el) => {
      const a = el.dataset.pa;
      if (a === "import") { el.onchange = () => { const fl = el.files[0]; if (!fl) return; fl.text().then((t) => { try { const j = JSON.parse(t); if (j && j.org) { PLAN = j; PLAN.example = false; planSave(); viewCompete(); } } catch (e) { el.closest(".panel").insertAdjacentHTML("beforeend", `<p class="sub">That file isn't a planner export.</p>`); } }); }; return; }
      el.onclick = () => {
        if (a === "example") { PLAN = PLAN_EXAMPLE(); planSave(); viewCompete(); }
        else if (a === "clear") { PLAN = { example: false, org: { name: "", industry: "Other", employees: 1000, people: 2, rate: 120, alloc: 50, horizon: 3, maturity: "established" }, stack: {}, changes: [] }; planSave(); viewCompete(); }
        else if (a === "add") { PLAN.changes.push({ segment: "", to: "", product: "", cost: 0, auto: true, exit: 0, opsSaved: 0 }); touch(); viewCompete(); }
        else if (a === "export") { const blob = new Blob([JSON.stringify(PLAN, null, 2)], { type: "application/json" }); const u = URL.createObjectURL(blob); const ln = document.createElement("a"); ln.href = u; ln.download = `stack-plan-${(PLAN.org.name || "org").toLowerCase().replace(/[^a-z0-9]+/g, "-")}.json`; ln.click(); setTimeout(() => URL.revokeObjectURL(u), 1000); }
        else if (a === "copy") { const pr = project(PLAN);
          copy(`STACK PLAN — ${PLAN.org.name || "Organization"} (${PLAN.org.industry}, ${PLAN.org.employees} employees)\nHorizon ${pr.H} years · net ${usd(pr.curT - pr.newT)} · one-time ${usd(pr.oneT)} · run-rate ${usd(pr.curAnnual)} → ${usd(pr.newAnnual)}\n\n` +
            pr.rows.map((r) => { const fs = vendorSignals(r.cur.vendor), ts = vendorSignals(r.c.to); return `${r.c.segment}: ${vName(r.cur.vendor || "—")} → ${vName(r.c.to)} · net ${usd(r.net)} · payback ${r.payback == null ? "none" : Math.ceil(r.payback) + " months"}\n  Leaving: ${[...fs.flags, ...fs.notes].map((x) => `${x.k}: ${x.t}`).join(" | ") || "no signals"}\n  Moving to: ${[...ts.flags, ...ts.notes].map((x) => `${x.k}: ${x.t}`).join(" | ") || "no signals"}`; }).join("\n\n") + `\n\nGenerated by PHANTOMSignal${S.version ? " v" + S.version : ""} on ${new Date().toLocaleDateString()}.`); }
      };
    });
    planOut();
  }
  function viewCompete() {
    const v = $("#v-compete");
    const C = M && M.compete;
    if (!C || !C.bench.length) { v.innerHTML = head("05", "Compete", "Compete Bench", "Competitor data appears after the next pipeline run."); return; }
    const lens = state.lens || "seller", cg = state.cg || "all";
    const allMoves = C.moves.filter((m) => inWin(m.date));
    const moves = allMoves.filter((m) => inGroup(m, cg));
    const mc = {}; moves.forEach((m) => mc[m.vendor] = (mc[m.vendor] || 0) + 1);
    const bench = C.bench.map((b) => ({ ...b, moves: mc[b.name] || 0 }));
    const vend = bench.find((b) => b.name === state.vendor) || bench.slice().sort((a, b) => b.moves - a.moves)[0];
    const active = bench.filter((b) => b.moves).length;
    const dist = allMoves.filter((m) => inGroup(m, "dist")).length;
    const upcoming = (C.upcoming || []);
    const cats = (C.catalysts || []).filter((c) => inWin(c.date));
    const lensBar = `<div class="chips lens" role="tablist" aria-label="Lens">${Object.entries(LENS_LABEL).map(([k, l]) => `<button class="chip ${lens === k ? "on" : ""}" data-lens="${k}">${l} lens</button>`).join("")}</div>`;
    const gBar = `<div class="chips" aria-label="Signal type">${CGROUPS.map(([k, l]) => { const n = allMoves.filter((m) => inGroup(m, k)).length; return `<button class="chip ${cg === k ? "on" : ""}" data-cg="${k}" ${n || k === "all" ? "" : "disabled"}>${l} <span class="n">${n}</span></button>`; }).join("")}</div>`;
    const mx = Math.max(1, ...C.matrix.rows.flatMap((r) => Object.values(r.cells)));
    const intake = C.intake || {};
    const ctab = state.ctab || "bench";
    const ctabs = `<div class="tabs ctabs" role="tablist" aria-label="Compete views">${[["bench", "Bench"], ["planner", "Stack planner"]].map(([k, l]) => `<button class="tab ${ctab === k ? "on" : ""}" role="tab" aria-selected="${ctab === k}" data-ctab="${k}">${l}</button>`).join("")}</div>`;
    v.innerHTML = head("05", "Compete", "Compete Bench",
      `${C.bench.length} competitors tracked through their own release notes, partner programs, marketplaces, filings and investor relations, plus news coverage. Each move answers what changed, who can sell or deliver it, how customers buy it, and what to check next. Switch the lens to read it as a seller, customer, marketer or partner.`,
      `<span>Showing the last ${winLabel()}</span><span>${plural(allMoves.length, "competitor move")}</span>${intake.first_party_sources ? `<span>${intake.first_party_sources} first-party sources</span>` : ""}`) + `
      <div class="wrap">
        ${ctabs}
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:12px">${lensBar}<button class="btn" id="copy-bc">Copy ${esc(vName(vend.name))} battlecard</button></div>
        <div style="margin-bottom:20px">${gBar}</div>
        <div class="tiles" style="margin-bottom:24px">
          ${tile("users", "Active competitors", `${active}/${bench.length}`, `made a move · last ${winLabel()}`, "", "compete-bench")}
          ${tile("target", "Moves logged", moves.length, cg === "all" ? `last ${winLabel()}` : `${CGROUPS.find((x) => x[0] === cg)[1].toLowerCase()} · last ${winLabel()}`, "", "compete-moves")}
          ${tile("rocket", "Distribution moves", dist, "new ways to buy, sell or deliver, and adoption", "", "compete-dist")}
          ${tile("clock", "Dated changes ahead", upcoming.length, upcoming[0] ? `next: ${fmtDay(upcoming[0].effective_date)} · ${vName(upcoming[0].vendor)}` : "none announced", upcoming.length ? "down" : "", "compete-upcoming")}
        </div>
        ${upcoming.length ? `<div class="panel" id="upcoming"><div class="ptitle"><span class="pill">Dated changes</span>Rollouts, deadlines and end dates the sources give<small>${LENS_LABEL[lens]} lens</small></div>
          <div class="zebra">${upcoming.map((m) => `<div class="lrow"><time>${esc(fmtDay(m.effective_date))}</time><div class="lst"><b style="color:var(--ink);font-size:13.5px">${esc(vName(m.vendor))}</b><span class="best">${esc(m.effective_label || m.play_label)}</span></div>
            <div><a href="${esc(safe(m.first_party_link || m.link))}" ${ext}>${esc(m.headline)}</a><div class="lm"><span>${esc((m.answers || {}).next || "")}</span></div><div class="lm"><span><b class="swl">${LENS_LABEL[lens].toUpperCase()}</b> ${esc((m.lens || {})[lens] || "")}</span></div></div></div>`).join("")}</div></div>` : ""}
        ${C.shifts.length ? `<div class="panel"><div class="ptitle"><span class="pill">Market shifts</span>How the field is moving<small>${LENS_LABEL[lens]} lens · last 30 days</small></div>
          ${briefRows(C.shifts.map((x) => ({ stat: x.stat, sl: x.stat_label, h: x.headline, b: x.body, sw: x.lens[lens] || x.lens.seller, swl: LENS_LABEL[lens].toUpperCase() })))}</div>` : ""}
        ${cats.length ? `<div class="panel"><div class="ptitle"><span class="pill">Catalysts</span>Changes several bench vendors are backing at once<small>${LENS_LABEL[lens]} lens</small></div>
          ${briefRows(cats.map((c) => ({ stat: String(c.vendors.length), sl: `bench vendors: ${c.vendors_display.join(", ")}`, h: c.title, b: `${c.answers.changed && !sameText(c.answers.changed, c.title) ? c.answers.changed + " " : ""}Check next: ${c.answers.next}`, sw: c.lens[lens] || c.lens.seller, swl: LENS_LABEL[lens].toUpperCase() })))}</div>` : ""}
        ${scoreboard(bench, allMoves)}
        <div class="panel"><div class="ptitle"><span class="pill">Bench</span>Competitors<small>click a vendor for its moves</small></div>
          <div class="bench">${bench.map((b) => `<button class="vcard ${b.name === vend.name ? "sel" : ""} ${b.home ? "home" : ""}" data-v="${esc(b.name)}">
            <div class="vh"><b>${esc(vName(b.name))}</b>${b.ticker ? `<span class="mono">${esc(b.ticker)}${b.quote && b.quote.d5 != null ? ` <i class="${cls(b.quote.d5)}">${sign(b.quote.d5, 1)}%</i>` : ""}</span>` : ""}</div>
            <div class="vs"><div><b>${b.moves}</b><span>moves</span></div><div><b>${allMoves.filter((m) => m.vendor === b.name && inGroup(m, "dist")).length}</b><span>distribution</span></div><div><b class="${b.risk_urgent ? "down" : ""}">${b.risk}</b><span>threat news</span></div></div>
            <div class="vt">${esc(b.themes.slice(0, 2).join(" · ") || (b.moves ? "" : "No moves logged this window"))}</div></button>`).join("")}</div></div>
        ${profilePanel(vend, bench)}
        <div class="panel" id="vendor-panel"><div class="ptitle"><span class="pill">${esc(vName(vend.name))}</span>Moves, newest first<small>${LENS_LABEL[lens]} lens</small></div>
          ${moves.some((m) => m.vendor === vend.name) ? `<div class="zebra">${moves.filter((m) => m.vendor === vend.name).map((m) => moveCard(m, lens)).join("")}</div>`
            : `<div class="empty">No ${esc(vName(vend.name))} moves${cg === "all" ? "" : " of this type"} in the window. It published ${plural(vend.research, "research post")}${vend.risk ? ` and was named in ${plural(vend.risk, "threat story")}` : ""}.</div>`}
        </div>
        ${headToHead(bench, allMoves)}
        <div class="panel"><div class="ptitle"><span class="pill">Matrix</span>Where competitors are showing up<small>stories per segment, last ${M.lookback_days} days</small></div>
          <table class="t heat"><thead><tr><th>Vendor</th>${C.matrix.themes.map((t) => `<th class="n">${esc(t.label)}</th>`).join("")}</tr></thead><tbody>
          ${C.matrix.rows.map((r) => `<tr class="${r.home ? "home" : ""}"><td><b style="color:var(--ink)">${esc(vName(r.name))}</b></td>${C.matrix.themes.map((t) => { const n = r.cells[t.key] || 0; return `<td class="n"><span class="cell" style="background:rgba(95,208,255,${n ? 0.12 + 0.6 * n / mx : 0})">${n || "·"}</span></td>`; }).join("")}</tr>`).join("")}</tbody></table></div>
        <div class="panel" id="all-moves"><div class="ptitle"><span class="pill">Feed</span>All competitor moves<small>newest first</small></div>
          <div class="zebra">${moves.slice(0, 80).map((m) => `<div class="lrow"><time>${esc(fmtTime(m.date, { month: "short", day: "numeric" }))}</time><div class="lst"><b style="color:var(--ink);font-size:13.5px">${esc(vName(m.vendor))}</b><span class="best">${esc(m.play_label)}</span></div>
            <div><a href="${esc(safe(m.first_party_link || m.link))}" ${ext}>${esc(m.headline)}</a>${m.effective_date || m.pair || m.first_party ? `<div class="mvh" style="margin:6px 0 0">${m.effective_date ? `<span class="tag hot">${esc(m.effective_label || "Effective")} ${esc(fmtDay(m.effective_date))}</span>` : ""}${m.pair ? `<span class="tag pair">${esc(m.pair)}</span>` : ""}${m.first_party ? `<span class="tag fp">First-party</span>` : ""}</div>` : ""}
            <div class="lm"><span>${esc((m.answers || {}).next ? `Check next: ${m.answers.next}` : ((m.lens || {})[lens] || ""))}</span></div></div></div>`).join("") || `<div class="empty">No moves of this type in the window.</div>`}</div></div>
      </div>`;
    $$("[data-ctab]", v).forEach((b) => b.onclick = () => { state.ctab = b.dataset.ctab; viewCompete(); });
    if (ctab === "planner") { viewPlanner(v, ctabs); $$("[data-ctab]", v).forEach((b) => b.onclick = () => { state.ctab = b.dataset.ctab; viewCompete(); }); return; }
    $$("[data-lens]", v).forEach((b) => b.onclick = () => { state.lens = b.dataset.lens; viewCompete(); });
    $$("[data-cg]", v).forEach((b) => b.onclick = () => { state.cg = b.dataset.cg; viewCompete(); });
    $$(".vcard", v).forEach((b) => b.onclick = () => { state.vendor = b.dataset.v; viewCompete(); });
    $$("[data-sb]", v).forEach((r) => r.onclick = () => { state.vendor = r.dataset.sb; viewCompete(); setTimeout(() => $("#vendor-panel").scrollIntoView({ block: "start" }), 0); });
    $$("[data-sort]", v).forEach((h) => h.onclick = () => { state.sbSort = state.sbSort === h.dataset.sort ? h.dataset.sort + "-asc" : h.dataset.sort; viewCompete(); });
    $$("select[data-h2h]", v).forEach((sel) => sel.onchange = () => { const h = state.h2h || []; h[+sel.dataset.h2h] = sel.value; state.h2h = h; viewCompete(); setTimeout(() => $("#h2h").scrollIntoView({ block: "start" }), 0); });
    $("#copy-bc").onclick = () => copy(battlecard(vend, { ...C, moves }, lens));
    $$("[data-vjump]", v).forEach((b) => b.onclick = () => { state.vendor = b.dataset.vjump; viewCompete(); setTimeout(() => $("#profile").scrollIntoView({ block: "start" }), 0); });
  }
  /* Company profile: reviewed baseline (position, portfolio, strengths, weaknesses, watch; every line cited)
     plus live evidence from this window (emerging themes, new capabilities, momentum, pressure). */
  const PROF = () => (M && M.compete && M.compete.profiles) || null;
  const STRONG_PLAYS = new Set(["numbers_up", "marketplace_sales", "authorization", "tuck_in", "expand", "adoption", "partner_program", "marketplace"]);
  const PRESSURE_PLAYS = new Set(["numbers_down", "restructuring", "eol", "breaking"]);
  function liveEvidence(name) {
    const all = (M.compete.moves || []).filter((m) => m.vendor === name), days = Math.max(1, state.win), now = Date.now();
    const cur = all.filter((m) => now - Date.parse(m.date) <= days * 864e5), prev = all.filter((m) => { const a = now - Date.parse(m.date); return a > days * 864e5 && a <= 2 * days * 864e5; });
    const cnt = (l) => l.reduce((o, m) => { if (m.theme) o[m.theme] = (o[m.theme] || 0) + 1; return o; }, {});
    const c = cnt(cur), pv = cnt(prev);
    const trends = Object.entries(c).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([t, n]) => ({ t, n, p: pv[t] || 0 }));
    const caps = cur.filter((m) => m.group === "product").slice(0, 5);
    const up = cur.filter((m) => STRONG_PLAYS.has(m.play)).slice(0, 4);
    const down = cur.filter((m) => PRESSURE_PLAYS.has(m.play)).slice(0, 4);
    return { trends, caps, up, down, n: cur.length };
  }
  function profilePanel(vend, bench) {
    const P = PROF(), pr = P && P.vendors[vend.name];
    if (!pr) return "";
    const src = pr.sources || [];
    const cite = (i) => src[i] ? `<a class="cn" href="${esc(safe(src[i].u))}" ${ext} title="${esc(src[i].t)}">${i + 1}</a>` : "";
    const lines = (arr, empty) => arr && arr.length ? `<ul class="pl">${arr.map(([t, i]) => `<li>${esb(t)} ${cite(i)}</li>`).join("")}</ul>` : `<p class="sub">${empty}</p>`;
    const L = liveEvidence(vend.name);
    const mvLink = (m) => `<li><a href="${esc(safe(m.first_party_link || m.link))}" ${ext}>${esc(m.headline)}</a><span class="sub"> · ${esc(m.play_label)} · ${esc(fmtTime(m.date, { month: "short", day: "numeric" }))}</span></li>`;
    const risk = (vend.risk_items || []).slice(0, 4);
    const q = vend.quote;
    return `<div class="panel prof" id="profile"><div class="ptitle"><span class="pill">Profile</span>${esc(vName(vend.name))}<small>baseline reviewed ${esc(fmtDay(P.reviewed))} · live evidence: last ${winLabel()}</small></div>
      <div class="prof-head"><span class="tag">${esc(pr.status)}</span>${q && q.d5 != null ? `<span class="sub">Stock 5D <b class="${cls(q.d5)}">${sign(q.d5, 1)}%</b>${q.y1 != null ? ` · 1Y <b class="${cls(q.y1)}">${sign(q.y1, 1)}%</b>` : ""}</span>` : ""}${pr.parent ? `<button class="btn sm" data-vjump="${esc(pr.parent)}">Open ${esc(vName(pr.parent))}</button>` : ""}</div>
      <p class="prof-pos">${esb(pr.position)}</p>
      <div class="prof-grid">
        <div class="pcell"><h5>Portfolio</h5><table class="t pf"><tbody>${P.segments.map((sg) => `<tr><td>${esc(sg)}</td><td>${pr.portfolio[sg] ? esb(pr.portfolio[sg]) : `<span class="sub">Not in portfolio</span>`}</td></tr>`).join("")}</tbody></table></div>
        <div class="pcell"><h5>Strengths</h5>${lines(pr.strengths, "None stated in the reviewed sources.")}<h5>Weaknesses</h5>${lines(pr.weaknesses, "None stated in the reviewed sources.")}<h5>Watch</h5>${lines(pr.watch, "Nothing flagged.")}</div>
      </div>
      <h5 class="prof-live">Live evidence · last ${winLabel()} · ${plural(L.n, "move")}</h5>
      <div class="prof-grid four">
        <div class="pcell"><h5>Emerging themes</h5>${L.trends.length ? `<ul class="pl">${L.trends.map((x) => `<li><b>${esc(x.t)}</b> <span class="sub">${plural(x.n, "move")}${x.p ? `, ${x.p} the window before` : ", new this window"}</span></li>`).join("")}</ul>` : `<p class="sub">No themed moves this window.</p>`}</div>
        <div class="pcell"><h5>New capabilities</h5>${L.caps.length ? `<ul class="pl">${L.caps.map(mvLink).join("")}</ul>` : `<p class="sub">No launches, GA or previews this window.</p>`}</div>
        <div class="pcell"><h5>Momentum</h5>${L.up.length ? `<ul class="pl">${L.up.map(mvLink).join("")}</ul>` : `<p class="sub">No results, wins or distribution gains this window.</p>`}</div>
        <div class="pcell"><h5>Pressure</h5>${L.down.length || risk.length ? `<ul class="pl">${L.down.map(mvLink).join("")}${risk.map((r) => `<li><a href="${esc(safe(r.link))}" ${ext}>${esc(r.title)}</a><span class="sub"> · ${r.urgent ? "exploited or zero-day" : "threat news"} · ${esc(r.source || "")}</span></li>`).join("")}</ul>` : `<p class="sub">No restructuring, retirements or product threat headlines this window.</p>`}</div>
      </div>
      <details class="prof-src"><summary>Sources for the baseline · ${src.length}</summary><ol>${src.map((x) => `<li><a href="${esc(safe(x.u))}" ${ext}>${esc(x.t)}</a></li>`).join("")}</ol></details>
    </div>`;
  }
  /* scoreboard: every bench vendor on one line, sortable */
  function vstats(b, allMoves) {
    const mv = allMoves.filter((m) => m.vendor === b.name);
    const g = (k) => mv.filter((m) => inGroup(m, k)).length;
    const plays = {}; mv.forEach((m) => plays[m.play_label] = (plays[m.play_label] || 0) + 1);
    return { name: b.name, ticker: b.ticker, home: b.home, moves: mv.length, wk: (b.moves_7d || 0) - (b.moves_prev_7d || 0), wkNow: b.moves_7d || 0,
      dist: g("dist"), product: mv.filter((m) => m.group === "product").length, voice: b.voice_pct || 0, research: b.research || 0,
      risk: b.risk || 0, urgent: b.risk_urgent || 0, d5: b.quote && b.quote.d5 != null ? b.quote.d5 : null, themes: b.themes || [],
      plays: Object.entries(plays).sort((a, c) => c[1] - a[1]).slice(0, 3), latest: mv[0] };
  }
  const sameText = (x, y) => { const n = (t) => String(t || "").toLowerCase().replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim(); return n(x) === n(y) || n(x).startsWith(n(y)) && n(x).length - n(y).length < 12; };
  function scoreboard(bench, allMoves) {
    const rows = bench.map((b) => vstats(b, allMoves));
    const srt = state.sbSort || "moves", key = srt.replace("-asc", ""), asc = srt.endsWith("-asc");
    rows.sort((a, b) => ((a[key] ?? -1e9) - (b[key] ?? -1e9)) * (asc ? 1 : -1) || a.name.localeCompare(b.name));
    const cols = [["moves", "Moves"], ["wk", "7D change"], ["product", "Product"], ["dist", "Distribution"], ["voice", "Research share"], ["risk", "Threat news"], ["d5", "Stock 5D"]];
    const th = (k, l) => `<th class="n sortable ${key === k ? "on" : ""}" data-sort="${k}">${l}${key === k ? (asc ? " ↑" : " ↓") : ""}</th>`;
    return `<div class="panel" id="scoreboard"><div class="ptitle"><span class="pill">Scoreboard</span>Every competitor on one line<small>sort by any column · click a row for its moves</small></div>
      <table class="t sb"><thead><tr><th>Vendor</th>${cols.map(([k, l]) => th(k, l)).join("")}<th>Busiest plays</th></tr></thead><tbody>
      ${rows.map((r) => `<tr class="${r.home ? "home" : ""}" data-sb="${esc(r.name)}" tabindex="0"><td><b class="nm">${esc(vName(r.name))}</b>${r.ticker ? `<span class="sub"> ${esc(r.ticker)}</span>` : ""}</td>
        <td class="n">${r.moves}</td><td class="n"><span class="${cls(r.wk)}">${r.wk > 0 ? "+" : ""}${r.wk}</span><span class="sub"> (${r.wkNow})</span></td><td class="n">${r.product}</td><td class="n">${r.dist}</td>
        <td class="n">${r.voice}%</td><td class="n"><span class="${r.urgent ? "down" : ""}">${r.risk}</span></td><td class="n">${r.d5 == null ? "—" : `<span class="${cls(r.d5)}">${sign(r.d5, 1)}%</span>`}</td>
        <td class="sub">${esc(r.plays.map(([p, n]) => `${p} ${n}`).join(" · ") || "No moves")}</td></tr>`).join("")}</tbody></table>
      <p class="sub" style="margin:10px 0 0">Moves count the selected window. 7D change compares the last seven days with the seven before (this week's count in brackets). Research share is the vendor's portion of all bench research posts. Threat news counts stories naming the vendor's products; red means exploited or zero-day.</p></div>`;
  }
  function headToHead(bench, allMoves) {
    const byMoves = bench.slice().sort((a, b) => b.moves - a.moves);
    const h = state.h2h || [], home = bench.find((b) => b.home);
    const aN = h[0] || (home || byMoves[0]).name, bN = h[1] || (byMoves.find((x) => x.name !== aN) || byMoves[1]).name;
    const A = vstats(bench.find((x) => x.name === aN), allMoves), Bv = vstats(bench.find((x) => x.name === bN), allMoves);
    const opt = (i, cur) => `<select data-h2h="${i}" aria-label="Vendor ${i + 1}">${bench.map((b) => `<option value="${esc(b.name)}" ${b.name === cur ? "selected" : ""}>${esc(vName(b.name))}</option>`).join("")}</select>`;
    const num = (l, a, b, fmt = (x) => x, hi = true) => { const w = a == null || b == null || a === b ? 0 : (a > b) === hi ? 1 : 2;
      return `<tr><td>${l}</td><td class="n ${w === 1 ? "lead" : ""}">${a == null ? "—" : fmt(a)}</td><td class="n ${w === 2 ? "lead" : ""}">${b == null ? "—" : fmt(b)}</td></tr>`; };
    const txt = (l, a, b) => `<tr><td>${l}</td><td>${a}</td><td>${b}</td></tr>`;
    const last = (x) => x.latest ? `<a href="${esc(safe(x.latest.first_party_link || x.latest.link))}" ${ext}>${esc(x.latest.headline)}</a><div class="sub">${esc(x.latest.play_label)} · ${esc(fmtTime(x.latest.date, { month: "short", day: "numeric" }))}</div>` : `<span class="sub">None in window</span>`;
    const shared = A.themes.filter((t) => Bv.themes.includes(t));
    return `<div class="panel" id="h2h"><div class="ptitle"><span class="pill">Head to head</span>Two competitors side by side<small>last ${winLabel()}</small></div>
      <div class="h2h-pick">${opt(0, aN)}<span>vs</span>${opt(1, bN)}</div>
      <table class="t h2h"><thead><tr><th></th><th>${esc(vName(aN))}</th><th>${esc(vName(bN))}</th></tr></thead><tbody>
        ${num("Moves", A.moves, Bv.moves)}${num("Moves this week", A.wkNow, Bv.wkNow)}${num("Product moves", A.product, Bv.product)}${num("Distribution moves", A.dist, Bv.dist)}
        ${num("Research share", A.voice, Bv.voice, (x) => x + "%")}${num("Threat news mentions", A.risk, Bv.risk, (x) => x, false)}${num("Stock, 5 days", A.d5, Bv.d5, (x) => `${sign(x, 1)}%`)}
        ${txt("Busiest plays", esc(A.plays.map(([p, n]) => `${p} ${n}`).join(" · ") || "—"), esc(Bv.plays.map(([p, n]) => `${p} ${n}`).join(" · ") || "—"))}
        ${txt("Segments", esc(A.themes.join(", ") || "—"), esc(Bv.themes.join(", ") || "—"))}
        ${txt("Latest move", last(A), last(Bv))}
        ${(() => { const P = PROF(); if (!P) return ""; const pa = P.vendors[aN], pb = P.vendors[bN]; if (!pa && !pb) return "";
          const ul = (pr, k) => pr && pr[k] && pr[k].length ? `<ul class="pl">${pr[k].map(([t, i]) => `<li>${esb(t)} ${pr.sources[i] ? `<a class="cn" href="${esc(safe(pr.sources[i].u))}" ${ext} title="${esc(pr.sources[i].t)}">${i + 1}</a>` : ""}</li>`).join("")}</ul>` : `<span class="sub">None stated in the reviewed sources.</span>`;
          const cov = (pr, sg) => pr && pr.portfolio[sg] ? `<span class="cov">✓</span> ${esb(pr.portfolio[sg])}` : `<span class="sub">—</span>`;
          return `<tr class="h2h-sec"><td colspan="3">Publicly reported profile</td></tr>
            ${txt("Status", esc((pa || {}).status || "—"), esc((pb || {}).status || "—"))}
            ${txt("Position", esb((pa || {}).position || "—"), esb((pb || {}).position || "—"))}
            <tr class="h2h-sec"><td colspan="3">Capabilities by segment</td></tr>
            ${P.segments.filter((sg) => (pa && pa.portfolio[sg]) || (pb && pb.portfolio[sg])).map((sg) => txt(sg, cov(pa, sg), cov(pb, sg))).join("")}
            <tr class="h2h-sec"><td colspan="3">Strengths and weaknesses</td></tr>
            ${txt("Strengths", ul(pa, "strengths"), ul(pb, "strengths"))}
            ${txt("Weaknesses", ul(pa, "weaknesses"), ul(pb, "weaknesses"))}
            ${txt("Watch", ul(pa, "watch"), ul(pb, "watch"))}`; })()}
      </tbody></table>
      <p class="sub" style="margin:10px 0 0">${shared.length ? `Both are active in <b>${esc(shared.join(", "))}</b>.` : "They are not showing up in the same segments this period."} The higher figure in each row is highlighted; for threat news, fewer mentions is highlighted.</p></div>`;
  }
  function battlecard(b, C, lens) {
    const mv = C.moves.filter((m) => m.vendor === b.name);
    let t = `BATTLECARD — ${vName(b.name)}${b.ticker ? ` (${b.ticker})` : ""} — ${LENS_LABEL[lens]} lens — last ${winLabel()}\n`;
    t += `Moves: ${mv.length} · Research posts: ${b.research} (${b.voice_pct}% of bench) · Threat-story mentions this week: ${b.risk}${b.risk_urgent ? ` (${b.risk_urgent} exploited/zero-day)` : ""}\n`;
    if (b.themes.length) t += `Showing up in: ${b.themes.join(", ")}\n`;
    mv.forEach((m) => {
      t += `\n• ${m.play_label}${m.effective_date ? ` · ${m.effective_label || "Effective"} ${fmtDay(m.effective_date)}` : ""}${m.pair ? ` · ${m.pair}` : ""} — ${m.headline}${m.amount ? ` (${m.amount})` : ""}\n  ${m.first_party_link || m.link || ""}\n`;
      if (m.answers) QA.forEach(([k, l]) => { if (k === "changed" && (!m.answers[k] || sameText(m.answers[k], m.headline))) return; t += `  ${l}: ${m.answers[k] || "Not stated in the source."}\n`; });
      t += `  ${LENS_LABEL[lens]}: ${(m.lens || {})[lens] || ""}\n`;
    });
    if (!mv.length) t += "\nNo logged moves in the window.\n";
    return t;
  }

  /* ------------------------------------------------------------------ 07 sources */
  function viewSources() {
    const f = S.funnel;
    const by = {};
    S.source_status.forEach((s) => (by[s.cohort] = by[s.cohort] || []).push(s));
    /* hydration health: a feed can answer "ok" and still deliver nothing */
    const now = Date.parse(S.generated_at || new Date().toISOString());
    const health = (s) => {
      if (s.status !== "ok") return ["Failing", s.status === "fetch_error" ? "Could not be reached (timeout, block or dead address)" : s.status === "parse_error" ? "Loaded, but not as a readable feed. Usually an HTML page, a bot check or a moved URL" : s.status];
      if (!s.items) return ["Empty", "Answered but returned no items. Usually blocked or the feed moved"];
      if (s.undated === s.items) return ["Undated", "Items have no dates, so none can be placed in the window"];
      const age = s.newest ? Math.round((now - Date.parse(s.newest)) / 864e5) : null;
      if (age != null && age > 45) return ["Stale", `Newest item is ${age} days old. The feed may be frozen or replaced`];
      return null;
    };
    const quiet = S.source_status.map((s) => ({ s, h: health(s) })).filter((x) => x.h);
    const ord = { Failing: 0, Empty: 1, Undated: 2, Stale: 3 };
    quiet.sort((a, b) => ord[a.h[0]] - ord[b.h[0]] || a.s.name.localeCompare(b.s.name));
    const cohortLow = Object.entries(S.cohorts).map(([k, c]) => ({ k, label: c.label, n: (by[k] || []).reduce((a, s) => a + s.in_window, 0), live: (by[k] || []).filter((s) => !health(s)).length, all: (by[k] || []).length }))
      .filter((c) => c.all && (c.n === 0 || c.live / c.all < 0.75));
    const quietPanel = quiet.length || cohortLow.length ? `<div class="panel"><div class="ptitle"><span class="pill">Hydration</span>Sources not pulling their weight<small>${quiet.length} of ${S.source_status.length} need attention</small></div>
      ${cohortLow.length ? `<p class="sub" style="margin:0 0 12px">Thin cohorts: ${cohortLow.map((c) => `<b>${esc(c.label)}</b> (${c.live} of ${c.all} healthy, ${plural(c.n, "item")} in window)`).join("; ")}.</p>` : ""}
      <table class="t"><thead><tr><th>Source</th><th>State</th><th>Detail</th><th class="n">Items</th></tr></thead><tbody>
      ${quiet.map(({ s, h }) => `<tr><td><a href="${esc(safe(s.url))}" ${ext}><b class="nm">${esc(s.name)}</b></a><div class="sub">${esc((S.cohorts[s.cohort] || {}).label || s.cohort)}</div></td><td><span class="tag ${h[0] === "Stale" ? "cy" : "hot"}">${h[0]}</span></td><td>${esc(h[1])}</td><td class="n">${s.items}</td></tr>`).join("")}
      </tbody></table></div>` : "";
    $("#v-sources").innerHTML = head("06", "Sources", "Sources & Health", `${S.sources.ok} of ${S.sources.total} sources returned data on the last run. Every source sits in a cohort, and every item can be traced back to where it came from.`) + `
      <div class="wrap"><div class="panel"><div class="ptitle"><span class="pill">Funnel</span>From collected to kept</div><div class="funnel tiles">
        ${[["collected", "collected"], ["non_english", "not English"], ["out_of_window", "older than window"], ["not_cti", "not CTI-relevant"], ["duplicates", "duplicates"], ["rendered", "kept"]]
          .map(([k, l], i) => tile(["pulse", "filter", "clock", "filter", "layers", "check"][i], l, f[k])).join("")}</div></div>
      ${S.vuln_status ? `<div class="panel"><div class="ptitle"><span class="pill">Enrichment</span>Exploitation data joined by CVE</div><div class="tiles">
        ${tile("spark", "CVEs seen", S.vuln_status.cves_seen || 0, "mentioned in collected items")}
        ${tile("alert", "On CISA KEV", S.vuln_status.kev_matched || 0, S.vuln_status.kev && S.vuln_status.kev.catalog_version ? `catalog ${esc(S.vuln_status.kev.catalog_version)}` : "", "", "feed-kev")}
        ${tile("chart", "EPSS scored", (S.vuln_status.epss && S.vuln_status.epss.scored) || 0, S.vuln_status.epss && S.vuln_status.epss.status !== "ok" ? "partial this run" : "FIRST exploit probability")}
      </div></div>` : ""}
      ${quietPanel}
      <div class="cgrid">${Object.entries(S.cohorts).map(([k, c]) => `<div class="cbox"><h4>${esc(c.label)}</h4><p>${esc(c.description)}</p>
        <ul>${(by[k] || []).sort((a, b) => a.name.localeCompare(b.name)).map((s) => `<li><a href="${esc(safe(s.url))}" ${ext}>${esc(s.name)}</a><span class="st ${s.status === "ok" ? "ok" : "bad"}">${s.status === "ok" ? `${s.in_window} new` : esc(s.status)}</span></li>`).join("")}</ul></div>`).join("")}</div></div>`;
  }

  /* ------------------------------------------------------------------ 07 about */
  function viewAbout() {
    $("#v-about").innerHTML = head("07", "About", "About PHANTOMSignal", "") + `<div class="wrap"><div class="panel"><div style="display:grid;gap:12px;max-width:820px;color:var(--t2)">
      <p style="margin:0">PHANTOMSignal is an hourly cyber threat intelligence pipeline. It reads ${S.sources.total} English-language sources, keeps what is CTI-relevant from the last ${S.lookback_days} days, removes duplicates, tags each item by threat category and likely affected industry, and clusters related stories into themes.</p>
      <p style="margin:0">The Market Desk applies the same approach to the business of security: deals, funding, earnings and launches, shaped into a broadcast segment.</p>
      <p style="margin:0">Built by <a href="https://www.linkedin.com/in/raaewolfram/" ${ext}>Raae Wolfram</a>. A personal project; not affiliated with any employer.</p>
      <div class="chips" style="margin-top:6px">${S.brief_exists ? `<a class="chip" href="./brief/">Latest brief</a>` : ""}<a class="chip" href="./rss.xml">RSS</a><a class="chip" href="./feed.json">Raw JSON</a><a class="chip" href="./market.json">Market JSON</a></div></div></div></div>`;
  }

  /* ------------------------------------------------------------------ palette (Ctrl/⌘ K) */
  function palette() {
    const p = $("#pal"), inp = $("#pal-q"), ul = $("#pal-list");
    let res = [], sel = 0;
    const run = () => {
      const q = inp.value.trim().toLowerCase();
      const pool = winItems().map((i) => ({ t: i.title, s: `${i.source} · ${i.threat.label}`, href: safe(i.link), ext: true }))
        .concat(M ? M.stories.map((s) => ({ t: s.headline, s: `Market · ${s.type_label}`, href: safe((s.sources[0] || {}).link), ext: true })) : [])
        .concat([["Brief", "#/brief"], ["Priorities (in Brief)", "#/priority"], ["Themes", "#/themes"], ["Feed", "#/feed"], ["Market Desk", "#/market"], ["Compete Bench", "#/compete"], ["Sources", "#/sources"]].map(([t, h]) => ({ t, s: "View", href: h })));
      res = (q ? pool.filter((x) => hit((x.t + " " + x.s).toLowerCase(), q)) : pool.filter((x) => x.s === "View")).slice(0, 12);
      sel = 0; draw();
    };
    const draw = () => { ul.innerHTML = res.map((r, i) => `<li class="${i === sel ? "sel" : ""}"><a href="${esc(r.href)}" ${r.ext ? ext : ""}>${esc(r.t)}<small>${esc(r.s)}</small></a></li>`).join("") || `<li><a>No matches</a></li>`; };
    const open = () => { p.classList.add("on"); inp.value = ""; run(); inp.focus(); };
    const close = () => p.classList.remove("on");
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); p.classList.contains("on") ? close() : open(); }
      else if (p.classList.contains("on")) {
        if (e.key === "Escape") close();
        if (e.key === "ArrowDown") { sel = Math.min(res.length - 1, sel + 1); draw(); e.preventDefault(); }
        if (e.key === "ArrowUp") { sel = Math.max(0, sel - 1); draw(); e.preventDefault(); }
        if (e.key === "Enter" && res[sel]) { const a = $$("a", ul)[sel]; a && a.click(); close(); }
      }
    });
    inp.oninput = run;
    p.onclick = (e) => { if (e.target === p) close(); };
    ul.onclick = (e) => { if (e.target.closest("a")) setTimeout(close, 0); };
    $("#open-pal") && ($("#open-pal").onclick = open);
  }


  /* ------------------------------------------------------------------ binary spectre (header ghost) */
  function spectre() {
    const cv = $("#spectre");
    if (!cv || !cv.getContext) return;
    const HEAD = "M118 46 L196 156 Q256 138 316 156 L394 46 L408 196 L446 250 L412 262 L432 310 L392 316 L374 370 L330 400 L300 446 L256 470 L212 446 L182 400 L138 370 L120 316 L80 310 L100 262 L66 250 L104 196 Z";
    const EYES = "M162 236 L234 266 L220 286 L172 266 Z M350 236 L278 266 L292 286 L340 266 Z";
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = cv.getContext("2d");
    let W, H, dpr, cells = [], drips = [], scale, ox, oy, raf, t = 0;
    const head = new Path2D(HEAD), eyes = new Path2D(EYES);
    function setup() {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      W = cv.clientWidth; H = cv.clientHeight;
      if (!W || !H) { cells = []; return false; }
      cv.width = W * dpr; cv.height = H * dpr;
      scale = Math.min(W, H * 0.92) / 512; ox = (W - 512 * scale) / 2; oy = 4;
      // sample the wolf mask on a grid
      const m = document.createElement("canvas"); m.width = W; m.height = H;
      const mc = m.getContext("2d"); mc.setTransform(scale, 0, 0, scale, ox, oy); mc.fill(head);
      const data = mc.getImageData(0, 0, W, H).data;
      const step = 13; cells = [];
      for (let y = step; y < H; y += step) for (let x = step / 2; x < W; x += step * 0.78) {
        if (data[((y | 0) * W + (x | 0)) * 4 + 3] > 0) cells.push({ x, y, v: Math.random() < .5 ? "0" : "1", ph: Math.random() * 6.28, sp: .5 + Math.random() * 1.5 });
      }
      const bottom = cells.reduce((a, c) => Math.max(a, c.y), 0);
      cells.forEach((c) => c.fade = 1 - Math.max(0, (c.y - bottom * .45) / (bottom * .62)));
    }
    function spawn() {
      const edge = cells.filter((c) => c.fade < .55 && Math.random() < .5);
      const c = edge[(Math.random() * edge.length) | 0];
      if (c) drips.push({ x: c.x, y: c.y, v: Math.random() < .5 ? "0" : "1", a: .7, vy: .35 + Math.random() * .6 });
    }
    function frame() {
      if (!W || !H) return;
      t += 1;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
      ctx.font = "700 12px 'JetBrains Mono', monospace"; ctx.textAlign = "center"; ctx.textBaseline = "middle";
      for (const c of cells) {
        if (!still && Math.random() < .012) c.v = c.v === "0" ? "1" : "0";
        const fl = still ? .8 : .55 + .45 * Math.sin(c.ph + t * .03 * c.sp);
        ctx.fillStyle = `rgba(141,196,255,${(.12 + .5 * fl) * c.fade})`;
        ctx.fillText(c.v, c.x, c.y);
      }
      if (!still && t % 6 === 0) spawn();
      drips = drips.filter((d) => d.a > .02 && d.y < H);
      for (const d of drips) { d.y += d.vy; d.a *= .985; ctx.fillStyle = `rgba(141,196,255,${d.a})`; ctx.fillText(d.v, d.x, d.y); if (Math.random() < .02) d.v = d.v === "0" ? "1" : "0"; }
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);
      const g = ctx.createLinearGradient(0, 0, 0, 512); g.addColorStop(.4, "rgba(95,208,255,.85)"); g.addColorStop(1, "rgba(95,208,255,0)");
      ctx.shadowColor = "rgba(95,208,255,.9)"; ctx.shadowBlur = 18; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.strokeStyle = g; ctx.stroke(head);
      const blink = still ? 1 : (t % 520 < 8 ? .15 : .85 + .15 * Math.sin(t * .05));
      ctx.fillStyle = `rgba(240,246,255,${blink})`; ctx.shadowBlur = 24; ctx.fill(eyes); ctx.shadowBlur = 0;
      if (!still) raf = requestAnimationFrame(frame);
    }
    setup(); frame();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { cancelAnimationFrame(raf); setup(); frame(); }, 200); });
    document.addEventListener("visibilitychange", () => { cancelAnimationFrame(raf); if (!document.hidden) frame(); });
  }


  /* ------------------------------------------------------------------ snapshot & export */
  const stamp = () => new Date().toLocaleString("en-CA", { timeZone: ET, hour12: false }).replace(/[^\d]+/g, "").slice(0, 12);
  const fileTag = () => `${state.win === 1 ? "24h" : state.win + "d"}-${stamp().slice(0, 8)}-${stamp().slice(8, 12)}`;
  function download(name, text, type) {
    const blob = new Blob([text], { type });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast(`Saved ${name}`);
  }
  const csvCell = (v) => { const t = v == null ? "" : String(v); return /[",\n\r]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
  const toCsv = (cols, rows) => "﻿" + [cols.map((c) => csvCell(c[0])).join(","), ...rows.map((r) => cols.map((c) => csvCell(c[1](r))).join(","))].join("\r\n");
  function signalsCsv() {
    const rank = Object.fromEntries(winTop().map((id, i) => [id, i + 1]));
    const rows = winItems().slice().sort((a, b) => (rank[a.id] || 99) - (rank[b.id] || 99) || (b.published || "").localeCompare(a.published || ""));
    return toCsv([
      ["Priority rank", (i) => rank[i.id] || ""], ["Published (ET)", (i) => fmtTime(i.published, { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })],
      ["Title", (i) => i.title], ["Source", (i) => i.source], ["Threat category", (i) => i.threat.label], ["Theme", (i) => i.theme.label],
      ["Industries", (i) => i.industries.map((x) => x.label).join("; ")], ["CVEs", (i) => i.cves.map(cveLbl).join("; ")],
      ["Actively exploited / zero-day", (i) => urgent(i) ? "yes" : ""], ["CISA KEV due", (i) => i.kev ? i.kev.due : ""],
      ["KEV ransomware use", (i) => i.kev && i.kev.ransomware ? "known" : ""], ["EPSS", (i) => i.epss != null ? i.epss : ""],
      ["Remediation", (i) => (REM_LABEL[(i.remediation || {}).state] || "")], ["Action", (i) => (i.remediation || {}).action || ""],
      ["Who should act", (i) => (i.kev || i.cves.length) ? i.audience : ""], ["Also reported by", (i) => (i.evidence || []).map((e) => `${e.source}: ${e.link}`).join(" | ")],
      ["Actors", (i) => i.actors.join("; ")], ["Products", (i) => i.products.join("; ")], ["Link", (i) => i.link], ["Summary", (i) => i.summary],
    ], rows);
  }
  function marketCsv() {
    return toCsv([
      ["First seen (ET)", (x) => fmtTime(x.first_seen, { year: "numeric", month: "2-digit", day: "2-digit" })], ["Type", (x) => x.type_label],
      ["Headline", (x) => x.headline], ["Company", (x) => x.primary || ""], ["Acquirer", (x) => x.acquirer || ""], ["Target", (x) => x.target || ""],
      ["Tickers", (x) => (x.tickers || []).join("; ")], ["Amount (USD M)", (x) => x.amount_musd ?? ""], ["Valuation (USD M)", (x) => x.valuation_musd ?? ""],
      ["Round", (x) => x.round || ""], ["Revenue growth %", (x) => x.growth_pct ?? ""], ["Guidance", (x) => x.guidance || ""], ["Share move %", (x) => x.move_pct ?? ""],
      ["Themes", (x) => (x.themes || []).map((t) => (M.theme_labels || {})[t] || t).join("; ")], ["Outlets", (x) => x.source_count],
      ["Sources", (x) => (x.sources || []).map((s) => `${s.source}: ${s.link}`).join(" | ")],
    ], mStories());
  }
  function competeCsv() {
    const C = M && M.compete; if (!C) return toCsv([["Note", () => "No competitor data yet"]], [{}]);
    const A = (k) => (m) => (m.answers || {})[k] || "", L = (k) => (m) => (m.lens || {})[k] || "";
    return toCsv([
      ["Date (ET)", (m) => fmtTime(m.date, { year: "numeric", month: "2-digit", day: "2-digit" })], ["Vendor", (m) => vName(m.vendor)],
      ["Signal type", (m) => (C.groups || {})[m.group] || ""], ["Move", (m) => m.play_label], ["Effective date", (m) => m.effective_date || ""], ["Date meaning", (m) => m.effective_label || ""],
      ["Cross-platform", (m) => m.pair || ""], ["First-party", (m) => m.first_party ? "yes" : "no"], ["Segment", (m) => m.theme], ["Amount", (m) => m.amount || ""],
      ["Headline", (m) => m.headline], ["Source", (m) => m.first_party_source || m.source || ""], ["Link", (m) => m.first_party_link || m.link || ""],
      ["What changed", A("changed")], ["Who can sell or deliver", A("who")], ["How customers buy", A("buy")], ["Check next", A("next")],
      ["Seller lens", L("seller")], ["Customer lens", L("customer")], ["Marketing lens", L("marketing")], ["Partner lens", L("partner")],
    ], C.moves.filter((m) => inWin(m.date)));
  }

  function reportHtml() {
    const ids = byId(), items = winItems(), top = winTop().map((id) => ids[id]).filter(Boolean);
    const now = new Date().toLocaleString("en-US", { timeZone: ET, weekday: "long", month: "long", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit" });
    const mk = M ? mKpis() : null, rows = ctiBrief();
    const e = esc, d = (iso) => fmtTime(iso, { month: "short", day: "numeric" });
    const kpi = (v, l) => `<div class="k"><b>${v}</b><span>${e(l)}</span></div>`;
    const deals = M ? M.deals.filter((x) => inWin(x.first_seen)) : [], earn = M ? M.earnings.filter((x) => inWin(x.first_seen)) : [];
    const C = M && M.compete, moves = C ? C.moves.filter((m) => inWin(m.date)) : [];
    const kr = (S.kev_recent || []).filter((k) => new Date(k.added + "T23:59:59Z").getTime() >= winCut());
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>PHANTOMSignal snapshot · last ${winLabel()} · ${stamp().slice(0, 8)}</title>
<style>
@page{size:Letter;margin:16mm 14mm}
*{box-sizing:border-box}body{margin:0;font:400 10.5pt/1.5 Inter,"Segoe UI",system-ui,sans-serif;color:#12212b;background:#fff}
.wrap{max-width:900px;margin:0 auto;padding:28px 24px}
.bar{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:10px 24px;background:#02060F;color:#DDF2F9;position:sticky;top:0}
.bar button{font:600 13px Inter,system-ui,sans-serif;background:#5FD0FF;color:#021018;border:0;border-radius:18px;padding:8px 16px;cursor:pointer}
header{border-bottom:2px solid #1E3D7D;padding-bottom:14px;margin-bottom:20px}
header .brand{font:700 26pt/1 Antonio,"Arial Narrow",sans-serif;letter-spacing:.05em;color:#1E3D7D}
header .sub{margin-top:6px;color:#4a6472;font-size:10pt}
h2{font:700 13pt Inter,system-ui,sans-serif;color:#1E3D7D;margin:26px 0 10px;padding-bottom:6px;border-bottom:1px solid #d5e3ea;page-break-after:avoid}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}
.k{border:1px solid #d5e3ea;border-radius:6px;padding:10px 12px}.k b{display:block;font:700 18pt/1.1 Inter,system-ui,sans-serif;color:#1E3D7D}.k span{font-size:8.5pt;color:#4a6472}
.row{display:grid;grid-template-columns:90px 1fr;gap:14px;padding:10px 0;border-bottom:1px solid #e6eef2;page-break-inside:avoid}
.row .s{font:700 16pt/1 Inter,system-ui,sans-serif;color:#1E3D7D}.row .sl{font-size:8.5pt;color:#4a6472}
.row h3{margin:0 0 3px;font-size:11pt}.row p{margin:0;color:#304854}.row .sw{margin-top:5px;font-size:9.5pt}.row .sw b{color:#1E3D7D;letter-spacing:.06em;font-size:8pt;margin-right:6px}
table{width:100%;border-collapse:collapse;font-size:9.5pt}th{text-align:left;font-size:8pt;letter-spacing:.06em;text-transform:uppercase;color:#4a6472;border-bottom:1.5px solid #9fb9c6;padding:6px}
td{padding:7px 6px;border-bottom:1px solid #e6eef2;vertical-align:top}tbody tr:nth-child(even) td{background:#f3f8fa}tr{page-break-inside:avoid}
td.n{text-align:right;white-space:nowrap}a{color:#2B4F9E;text-decoration:none}
.t{font-weight:600;color:#12212b}.sm{font-size:8.5pt;color:#4a6472;margin-top:2px}
.tag{display:inline-block;border:1px solid #c9dbe3;border-radius:9px;padding:0 6px;font-size:7.5pt;margin:2px 3px 0 0;color:#304854}.tag.hot{border-color:#e7a3b1;color:#9c1f3c}
.blk{border:1px solid #d5e3ea;border-radius:6px;padding:10px 12px;margin-bottom:8px;page-break-inside:avoid}.chy{font:700 11pt Inter,system-ui,sans-serif;letter-spacing:.02em}
.blk ul{margin:6px 0 0;padding-left:18px}.foot{margin-top:30px;padding-top:10px;border-top:1px solid #d5e3ea;font-size:8pt;color:#6b8592}
@media print{.bar{display:none}.wrap{padding:0;max-width:none}}
</style></head><body>
<div class="bar"><span>PHANTOMSignal snapshot · last ${e(winLabel())}</span><button onclick="window.print()">Print / Save as PDF</button></div>
<div class="wrap">
<header><div class="brand">PHANTOMSIGNAL</div><div class="sub">Snapshot of the last ${e(winLabel())} · captured ${e(now)} ET · data updated ${e(fmtTime(S.generated_at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))} ET · chaoswrangler.github.io/phantomsignal</div></header>
<div class="kpis">${kpi(items.length, "CTI signals")}${kpi(items.filter(urgent).length, "exploited / zero-day")}${kpi(items.filter((i) => i.kev).length, "on CISA KEV")}${mk ? kpi(money(mk.deal_value), `M&A disclosed (${mk.deals})`) + kpi(money(mk.raised), `raised (${mk.rounds} rounds)`) + kpi(mk.earnings, "earnings stories") : ""}</div>
${(() => { const x = execSummary(); return `<h2>Executive summary</h2><p style="color:#5b6b85;margin:0 0 6px">The 30-second read</p><ul style="font-size:11.5pt;line-height:1.5">${x.pitch.map((p) => `<li><b>${e(p.label)}:</b> ${e(p.text.replace(/⟦|⟧/g, ""))}${(x.refs[p.rk] || []).length ? `<div class="sm">Sources: ${x.refs[p.rk].slice(0, 5).map((r) => `<a href="${e(safe(r.link))}">${e(r.source)}</a>`).join(" · ")}</div>` : ""}</li>`).join("")}</ul><h3 style="font-size:10.5pt;margin:12px 0 4px">Key reads</h3><table style="width:100%;border-collapse:collapse">${x.reads.map((r, n) => `<tr style="background:${n % 2 ? "#f3f6fb" : "#fff"}"><td style="width:22%;padding:6px 8px;font-size:9pt;text-transform:uppercase;letter-spacing:.06em;color:#2B4F9E;vertical-align:top">${e(r.tag)}</td><td style="padding:6px 8px"><b>${e(r.claim)}.</b> ${e(r.detail)}</td></tr>`).join("")}</table>${x.imp.map((g) => `<h3 style="font-size:10.5pt;margin:12px 0 4px">${e(g.who)}</h3><ul>${g.items.map((t) => `<li>${e(t)}</li>`).join("")}</ul>`).join("")}${x.watch.length ? `<h3 style="font-size:10.5pt;margin:12px 0 4px">Watch next</h3><ul>${x.watch.map((w) => `<li><b>${e(w.when)}:</b> ${e(w.text)}</li>`).join("")}</ul>` : ""}`; })()}
<h2>Key developments</h2>${developments().map((dv, n) => `<div class="row"><div><div class="s">${n + 1}</div><div class="sl">${e(dv.remLabel || dv.i.threat.label)}</div></div><div><h3>${e(dv.head)}</h3>${dv.changed ? `<p><b>What changed:</b> ${e(dv.changed)}</p>` : ""}${dv.who ? `<p><b>Who should act:</b> ${e(dv.who)}</p>` : ""}${dv.action ? `<p><b>Action:</b> ${e(dv.action)}</p>` : ""}${dv.exploit ? `<p><b>Exploitation:</b> ${e(dv.exploit)}</p>` : `<p><b>Category:</b> ${e(dv.category)}</p>`}<div class="sw"><b>EVIDENCE</b>${[dv.i, ...(dv.i.evidence || [])].map((x) => `<a href="${e(safe(x.link))}">${e(x.source)}</a>`).join(" · ")}</div></div></div>`).join("") || "<p>No distinct developments in this window.</p>"}
${watchRows().length ? `<h2>Ongoing watch</h2>${watchRows().map((r) => `<div class="row"><div><div class="s">${e(r.stat)}</div><div class="sl">${e(r.sl)}</div></div><div><h3>${e(r.h)}</h3><p>${e(r.b)}</p>${r.sw ? `<div class="sw">${e(r.sw)}</div>` : ""}</div></div>`).join("")}` : ""}
<h2>Top ${top.length} signals</h2><table><thead><tr><th>#</th><th>Signal</th><th>Source</th><th>Date</th></tr></thead><tbody>
${top.map((i, n) => `<tr><td class="n">${n + 1}</td><td><a class="t" href="${e(safe(i.link))}">${e(i.title)}</a><div class="sm">${e(i.summary.slice(0, 240))}</div><div><span class="tag ${urgent(i) ? "hot" : ""}">${e(i.threat.label)}</span>${i.kev ? `<span class="tag hot">KEV · due ${e(fmtDay(i.kev.due))}</span>` : ""}${i.epss ? `<span class="tag">EPSS ${Math.round(i.epss * 100)}%</span>` : ""}${i.cves.slice(0, 3).map((c) => `<span class="tag">${e(cveLbl(c))}</span>`).join("")}</div></td><td>${e(i.source)}</td><td class="n">${e(d(i.published))}</td></tr>`).join("")}</tbody></table>
${kr.length ? `<h2>Added to CISA KEV</h2><table><thead><tr><th>CVE</th><th>Vendor / product</th><th>Added</th><th>Due</th></tr></thead><tbody>${kr.map((k) => `<tr><td>${e(cveLbl(k.cve))}</td><td>${e(k.vendor)} ${e(k.product)}${k.ransomware ? ' <span class="tag hot">ransomware</span>' : ""}</td><td class="n">${e(fmtDay(k.added))}</td><td class="n">${e(fmtDay(k.due))}</td></tr>`).join("")}</tbody></table>` : ""}
${M ? `<h2>Market: deals &amp; funding</h2>${deals.length ? `<table><thead><tr><th>Date</th><th>Story</th><th>Parties</th><th>Value</th></tr></thead><tbody>${deals.map((x) => `<tr><td class="n">${e(d(x.first_seen))}</td><td><a class="t" href="${e(safe((x.sources[0] || {}).link))}">${e(x.headline)}</a><div class="sm">${e(x.type_label)} · ${x.sources.slice(0, 2).map((y) => e(y.source)).join(", ")}</div></td><td>${e(x.acquirer && x.target ? `${x.acquirer} → ${x.target}` : x.primary || "")}</td><td class="n">${x.amount_musd ? money(x.amount_musd) : "undisclosed"}</td></tr>`).join("")}</tbody></table>` : "<p>No deals in this window.</p>"}
<h2>Market: earnings &amp; stocks</h2>${earn.length ? `<table><thead><tr><th>Date</th><th>Company</th><th>Story</th><th>Growth</th><th>Guidance</th><th>Shares</th></tr></thead><tbody>${earn.map((x) => `<tr><td class="n">${e(d(x.first_seen))}</td><td>${e(x.primary || "Sector")}</td><td><a href="${e(safe((x.sources[0] || {}).link))}">${e(x.headline)}</a></td><td class="n">${x.growth_pct != null ? `+${x.growth_pct}%` : "—"}</td><td>${e(x.guidance || "—")}</td><td class="n">${x.move_pct != null ? `${sign(x.move_pct)}%` : "—"}</td></tr>`).join("")}</tbody></table>` : "<p>No earnings stories in this window.</p>"}
<h2>Segment rundown</h2>${M.segment.blocks.map((b) => `<div class="blk"><div class="sm">${e(b.slot)} · ${b.seconds}s · ${e(b.type)}</div><div class="chy">${e(b.headline)}</div><div class="sm">Chyron: ${e(b.chyron)}</div>${b.on_screen.length ? `<div class="sm">${b.on_screen.map((o) => `${e(o.label)}: <b>${e(o.value)}</b>`).join(" · ")}</div>` : ""}${b.talking_points.length ? `<ul>${b.talking_points.map((t) => `<li>${e(t)}</li>`).join("")}</ul>` : ""}</div>`).join("")}` : ""}
${C ? `<h2>Compete: market shifts</h2>${C.shifts.map((x) => `<div class="row"><div><div class="s">${e(x.stat)}</div><div class="sl">${e(x.stat_label)}</div></div><div><h3>${e(x.headline)}</h3><p>${e(x.body)}</p><div class="sw"><b>SELLER</b>${e(x.lens.seller)}</div><div class="sw"><b>CUSTOMER</b>${e(x.lens.customer)}</div><div class="sw"><b>MARKETING</b>${e(x.lens.marketing)}</div>${x.lens.partner ? `<div class="sw"><b>PARTNER</b>${e(x.lens.partner)}</div>` : ""}</div></div>`).join("")}
<h2>Compete: competitor moves</h2>${moves.length ? `<table><thead><tr><th>Date</th><th>Vendor</th><th>Move</th><th>Story</th></tr></thead><tbody>${moves.map((m) => `<tr><td class="n">${e(d(m.date))}</td><td>${e(vName(m.vendor))}</td><td>${e(m.play_label)}${m.effective_date ? `<div class="sm">${e(m.effective_label || "Effective")} ${e(fmtDay(m.effective_date))}</div>` : ""}</td><td><a href="${e(safe(m.first_party_link || m.link))}">${e(m.headline)}</a>${m.answers ? `${m.answers.changed && !sameText(m.answers.changed, m.headline) ? `<div class="sm"><b>What changed:</b> ${e(m.answers.changed)}</div>` : ""}<div class="sm"><b>Check next:</b> ${e(m.answers.next)}</div>` : ""}<div class="sm">${e((m.lens || {})[state.lens || "seller"] || "")}</div></td></tr>`).join("")}</tbody></table>` : "<p>No competitor moves in this window.</p>"}` : ""}
<div class="foot">PHANTOMSignal rebuilds hourly from public sources. Rankings, classifications and talking points are generated by fixed rules from headlines, filings and feeds; verify against the linked sources before acting or going on air. Themes and forward signals cover the last 7 days; share of voice and market shifts cover the last 30 days.</div>
</div></body></html>`;
  }
  function openReport() {
    const html = reportHtml();
    const url = URL.createObjectURL(new Blob([html], { type: "text/html" }));
    const w = window.open(url, "_blank");
    if (!w) download(`phantomsignal-snapshot-${fileTag()}.html`, html, "text/html");
    else toast("Snapshot opened: use Print / Save as PDF");
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }
  const EXPORTS = {
    report: openReport,
    reportfile: () => download(`phantomsignal-snapshot-${fileTag()}.html`, reportHtml(), "text/html"),
    signals: () => download(`phantomsignal-signals-${fileTag()}.csv`, signalsCsv(), "text/csv"),
    market: () => download(`phantomsignal-market-${fileTag()}.csv`, marketCsv(), "text/csv"),
    compete: () => download(`phantomsignal-compete-${fileTag()}.csv`, competeCsv(), "text/csv"),
  };

  /* ------------------------------------------------------------------ router */
  const views = { brief: viewBrief, themes: viewThemes, feed: viewFeed, market: viewMarket, compete: viewCompete, sources: viewSources, about: viewAbout };
  function route() {
    const key = (location.hash.match(/^#\/(\w+)/) || [])[1] || "brief";
    const v = views[key] ? key : "brief";
    const jump = key === "priority" ? "sec-priorities" : null; // the Priority tab now lives in the Brief
    $$(".view").forEach((el) => el.classList.toggle("on", el.id === `v-${v}`));
    $$(".rail nav a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#/${v}`));
    const cur = $(`.rail nav a[href="#/${v}"]`), mv = $("#mb-view");
    if (mv && cur) mv.innerHTML = `<i>${esc(cur.querySelector("span").textContent)}</i>${esc(cur.textContent.replace(cur.querySelector("span").textContent, "").trim())}`;
    document.body.classList.remove("menu-open");
    if (v !== "brief" && window.__psMark) { window.removeEventListener("scroll", window.__psMark); window.__psMark = null; }
    views[v]();
    window.scrollTo({ top: 0 });
    if (jump) setTimeout(() => { const el = document.getElementById(jump); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - (innerWidth > 860 ? 140 : 70) }); }, 50);
  }

  /* Every table.t gets its header text on each cell (data-l) so phones can show it as stacked, labeled rows. */
  function labelTables(root) {
    $$("table.t", root || document).forEach((t) => {
      const hs = [...t.querySelectorAll("thead th")].map((th) => th.textContent.replace(/[↑↓]/g, "").trim());
      if (!hs.length) return;
      t.querySelectorAll("tbody tr").forEach((tr) => [...tr.children].forEach((td, k) => { if (!td.hasAttribute("data-l") && hs[k] && k > 0) td.setAttribute("data-l", hs[k]); }));
    });
  }
  let _lt = 0;
  new MutationObserver(() => { cancelAnimationFrame(_lt); _lt = requestAnimationFrame(() => labelTables()); }).observe(document.documentElement, { childList: true, subtree: true });
  async function load() {
    if (window.__PHANTOM__) { S = window.__PHANTOM__.site; M = window.__PHANTOM__.market; }
    else {
      const [s, m] = await Promise.all([fetch("./site.json", { cache: "no-cache" }).then((r) => r.json()), fetch("./market.json", { cache: "no-cache" }).then((r) => r.ok ? r.json() : null).catch(() => null)]);
      S = s; M = m;
    }
    // Named vulnerabilities: theme labels read "NemesIIS (CVE-…) exploitation activity" everywhere.
    if (S.cve_names && Object.keys(S.cve_names).length) {
      (S.themes || []).forEach((t) => { t.label = nameCves(t.label); });
      (S.items || []).forEach((i) => { if (i.theme && i.theme.label) i.theme.label = nameCves(i.theme.label); });
    }
    const ver = $("#ps-ver"); if (ver && S.version) ver.textContent = `PHANTOMSignal v${S.version} · rebuilt hourly from public sources`;
    let saved = null; try { saved = +localStorage.getItem("ps-win"); } catch (e) { /* storage unavailable */ }
    state.win = (S.windows && S.windows[saved]) ? saved : (S.default_window || 7);
    // Desktop: a compact header pins to the top once the full header scrolls away.
    const hbar = document.createElement("div");
    hbar.id = "hbar"; hbar.setAttribute("role", "toolbar"); hbar.setAttribute("aria-label", "PHANTOMSignal controls");
    hbar.innerHTML = `<a class="hb-brand" href="#/brief"><img src="${esc($(".brand .mark").getAttribute("src"))}" alt="" width="30" height="30"><b>PHANTOMSIGNAL</b></a>
      <span class="hb-data" id="hb-data"></span><span class="hb-text" id="hb-text"></span><span class="hb-win" id="hb-win"></span>
      <button type="button" class="hb-btn" id="hb-search">Search</button><button type="button" class="hb-btn" id="hb-snap" aria-haspopup="menu">Snapshot ▾</button>`;
    document.body.appendChild(hbar);
    frame(); palette();
    $("#hb-search").onclick = () => $("#open-pal").click();
    $("#hb-snap").onclick = (e) => { e.stopPropagation(); const m = $("#snap-menu"); const open = !(m.classList.contains("on") && m.classList.contains("pinned")); m.classList.toggle("pinned", open); m.classList.toggle("on", open); };
    $("#snap-btn").addEventListener("click", () => $("#snap-menu").classList.remove("pinned"));
    const placeBar = () => { const m = $("main"), r = m.getBoundingClientRect(), cs = getComputedStyle(m);
      hbar.style.left = `${r.left + parseFloat(cs.paddingLeft)}px`; hbar.style.right = `${window.innerWidth - r.right + parseFloat(cs.paddingRight)}px`; };
    const showBar = () => { const f = $(".frame"); hbar.classList.toggle("on", !!f && f.getBoundingClientRect().bottom < 0); };
    window.addEventListener("resize", placeBar); window.addEventListener("scroll", showBar, { passive: true }); placeBar(); showBar();
    // Phones: a compact bar with the current view and a Menu button; the view list opens as a vertical panel.
    const mbar = document.createElement("div");
    mbar.id = "mbar";
    mbar.innerHTML = `<span class="mb-view" id="mb-view"></span><button type="button" id="mb-btn" aria-expanded="false" aria-controls="rail-nav"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg><span>Menu</span></button>`;
    document.body.prepend(mbar);
    const setMenu = (open) => { document.body.classList.toggle("menu-open", open); $("#mb-btn").setAttribute("aria-expanded", String(open)); };
    $("#mb-btn").onclick = () => setMenu(!document.body.classList.contains("menu-open"));
    $$(".rail nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
    // Search and Snapshot live in the header strip on desktop; on phones they sit at the bottom of the menu.
    const tools = document.createElement("div");
    tools.className = "mtools";
    tools.innerHTML = `<button type="button" data-t="search">Search</button><button type="button" data-t="snap">Snapshot &amp; export</button>`;
    $(".rail").appendChild(tools);
    $$("button", tools).forEach((b) => b.onclick = (e) => {
      e.stopPropagation(); setMenu(false);
      if (b.dataset.t === "search") $("#open-pal").click();
      else { $("#snap-menu").classList.add("on"); $("#snap-btn").setAttribute("aria-expanded", "true"); }
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
    document.addEventListener("click", (e) => { if (document.body.classList.contains("menu-open") && !e.target.closest(".rail, #mbar")) setMenu(false); });
    const top = document.createElement("button");
    top.id = "totop"; top.type = "button"; top.setAttribute("aria-label", "Back to top of page");
    top.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 14l6-6 6 6"/></svg><span>Top</span>`;
    top.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
    document.body.appendChild(top);
    const showTop = () => top.classList.toggle("on", window.scrollY > 600);
    window.addEventListener("scroll", showTop, { passive: true }); showTop();
    window.addEventListener("hashchange", route);
    route();
    try { spectre(); } catch (e) { /* decorative only */ }
  }
  load().catch((e) => { $("#v-brief").classList.add("on"); $("#v-brief").innerHTML = `<div class="empty">Could not load feed data (${esc(e.message)}). Try reloading.</div>`; });
})();
