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
  const plural = (n, w) => `${n} ${n === 1 ? w : w.replace(/y$/, "ie") + "s"}`;
  const humanize = (s) => String(s || "").replace(/_/g, " ");

  let S = null; // site.json
  let M = null; // market.json
  const state = { lens: "seller", vendor: null, kev: null, pq: "", pf: "all", q: "", threat: null, industry: null, cohort: null, theme: null, limit: 60, deskTab: "segment", off: new Set(), sel: 0 };

  function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 1800); }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); toast("Copied to clipboard"); }
    catch { const ta = document.createElement("textarea"); ta.value = text; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); toast("Copied"); }
  }
  const head = (n, label, title, sub, meta = "") => `
    <div class="head"><div class="idx"><i>${n}</i>${esc(label)}</div><h2>${esc(title)}</h2>${sub ? `<p>${sub}</p>` : ""}${meta ? `<div class="meta">${meta}</div>` : ""}</div>`;

  /* ------------------------------------------------------------------ data helpers */
  const byId = () => Object.fromEntries(S.items.map((i) => [i.id, i]));
  const urgent = (i) => i.urgency.some((u) => u === "actively_exploited" || u === "zero_day");
  function counts(list, f) { const c = new Map(); list.forEach((x) => [].concat(f(x) || []).forEach((k) => c.set(k, (c.get(k) || 0) + 1))); return [...c.entries()].sort((a, b) => b[1] - a[1]); }
  function tagsFor(i) {
    const t = [`<span class="tag ${urgent(i) ? "hot" : ""}">${esc(i.threat.label)}</span>`];
    i.urgency.filter((u) => u === "actively_exploited" || u === "zero_day").slice(0, 1).forEach((u) => t.push(`<span class="tag hot">${esc(humanize(u))}</span>`));
    if (i.kev) t.push(`<span class="tag hot" title="CISA Known Exploited Vulnerabilities: added ${esc(i.kev.added)}">KEV · due ${esc(fmtDay(i.kev.due))}${i.kev.ransomware ? " · ransomware" : ""}</span>`);
    if (i.epss) t.push(`<span class="tag ${i.epss >= 0.5 ? "hot" : "cy"}" title="FIRST EPSS: probability of exploitation in the next 30 days">EPSS ${Math.round(i.epss * 100)}%</span>`);
    i.cves.slice(0, 2).forEach((c) => t.push(`<span class="tag cy">${esc(c)}</span>`));
    i.industries.slice(0, 2).forEach((x) => t.push(`<span class="tag">${esc(x.label)}</span>`));
    return t.join("");
  }

  /* ------------------------------------------------------------------ frame */
  function frame() {
    const gen = new Date(S.generated_at);
    const ageH = (Date.now() - gen) / 36e5;
    $("#ro-data").innerHTML = `<i class="dot ${ageH > 3 ? "stale" : ""}"></i>${ageH > 3 ? "STALE" : "FRESH"}`;
    $("#ro-upd").textContent = fmtTime(S.generated_at, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }) + " ET";
    $("#ro-win").textContent = `LAST ${S.lookback_days} DAYS`;
    $("#ro-src").textContent = `${S.sources.ok}/${S.sources.total} OK`;
    $("#ro-items").textContent = `${S.items.length} SIGNALS`;
    const tick = () => { $("#ro-clock").textContent = new Date().toLocaleTimeString("en-US", { hour12: false }); };
    tick(); setInterval(tick, 1000);
    $("#bar-main").textContent = `CTI · ${S.items.length} deduplicated signals · ${S.themes.length} themes · live from ${S.sources.total} sources`;
    $("#rail-fill").innerHTML = `SIG ${S.items.length}<br>THM ${S.themes.length}<br>SRC ${S.sources.ok}/${S.sources.total}${M ? `<br>MKT ${M.stories.length}` : ""}`;
  }

  /* ------------------------------------------------------------------ 01 brief */
  function ctiBrief() {
    const rows = [];
    const kr = S.kev_recent || [];
    const wkAgo = new Date(Date.now() - 7 * 864e5).toISOString().slice(0, 10);
    const kwk = kr.filter((k) => (k.added || "") >= wkAgo);
    if (kwk.length) {
      const due = kwk.slice().sort((a, b) => (a.due || "").localeCompare(b.due || ""))[0];
      const vendors = [...new Set(kwk.map((k) => k.vendor))].slice(0, 4);
      const inFeed = S.items.filter((i) => i.kev && (i.kev.added || "") >= wkAgo).length;
      rows.push({ stat: kwk.length, sl: "added to CISA's Known Exploited list this week",
        h: `Confirmed exploitation: ${vendors.join(", ")}`,
        b: `${kwk.slice(0, 4).map((k) => `${k.cve} (${k.vendor} ${k.product})`).join("; ")}${kwk.length > 4 ? "…" : ""}. Earliest federal deadline: ${due.cve}, due ${fmtDay(due.due)}.${inFeed ? ` ${plural(inFeed, "story")} in this week's feed cover them.` : ""}`,
        sw: `KEV is proof, not prediction: patch these ahead of everything scored by severity alone.${kwk.some((k) => k.ransomware) ? " At least one is used in ransomware campaigns." : ""}` });
    }
    const hot = S.items.filter(urgent);
    if (hot.length) {
      const cves = counts(hot, (i) => i.cves).slice(0, 4).map(([c]) => c);
      const prods = counts(hot, (i) => i.products).slice(0, 3).map(([p]) => p);
      rows.push({ stat: hot.length, sl: "stories flag active exploitation or a zero-day",
        h: prods.length ? `Exploitation is concentrated on ${prods.slice(0, 2).join(" and ")}` : "Active exploitation in the window",
        b: `${plural(hot.length, "story")} out of ${S.items.length} carry an actively-exploited or zero-day flag${cves.length ? `, most often naming ${cves.join(", ")}` : ""}.`,
        sw: cves.length ? `Patch-now list for the week: ${cves.join(", ")}.` : "Check the Priority view for affected products." });
    }
    const t = S.themes[0];
    if (t) {
      const f = t.features || {};
      const bits = [f.affected_products, f.threat_categories, f.affected_industries].map((x) => (x || []).slice(0, 2).map(humanize).join(", ")).filter(Boolean);
      rows.push({ stat: t.articles, sl: `articles in the week's top theme`, h: t.label,
        b: `${plural(t.articles, "article")} across ${plural(t.stories, "story")}, ${Math.round(t.cohesion * 100)}% cohesion.${t.member_cves.length ? ` CVEs in the theme: ${t.member_cves.slice(0, 4).join(", ")}.` : ""}`,
        sw: bits.length ? `What ties it together: ${bits.join(" · ")}.` : "Open Themes to see every story in the cluster." });
    }
    const nov = (S.forward_signals.novelty || {}).cves || [];
    if (nov.length) rows.push({ stat: nov.length, sl: "CVEs seen for the first time", h: "New vulnerabilities entered the conversation",
      b: nov.slice(0, 3).map((n) => `${n.value} (first from ${n.first_source}, ${ago(n.first_published)})`).join("; ") + ".",
      sw: "First mentions are the cheapest time to check exposure: nobody is exploiting at scale yet." });
    const conv = (S.forward_signals.convergence || []).filter((c) => c.first_observation);
    if (conv.length) rows.push({ stat: conv.length, sl: "new CVE + product pairings", h: "Vulnerabilities are being tied to new products",
      b: [...new Set(conv.map((c) => c.pair))].slice(0, 4).join("; ") + ".", sw: "A first-time pairing often means a wider blast radius than the original advisory." });
    const per = (S.forward_signals.persistence || []).slice().sort((a, b) => b.weeks_observed - a.weeks_observed)[0];
    if (per) rows.push({ stat: `${per.weeks_observed} wks`, sl: `still active: ${per.value}`, h: `${per.value} will not go away`,
      b: `Observed in ${per.weeks_observed} consecutive weeks of coverage (${humanize(per.axis)}).`, sw: "Persistence is the signal that it belongs in your standing hunt list, not this week's news." });
    if (M && M.headline_risk && M.headline_risk[0]) {
      const r = M.headline_risk[0];
      rows.push({ stat: r.stories, sl: `threat stories name ${r.name} (${r.ticker})`, h: `Where threat meets market: ${r.name}`,
        b: `${plural(r.stories, "threat story")} this week name ${r.name} products${r.urgent ? `, ${r.urgent} flagged actively exploited or zero-day` : ""}.`,
        sw: "Open the Market Desk for the rest of the board." });
    }
    return rows;
  }
  function briefRows(rows) {
    return `<div class="brief">${rows.map((r) => `<div class="brow"><div><div class="stat">${esc(r.stat)}</div><div class="sl">${esc(r.sl)}</div></div>
      <div><h4>${esc(r.h)}</h4><p>${esc(r.b)}</p>${r.sw ? `<div class="sw"><b>SO WHAT</b>${esc(r.sw)}</div>` : ""}</div></div>`).join("")}</div>`;
  }
  const briefText = (rows, title) => `${title}\n\n` + rows.map((r) => `• ${r.h} — ${r.stat} ${r.sl}. ${r.b}${r.sw ? ` So what: ${r.sw}` : ""}`).join("\n");

  function viewBrief() {
    const hot = S.items.filter(urgent).length;
    const novel = ((S.forward_signals.novelty || {}).cves || []).length;
    const rows = ctiBrief();
    const ids = byId();
    const top3 = S.top.slice(0, 3).map((id) => ids[id]).filter(Boolean);
    const wk = M ? M.kpis.this_week : null;
    $("#v-brief").innerHTML = head("01", "Brief", "Signal Brief",
      "Threat signal, not threat noise. The week in cyber threat intelligence, rebuilt every hour from public sources, filtered for CTI relevance and deduplicated.",
      `<span>Updated ${esc(fmtTime(S.generated_at, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))} ET</span><span>${S.funnel.collected} collected → ${S.funnel.rendered} kept</span>`) + `
      <div class="wrap">
        <div class="tiles" style="margin-bottom:26px">
          <div class="tile"><b>${S.items.length}</b><span>deduplicated CTI signals, last ${S.lookback_days} days</span></div>
          <div class="tile"><b>${hot}</b><span>actively exploited or zero-day</span></div>
          <div class="tile"><b>${S.themes.length}</b><span>detected themes across sources</span></div>
          <div class="tile"><b>${novel}</b><span>CVEs seen for the first time</span></div>
          ${wk ? `<div class="tile"><b>${money(M.kpis.window.deal_value_musd)}</b><span>security M&amp;A disclosed, last ${M.lookback_days} days</span></div>` : ""}
        </div>
        <div class="panel"><div class="ptitle"><span class="pill">This week</span>What matters<small><button class="btn copy" id="copy-brief">Copy talking points</button></small></div>${briefRows(rows)}</div>
        <div class="panel"><div class="ptitle"><span class="pill">Priority</span>Top signals<small><a href="#/priority">All 10 →</a></small></div>
          <div class="items">${top3.map((i, n) => itemCard(i, n)).join("")}</div></div>
      </div>`;
    $("#copy-brief").onclick = () => copy(briefText(rows, `PHANTOMSignal brief — ${fmtTime(S.generated_at, { month: "short", day: "numeric" })}`));
  }
  function itemCard(i, n) {
    return `<article class="item"><div class="rk ${n < 3 ? "top" : ""}">${String(n + 1).padStart(2, "0")}</div><div>
      <div class="im"><span>${esc(i.source)}</span><time datetime="${esc(i.published)}">${esc(ago(i.published))}</time><span>${esc(i.theme.label)}</span></div>
      <h3><a href="${esc(safe(i.link))}" ${ext}>${esc(i.title)}</a></h3><p>${esc(i.summary.slice(0, 320))}${i.summary.length > 320 ? "…" : ""}</p>
      <div class="tags">${tagsFor(i)}</div></div></article>`;
  }

  /* ------------------------------------------------------------------ 02 priority (running log) */
  function viewPriority() {
    const log = S.priority_log || [];
    const days = S.priority_keep_days || 30;
    const wk = Date.now() - 7 * 864e5;
    const thisWeek = log.filter((x) => new Date(x.first_prioritized) >= wk).length;
    const perDay = log.length ? (log.length / days).toFixed(1) : "0";
    $("#v-priority").innerHTML = head("02", "Priority", "Priority Log",
      `Every signal that has made the top 10 in the last ${days} days, in priority order: what's on the board now first, then by the highest rank each signal reached. The board is re-ranked hourly, with anything newly added to CISA's Known Exploited Vulnerabilities list ranked first. Click any column to sort.`) + `
      <div class="wrap"><div class="tiles" style="margin-bottom:24px">
        <div class="tile"><b>${log.filter((x) => x.live).length}</b><span>on the board right now</span></div>
        <div class="tile"><b>${thisWeek}</b><span>prioritized in the last 7 days</span></div>
        <div class="tile"><b>${log.length}</b><span>prioritized in the last ${days} days</span></div>
        <div class="tile"><b>${perDay}</b><span>new priority signals per day</span></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-bottom:6px">
        <label class="search" style="flex:1;min-width:260px"><span class="sr">Search the log</span><input id="pq" type="search" placeholder="Search the priority log" value="${esc(state.pq || "")}"></label>
        <div class="chips">${[["all", "All"], ["live", "On the board"], ["off", "Rolled off"]].map(([k, l]) => `<button class="chip ${(state.pf || "all") === k ? "on" : ""}" data-pf="${k}">${l}</button>`).join("")}</div>
      </div>
      <div id="plog"></div></div>`;
    $("#pq").oninput = (e) => { state.pq = e.target.value; drawLog(); };
    $$("[data-pf]", $("#v-priority")).forEach((b) => b.onclick = () => { state.pf = b.dataset.pf; viewPriority(); });
    drawLog();
  }
  // Priority order: on the board now (by current rank) first, then by best rank reached, then most recent.
  const prioKey = (x) => [x.live ? 0 : 1, x.live ? x.rank : x.best_rank, -new Date(x.last_prioritized).getTime()];
  const boardHours = (x) => Math.max(0, (new Date(x.last_prioritized) - new Date(x.first_prioritized)) / 36e5);
  const exploitScore = (x) => (x.kev ? 2 : 0) + (x.epss || 0);
  const LOG_COLS = [
    { k: "signal", h: "Signal", sort: (x) => x.title.toLowerCase() },
    { k: "prio", h: "Rank", sort: prioKey, n: 1 },
    { k: "exploit", h: "Exploited", sort: (x) => -exploitScore(x) },
    { k: "threat", h: "Category", sort: (x) => (x.threat || "").toLowerCase() },
    { k: "source", h: "Source", sort: (x) => (x.source || "").toLowerCase() },
    { k: "first", h: "Flagged", sort: (x) => -new Date(x.first_prioritized).getTime(), n: 1 },
    { k: "board", h: "On board", sort: (x) => -boardHours(x), n: 1 },
  ];
  function cmp(a, b) {
    if (Array.isArray(a)) { for (let i = 0; i < a.length; i++) { const c = cmp(a[i], b[i]); if (c) return c; } return 0; }
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function drawLog() {
    const q = (state.pq || "").toLowerCase().trim(), f = state.pf || "all";
    const col = LOG_COLS.find((c) => c.k === (state.psort || "prio")) || LOG_COLS[1];
    const dir = state.pdir || 1;
    const list = (S.priority_log || []).filter((x) => (f === "all" || (f === "live" ? x.live : !x.live))
      && (!q || [x.title, x.source, x.threat, x.theme, ...(x.cves || [])].join(" ").toLowerCase().includes(q)))
      .sort((a, b) => dir * cmp(col.sort(a), col.sort(b)) || cmp(prioKey(a), prioKey(b)));
    const dur = (x) => { const h = boardHours(x); return h < 1 ? "1 build" : h < 48 ? `${Math.round(h)}h` : `${Math.round(h / 24)}d`; };
    const exploit = (x) => [x.kev ? `<span class="tag hot" title="CISA KEV, added ${esc(x.kev.added)}">KEV · due ${esc(fmtDay(x.kev.due))}</span>` : "",
      x.epss ? `<span class="tag ${x.epss >= 0.5 ? "hot" : "cy"}">EPSS ${Math.round(x.epss * 100)}%</span>` : ""].join("") || `<span class="dim">—</span>`;
    $("#plog").innerHTML = list.length ? `<div class="meta" style="margin:10px 0 8px">${plural(list.length, "signal")} · sorted by ${esc(col.k === "prio" ? "priority" : col.h.toLowerCase())}${dir < 0 ? " (reversed)" : ""} · click a column to sort</div>
      <div class="tablewrap"><table class="t ptable"><colgroup><col style="width:38%"><col style="width:9%"><col style="width:13%"><col style="width:13%"><col style="width:11%"><col style="width:8%"><col style="width:8%"></colgroup><thead><tr>${LOG_COLS.map((c) => `<th class="${c.n ? "n" : ""} ${c.k === col.k ? "sorted" : ""}" data-sort="${c.k}" aria-sort="${c.k === col.k ? (dir > 0 ? "ascending" : "descending") : "none"}"><button>${c.h}${c.k === col.k ? (dir > 0 ? " ▲" : " ▼") : ""}</button></th>`).join("")}</tr></thead><tbody>
      ${list.map((x) => `<tr class="${x.live ? "live" : ""}">
        <td class="sigcell"><a href="${esc(safe(x.link))}" ${ext}>${esc(x.title)}</a>${x.summary ? `<div class="sum">${esc(x.summary.slice(0, 260))}</div>` : ""}${(x.cves || []).length ? `<div class="cv">${x.cves.slice(0, 3).map(esc).join(" · ")}</div>` : ""}</td>
        <td class="n">${x.live ? `<span class="prio live">#${x.rank}</span><span class="st">live</span>` : `<span class="prio">#${x.best_rank}</span><span class="st">best · rolled off</span>`}</td>
        <td>${exploit(x)}</td>
        <td>${esc(x.threat || "—")}${x.theme ? `<div class="dim">${esc(x.theme)}</div>` : ""}</td>
        <td>${esc(x.source || "")}</td>
        <td class="n">${esc(fmtTime(x.first_prioritized, { month: "short", day: "numeric" }))}<div class="dim">${esc(fmtTime(x.first_prioritized, { hour: "numeric", minute: "2-digit" }))}</div></td>
        <td class="n">${dur(x)}</td></tr>`).join("")}</tbody></table></div>` : `<div class="empty">Nothing in the log matches.</div>`;
    $$("th[data-sort]", $("#plog")).forEach((th) => th.onclick = () => {
      const k = th.dataset.sort;
      state.pdir = state.psort === k ? -(state.pdir || 1) : 1;
      state.psort = k; drawLog();
    });
  }

  /* ------------------------------------------------------------------ 03 themes */
  function viewThemes() {
    const fs = S.forward_signals || {};
    const maxA = Math.max(1, ...S.themes.map((t) => t.articles));
    const list = (arr, f) => arr.length ? `<ul>${arr.map(f).join("")}</ul>` : `<div class="empty">Nothing this run.</div>`;
    const sig = [
      ["Novelty", "first-time CVEs, actors, products", [...((fs.novelty || {}).cves || []), ...((fs.novelty || {}).actors || []), ...((fs.novelty || {}).products || [])],
        (n) => `<li><b>${esc(n.value)}</b><span>${esc(n.first_source || "")}</span></li>`],
      ["Convergence", "new pairings", [...new Map((fs.convergence || []).map((c) => [c.pair, c])).values()].slice(0, 8), (c) => `<li><b>${esc(c.pair)}</b><span>${c.first_observation ? "new" : ""}</span></li>`],
      ["Persistence", "weeks in coverage", (fs.persistence || []).slice(0, 8), (p) => `<li><b>${esc(p.value)}</b><span>${p.weeks_observed} wks</span></li>`],
      ["Drift", "actors on new targets", (fs.drift || []).slice(0, 8), (d) => `<li><b>${esc(d.actor)}</b><span>${esc([...(d.new_products || []), ...(d.new_industries || []).map(humanize)].slice(0, 2).join(", "))}</span></li>`],
      ["Velocity", "accelerating coverage", (fs.velocity || []).slice(0, 8), (v) => `<li><b>${esc(v.value || v.label || v.pair || "")}</b><span>${esc(v.ratio || v.count || "")}</span></li>`],
      ["Leading edge", "seen first in primary research", (fs.leading_edge || []).slice(0, 8), (v) => `<li><b>${esc(v.value || v.label || "")}</b><span>${esc(v.first_source || "")}</span></li>`],
    ];
    $("#v-themes").innerHTML = head("03", "Themes", "Detected Themes",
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
    const chipRow = (type, arr, labelOf) => arr.map(([k, label, n]) => `<button class="chip ${state[type] === k ? "on" : ""}" data-t="${type}" data-k="${esc(k)}">${esc(labelOf ? labelOf(label) : label)} <i>${n}</i></button>`).join("");
    const themeOpts = S.themes.map((t) => [t.key, t.label, t.articles]);
    $("#v-feed").innerHTML = head("04", "Feed", "Signal Feed", "Every kept item, newest first. Search, or narrow by threat category, industry, source cohort or theme.") + `
      <div class="wrap"><label class="search"><span class="sr">Search</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="color:var(--t3)"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>
        <input id="q" type="search" placeholder="Search titles, summaries, CVEs, actors, sources" value="${esc(state.q)}"><kbd>Ctrl K</kbd></label>
      <div class="filters">
        <div class="fl"><b>Threat</b><div class="chips">${chipRow("threat", S.threat_categories.map((x) => [x.key, x.label, x.count]))}</div></div>
        <div class="fl"><b>Industry</b><div class="chips">${chipRow("industry", S.industries.map((x) => [x.key, x.label, x.count]))}</div></div>
        <div class="fl"><b>Cohort</b><div class="chips">${chipRow("cohort", Object.entries(S.cohorts).filter(([, c]) => c.items).map(([k, c]) => [k, c.label, c.items]))}</div></div>
        <div class="fl"><b>Theme</b><div class="chips">${chipRow("theme", themeOpts)}</div></div>
        <div class="fl"><b>Exploited</b><div class="chips"><button class="chip ${state.kev ? "on" : ""}" data-t="kev" data-k="1">On CISA KEV <i>${S.items.filter((i) => i.kev).length}</i></button></div></div>
      </div><div class="meta" id="feed-count"></div><div id="feed-list"></div></div>`;
    $("#q").oninput = (e) => { state.q = e.target.value; state.limit = 60; renderFeedList(); };
    $$(".chip", $("#v-feed")).forEach((c) => c.onclick = () => { const t = c.dataset.t; state[t] = state[t] === c.dataset.k ? null : c.dataset.k; state.limit = 60; viewFeed(); });
    renderFeedList();
  }
  function filtered() {
    const q = state.q.trim().toLowerCase();
    return S.items.filter((i) => (!state.threat || i.threat.key === state.threat)
      && (!state.industry || i.industries.some((x) => x.key === state.industry))
      && (!state.cohort || i.cohort === state.cohort)
      && (!state.theme || i.themes.includes(state.theme))
      && (!state.kev || i.kev)
      && (!q || [i.title, i.summary, i.source, ...i.cves, ...i.actors, ...i.products].join(" ").toLowerCase().includes(q)));
  }
  function renderFeedList() {
    const list = filtered();
    const active = ["threat", "industry", "cohort", "theme", "kev"].filter((k) => state[k]);
    $("#feed-count").innerHTML = `<span>${list.length} of ${S.items.length} signals</span>${active.length || state.q ? `<button class="btn" id="clr" style="min-height:28px">Clear filters</button>` : ""}`;
    const c = $("#clr"); if (c) c.onclick = () => { Object.assign(state, { q: "", threat: null, industry: null, cohort: null, theme: null, kev: null }); viewFeed(); };
    $("#feed-list").innerHTML = list.length ? `<div class="items" style="border:0">${list.slice(0, state.limit).map((i) => `
      <div class="row"><time datetime="${esc(i.published)}">${esc(fmtTime(i.published, { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))}</time>
      <span class="src">${esc(i.source)}</span><div><a href="${esc(safe(i.link))}" ${ext}>${esc(i.title)}</a><span class="tags">${tagsFor(i)}</span></div></div>`).join("")}</div>
      ${list.length > state.limit ? `<button class="btn more" id="more">Show ${Math.min(60, list.length - state.limit)} more</button>` : ""}` : `<div class="empty">No signals match. Try clearing a filter.</div>`;
    const m = $("#more"); if (m) m.onclick = () => { state.limit += 60; renderFeedList(); };
  }

  /* ------------------------------------------------------------------ 05 market desk */
  function viewMarket() {
    const v = $("#v-market");
    if (!M) { v.innerHTML = head("05", "Market", "Market Desk", "Market data has not been generated yet. It appears after the next pipeline run."); return; }
    const tabs = [["segment", "Segment"], ["brief", "Market brief"], ["deals", "Deal tape"], ["earnings", "Earnings & tape"], ["themes", "Theme momentum"], ["risk", "Headline risk"], ["method", "Method"]];
    const k = M.kpis;
    const d = (a, b) => `<em class="${cls(a - b)}">${sign(a - b)} vs prior week</em>`;
    v.innerHTML = head("05", "Market", "Market Desk",
      "The security market as a broadcast console: deals, funding, earnings, launches and the stocks behind them, with a segment rundown ready to read on air.",
      `<span>Updated ${esc(fmtTime(M.generated_at, { weekday: "short", month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }))} ET</span><span>${M.stories.length} stories · ${M.lookback_days}-day window</span>${M.kpis.window.stories < 40 ? `<span class="note">Early data: read directions, not exact sizes</span>` : ""}`) + `
      <div class="wrap"><div class="tiles" style="margin-bottom:24px">
        <div class="tile"><b>${k.this_week.deals}</b><span>M&amp;A deals this week</span>${d(k.this_week.deals, k.prior_week.deals)}</div>
        <div class="tile"><b>${money(k.window.deal_value_musd)}</b><span>disclosed M&amp;A, ${M.lookback_days} days</span><em>${k.window.deals} deals</em></div>
        <div class="tile"><b>${k.this_week.rounds}</b><span>funding rounds this week</span>${d(k.this_week.rounds, k.prior_week.rounds)}</div>
        <div class="tile"><b>${money(k.window.funding_musd)}</b><span>raised, ${M.lookback_days} days</span><em>${k.window.rounds} rounds</em></div>
        <div class="tile"><b>${k.window.earnings}</b><span>earnings stories, ${M.lookback_days} days</span><em>${k.window.launches} product launches</em></div>
      </div>
      <div class="tabs" role="tablist">${tabs.map(([key, l]) => `<button role="tab" data-tab="${key}" class="${state.deskTab === key ? "on" : ""}">${l}</button>`).join("")}</div>
      <div id="desk-body"></div></div>`;
    $$(".tabs button", v).forEach((b) => b.onclick = () => { state.deskTab = b.dataset.tab; viewMarket(); });
    ({ segment: deskSegment, brief: deskBrief, deals: deskDeals, earnings: deskEarnings, themes: deskThemes, risk: deskRisk, method: deskMethod }[state.deskTab])();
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
        <div class="bhead"><span class="slot">${esc(b.slot)}</span><span class="ty">${esc(b.type)}</span><span class="secs">${b.seconds}s</span>
          <label onclick="event.stopPropagation()"><input type="checkbox" data-i="${i}" ${state.off.has(i) ? "" : "checked"}> In rundown</label></div>
        <div class="bbody"><div class="chy">${esc(b.chyron)}</div>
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
  function deskBrief() {
    const rows = M.brief.map((b) => ({ stat: b.stat, sl: b.stat_label, h: b.headline, b: b.body, sw: b.so_what }));
    $("#desk-body").innerHTML = `<div class="panel"><div class="ptitle"><span class="pill">Market brief</span>The week in the security market<small><button class="btn" id="copy-mb">Copy talking points</button></small></div>${briefRows(rows)}</div>`;
    $("#copy-mb").onclick = () => copy(briefText(rows, `Cyber market brief — ${M.segment.date}`));
  }
  function storyTable(list, cols) {
    return list.length ? `<div class="panel" style="padding:8px 14px"><table class="t"><thead><tr>${cols.map((c) => `<th class="${c.n ? "n" : ""}">${c.h}</th>`).join("")}</tr></thead><tbody>${list.map((s) => `<tr>${cols.map((c) => `<td class="${c.n ? "n" : ""}">${c.f(s)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : `<div class="empty">Nothing in the window yet.</div>`;
  }
  const storyLink = (s) => `<a href="${esc(safe((s.sources[0] || {}).link || "#"))}" ${ext}>${esc(s.headline)}</a><div class="meta" style="margin-top:4px">${s.sources.slice(0, 3).map((x) => esc(x.source)).join(" · ")}${s.source_count > 1 ? ` · ${s.source_count} outlets` : ""}</div>`;
  const when = (s) => `<span class="mono" style="font-size:12px;color:var(--t3)">${esc(fmtTime(s.first_seen, { month: "short", day: "numeric" }))}</span>`;
  function deskDeals() {
    $("#desk-body").innerHTML = storyTable(M.deals, [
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
      : `<div class="panel"><div class="ptitle"><span class="pill">Tape</span>Security stocks</div><p style="margin:0;color:var(--t2)">Prices are fetched from Stooq on each pipeline run. None are available in this build.</p></div>`;
    $("#desk-body").innerHTML = storyTable(M.earnings, [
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
      <p style="margin:0">Every hour the pipeline reads trade press, Google News queries, SEC 8-K filings for public security companies, daily closes from Stooq, and the CTI feed's own sources, which already carry vendor and deal news that the CTI views filter out.</p>
      <p style="margin:0">Each headline is sorted into M&amp;A, funding, IPO, earnings, layoffs, leadership, stock moves, launches or partnerships by fixed rules. Companies are matched against a watchlist with tickers; deal values, valuations, growth rates, guidance and share moves are pulled from the headline and summary. Stories that describe the same event are merged and kept in a ${M.lookback_days}-day window and a longer ledger, so the trends survive after news feeds roll over.</p>
      <p style="margin:0">Nothing on the desk is generated by a language model. The segment is ranked by deal size, public-company involvement, outlet count and recency; talking points use only extracted facts plus a fixed framing line per theme. Check the linked sources before going on air.</p></div></div>
      ${ss.length ? storyTable(ss.map((x) => ({ ...x })), [{ h: "Source", f: (x) => esc(x.name) }, { h: "Status", f: (x) => `<span class="st ${x.status === "ok" ? "ok" : "bad"}">${esc(x.status)}</span>` }, { h: "Items", n: 1, f: (x) => x.items ?? 0 }])
        : `<div class="panel"><p style="margin:0;color:var(--t2)">Source status appears after the first scheduled run. Inputs this build: ${esc(JSON.stringify(M.inputs || {}))}</p></div>`}`;
  }

  /* ------------------------------------------------------------------ 06 compete bench */
  const LENS_LABEL = { seller: "Seller", customer: "Customer", marketing: "Marketing" };
  function viewCompete() {
    const v = $("#v-compete");
    const C = M && M.compete;
    if (!C || !C.bench.length) { v.innerHTML = head("06", "Compete", "Compete Bench", "Competitor data appears after the next pipeline run."); return; }
    const lens = state.lens || "seller";
    const vend = C.bench.find((b) => b.name === state.vendor) || C.bench[0];
    const active = C.bench.filter((b) => b.moves).length;
    const top = C.bench.slice().sort((a, b) => b.moves - a.moves)[0];
    const loud = C.bench.slice().sort((a, b) => b.research - a.research)[0];
    const lensBar = `<div class="chips lens" role="tablist" aria-label="Lens">${Object.entries(LENS_LABEL).map(([k, l]) => `<button class="chip ${lens === k ? "on" : ""}" data-lens="${k}">${l} lens</button>`).join("")}</div>`;
    const mx = Math.max(1, ...C.matrix.rows.flatMap((r) => Object.values(r.cells)));
    v.innerHTML = head("06", "Compete", "Compete Bench",
      `${C.bench.length} competitors tracked across deals, launches, partnerships, earnings, leadership, pricing and channel moves, plus the research they publish. Switch the lens to read every move as a seller, a customer, or a marketer.`,
      `<span>Window: last ${M.lookback_days} days</span><span>${C.moves.length} competitor moves</span>`) + `
      <div class="wrap">
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;align-items:center;margin-bottom:20px">${lensBar}<button class="btn" id="copy-bc">Copy ${esc(vend.name)} battlecard</button></div>
        <div class="tiles" style="margin-bottom:24px">
          <div class="tile"><b>${active}/${C.bench.length}</b><span>competitors made a move this month</span></div>
          <div class="tile"><b>${C.moves.length}</b><span>moves logged, last ${M.lookback_days} days</span></div>
          <div class="tile"><b>${esc(top.name)}</b><span>most active (${plural(top.moves, "move")})</span></div>
          <div class="tile"><b>${esc(loud.name)}</b><span>loudest researcher (${loud.voice_pct}% share of voice)</span></div>
        </div>
        ${C.shifts.length ? `<div class="panel"><div class="ptitle"><span class="pill">Market shifts</span>How the field is moving<small>${LENS_LABEL[lens]} lens</small></div>
          ${briefRows(C.shifts.map((x) => ({ stat: x.stat, sl: x.stat_label, h: x.headline, b: x.body, sw: x.lens[lens] })))}</div>` : ""}
        <div class="panel"><div class="ptitle"><span class="pill">Bench</span>Competitors<small>click a vendor for its moves</small></div>
          <div class="bench">${C.bench.map((b) => `<button class="vcard ${b.name === vend.name ? "sel" : ""} ${b.home ? "home" : ""}" data-v="${esc(b.name)}">
            <div class="vh"><b>${esc(b.name)}</b>${b.ticker ? `<span class="mono">${esc(b.ticker)}${b.quote && b.quote.d5 != null ? ` <i class="${cls(b.quote.d5)}">${sign(b.quote.d5, 1)}%</i>` : ""}</span>` : ""}</div>
            <div class="vs"><div><b>${b.moves}</b><span>moves</span></div><div><b>${b.research}</b><span>research</span></div><div><b class="${b.risk_urgent ? "down" : ""}">${b.risk}</b><span>threat news</span></div></div>
            <div class="vt">${esc(b.themes.slice(0, 2).join(" · ") || "No moves logged this window")}</div></button>`).join("")}</div></div>
        <div class="panel"><div class="ptitle"><span class="pill">${esc(vend.name)}</span>Moves &amp; what they mean<small>${LENS_LABEL[lens]} lens</small></div>
          ${vend.latest.length || C.moves.some((m) => m.vendor === vend.name) ? `<div class="zebra">${C.moves.filter((m) => m.vendor === vend.name).map((m) => `
            <div class="mv"><div class="mvh"><span class="tag cy">${esc(m.play_label)}</span><time>${esc(fmtTime(m.date, { month: "short", day: "numeric" }))}</time>${m.theme ? `<span class="mono" style="color:var(--t3);font-size:12px">${esc(m.theme)}</span>` : ""}${m.amount ? `<span class="mono" style="color:var(--ink);font-size:12px">${esc(m.amount)}</span>` : ""}</div>
            <a href="${esc(safe(m.link))}" ${ext}>${esc(m.headline)}</a>${m.source ? `<span class="mono" style="color:var(--t3);font-size:12px"> · ${esc(m.source)}</span>` : ""}
            <p class="take"><b>${LENS_LABEL[lens].toUpperCase()}</b>${esc(m.lens[lens])}</p></div>`).join("")}</div>`
            : `<div class="empty">No ${esc(vend.name)} moves in the window. It published ${plural(vend.research, "research post")}${vend.risk ? ` and was named in ${plural(vend.risk, "threat story")}` : ""}.</div>`}
          ${Object.keys(vend.plays).length ? `<div class="meta" style="margin-top:12px">${Object.entries(vend.plays).map(([k, n]) => `<span>${esc(k)} ${n}</span>`).join("")}</div>` : ""}
        </div>
        <div class="panel" style="overflow-x:auto"><div class="ptitle"><span class="pill">Matrix</span>Where competitors are showing up<small>stories per segment, last ${M.lookback_days} days</small></div>
          <table class="t heat"><thead><tr><th>Vendor</th>${C.matrix.themes.map((t) => `<th class="n">${esc(t.label)}</th>`).join("")}</tr></thead><tbody>
          ${C.matrix.rows.map((r) => `<tr class="${r.home ? "home" : ""}"><td><b style="color:var(--ink)">${esc(r.name)}</b></td>${C.matrix.themes.map((t) => { const n = r.cells[t.key] || 0; return `<td class="n"><span class="cell" style="background:rgba(63,216,245,${n ? 0.12 + 0.6 * n / mx : 0})">${n || "·"}</span></td>`; }).join("")}</tr>`).join("")}</tbody></table></div>
        <div class="panel"><div class="ptitle"><span class="pill">Feed</span>All competitor moves<small>newest first</small></div>
          <div class="zebra">${C.moves.slice(0, 60).map((m) => `<div class="lrow"><time>${esc(fmtTime(m.date, { month: "short", day: "numeric" }))}</time><div class="lst"><b style="color:var(--ink);font-size:13.5px">${esc(m.vendor)}</b><span class="best">${esc(m.play_label)}</span></div>
            <div><a href="${esc(safe(m.link))}" ${ext}>${esc(m.headline)}</a><div class="lm"><span>${esc(m.lens[lens])}</span></div></div></div>`).join("")}</div></div>
      </div>`;
    $$("[data-lens]", v).forEach((b) => b.onclick = () => { state.lens = b.dataset.lens; viewCompete(); });
    $$(".vcard", v).forEach((b) => b.onclick = () => { state.vendor = b.dataset.v; viewCompete(); });
    $("#copy-bc").onclick = () => copy(battlecard(vend, C, lens));
  }
  function battlecard(b, C, lens) {
    const mv = C.moves.filter((m) => m.vendor === b.name);
    let t = `BATTLECARD — ${b.name}${b.ticker ? ` (${b.ticker})` : ""} — ${LENS_LABEL[lens]} lens — last ${M.lookback_days} days\n`;
    t += `Moves: ${b.moves} · Research posts: ${b.research} (${b.voice_pct}% of bench) · Threat-story mentions this week: ${b.risk}${b.risk_urgent ? ` (${b.risk_urgent} exploited/zero-day)` : ""}\n`;
    if (b.themes.length) t += `Showing up in: ${b.themes.join(", ")}\n`;
    mv.forEach((m) => { t += `\n• ${m.play_label} — ${m.headline}${m.amount ? ` (${m.amount})` : ""}\n  ${m.link || ""}\n  ${LENS_LABEL[lens]}: ${m.lens[lens]}\n`; });
    if (!mv.length) t += "\nNo logged moves in the window.\n";
    return t;
  }

  /* ------------------------------------------------------------------ 07 sources */
  function viewSources() {
    const f = S.funnel;
    const by = {};
    S.source_status.forEach((s) => (by[s.cohort] = by[s.cohort] || []).push(s));
    $("#v-sources").innerHTML = head("07", "Sources", "Sources & Health", `${S.sources.ok} of ${S.sources.total} sources returned data on the last run. Every source sits in a cohort, and every item can be traced back to where it came from.`) + `
      <div class="wrap"><div class="panel"><div class="ptitle"><span class="pill">Funnel</span>From collected to kept</div><div class="funnel tiles">
        ${[["collected", "collected"], ["non_english", "not English"], ["out_of_window", "older than window"], ["not_cti", "not CTI-relevant"], ["duplicates", "duplicates"], ["rendered", "kept"]]
          .map(([k, l]) => `<div class="tile"><b>${f[k]}</b><span>${l}</span></div>`).join("")}</div></div>
      ${S.vuln_status ? `<div class="panel"><div class="ptitle"><span class="pill">Enrichment</span>Exploitation data joined by CVE</div><div class="tiles">
        <div class="tile"><b>${S.vuln_status.cves_seen || 0}</b><span>CVEs mentioned in collected items</span></div>
        <div class="tile"><b>${S.vuln_status.kev_matched || 0}</b><span>on CISA KEV${S.vuln_status.kev && S.vuln_status.kev.catalog_version ? ` · catalog ${esc(S.vuln_status.kev.catalog_version)}` : ""}</span></div>
        <div class="tile"><b>${(S.vuln_status.epss && S.vuln_status.epss.scored) || 0}</b><span>scored by FIRST EPSS${S.vuln_status.epss && S.vuln_status.epss.status !== "ok" ? " (partial this run)" : ""}</span></div>
      </div></div>` : ""}
      <div class="cgrid">${Object.entries(S.cohorts).map(([k, c]) => `<div class="cbox"><h4>${esc(c.label)}</h4><p>${esc(c.description)}</p>
        <ul>${(by[k] || []).sort((a, b) => a.name.localeCompare(b.name)).map((s) => `<li><a href="${esc(safe(s.url))}" ${ext}>${esc(s.name)}</a><span class="st ${s.status === "ok" ? "ok" : "bad"}">${s.status === "ok" ? `${s.in_window} new` : esc(s.status)}</span></li>`).join("")}</ul></div>`).join("")}</div></div>`;
  }

  /* ------------------------------------------------------------------ 07 about */
  function viewAbout() {
    $("#v-about").innerHTML = head("08", "About", "About PHANTOMSignal", "") + `<div class="wrap"><div class="panel"><div style="display:grid;gap:12px;max-width:820px;color:var(--t2)">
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
      const pool = S.items.map((i) => ({ t: i.title, s: `${i.source} · ${i.threat.label}`, href: safe(i.link), ext: true }))
        .concat(M ? M.stories.map((s) => ({ t: s.headline, s: `Market · ${s.type_label}`, href: safe((s.sources[0] || {}).link), ext: true })) : [])
        .concat([["Brief", "#/brief"], ["Priority", "#/priority"], ["Themes", "#/themes"], ["Feed", "#/feed"], ["Market Desk", "#/market"], ["Compete Bench", "#/compete"], ["Sources", "#/sources"]].map(([t, h]) => ({ t, s: "View", href: h })));
      res = (q ? pool.filter((x) => (x.t + " " + x.s).toLowerCase().includes(q)) : pool.filter((x) => x.s === "View")).slice(0, 12);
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
        ctx.fillStyle = `rgba(127,240,255,${(.12 + .5 * fl) * c.fade})`;
        ctx.fillText(c.v, c.x, c.y);
      }
      if (!still && t % 6 === 0) spawn();
      drips = drips.filter((d) => d.a > .02 && d.y < H);
      for (const d of drips) { d.y += d.vy; d.a *= .985; ctx.fillStyle = `rgba(139,242,255,${d.a})`; ctx.fillText(d.v, d.x, d.y); if (Math.random() < .02) d.v = d.v === "0" ? "1" : "0"; }
      ctx.setTransform(dpr * scale, 0, 0, dpr * scale, dpr * ox, dpr * oy);
      const g = ctx.createLinearGradient(0, 0, 0, 512); g.addColorStop(.4, "rgba(95,232,255,.85)"); g.addColorStop(1, "rgba(95,232,255,0)");
      ctx.shadowColor = "rgba(63,216,245,.9)"; ctx.shadowBlur = 18; ctx.lineWidth = 5; ctx.lineJoin = "round"; ctx.strokeStyle = g; ctx.stroke(head);
      const blink = still ? 1 : (t % 520 < 8 ? .15 : .85 + .15 * Math.sin(t * .05));
      ctx.fillStyle = `rgba(242,254,255,${blink})`; ctx.shadowBlur = 24; ctx.fill(eyes); ctx.shadowBlur = 0;
      if (!still) raf = requestAnimationFrame(frame);
    }
    setup(); frame();
    let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { cancelAnimationFrame(raf); setup(); frame(); }, 200); });
    document.addEventListener("visibilitychange", () => { cancelAnimationFrame(raf); if (!document.hidden) frame(); });
  }

  /* ------------------------------------------------------------------ router */
  const views = { brief: viewBrief, priority: viewPriority, themes: viewThemes, feed: viewFeed, market: viewMarket, compete: viewCompete, sources: viewSources, about: viewAbout };
  function route() {
    const key = (location.hash.match(/^#\/(\w+)/) || [])[1] || "brief";
    const v = views[key] ? key : "brief";
    $$(".view").forEach((el) => el.classList.toggle("on", el.id === `v-${v}`));
    $$(".rail nav a").forEach((a) => a.classList.toggle("on", a.getAttribute("href") === `#/${v}`));
    views[v]();
    window.scrollTo({ top: 0 });
  }

  async function load() {
    if (window.__PHANTOM__) { S = window.__PHANTOM__.site; M = window.__PHANTOM__.market; }
    else {
      const [s, m] = await Promise.all([fetch("./site.json", { cache: "no-cache" }).then((r) => r.json()), fetch("./market.json", { cache: "no-cache" }).then((r) => r.ok ? r.json() : null).catch(() => null)]);
      S = s; M = m;
    }
    frame(); palette();
    window.addEventListener("hashchange", route);
    route();
    try { spectre(); } catch (e) { /* decorative only */ }
  }
  load().catch((e) => { $("#v-brief").classList.add("on"); $("#v-brief").innerHTML = `<div class="empty">Could not load feed data (${esc(e.message)}). Try reloading.</div>`; });
})();
