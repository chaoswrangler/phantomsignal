const fs = require("fs");
const path = require("path");

const feedPath = path.join(__dirname, "../docs/feed.json");
const outputPath = path.join(__dirname, "../docs/index.html");
const briefPath = path.join(__dirname, "../docs/brief/index.html");

const briefExists = fs.existsSync(briefPath);

const LOOKBACK_DAYS = 7;

const feed = JSON.parse(fs.readFileSync(feedPath, "utf8"));

// CISA KEV + FIRST EPSS enrichment written by vulnintel.py (optional; absent on first run)
let vulnIntel = { kev: {}, epss: {}, kev_recent: [], status: {} };
try { vulnIntel = { ...vulnIntel, ...JSON.parse(fs.readFileSync(path.join(__dirname, "../docs/vuln_intel.json"), "utf8")) }; } catch (e) { /* not yet generated */ }
function itemCves(item) {
  const t = item.taxonomy || {};
  const text = `${item.title || ""} ${item.summary || ""} ${(t.cve_ids || []).join(" ")}`;
  return Array.from(new Set((text.match(/CVE-\d{4}-\d{4,7}/gi) || []).map((c) => c.toUpperCase())));
}
// ---- Event model: one development, many articles ----
// The event key is the CVE the article is actually about: the first CVE in title+summary order
// (taxonomy order as fallback). Articles that merely mention another CVE don't merge into it.
// Roundups (Patch Tuesday, weekly vulnerability reports) list many CVEs; none of them is the subject.
const ROUNDUP = /patch tuesday|vulnerability (prioritization )?(report|roundup|recap|digest)|week(ly)? in review|weekly (recap|roundup|digest)|this week in|threat (roundup|digest)/i;
function primaryCve(item) {
  if (ROUNDUP.test(item.title || "")) return null;
  const text = `${item.title || ""} ${stripHtml(item.summary || "")}`;
  const inText = (text.match(/CVE-\d{4}-\d{4,7}/gi) || []).map((c) => c.toUpperCase());
  return inText[0] || (((item.taxonomy || {}).cve_ids || [])[0] || "").toUpperCase() || namedCveIn(item.title) || null;
}
/* Named vulnerabilities ("NemesIIS", "IIS2Bleed", "Java4Shell"): learn the name from headlines that carry
   both the name and the CVE, then use it everywhere that CVE appears, and to tie name-only headlines to the CVE. */
const CVE_NAMES = {}, NAME_TO_CVE = {};
const NICK_PRODUCTS = new Set("pingidm powershell screenconnect openjdk openemr cpanel iphone ipados macos ios github gitlab wordpress sharepoint fortios fortigate fortiweb fortimanager netscaler moveit vcenter vsphere esxi javascript typescript crowdstrike sentinelone teamviewer openssh openssl papercut connectwise sonicwall sonicos globalprotect chatgpt openai deepseek linkedin youtube airdrop ipv6 ipv4 asp.net dotnet nodejs node.js mongodb mysql postgresql mariadb jenkins kubernetes ollama langchain bleepingcomputer securityweek darkreading cyberscoop clickfix filefix n-central n-able pipewire weblogic activemq beyondtrust sharefile cloudtest citrix confluence jira bitbucket fortinet paloalto netweaver sapnetweaver struts tomcat websphere coldfusion exchange sharepoint onedrive outlook whatsapp wifi bluetooth macbook windows11 windows10 x64 x86 cve-".split(" "));
const VULN_NEXT = /^(?:flaw|flaws|vulnerability|vulnerabilities|bug|bugs|exploit|exploits|exploitation|exploit chain|exploit chains|chain|zero-day|rce|attack|attacks)\b/i;
function nicknameIn(title) {
  const t = String(title || "");
  const cands = [];
  for (const m of t.matchAll(/[‘'"“]([A-Za-z][A-Za-z0-9.-]{3,24})[’'"”]/g)) cands.push({ w: m[1], strong: true, at: m.index + m[0].length });
  for (const m of t.matchAll(/\b([A-Za-z]*[a-z][A-Z][A-Za-z0-9]*|[A-Za-z]+\d[A-Za-z][A-Za-z0-9]*|[A-Z][a-z]+[A-Z]{2,}[A-Za-z0-9]*)\b/g)) cands.push({ w: m[1], strong: false, at: m.index + m[0].length });
  for (const c of cands) {
    if (NICK_PRODUCTS.has(c.w.toLowerCase()) || /^CVE/i.test(c.w)) continue;
    const after = t.slice(c.at).replace(/^[’'"”]?\s*/, "");
    const lead = t.slice(0, c.at - c.w.length).trim() === "" && /^[:(]|^\(?CVE-/i.test(after);
    if (VULN_NEXT.test(after) || lead || /^\(CVE-/i.test(after) || (c.strong && /^(?:vulnerability|flaw|bug|exploit)/i.test(after))) return c.w;
  }
  const d = t.match(/\b(?:dubbed|named|nicknamed|codenamed|called)\s+[‘'"“]?([A-Z][A-Za-z0-9.-]{3,24})/);
  return d && !NICK_PRODUCTS.has(d[1].toLowerCase()) ? d[1] : null;
}
function learnCveNames(list) {
  const votes = {};
  list.forEach((it) => {
    const nick = nicknameIn(it.title);
    if (!nick) return;
    const text = `${it.title || ""} ${stripHtml(it.summary || "")}`;
    const cves = [...new Set((text.match(/CVE-\d{4}-\d{4,7}/gi) || []).map((c) => c.toUpperCase()))];
    if (cves.length !== 1) return;  // only when the article is clearly about one CVE
    const kv = vulnIntel.kev[cves[0]] || {};
    const prodText = `${kv.vendor || kv.vendorProject || ""} ${kv.product || ""} ${kv.name || kv.vulnerabilityName || ""}`.toLowerCase().replace(/\s+/g, "");
    if (prodText && prodText.includes(nick.toLowerCase())) return;  // that's the product, not a nickname
    const k = `${cves[0]}|${nick}`; votes[k] = (votes[k] || 0) + 1;
    if (/\d/.test(nick) || /[‘'"“]/.test(it.title.slice(Math.max(0, it.title.indexOf(nick) - 1), it.title.indexOf(nick)))) votes[k] += 1;  // coined forms count double
  });
  Object.entries(votes).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => {
    const [cve, nick] = k.split("|");
    if (n < 2) return;  // a plain CamelCase word needs two headlines before it counts as a name
    if (!CVE_NAMES[cve] && !NAME_TO_CVE[nick.toLowerCase()]) { CVE_NAMES[cve] = nick; NAME_TO_CVE[nick.toLowerCase()] = cve; }
  });
}
function namedCveIn(title) {
  const t = String(title || "");
  for (const [n, c] of Object.entries(NAME_TO_CVE)) if (new RegExp(`(?<![A-Za-z0-9])${n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![A-Za-z0-9])`, "i").test(t)) return c;
  return null;
}
function eventKey(item) {
  if (item._ev) return item._ev;
  const c = primaryCve(item);
  return c ? `cve:${c}` : `item:${canonicalUrl(item.link || item.url || item.title || "")}`;
}
// One event per real-world development, across outlets:
//  - Patch Tuesday roundups share one monthly event (they list many CVEs; the first one isn't their subject)
//  - otherwise the primary CVE
//  - otherwise headlines from different sources within 72 hours that share most of their words and a proper name
const EV_STOP = new Set("the a an of to in for and on with at by from as is are be its it this that new how why what after amid over into via says said report reports warns warn update updates".split(" "));
const evTokens = (t) => new Set(((t || "").toLowerCase().match(/[a-z0-9]+/g) || []).filter((w) => w.length > 2 && !EV_STOP.has(w)));
const properTokens = (t) => new Set(((t || "").match(/\b[A-Z][A-Za-z0-9]{1,}\b/g) || []).map((w) => w.toLowerCase()).filter((w) => !EV_STOP.has(w)));
function assignEvents(list) {
  const clusters = [];
  [...list].sort((a, b) => (a.published || "").localeCompare(b.published || "")).forEach((it) => {
    const title = it.title || "";
    if (/patch tuesday/i.test(title)) { const d = new Date(it.published || Date.now()); it._ev = `pt:${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`; return; }
    const c = primaryCve(it);
    if (c) { it._ev = `cve:${c}`; return; }
    const tk = evTokens(title), pr = properTokens(title), t = Date.parse(it.published || 0) || 0;
    let best = null, bj = 0;
    for (const cl of clusters) {
      if (Math.abs(t - cl.t) > 72 * 36e5 || cl.sources.has(it.source)) continue;
      const inter = [...tk].filter((w) => cl.toks.has(w)).length;
      const j = inter / Math.max(1, new Set([...tk, ...cl.toks]).size);
      if (j >= 0.4 && [...pr].some((w) => cl.props.has(w)) && j > bj) { best = cl; bj = j; }
    }
    if (best) { it._ev = best.key; best.sources.add(it.source); }
    else { const key = `ev:${canonicalUrl(it.link || it.url || title)}`; it._ev = key; clusters.push({ key, toks: tk, props: pr, t, sources: new Set([it.source]) }); }
  });
}
const AUTHORITY = { vendor_security_advisories: 0, government_authoritative: 1, threat_research_primary: 2, offensive_vulnerability_research: 3,
  detection_response_operations: 4, cloud_identity_infrastructure: 4, ransomware_ecrime_financial_crime: 4, ai_security_agentic_risk: 5,
  practitioner_analysis: 6, policy_strategy_geopolitics: 6, cyber_news_breach_reporting: 7, reddit_practitioner_osint: 9,
  software_supply_chain: 3, vendor_research_secondary: 5 };
const authority = (item) => AUTHORITY[item.category || item.cohort] ?? 8;
const CLOUD_PRODUCT = /\b(azure|microsoft 365|m365|exchange online|entra|aws|amazon web services|google cloud|gcp|salesforce|okta|cloudflare|github\.com|sharepoint online|onedrive|copilot)\b/i;
// Remediation state comes from the KEV required action and explicit language in the sources, never from severity alone.
function remediation(item, kev) {
  const text = `${item.title || ""} ${stripHtml(item.summary || "")}`.toLowerCase();
  const act = ((kev && kev.action) || "").toLowerCase();
  const product = `${(kev && kev.vendor) || ""} ${(kev && kev.product) || ""} ${text}`;
  if (/no customer action|service[- ]side|fixed by (microsoft|the provider|aws|google)|already mitigated/.test(text) && CLOUD_PRODUCT.test(product)) return "vendor_managed";
  if (/\b(no patch|patch (is )?(not yet|pending)|permanent (fix|update) (is )?(pending|not yet)|until a (fix|patch|update))\b/.test(text) || ((item.taxonomy || {}).urgency_signals || []).includes("no_patch_yet")) return "mitigation_only";
  if (/^apply mitigations/.test(act)) return CLOUD_PRODUCT.test(product) ? "vendor_managed_or_mitigate" : "mitigation_only";
  if (/^apply updates|^apply (the )?(security )?updates?/.test(act) || /\b(patch(es|ed)? (is |are )?(now )?available|fixed in (version|release)|security update (is )?(now )?available|released (a )?fix)\b/.test(text)) return "patch_available";
  return "unknown";
}
const REMEDIATION_ACTION = {
  patch_available: "Apply the vendor's security update.",
  mitigation_only: "Apply and verify the vendor's mitigation; a permanent fix was not confirmed in the reviewed sources.",
  vendor_managed: "Fixed on the provider's side; confirm no customer action is required.",
  vendor_managed_or_mitigate: "Cloud service: confirm whether the provider's fix covers you, and apply any mitigation the vendor lists.",
  unknown: "Check the vendor advisory for fix status.",
  not_applicable: null,
};
function audienceOf(item, kev) {
  if (kev && kev.vendor) {
    const prod = kev.product && kev.product !== kev.vendor ? `${kev.vendor} ${kev.product}` : kev.vendor;
    return `Teams running ${prod.replace(/^(\w+) \1 /, "$1 ")}`;
  }
  const prods = ((item.taxonomy || {}).affected_products || []).slice(0, 2);
  if (prods.length) return `Teams running ${prods.join(" or ")}`;
  const inds = getIndustryTags(item).filter((i) => i.key !== "cross_industry").slice(0, 2).map((i) => i.label);
  return inds.length ? `Security teams in ${inds.join(" and ")}` : "Security teams generally";
}

function vulnSignals(item) {
  const cves = itemCves(item);
  const kevHits = cves.filter((c) => vulnIntel.kev[c]).map((c) => ({ cve: c, ...vulnIntel.kev[c] }));
  const epssMax = cves.reduce((m, c) => Math.max(m, (vulnIntel.epss[c] || {}).epss || 0), 0);
  return { kev: kevHits.length ? kevHits.sort((a, b) => (b.added || "").localeCompare(a.added || ""))[0] : null, kevCount: kevHits.length, epss: epssMax || null };
}

const excludedNonEnglishSources = new Set([
  "CERT-FR Avis",
  "CERT-FR Alerts"
]);

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function stripHtml(value) {
  return String(value ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatCategory(value) {
  const labels = {
    threat_research_primary: "Threat Research",
    ai_security_agentic_risk: "AI Security & Agentic Risk",
    government_authoritative: "Government & Authoritative",
    offensive_vulnerability_research: "Offensive Vulnerability Research",
    detection_response_operations: "Detection & Response Operations",
    cloud_identity_infrastructure: "Cloud, Identity & Infrastructure",
    ransomware_ecrime_financial_crime: "Ransomware, eCrime & Financial Crime",
    cyber_news_breach_reporting: "Cyber News & Breach Reporting",
    policy_strategy_geopolitics: "Policy, Strategy & Geopolitics",
    practitioner_analysis: "Practitioner Analysis",
    reddit_practitioner_osint: "Reddit Practitioner OSINT",
    software_supply_chain: "Software Supply Chain",
    vendor_research_secondary: "Vendor Research (Secondary)"
  };

  if (labels[value]) return labels[value];

  return String(value ?? "uncategorized")
    .replaceAll("_", " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
}

function slugify(value) {
  return String(value ?? "general")
    .toLowerCase()
    .replace(/_/g, "-")
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function formatDate(value) {
  if (!value) return "";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString("en-US", {
    timeZone: "America/New_York",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "numeric",
    minute: "2-digit",
    timeZoneName: "short"
  });
}

function domainFromUrl(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
}

function externalLinkAttrs() {
  return 'target="_blank" rel="noopener noreferrer"';
}

function getCutoffDate(days = LOOKBACK_DAYS) {
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  return cutoff;
}

function getItemTime(item) {
  const date = new Date(item.published || item.updated || item.date || 0);
  return Number.isNaN(date.getTime()) ? 0 : date.getTime();
}

function isWithinLookbackWindow(item, days = LOOKBACK_DAYS) {
  const itemTime = getItemTime(item);

  if (!itemTime) {
    return false;
  }

  return itemTime >= getCutoffDate(days).getTime();
}

function containsMostlyLatinText(value) {
  const text = String(value ?? "").replace(/\s+/g, "");

  if (!text) {
    return true;
  }

  const latinMatches = text.match(/[A-Za-z0-9]/g) || [];
  const cyrillicMatches = text.match(/[\u0400-\u04FF]/g) || [];
  const arabicMatches = text.match(/[\u0600-\u06FF]/g) || [];
  const cjkMatches = text.match(/[\u3040-\u30FF\u3400-\u9FFF]/g) || [];

  const nonLatinCount =
    cyrillicMatches.length +
    arabicMatches.length +
    cjkMatches.length;

  return nonLatinCount === 0 || latinMatches.length >= nonLatinCount * 2;
}

function isEnglishEnoughItem(item) {
  const source = item.source || "";
  const title = item.title || "";
  const summary = stripHtml(item.summary || "");

  if (excludedNonEnglishSources.has(source)) {
    return false;
  }

  const combinedText = `${title} ${summary}`;

  if (!containsMostlyLatinText(combinedText)) {
    return false;
  }

  return true;
}

function isProductMarketingOrPositioning(item) {
  const title = String(item.title || "").toLowerCase();
  const summary = stripHtml(item.summary || "").toLowerCase();
  const source = String(item.source || "").toLowerCase();
  const category = String(item.category || "").toLowerCase();
  const text = `${title} ${summary} ${source} ${category}`;

  const productMarketingTerms = [
    "announcing",
    "announces",
    "announcement",
    "launches",
    "launched",
    "introducing",
    "introduced",
    "general availability",
    "generally available",
    "now available",
    "available now",
    "new feature",
    "new features",
    "product update",
    "platform update",
    "monthly update",
    "release notes",
    "roadmap",
    "preview",
    "public preview",
    "private preview",
    "customer story",
    "case study",
    "partner",
    "partners with",
    "partnership",
    "integrated with",
    "integration",
    "webinar",
    "event recap",
    "conference",
    "keynote",
    "award",
    "recognition",
    "magic quadrant",
    "market guide",
    "buyers guide",
    "best practices for using",
    "how to get started",
    "how we help",
    "protect your business with",
    "modernize your security",
    "transform your security",
    "accelerate your security",
    "secure your ai journey",
    "trusted ai",
    "responsible ai",
    "customer success",
    "business value",
    "roi",
    "total economic impact",
    "forrester",
    "gartner",
    "leader in",
    "named a leader",
    "wins award",
    "named winner",
    "product-led",
    "product led"
  ];

  const productNounTerms = [
    "our platform",
    "our product",
    "our solution",
    "our customers",
    "our partners",
    "our latest",
    "new capability",
    "new capabilities",
    "security solution",
    "security platform",
    "cloud security platform",
    "ai security platform",
    "this release",
    "this update",
    "this feature",
    "this capability"
  ];

  return (
    productMarketingTerms.some((term) => text.includes(term)) ||
    productNounTerms.some((term) => text.includes(term))
  );
}

function isThreatIntelRelevant(item) {
  const title = String(item.title || "").toLowerCase();
  const summary = stripHtml(item.summary || "").toLowerCase();
  const category = String(item.category || "").toLowerCase();
  const source = String(item.source || "").toLowerCase();
  const text = `${title} ${summary} ${source}`;

  const allowedCategories = [
    "threat_research_primary",
    "offensive_vulnerability_research",
    "detection_response_operations",
    "ransomware_ecrime_financial_crime",
    "cyber_news_breach_reporting",
    "reddit_practitioner_osint"
  ];

  const allowedAiSecurityTerms = [
    "prompt injection",
    "agentic",
    "ai agent",
    "ai agents",
    "llm",
    "model abuse",
    "model exploitation",
    "remote code execution",
    "rce",
    "vulnerability",
    "exploit",
    "exploitation",
    "oauth",
    "token theft",
    "credential",
    "malware",
    "phishing",
    "supply chain",
    "mcp",
    "coding agent",
    "claude code",
    "copilot cli",
    "cursor",
    "gemini cli"
  ];

  const ctiTerms = [
    "active exploitation",
    "actively exploited",
    "exploited in the wild",
    "in the wild",
    "zero-day",
    "zero day",
    "0-day",
    "rce",
    "remote code execution",
    "privilege escalation",
    "vulnerability",
    "cve-",
    "cvss",
    "exploit",
    "exploitation",
    "malware",
    "ransomware",
    "backdoor",
    "stealer",
    "infostealer",
    "loader",
    "worm",
    "botnet",
    "trojan",
    "phishing",
    "credential theft",
    "credential stealer",
    "token theft",
    "oauth",
    "apt",
    "state-sponsored",
    "state sponsored",
    "nation-state",
    "nation state",
    "campaign",
    "intrusion",
    "breach",
    "compromise",
    "ioc",
    "iocs",
    "indicator",
    "indicators",
    "tactics",
    "techniques",
    "procedures",
    "ttp",
    "ttps",
    "detection",
    "hunting",
    "threat actor",
    "espionage",
    "supply chain attack",
    "supply-chain attack",
    "cloud secrets",
    "cloud credentials",
    "initial access",
    "persistence",
    "lateral movement",
    "command and control",
    "c2",
    "exfiltration",
    "dll sideloading",
    "webshell",
    "web shell",
    "implant",
    "post-exploitation",
    "post exploitation"
  ];

  const explicitNonCtiTerms = [
    "world passkey day",
    "passwordless authentication",
    "monthly digest",
    "icymi",
    "funding",
    "raises $",
    "trial pitting",
    "risks to humanity",
    "scholarship program",
    "new leader",
    "data center deal",
    "sub-millisecond",
    "certifications",
    "supply chain decisions",
    "customer service agents",
    "big words",
    "unplug your way to better code",
    "presentation tool",
    "keynote",
    "conference",
    "webinar today",
    "public good",
    "board room",
    "operator",
    "socially cohesive",
    "democracy",
    "political violence",
    "early edition",
    "podcast",
    "forecasting",
    "prediction markets"
  ];

  if (isProductMarketingOrPositioning(item)) {
    return false;
  }

  if (explicitNonCtiTerms.some((term) => text.includes(term))) {
    return false;
  }

  const categoryAllowed = allowedCategories.includes(category);
  const hasCtiTerm = ctiTerms.some((term) => text.includes(term));

  if (categoryAllowed && hasCtiTerm) {
    return true;
  }

  if (category === "ai_security_agentic_risk") {
    return allowedAiSecurityTerms.some((term) => text.includes(term));
  }

  return false;
}

function isBreachOrThreatInsight(item) {
  const title = String(item.title || "").toLowerCase();
  const summary = stripHtml(item.summary || "").toLowerCase();
  const category = String(item.category || "").toLowerCase();
  const source = String(item.source || "").toLowerCase();
  const text = `${title} ${summary} ${category} ${source}`;

  const breachTerms = [
    "breach",
    "breached",
    "data breach",
    "data leak",
    "leaked",
    "leak",
    "exposed",
    "exposure",
    "stolen",
    "stole",
    "theft",
    "compromised",
    "compromise",
    "intrusion",
    "incident",
    "unauthorized access",
    "exfiltration",
    "extortion",
    "ransomware",
    "victim",
    "victims"
  ];

  const threatTerms = [
    "active exploitation",
    "actively exploited",
    "exploited in the wild",
    "in the wild",
    "zero-day",
    "zero day",
    "0-day",
    "cve-",
    "rce",
    "remote code execution",
    "privilege escalation",
    "exploit",
    "exploitation",
    "malware",
    "backdoor",
    "stealer",
    "infostealer",
    "loader",
    "trojan",
    "botnet",
    "phishing",
    "credential theft",
    "credential stealer",
    "token theft",
    "oauth abuse",
    "supply chain attack",
    "supply-chain attack",
    "campaign",
    "threat actor",
    "apt",
    "state-sponsored",
    "state sponsored",
    "nation-state",
    "nation state",
    "initial access",
    "persistence",
    "lateral movement",
    "command and control",
    "c2",
    "webshell",
    "web shell",
    "implant",
    "post-exploitation",
    "post exploitation",
    "iocs",
    "indicator of compromise",
    "indicators of compromise",
    "ttps",
    "tactics techniques and procedures"
  ];

  const insightSources = [
    "bleepingcomputer",
    "the hacker news",
    "securityweek",
    "the record",
    "cyberscoop",
    "mandiant",
    "unit 42",
    "crowdstrike",
    "sentinelone",
    "red canary",
    "huntress",
    "cisa",
    "microsoft",
    "google",
    "wiz",
    "expel",
    "proofpoint",
    "talos",
    "sophos",
    "rapid7",
    "watchtowr",
    "arctic wolf",
    "elastic",
    "zscaler",
    "cloudflare",
    "sucuri",
    "malwarebytes",
    "greynoise",
    "exploit-db"
  ];

  const hasBreachSignal = breachTerms.some((term) => text.includes(term));
  const hasThreatSignal = threatTerms.some((term) => text.includes(term));

  const isThreatCategory =
    category.includes("threat") ||
    category.includes("ransomware") ||
    category.includes("ecrime") ||
    category.includes("offensive") ||
    category.includes("breach") ||
    category.includes("detection") ||
    category.includes("cloud") ||
    category.includes("identity");

  const isCredibleInsightSource = insightSources.some((sourceName) =>
    source.includes(sourceName)
  );

  return (hasBreachSignal || hasThreatSignal) && (isThreatCategory || isCredibleInsightSource);
}

function normalizeText(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/https?:\/\/\S+/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\b(the|a|an|and|or|to|of|in|on|for|with|from|by|at|is|are|was|were|as|this|that|it|its|into|about|after|before|new|how|why|what|will|can|could|should|would|their|there|they|them|your|you|our|out|over|under)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeForDedupe(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/https?:\/\/\S+/g, " ")
    .replace(/\bcve-\d{4}-\d{4,7}\b/g, " CVE_TOKEN ")
    .replace(/\bzero[-\s]?day\b/g, "zero day")
    .replace(/\brce\b/g, "remote code execution")
    .replace(/\biocs?\b/g, "indicator")
    .replace(/\bttps?\b/g, "tactics techniques procedures")
    .replace(/\bmalware campaign\b/g, "campaign")
    .replace(/\bransomware attack\b/g, "ransomware")
    .replace(/\bdata breach\b/g, "breach")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\b(the|a|an|and|or|to|of|in|on|for|with|from|by|at|is|are|was|were|as|this|that|it|its|into|about|after|before|new|how|why|what|will|can|could|should|would|their|there|they|them|your|you|our|out|over|under|says|said|report|reports|reported|researcher|researchers|warn|warns|warning|analysis|blog|post|article|security|cyber|cybersecurity)\b/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getKeywords(item) {
  const text = normalizeText(`${item.title || ""} ${stripHtml(item.summary || "")}`);

  return text
    .split(" ")
    .filter((word) => word.length > 4)
    .slice(0, 24);
}

function getDedupeTokens(item) {
  const text = normalizeForDedupe(`${item.title || ""} ${stripHtml(item.summary || "")}`);

  return text
    .split(" ")
    .filter((word) => word.length > 3)
    .slice(0, 80);
}

function extractCves(item) {
  const text = `${item.title || ""} ${stripHtml(item.summary || "")}`.toLowerCase();
  return [...new Set(text.match(/\bcve-\d{4}-\d{4,7}\b/g) || [])];
}

function extractNamedSignals(item) {
  const text = `${item.title || ""} ${stripHtml(item.summary || "")}`.toLowerCase();

  const patterns = [
    "ivanti",
    "citrix",
    "fortinet",
    "palo alto",
    "pan-os",
    "sonicwall",
    "sharepoint",
    "exchange",
    "confluence",
    "jira",
    "chrome",
    "firefox",
    "windows",
    "linux",
    "vmware",
    "esxi",
    "microsoft",
    "google",
    "aws",
    "azure",
    "okta",
    "entra",
    "duo",
    "salesforce",
    "github",
    "npm",
    "pypi",
    "docker",
    "kubernetes",
    "north korea",
    "north korean",
    "lazarus",
    "kimsuky",
    "muddywater",
    "sandworm",
    "volt typhoon",
    "lockbit",
    "akira",
    "clop",
    "black basta",
    "ransomhub",
    "scattered spider",
    "shinyhunters",
    "clickfix",
    "vidar",
    "lumma",
    "redline",
    "remcos",
    "qakbot",
    "emotet",
    "cobalt strike",
    "asyncrat",
    "darkgate",
    "amadyey",
    "latrodectus"
  ];

  return patterns.filter((pattern) => text.includes(pattern));
}

function canonicalUrl(url) {
  try {
    const parsed = new URL(url);
    parsed.hash = "";

    const removableParams = [
      "utm_source",
      "utm_medium",
      "utm_campaign",
      "utm_term",
      "utm_content",
      "fbclid",
      "gclid",
      "mc_cid",
      "mc_eid"
    ];

    for (const param of removableParams) {
      parsed.searchParams.delete(param);
    }

    return parsed.toString().replace(/\/$/, "");
  } catch {
    return "";
  }
}

function jaccardSimilarity(a, b) {
  const setA = new Set(a);
  const setB = new Set(b);

  if (!setA.size || !setB.size) {
    return 0;
  }

  let intersection = 0;

  for (const value of setA) {
    if (setB.has(value)) {
      intersection++;
    }
  }

  const union = new Set([...setA, ...setB]).size;
  return intersection / union;
}

function tokenOverlapScore(aTokens, bTokens) {
  const a = new Set(aTokens);
  const b = new Set(bTokens);

  if (!a.size || !b.size) {
    return 0;
  }

  let intersection = 0;

  for (const token of a) {
    if (b.has(token)) {
      intersection++;
    }
  }

  const smaller = Math.min(a.size, b.size);
  return intersection / smaller;
}

function jaccardTokenScore(aTokens, bTokens) {
  const a = new Set(aTokens);
  const b = new Set(bTokens);

  if (!a.size || !b.size) {
    return 0;
  }

  let intersection = 0;

  for (const token of a) {
    if (b.has(token)) {
      intersection++;
    }
  }

  const union = new Set([...a, ...b]).size;
  return intersection / union;
}

function areLikelyDuplicateItems(a, b) {
  const aUrl = canonicalUrl(a.link || a.url || "");
  const bUrl = canonicalUrl(b.link || b.url || "");

  if (aUrl && bUrl && aUrl === bUrl) {
    return true;
  }

  const aTitle = normalizeForDedupe(a.title || "");
  const bTitle = normalizeForDedupe(b.title || "");

  if (aTitle && bTitle && aTitle === bTitle) {
    return true;
  }

  const aCves = extractCves(a);
  const bCves = extractCves(b);
  const sharedCves = aCves.filter((cve) => bCves.includes(cve));

  const aSignals = extractNamedSignals(a);
  const bSignals = extractNamedSignals(b);
  const sharedSignals = aSignals.filter((signal) => bSignals.includes(signal));

  const aTokens = getDedupeTokens(a);
  const bTokens = getDedupeTokens(b);

  const titleSimilarity = jaccardTokenScore(
    getDedupeTokens({ title: a.title || "", summary: "" }),
    getDedupeTokens({ title: b.title || "", summary: "" })
  );

  const fullJaccard = jaccardTokenScore(aTokens, bTokens);
  const overlap = tokenOverlapScore(aTokens, bTokens);

  if (sharedCves.length && (titleSimilarity >= 0.25 || fullJaccard >= 0.22 || overlap >= 0.45)) {
    return true;
  }

  if (sharedSignals.length >= 2 && (titleSimilarity >= 0.32 || fullJaccard >= 0.28 || overlap >= 0.5)) {
    return true;
  }

  if (titleSimilarity >= 0.62) {
    return true;
  }

  if (fullJaccard >= 0.48 || overlap >= 0.72) {
    return true;
  }

  return false;
}

function dedupeItems(items) {
  const sorted = items
    .slice()
    .sort((a, b) => {
      const scoreDiff = scoreItem(b) - scoreItem(a);

      if (scoreDiff !== 0) {
        return scoreDiff;
      }

      return getItemTime(b) - getItemTime(a);
    });

  const selected = [];

  for (const item of sorted) {
    const duplicate = selected.some((existing) => areLikelyDuplicateItems(item, existing));

    if (!duplicate) {
      selected.push(item);
    }
  }

  return selected;
}

function getThemeKey(item) {
  const title = String(item.title || "").toLowerCase();
  const summary = stripHtml(item.summary || "").toLowerCase();
  const source = String(item.source || "").toLowerCase();
  const text = `${title} ${summary} ${source}`;

  const themeRules = [
    {
      key: "ivanti_epmm_exploitation",
      label: "Ivanti EPMM Exploitation",
      patterns: ["ivanti", "epmm", "endpoint manager mobile"]
    },
    {
      key: "palo_alto_pan_os_zero_day",
      label: "Palo Alto / PAN-OS Zero-Day Activity",
      patterns: ["palo alto", "pan-os", "pan os", "cve-2026-0300"]
    },
    {
      key: "pcpjack_cloud_credential_theft",
      label: "PCPJack / Cloud Credential Theft",
      patterns: ["pcpjack", "teampcp", "credential stealer"]
    },
    {
      key: "clickfix_social_engineering",
      label: "ClickFix / Social Engineering Malware Delivery",
      patterns: ["clickfix", "vidar", "fake captcha", "captcha-gated", "captcha gated"]
    },
    {
      key: "ai_agent_framework_rce",
      label: "AI Agent Framework RCE",
      patterns: ["prompts become shells", "ai agent frameworks", "remote code execution", "rce vulnerabilities in ai agent"]
    },
    {
      key: "ai_coding_agent_risk",
      label: "AI Coding Agent Risk",
      patterns: ["claude code", "cursor", "copilot cli", "gemini cli", "ai coding", "coding agent", "trustfall", "cline", "mcp", "oauth tokens"]
    },
    {
      key: "ai_model_security_research",
      label: "AI Model Security Research",
      patterns: ["prompt injection", "model", "llm", "agentic", "vision-language", "vlm", "adversarial", "ai security bug", "ai-generated security"]
    },
    {
      key: "north_korea_it_workers",
      label: "North Korean IT Worker Schemes",
      patterns: ["north korea", "north korean", "laptop farm", "it workers"]
    },
    {
      key: "iran_muddywater_chaos_ransomware",
      label: "Iran / MuddyWater / Chaos Ransomware",
      patterns: ["iranian", "muddywater", "chaos ransomware", "mois"]
    },
    {
      key: "crypto_theft_financial_crime",
      label: "Crypto Theft / Financial Crime",
      patterns: ["crypto", "cryptocurrency", "blockchain", "heist", "laundering", "chainalysis", "wallet"]
    },
    {
      key: "identity_credential_theft",
      label: "Identity / Credential Theft",
      patterns: ["credential", "credentials", "oauth", "token", "password", "service account", "suspicious login"]
    },
    {
      key: "browser_security",
      label: "Browser Security",
      patterns: ["chrome", "firefox", "browser", "extension", "edge", "safari"]
    },
    {
      key: "cloud_security_threats",
      label: "Cloud Security Threats",
      patterns: ["aws", "azure", "google cloud", "cloud", "container", "kubernetes", "saas", "multicloud", "cloud secrets", "cloud credentials"]
    },
    {
      key: "active_exploitation_vulnerabilities",
      label: "Active Exploitation / Vulnerabilities",
      patterns: ["active exploitation", "actively exploited", "zero-day", "0-day", "exploit", "exploitation", "rce", "privilege escalation", "cve", "critical-severity", "high-severity"]
    },
    {
      key: "ransomware_ecrime_malware",
      label: "Ransomware / eCrime / Malware",
      patterns: ["ransomware", "extortion", "botnet", "malware", "stealer", "backdoor", "worm", "loader", "trojan"]
    },
    {
      key: "phishing_social_engineering",
      label: "Phishing / Social Engineering",
      patterns: ["phishing", "social engineering", "qr code", "captcha", "tycoon", "bec", "business email compromise"]
    },
    {
      key: "data_security_dlp",
      label: "Data Security / DLP",
      patterns: ["dlp", "data protection", "data security", "sensitive data", "purview", "copy/paste"]
    },
    {
      key: "reddit_practitioner_chatter",
      label: "Reddit Practitioner Chatter",
      patterns: ["reddit", "r/netsec", "r/cybersecurity", "r/sysadmin", "r/msp", "r/blueteamsec"]
    }
  ];

  const matchedRule = themeRules.find((rule) =>
    rule.patterns.some((pattern) => text.includes(pattern))
  );

  if (matchedRule) {
    return matchedRule;
  }

  return {
    key: "other_recent_threat_signal",
    label: "Other Recent Threat Signal"
  };
}

/* Whole-word match: "port" must not hit "report", "ot" must not hit "not". */
const _wordRe = new Map();
function hasTerm(text, term) {
  let re = _wordRe.get(term);
  if (!re) {
    const esc = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    re = new RegExp(`(?<![a-z0-9])${esc}${/[a-z0-9]$/.test(term) ? "(?![a-z0-9])" : ""}`);
    _wordRe.set(term, re);
  }
  return re.test(text);
}

function getThreatCategory(item) {
  const title = String(item.title || "").toLowerCase();
  const summary = stripHtml(item.summary || "").toLowerCase();
  const category = String(item.category || "").toLowerCase();
  const source = String(item.source || "").toLowerCase();
  const text = `${title} ${summary} ${category} ${source}`;

  const rules = [
    {
      key: "breach_incident",
      label: "Breach / Incident",
      priority: 90,
      patterns: [
        "breach",
        "breached",
        "data breach",
        "data leak",
        "leaked data",
        "data stolen",
        "stolen data",
        "customer data",
        "personal data",
        "unauthorized access",
        "intrusion",
        "cyberattack",
        "cyberattacks",
        "cyber attack",
        "security incident",
        "hacked",
        "exfiltration",
        "dark web"
      ]
    },
    {
      key: "active_exploitation",
      label: "Active Exploitation",
      priority: 100,
      patterns: [
        "active exploitation",
        "actively exploited",
        "exploited in the wild",
        "in the wild",
        "zero-day",
        "zero day",
        "0-day",
        "weaponized",
        "mass exploitation",
        "exploited",
        "under attack",
        "under active attack",
        "hackers target",
        "hackers exploit",
        "attackers exploit"
      ]
    },
    {
      key: "vulnerability_exploitability",
      label: "Vulnerability / Exploitability",
      priority: 85,
      patterns: [
        "cve-",
        "rce",
        "remote code execution",
        "privilege escalation",
        "proof-of-concept",
        "poc exploit",
        "exploit",
        "exploitation",
        "critical vulnerability",
        "high-severity vulnerability",
        "vulnerability",
        "vulnerabilities",
        "flaw",
        "flaws",
        "bug",
        "bugs",
        "security update",
        "patch",
        "patches",
        "patched",
        "zero-click"
      ]
    },
    {
      key: "ransomware_extortion",
      label: "Ransomware / Extortion",
      priority: 95,
      patterns: [
        "ransomware",
        "extortion",
        "double extortion",
        "encryptor",
        "ransom note",
        "leak site"
      ]
    },
    {
      key: "malware_infrastructure",
      label: "Malware / Infrastructure",
      priority: 75,
      patterns: [
        "malware",
        "backdoor",
        "loader",
        "stealer",
        "infostealer",
        "trojan",
        "botnet",
        "worm",
        "implant",
        "command and control",
        "c2"
      ]
    },
    {
      key: "phishing_social_engineering",
      label: "Phishing / Social Engineering",
      priority: 70,
      patterns: [
        "phishing",
        "social engineering",
        "bec",
        "business email compromise",
        "clickfix",
        "fake captcha",
        "qr code",
        "credential harvesting",
        "lure",
        "lures",
        "fake download",
        "fake update",
        "impersonat",
        "smishing",
        "vishing"
      ]
    },
    {
      key: "identity_cloud_abuse",
      label: "Identity / Cloud Abuse",
      priority: 65,
      patterns: [
        "credential theft",
        "token theft",
        "oauth",
        "session hijacking",
        "cloud credentials",
        "service account",
        "identity provider",
        "idp",
        "sso",
        "mfa bypass",
        "aws",
        "azure",
        "google cloud",
        "kubernetes"
      ]
    },
    {
      key: "apt_geopolitical",
      label: "APT / Geopolitical",
      priority: 60,
      patterns: [
        "apt",
        "state-sponsored",
        "state sponsored",
        "nation-state",
        "nation state",
        "espionage",
        "china-linked",
        "russia-linked",
        "iran-linked",
        "north korea",
        "north korean"
      ]
    },
    {
      key: "ai_security",
      label: "AI Security",
      priority: 55,
      patterns: [
        "prompt injection",
        "llm",
        "agentic",
        "ai agent",
        "model exploitation",
        "model abuse",
        "mcp",
        "coding agent",
        "claude code",
        "copilot cli",
        "cursor",
        "gemini cli"
      ]
    },
    {
      key: "detection_response",
      label: "Detection / Response",
      priority: 45,
      patterns: [
        "detection",
        "hunting",
        "sigma",
        "yara",
        "suricata",
        "incident response",
        "dfir",
        "forensics",
        "telemetry"
      ]
    },
    {
      key: "policy_strategy",
      label: "Policy / Strategy",
      priority: 20,
      patterns: [
        "regulation",
        "policy",
        "law",
        "sanctions",
        "advisory",
        "guidance",
        "framework",
        "strategy"
      ]
    }
  ];

  // The headline decides; the summary only breaks a tie when the headline says nothing.
  // Known exploitation (CISA KEV) always wins.
  const _pc = primaryCve(item);
  if (_pc && vulnIntel.kev[_pc]) {
    return { key: "active_exploitation", label: "Active Exploitation" };
  }
  const pick = (t) => rules
    .filter((rule) => rule.priority != null && rule.patterns.some((pattern) => hasTerm(t, pattern)))
    .sort((a, b) => b.priority - a.priority);
  if (/\b(?:action plan|national (?:cyber(?:security)? )?strategy|cyber strategy|executive order|legislation|bill would|new law|regulator|regulation|sanctions?|guidance for|framework for)\b/.test(title)) {
    return { key: "policy_strategy", label: "Policy / Strategy" };
  }
  let matches = pick(title);
  if (!matches.length) matches = pick(`${summary} ${category}`);

  if (matches.length) {
    return {
      key: matches[0].key,
      label: matches[0].label
    };
  }

  return {
    key: "other_threat_signal",
    label: "Other Threat Signal"
  };
}

function getIndustryTags(item) {
  const title = String(item.title || "").toLowerCase();
  const summary = stripHtml(item.summary || "").toLowerCase();
  const source = String(item.source || "").toLowerCase();
  const category = String(item.category || "").toLowerCase();
  const text = `${title} ${summary}`;

  const industryRules = [
    {
      key: "financial_services",
      label: "Financial Services",
      patterns: [
        "bank",
        "banks",
        "banking",
        "credit union",
        "fintech",
        "payment",
        "payments",
        "swift",
        "atm",
        "insurance",
        "brokerage",
        "crypto",
        "cryptocurrency",
        "crypto exchange",
        "stock exchange",
        "wallet",
        "trading",
        "financial"
      ]
    },
    {
      key: "healthcare",
      label: "Healthcare",
      patterns: [
        "hospital",
        "healthcare",
        "health care",
        "clinic",
        "patient",
        "medical",
        "pharma",
        "pharmaceutical",
        "biotech",
        "hipaa",
        "ehr",
        "electronic health record"
      ]
    },
    {
      key: "government_public_sector",
      label: "Government & Public Sector",
      patterns: [
        "government",
        "federal",
        "state agency",
        "municipal",
        "city government",
        "public sector",
        "defense",
        "military",
        "dod",
        "election",
        "embassy",
        "ministry",
        "public administration"
      ]
    },
    {
      key: "education",
      label: "Education",
      patterns: [
        "school",
        "schools",
        "university",
        "universities",
        "college",
        "campus",
        "student",
        "students",
        "k-12",
        "school district",
        "education"
      ]
    },
    {
      key: "critical_infrastructure",
      label: "Critical Infrastructure",
      patterns: [
        "critical infrastructure",
        "energy",
        "utility",
        "utilities",
        "electric",
        "power grid",
        "water",
        "wastewater",
        "oil and gas",
        "natural gas",
        "gas pipeline",
        "oil pipeline",
        "transportation",
        "railway",
        "airport",
        "maritime",
        "seaport",
        "port authority",
        "nuclear",
        "dam",
        "ics",
        "scada",
        "operational technology"
      ]
    },
    {
      key: "technology_saas",
      label: "Technology & SaaS",
      patterns: [
        "saas",
        "software",
        "developer",
        "developers",
        "github",
        "npm",
        "pypi",
        "open source",
        "cloud",
        "aws",
        "azure",
        "google cloud",
        "kubernetes",
        "container",
        "api",
        "oauth",
        "token",
        "identity provider",
        "idp",
        "msp",
        "managed service provider"
      ]
    },
    {
      key: "retail_ecommerce",
      label: "Retail & eCommerce",
      patterns: [
        "retail",
        "ecommerce",
        "e-commerce",
        "merchant",
        "pos",
        "point of sale",
        "shopping",
        "online store",
        "supermarket",
        "payment card",
        "loyalty program"
      ]
    },
    {
      key: "manufacturing_industrial",
      label: "Manufacturing & Industrial",
      patterns: [
        "manufacturing",
        "manufacturer",
        "industrial",
        "factory",
        "manufacturing plant",
        "ot network",
        "ot security",
        "operational technology",
        "ics",
        "scada",
        "plc",
        "automotive",
        "aerospace"
      ]
    },
    {
      key: "media_communications",
      label: "Media & Communications",
      patterns: [
        "media company",
        "media outlet",
        "journalist",
        "newsroom",
        "broadcast",
        "telecommunications",
        "telecom",
        "isp",
        "mobile carrier",
        "satellite"
      ]
    },
    {
      key: "legal_professional_services",
      label: "Legal & Professional Services",
      patterns: [
        "law firm",
        "legal",
        "consulting",
        "consultancy",
        "accounting",
        "audit firm",
        "professional services"
      ]
    }
  ];

  const matched = industryRules.filter((rule) =>
    rule.patterns.some((pattern) => hasTerm(text, pattern))
  );

  if (matched.length) {
    return matched.map(({ key, label }) => ({ key, label }));
  }

  return [{ key: "cross_industry", label: "Cross-Industry" }];
}

function groupItemsByIndustry(items) {
  const groups = new Map();

  for (const item of items) {
    const industries = getIndustryTags(item);

    for (const industry of industries) {
      if (!groups.has(industry.key)) {
        groups.set(industry.key, {
          key: industry.key,
          label: industry.label,
          items: []
        });
      }

      groups.get(industry.key).items.push(item);
    }
  }

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      items: group.items.sort((a, b) => scoreItem(b) - scoreItem(a)),
      newest: Math.max(...group.items.map(getItemTime))
    }))
    .sort((a, b) => {
      if (b.items.length !== a.items.length) {
        return b.items.length - a.items.length;
      }

      return b.newest - a.newest;
    });
}

function groupItemsByThreatCategory(items) {
  const groups = new Map();

  for (const item of items) {
    const threatCategory = getThreatCategory(item);

    if (!groups.has(threatCategory.key)) {
      groups.set(threatCategory.key, {
        key: threatCategory.key,
        label: threatCategory.label,
        items: []
      });
    }

    groups.get(threatCategory.key).items.push(item);
  }

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      items: group.items.sort((a, b) => scoreItem(b) - scoreItem(a)),
      newest: Math.max(...group.items.map(getItemTime))
    }))
    .sort((a, b) => {
      if (b.items.length !== a.items.length) {
        return b.items.length - a.items.length;
      }

      return b.newest - a.newest;
    });
}

function groupItemsBySourceCohort(items) {
  const groups = new Map();

  for (const item of items) {
    const key = item.category || "uncategorized";
    const label = formatCategory(key);

    if (!groups.has(key)) {
      groups.set(key, {
        key,
        label,
        items: []
      });
    }

    groups.get(key).items.push(item);
  }

  return Array.from(groups.values())
    .map((group) => ({
      ...group,
      items: group.items.sort((a, b) => scoreItem(b) - scoreItem(a)),
      newest: Math.max(...group.items.map(getItemTime))
    }))
    .sort((a, b) => {
      if (b.items.length !== a.items.length) {
        return b.items.length - a.items.length;
      }

      return b.newest - a.newest;
    });
}

function scoreItem(item) {
  const title = String(item.title || "");
  const summary = stripHtml(item.summary || "");
  const category = String(item.category || "").toLowerCase();
  const source = String(item.source || "").toLowerCase();
  const text = `${title} ${summary}`.toLowerCase();

  let score = 0;

  const itemTime = getItemTime(item);

  if (itemTime) {
    const ageHours = (Date.now() - itemTime) / 36e5;

    if (ageHours <= 12) score += 80;
    else if (ageHours <= 24) score += 65;
    else if (ageHours <= 48) score += 45;
    else if (ageHours <= 72) score += 30;
    else if (ageHours <= 168) score += 15;
  }

  if (category.includes("threat")) score += 35;
  if (category.includes("offensive")) score += 28;
  if (category.includes("ransomware") || category.includes("ecrime")) score += 26;
  if (category.includes("detection")) score += 22;
  if (category.includes("cloud") || category.includes("identity")) score += 14;
  if (category.includes("reddit")) score -= 25;

  const highImpactTerms = [
    "breach",
    "data breach",
    "data leak",
    "stolen",
    "compromised",
    "intrusion",
    "incident",
    "unauthorized access",
    "exfiltration",
    "extortion",
    "active exploitation",
    "actively exploited",
    "exploited in the wild",
    "zero-day",
    "0-day",
    "rce",
    "remote code execution",
    "ransomware",
    "malware",
    "stealer",
    "infostealer",
    "backdoor",
    "supply chain attack",
    "campaign",
    "threat actor",
    "apt",
    "state-sponsored",
    "nation-state"
  ];

  for (const term of highImpactTerms) {
    if (text.includes(term)) {
      score += 14;
    }
  }

  const majorTerms = [
    "credential",
    "token",
    "oauth",
    "phishing",
    "mcp",
    "cve",
    "critical",
    "cloud credentials",
    "initial access",
    "persistence",
    "lateral movement",
    "command and control",
    "c2",
    "webshell",
    "implant",
    "iocs",
    "indicators",
    "ttps",
    "detection",
    "hunting"
  ];

  for (const term of majorTerms) {
    if (text.includes(term)) {
      score += 8;
    }
  }

  const prioritySources = [
    "microsoft",
    "google",
    "mandiant",
    "openai",
    "anthropic",
    "cisa",
    "crowdstrike",
    "sentinelone",
    "palo alto",
    "unit 42",
    "red canary",
    "huntress",
    "wiz",
    "bleepingcomputer",
    "the hacker news",
    "securityweek",
    "help net security",
    "the record",
    "cyberscoop",
    "talos",
    "sophos",
    "rapid7",
    "watchtowr",
    "greynoise",
    "cloudflare"
  ];

  for (const vendor of prioritySources) {
    if (source.includes(vendor)) {
      score += 6;
    }
  }

  if (isProductMarketingOrPositioning(item)) {
    score -= 200;
  }

  return score;
}

function selectTopUniqueInsights(items, limit = 10) {
  const candidates = items
    .filter((item) => item.title || item.summary)
    .filter(isThreatIntelRelevant)
    .filter(isBreachOrThreatInsight)
    .filter((item) => !isProductMarketingOrPositioning(item));

  // Known exploitation outranks recency: KEV-listed first, then high EPSS, then newest.
  const freshKev = new Date(Date.now() - 30 * 864e5).toISOString().slice(0, 10);
  const tier = (item) => {
    // Rank on the CVE the article is about; KEV entries it merely mentions are context, not evidence.
    const pc = primaryCve(item);
    const pk = pc && vulnIntel.kev[pc] ? { cve: pc, ...vulnIntel.kev[pc] } : null;
    const v = { kev: pk, epss: pc ? ((vulnIntel.epss[pc] || {}).epss || null) : null };
    if (v.kev && (v.kev.added || "") >= freshKev) return 0;   // newly added to CISA KEV
    if (v.kev || (v.epss || 0) >= 0.1) return 1;              // older KEV entry or high EPSS
    return 2;
  };
  const deduped = dedupeItems(candidates)
    .map((item, i) => ({ item, i, t: tier(item) }))
    .sort((a, b) => a.t - b.t || a.i - b.i)
    .map((x) => x.item);

  const selected = [];
  const threatCategoryCounts = new Map();
  const themeCounts = new Map();
  const eventSlots = new Map(); // event key -> selected lead item

  for (const item of deduped) {
    const ek = eventKey(item);
    if (eventSlots.has(ek)) {
      // Same development, another article: it becomes evidence, not another slot.
      const lead = eventSlots.get(ek);
      EVENT_EVIDENCE.set(lead, [...(EVENT_EVIDENCE.get(lead) || []), item]);
      continue;
    }
    const threatCategory = getThreatCategory(item).key;
    const theme = getThemeKey(item).key;

    const threatCategoryCount = threatCategoryCounts.get(threatCategory) || 0;
    const themeCount = themeCounts.get(theme) || 0;

    if (threatCategoryCount >= 3) {
      continue;
    }

    if (themeCount >= 2) {
      continue;
    }

    selected.push(item);
    eventSlots.set(ek, item);
    threatCategoryCounts.set(threatCategory, threatCategoryCount + 1);
    themeCounts.set(theme, themeCount + 1);

    if (selected.length >= limit) {
      break;
    }
  }

  // Gather remaining same-event articles from the whole pool, then lead each event with its most authoritative source.
  for (const item of deduped) {
    const lead = eventSlots.get(eventKey(item));
    if (lead && lead !== item && !(EVENT_EVIDENCE.get(lead) || []).includes(item)) EVENT_EVIDENCE.set(lead, [...(EVENT_EVIDENCE.get(lead) || []), item]);
  }
  return selected.map((lead) => {
    const members = [lead, ...(EVENT_EVIDENCE.get(lead) || [])];
    const best = members.slice().sort((a, b) => authority(a) - authority(b) || getItemTime(a) - getItemTime(b))[0];
    if (best !== lead) { EVENT_EVIDENCE.set(best, members.filter((m) => m !== best)); EVENT_EVIDENCE.delete(lead); }
    return best;
  });
}
const EVENT_EVIDENCE = new Map();

function renderFilterChip({ label, key, type, count }) {
  return `<button class="filter-chip" type="button" data-filter-type="${escapeHtml(type)}" data-filter-key="${escapeHtml(key)}">${escapeHtml(label)} <span>${escapeHtml(count)}</span></button>`;
}

function buildInsight(item, index) {
  const title = item.title || "Untitled item";
  const summary = stripHtml(item.summary || "");
  const source = item.source || "Unknown source";
  const category = item.category || "uncategorized";
  const link = item.link || item.url || "";
  const published = item.published || "";
  const theme = getThemeKey(item);
  const threatCategory = getThreatCategory(item);
  const industries = getIndustryTags(item);

  const insightText = summary
    ? summary.slice(0, 360)
    : `Relevant threat signal from ${source} in ${formatCategory(category)}.`;

  return `
    <article
      class="insight"
      data-category="${escapeHtml(category)}"
      data-source="${escapeHtml(source)}"
      data-theme="${escapeHtml(theme.key)}"
      data-threat-category="${escapeHtml(threatCategory.key)}"
      data-industries="${escapeHtml(industries.map((industry) => industry.key).join(" "))}"
      data-affinity-themes="${escapeHtml(Array.from(linkToThemes[link] || []).join(" "))}"
    >
      <div class="rank">#${index + 1}</div>
      <div class="insight-body">
        <div class="insight-meta">
          <span>${escapeHtml(threatCategory.label)}</span>
          <span>${escapeHtml(theme.label)}</span>
          <span>${escapeHtml(source)}</span>
          ${published ? `<time datetime="${escapeHtml(published)}">${escapeHtml(formatDate(published))}</time>` : ""}
        </div>
        <div class="tag-row">
          <button class="threat-tag" type="button" data-filter-type="threat" data-filter-key="${escapeHtml(threatCategory.key)}">${escapeHtml(threatCategory.label)}</button>
          ${industries
            .map((industry) => `<button class="industry-tag" type="button" data-filter-type="industry" data-filter-key="${escapeHtml(industry.key)}">${escapeHtml(industry.label)}</button>`)
            .join("")}
        </div>
        <h3>${link ? `<a href="${escapeHtml(link)}" ${externalLinkAttrs()}>${escapeHtml(title)}</a>` : escapeHtml(title)}</h3>
        <p>${escapeHtml(insightText)}</p>
      </div>
    </article>
  `;
}

function renderLineItem(item, index) {
  const title = item.title || "Untitled item";
  const link = item.link || item.url || "";
  const source = item.source || "Unknown source";
  const category = item.category || "uncategorized";
  const author = item.author || "";
  const published = item.published || "";
  const summary = stripHtml(item.summary || "");
  const compactSummary = summary.length > 280 ? `${summary.slice(0, 280)}...` : summary;
  const theme = getThemeKey(item);
  const threatCategory = getThreatCategory(item);
  const industries = getIndustryTags(item);

  return `
    <li
      class="feed-line"
      id="item-${escapeHtml(index)}"
      data-source="${escapeHtml(source)}"
      data-category="${escapeHtml(category)}"
      data-theme="${escapeHtml(theme.key)}"
      data-threat-category="${escapeHtml(threatCategory.key)}"
      data-industries="${escapeHtml(industries.map((industry) => industry.key).join(" "))}"
      data-affinity-themes="${escapeHtml(Array.from(linkToThemes[link] || []).join(" "))}"
      data-published="${escapeHtml(published)}"
      itemscope
      itemtype="https://schema.org/Article"
    >
      <div class="line-main">
        <h4 itemprop="headline">
          ${link ? `<a href="${escapeHtml(link)}" itemprop="url" ${externalLinkAttrs()}>${escapeHtml(title)}</a>` : escapeHtml(title)}
        </h4>
        ${compactSummary ? `<p itemprop="description">${escapeHtml(compactSummary)}</p>` : ""}
        <div class="tag-row">
          <button class="threat-tag" type="button" data-filter-type="threat" data-filter-key="${escapeHtml(threatCategory.key)}">${escapeHtml(threatCategory.label)}</button>
          ${industries
            .map((industry) => `<button class="industry-tag" type="button" data-filter-type="industry" data-filter-key="${escapeHtml(industry.key)}">${escapeHtml(industry.label)}</button>`)
            .join("")}
        </div>
      </div>

      <dl class="line-meta">
        <div>
          <dt>Source</dt>
          <dd itemprop="publisher">${escapeHtml(source)}</dd>
        </div>
        <div>
          <dt>Cohort</dt>
          <dd>${escapeHtml(formatCategory(category))}</dd>
        </div>
        ${author ? `
        <div>
          <dt>Author</dt>
          <dd>${escapeHtml(author)}</dd>
        </div>` : ""}
        <div>
          <dt>Published</dt>
          <dd><time datetime="${escapeHtml(published)}" itemprop="datePublished">${escapeHtml(formatDate(published))}</time></dd>
        </div>
        <div>
          <dt>URL</dt>
          <dd>${link ? `<a href="${escapeHtml(link)}" ${externalLinkAttrs()}>${escapeHtml(domainFromUrl(link) || link)}</a>` : "None"}</dd>
        </div>
      </dl>
    </li>
  `;
}

const allItems = Array.isArray(feed.items) ? feed.items : [];

const languageFilteredItems = allItems.filter(isEnglishEnoughItem);
learnCveNames(languageFilteredItems);
assignEvents(languageFilteredItems);
const dateFilteredItems = languageFilteredItems.filter((item) => isWithinLookbackWindow(item, LOOKBACK_DAYS));

const items = dateFilteredItems
  .filter(isThreatIntelRelevant)
  .sort((a, b) => getItemTime(b) - getItemTime(a));

const cohorts = feed.cohorts || {};
const rawFeedStatus = feed.feed_status || {};
const generatedAt = feed.generated_at || new Date().toISOString();
const affinityGroups = Array.isArray(feed.affinity_groups) ? feed.affinity_groups : [];

const feedStatus = Object.fromEntries(
  Object.entries(rawFeedStatus).filter(([sourceName]) => {
    return !excludedNonEnglishSources.has(sourceName);
  })
);

const okSources = Object.values(feedStatus).filter((source) => source.status === "ok").length;
const totalSources = Object.keys(feedStatus).length;

const parseErrors = Object.entries(feedStatus)
  .filter(([, source]) => source.status && source.status !== "ok")
  .map(([name, source]) => ({ name, ...source }));

const latestItems = items.slice().sort((a, b) => getItemTime(b) - getItemTime(a));
const dedupedLatestItems = dedupeItems(latestItems);
const topInsights = selectTopUniqueInsights(dedupedLatestItems, 10);
const industryGroups = groupItemsByIndustry(dedupedLatestItems);
const threatCategoryGroups = groupItemsByThreatCategory(dedupedLatestItems);
const sourceCohortGroups = groupItemsBySourceCohort(dedupedLatestItems);

const languageFilteredOutCount = allItems.length - languageFilteredItems.length;
const dateFilteredOutCount = languageFilteredItems.length - dateFilteredItems.length;
const ctiFilteredOutCount = dateFilteredItems.length - items.length;
const dedupeFilteredOutCount = items.length - dedupedLatestItems.length;
const totalFilteredOutCount = allItems.length - dedupedLatestItems.length;

const threatCategoryNav = threatCategoryGroups
  .map((threatCategory) =>
    renderFilterChip({
      label: threatCategory.label,
      key: threatCategory.key,
      type: "threat",
      count: threatCategory.items.length
    })
  )
  .join("");

const industryNav = industryGroups
  .map((industry) =>
    renderFilterChip({
      label: industry.label,
      key: industry.key,
      type: "industry",
      count: industry.items.length
    })
  )
  .join("");

const cohortFilterNav = sourceCohortGroups
  .map((cohort) =>
    renderFilterChip({
      label: cohort.label,
      key: cohort.key,
      type: "cohort",
      count: cohort.items.length
    })
  )
  .join("");

const cohortCards = Object.entries(cohorts)
  .map(([key, cohort]) => {
    const count = dedupedLatestItems.filter((item) => item.category === key).length;

    return `
      <button class="cohort-card" type="button" data-filter-type="cohort" data-filter-key="${escapeHtml(key)}">
        <h3>${escapeHtml(formatCategory(key))}</h3>
        <p>${escapeHtml(cohort.description || "")}</p>
        <div class="small-meta">${escapeHtml(cohort.source_count || 0)} configured sources · ${escapeHtml(count)} rendered items</div>
      </button>
    `;
  })
  .join("");

function formatDominantFeatures(dominant, opts = {}) {
  if (!dominant || typeof dominant !== "object") return "";
  const parts = [];
  const axisLabels = {
    actor_attribution: "Actor",
    affected_products: "Product",
    affected_industries: "Industry",
    threat_categories: "Category",
    cve_ids: "CVE",
    attack_techniques: "Technique",
  };
  // Skip CVE row when the theme already names its CVEs via member_cves
  // rollup — avoids redundant display.
  const skipAxes = new Set(opts.skipAxes || []);
  for (const axis of ["actor_attribution", "affected_products", "threat_categories", "affected_industries", "cve_ids", "attack_techniques"]) {
    if (skipAxes.has(axis)) continue;
    const values = dominant[axis];
    if (Array.isArray(values) && values.length) {
      const display = values.slice(0, 3).map((v) => v.replace(/_/g, " ")).join(", ");
      parts.push(`<span class="theme-feature"><strong>${axisLabels[axis]}:</strong> ${escapeHtml(display)}</span>`);
    }
  }
  return parts.join("");
}

function formatThemeRollups(group) {
  // Surface rollup metadata produced by affinity.py's rollup passes:
  //   member_cves  — CVEs folded into this product theme
  //   also_targets — products folded into this actor theme
  // These are the elegance pass: one theme per real story, with the
  // constituent CVEs/targets surfaced as detail rather than as parallel
  // themes that duplicate cluster sets.
  const parts = [];
  const cves = Array.isArray(group.member_cves) ? Array.from(new Set(group.member_cves)).sort() : [];
  const targets = Array.isArray(group.also_targets) ? Array.from(new Set(group.also_targets)).sort() : [];
  if (cves.length) {
    parts.push(`<span class="theme-feature"><strong>CVEs in theme:</strong> ${escapeHtml(cves.join(", "))}</span>`);
  }
  if (targets.length) {
    parts.push(`<span class="theme-feature"><strong>Also targets:</strong> ${escapeHtml(targets.join(", "))}</span>`);
  }
  return parts.join("");
}

// Build a link -> [theme_key, ...] map so feed items can be tagged with
// every theme they belong to. One item can belong to multiple themes
// when actor↔product rollups overlap.
const linkToThemes = {};
for (const group of affinityGroups) {
  const key = group.theme_key || (group.anchor_signal || group.label || "").toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
  if (!key) continue;
  for (const link of group.links || []) {
    if (!linkToThemes[link]) linkToThemes[link] = new Set();
    linkToThemes[link].add(key);
  }
}

const themeCards = affinityGroups
  .map((group) => {
    const cohesionPct = Math.round((group.cohesion || 0) * 100);
    const hasMemberCves = Array.isArray(group.member_cves) && group.member_cves.length > 0;
    const features = formatDominantFeatures(group.dominant_features, {
      skipAxes: hasMemberCves ? ["cve_ids"] : [],
    });
    const rollups = formatThemeRollups(group);
    const themeKey = group.theme_key || (group.anchor_signal || group.label || "").toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
    return `
      <button class="theme-card" type="button" data-filter-type="theme" data-filter-key="${escapeHtml(themeKey)}" aria-label="Filter corpus by theme: ${escapeHtml(group.label)}">
        <div class="theme-tag">Detected Theme · ${cohesionPct}% cohesion</div>
        <h3>${escapeHtml(group.label)}</h3>
        <p>
          <span class="theme-count">${escapeHtml(group.article_count)} articles</span> across
          <span class="theme-count">${escapeHtml(group.cluster_count)} stories</span>
        </p>
        ${features ? `<p class="theme-features">${features}</p>` : ""}
        ${rollups ? `<p class="theme-rollups">${rollups}</p>` : ""}
      </button>
    `;
  })
  .join("");

function renderPanelHeader({ tag, title, status }) {
  return `
    <div class="panel-header">
      <div class="panel-header-elbow" aria-hidden="true"></div>
      <div class="panel-header-content">
        <div class="panel-header-tag">${escapeHtml(tag)}</div>
        <h2>${escapeHtml(title)}</h2>
      </div>
      ${status ? `
      <div class="panel-header-status">
        <span class="status-dot" aria-hidden="true"></span>
        <span class="status-label">${escapeHtml(status)}</span>
      </div>` : ""}
    </div>
  `;
}

const activeThemesSection = affinityGroups.length > 0 ? `
    <section class="themes-panel" id="active-themes">
      ${renderPanelHeader({ tag: "Tactical Cluster Analysis", title: "Active Themes", status: `${affinityGroups.length} detected` })}
      <p class="panel-intro">
        Affinity groups detected across the article corpus. Where multiple distinct stories share an actor, product, vulnerability, or threat category, they are surfaced here as a single theme. Cohesion reflects how tightly the constituent stories share taxonomy. Use themes to spot coordinated campaigns, recurring attacker behavior, or sector-targeted activity that the Top 10 list alone can miss.
      </p>
      <div class="themes-grid">
        ${themeCards}
      </div>
    </section>
` : "";

const articleCorpus = `
  <section class="panel" id="article-corpus">
    ${renderPanelHeader({ tag: "Filterable Corpus", title: "Article Corpus", status: `${dedupedLatestItems.length} items` })}
    <p class="panel-intro" id="active-filter-label">
      Showing ${dedupedLatestItems.length} deduplicated CTI items from the last ${LOOKBACK_DAYS} days. Use the filters to assemble views by threat category, industry, or source cohort.
    </p>

    <div class="filter-toolbar" aria-label="Dynamic filters">
      <button class="filter-chip active" type="button" data-filter-type="all" data-filter-key="all">All <span>${dedupedLatestItems.length}</span></button>
      ${threatCategoryNav}
      ${industryNav}
      ${cohortFilterNav}
    </div>

    <ol class="feed-lines dynamic-feed-lines" id="dynamic-feed-lines">
      ${dedupedLatestItems
        .map((item, index) => renderLineItem(item, `deduped-${index}`))
        .join("")}
    </ol>
  </section>
`;

// =========================================================
// SEARCH RESULTS PANEL — hidden by default, populated by JS.
// =========================================================
const searchResultsSection = `
  <section class="search-results-panel" id="search-results" aria-live="polite">
    ${renderPanelHeader({ tag: "Reconnaissance Query", title: "Search Results", status: "Awaiting input" })}
    <p class="panel-intro" id="search-results-summary">
      Enter a term in the search box above to find matches across every item in the feed.
    </p>
    <div class="search-results-list" id="search-results-list"></div>
  </section>
`;

// =========================================================
// ALL FEED ITEMS — compact running list of every item.
// =========================================================
function renderCompactRow(item) {
  const title = item.title || "Untitled item";
  const link = item.link || item.url || "";
  const source = item.source || "Unknown source";
  const published = item.published || "";
  const timestamp = getItemTime(item);
  return `
    <div class="all-feed-row" data-published="${escapeHtml(published)}" data-timestamp="${timestamp}" data-source="${escapeHtml(source)}" data-title="${escapeHtml(title.toLowerCase())}">
      <a class="feed-title" href="${escapeHtml(link)}" ${externalLinkAttrs()} title="${escapeHtml(title)}">${escapeHtml(title)}</a>
      <span class="feed-source">${escapeHtml(source)}</span>
      <time class="feed-date" datetime="${escapeHtml(published)}">${escapeHtml(formatDate(published))}</time>
    </div>
  `;
}

const allFeedItemsSection = `
  <section class="feed-list-panel" id="all-feed-items">
    ${renderPanelHeader({ tag: "Unfiltered Stream", title: "All Feed Items", status: `${dedupedLatestItems.length} entries` })}
    <p class="panel-intro">
      The complete running list of every deduplicated item in the feed. Loaded in newest-first order. Use the toggles to re-sort.
    </p>
    <div class="all-feed-sort" role="toolbar" aria-label="Sort feed items">
      <span class="all-feed-sort-label">Sort:</span>
      <button class="sort-toggle active" type="button" data-sort="date-desc">Newest first</button>
      <button class="sort-toggle" type="button" data-sort="date-asc">Oldest first</button>
      <button class="sort-toggle" type="button" data-sort="source-asc">Source A→Z</button>
      <button class="sort-toggle" type="button" data-sort="source-desc">Source Z→A</button>
      <button class="sort-toggle" type="button" data-sort="title-asc">Title A→Z</button>
    </div>
    <div class="all-feed-table" id="all-feed-table">
      ${dedupedLatestItems.map(renderCompactRow).join("")}
    </div>
  </section>
`;

// =========================================================
// ALL SOURCES — static reference list, grouped by cohort.
// =========================================================
const sourcesByCohort = {};
for (const [sourceName, statusInfo] of Object.entries(feedStatus)) {
  const cohortKey = statusInfo.cohort || "uncategorized";
  if (!sourcesByCohort[cohortKey]) {
    sourcesByCohort[cohortKey] = [];
  }
  sourcesByCohort[cohortKey].push({
    name: sourceName,
    url: statusInfo.url || "",
    status: statusInfo.status || "unknown",
  });
}

// Sort source names within each cohort
for (const cohortKey of Object.keys(sourcesByCohort)) {
  sourcesByCohort[cohortKey].sort((a, b) => a.name.localeCompare(b.name));
}

// Order cohorts using the feed's cohort metadata, falling back to alphabetical
const cohortOrder = Object.keys(cohorts).length
  ? Object.keys(cohorts)
  : Object.keys(sourcesByCohort).sort();

const allSourcesBlocks = cohortOrder
  .filter((cohortKey) => sourcesByCohort[cohortKey] && sourcesByCohort[cohortKey].length)
  .map((cohortKey) => {
    const sources = sourcesByCohort[cohortKey];
    const items = sources
      .map((src) => {
        const statusClass = src.status === "ok" ? "" : "error";
        const display = src.url
          ? `<a href="${escapeHtml(src.url)}" ${externalLinkAttrs()}>${escapeHtml(src.name)}</a>`
          : escapeHtml(src.name);
        return `<li><span class="src-status ${statusClass}" aria-hidden="true"></span>${display}</li>`;
      })
      .join("");
    return `
      <div class="sources-cohort-block">
        <h4>${escapeHtml(formatCategory(cohortKey))}</h4>
        <ul>${items}</ul>
      </div>
    `;
  })
  .join("");

const allSourcesSection = `
  <section class="sources-list-panel" id="all-sources">
    ${renderPanelHeader({ tag: "Source Roster", title: "All Sources", status: `${totalSources} configured` })}
    <p class="panel-intro">
      Every configured source in the PHANTOMSignal feed, grouped by ingestion cohort. Status indicator shows whether the source parsed successfully on the most recent aggregator run.
    </p>
    <div class="sources-list-grid">
      ${allSourcesBlocks}
    </div>
  </section>
`;


const parseErrorBlock = parseErrors.length
  ? `
    <section class="status-panel warning" id="source-health">
      <h2>Source Health and Filter Summary</h2>
      <p>
        These sources did not parse successfully during the last feed build. This section is placed at the bottom so the page reads as a threat insights brief first.
      </p>
      <ul>
        ${parseErrors
          .map((source) => {
            const url = source.url || "";
            return `<li><strong>${escapeHtml(source.name)}</strong>: ${escapeHtml(source.status)}${url ? ` · <a href="${escapeHtml(url)}" ${externalLinkAttrs()}>${escapeHtml(url)}</a>` : ""}</li>`;
          })
          .join("")}
      </ul>

      <h3>Filter Summary</h3>
      <ul>
        <li>${escapeHtml(languageFilteredOutCount)} removed by language/source rules.</li>
        <li>${escapeHtml(dateFilteredOutCount)} removed by date window.</li>
        <li>${escapeHtml(ctiFilteredOutCount)} removed as non-CTI.</li>
        <li>${escapeHtml(dedupeFilteredOutCount)} removed by deduplication.</li>
        <li>${escapeHtml(totalFilteredOutCount)} total items filtered out before rendering.</li>
      </ul>
    </section>
  `
  : `
    <section class="status-panel" id="source-health">
      <h2>Source Health and Filter Summary</h2>
      <p>No parse warnings were reported during the last feed build.</p>

      <h3>Filter Summary</h3>
      <ul>
        <li>${escapeHtml(languageFilteredOutCount)} removed by language/source rules.</li>
        <li>${escapeHtml(dateFilteredOutCount)} removed by date window.</li>
        <li>${escapeHtml(ctiFilteredOutCount)} removed as non-CTI.</li>
        <li>${escapeHtml(dedupeFilteredOutCount)} removed by deduplication.</li>
        <li>${escapeHtml(totalFilteredOutCount)} total items filtered out before rendering.</li>
      </ul>
    </section>
  `;


// =========================================================
// SITE DATA EXPORT — consumed by the console UI (docs/assets/app.js)
// =========================================================
function exportSiteData() {
  const crypto = require("crypto");
  const idOf = (item) => crypto.createHash("sha1").update(canonicalUrl(item.link || item.url || item.title || "")).digest("hex").slice(0, 10);
  const tx = (item) => item.taxonomy || {};
  const slimItem = (item) => {
    const theme = getThemeKey(item);
    const threat = getThreatCategory(item);
    const t = tx(item);
    return {
      id: idOf(item),
      ev: eventKey(item),
      title: item.title || "Untitled item",
      link: item.link || item.url || "",
      source: item.source || "Unknown source",
      cohort: item.category || item.cohort || "uncategorized",
      published: item.published || "",
      summary: stripHtml(item.summary || "").slice(0, 420),
      threat: { key: threat.key, label: threat.label },
      theme: { key: theme.key, label: theme.label },
      industries: getIndustryTags(item).map((i) => ({ key: i.key, label: i.label })),
      themes: Array.from(linkToThemes[item.link || item.url || ""] || []),
      cves: (t.cve_ids || []).slice(0, 6),
      actors: (t.actor_attribution || []).slice(0, 4),
      products: (t.affected_products || []).slice(0, 4),
      urgency: (t.urgency_signals || []).slice(0, 4),
      score: scoreItem(item),
      ...(() => {
        const v = vulnSignals(item);
        const pc = primaryCve(item);
        const pk = pc && vulnIntel.kev[pc] ? { cve: pc, ...vulnIntel.kev[pc] } : null;
        const kevFor = pc ? pk : v.kev; // an article about a non-KEV CVE doesn't inherit a mentioned CVE's KEV status
        const rem = (pc || kevFor) ? remediation(item, kevFor) : "not_applicable";
        const related = itemCves(item).filter((c) => c !== pc).map((c) => ({ cve: c, kev_added: (vulnIntel.kev[c] || {}).added || null, kev_due: (vulnIntel.kev[c] || {}).due || null }));
        const ev = (EVENT_EVIDENCE.get(item) || []).map((e) => ({ title: e.title, source: e.source, link: e.link || e.url || "", published: e.published || "" }));
        return {
          kev: kevFor ? { cve: kevFor.cve, added: kevFor.added, due: kevFor.due, ransomware: kevFor.ransomware, vendor: kevFor.vendor, product: kevFor.product } : null,
          epss: pc ? ((vulnIntel.epss[pc] || {}).epss || null) : v.epss, primary_cve: pc, related_cves: related,
          remediation: { state: rem, action: REMEDIATION_ACTION[rem] },
          audience: audienceOf(item, kevFor), authority: authority(item), evidence: ev,
        };
      })(),
    };
  };
  const themeKeyOf = (g) => g.theme_key || (g.anchor_signal || g.label || "").toLowerCase().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "");
  const data = {
    generated_at: generatedAt,
    version: (() => { try { return fs.readFileSync(path.join(__dirname, "../VERSION"), "utf8").trim(); } catch (e) { return null; } })(),
    cve_names: CVE_NAMES,
    lookback_days: LOOKBACK_DAYS,
    brief_exists: briefExists,
    built_at: new Date().toISOString(),
    funnel: {
      collected: allItems.length,
      non_english: languageFilteredOutCount,
      out_of_window: dateFilteredOutCount,
      not_cti: ctiFilteredOutCount,
      duplicates: dedupeFilteredOutCount,
      rendered: dedupedLatestItems.length,
    },
    sources: { total: totalSources, ok: okSources, errors: parseErrors.map((e) => ({ name: e.name, status: e.status, url: e.url || "" })) },
    cohorts: Object.fromEntries(Object.entries(cohorts).map(([k, c]) => [k, { label: formatCategory(k), description: c.description || "", source_count: c.source_count || 0, items: dedupedLatestItems.filter((i) => i.category === k).length }])),
    source_status: Object.entries(feedStatus).map(([name, s]) => ({ name, cohort: s.cohort || "uncategorized", status: s.status || "unknown", url: s.url || "", items: s.item_count || 0, in_window: s.in_window_count || 0, newest: s.newest || null, undated: s.undated || 0 })),
    top: topInsights.map(idOf),
    threat_categories: threatCategoryGroups.map((g) => ({ key: g.key, label: g.label, count: g.items.length })),
    industries: industryGroups.map((g) => ({ key: g.key, label: g.label, count: g.items.length })),
    themes: affinityGroups.map((g) => ({
      key: themeKeyOf(g), label: g.label, cohesion: g.cohesion || 0, articles: g.article_count || 0, stories: g.cluster_count || 0,
      features: g.dominant_features || {}, member_cves: g.member_cves || [], also_targets: g.also_targets || [],
    })),
    forward_signals: feed.forward_signals || {},
    items: [], // filled below with the union of every window
    windows: {},
    kev_recent_days: vulnIntel.kev_recent_days || 14,
    kev_recent: (vulnIntel.kev_recent || []).slice(0, 60).map((k) => ({ ...k, epss: (vulnIntel.epss[k.cve] || {}).epss || null })),
    vuln_status: { ...(vulnIntel.status || {}), generated_at: vulnIntel.generated_at || null, cves_seen: vulnIntel.cves_seen || 0, kev_matched: Object.keys(vulnIntel.kev || {}).length },
  };

  // ---- Lookback windows: rank each window on its own so 24h / 7d / 30d each get a real top 10 ----
  const WINDOWS = [1, 7, 30];
  const master = new Map();
  for (const days of WINDOWS) {
    const inWin = languageFilteredItems
      .filter((item) => isWithinLookbackWindow(item, days))
      .filter(isThreatIntelRelevant)
      .sort((a, b) => getItemTime(b) - getItemTime(a));
    const deduped = days === LOOKBACK_DAYS ? dedupedLatestItems : dedupeItems(inWin);
    const top = days === LOOKBACK_DAYS ? topInsights : selectTopUniqueInsights(deduped, 10);
    const slim = deduped.map(slimItem);
    slim.forEach((it) => { if (!master.has(it.id)) master.set(it.id, it); });
    const byThreat = {}; const byIndustry = {};
    slim.forEach((it) => { byThreat[it.threat.key] = (byThreat[it.threat.key] || 0) + 1; it.industries.forEach((x) => byIndustry[x.key] = (byIndustry[x.key] || 0) + 1); });
    data.windows[days] = {
      days, ids: slim.map((it) => it.id), top: top.map(idOf),
      collected: languageFilteredItems.filter((item) => isWithinLookbackWindow(item, days)).length,
      threat_counts: byThreat, industry_counts: byIndustry,
    };
  }
  data.items = Array.from(master.values()).sort((a, b) => (b.published || "").localeCompare(a.published || ""));
  data.default_window = LOOKBACK_DAYS;

  // ---- Priority ledger: a running list of everything that has made the top 10 ----
  // Each build stamps the current picks; entries stay for PRIORITY_KEEP_DAYS after
  // they were last prioritized, so the Priority view shows what rose and rolled off.
  const PRIORITY_KEEP_DAYS = 30;
  const statePath = path.join(__dirname, "../docs/priority_state.json");
  let ledger = { items: {} };
  try { ledger = JSON.parse(fs.readFileSync(statePath, "utf8")); } catch (e) { /* first run */ }
  // Normalize keys (older entries, e.g. the history backfill, used raw links) and merge their history.
  // Entries are keyed by event (CVE or clustered story). Older entries used the lead article's link.
  for (const [k, v] of Object.entries(ledger.items)) {
    const cveIn = (((v.title || "").match(/CVE-\d{4}-\d{4,7}/i) || [])[0] || (v.cves || [])[0] || "").toUpperCase();
    const pt = /patch tuesday/i.test(v.title || "") && v.published ? `pt:${v.published.slice(0, 7)}` : null;
    const ck = v.ev || pt || (v.primary_cve ? `cve:${v.primary_cve}` : cveIn && !ROUNDUP.test(v.title || "") ? `cve:${cveIn}` : /^(cve|pt|ev|item):/.test(k) ? k : `ev:${canonicalUrl(v.link || k)}`);
    if (ck === k) continue;
    const cur = ledger.items[ck];
    ledger.items[ck] = !cur ? v : {
      ...v, ...cur,
      first_prioritized: [cur.first_prioritized, v.first_prioritized].filter(Boolean).sort()[0],
      last_prioritized: [cur.last_prioritized, v.last_prioritized].filter(Boolean).sort().pop(),
      best_rank: Math.min(cur.best_rank || 99, v.best_rank || 99),
      runs: (cur.runs || 0) + (v.runs || 0),
    };
    delete ledger.items[k];
  }
  const stamp = new Date().toISOString();
  const liveKeys = new Map();
  topInsights.forEach((item, idx) => {
    const key = eventKey(item);
    const slim = slimItem(item);
    const prev = ledger.items[key] || {};
    liveKeys.set(key, idx + 1);
    ledger.items[key] = {
      ...prev,
      ev: key, link: slim.link, title: slim.title, source: slim.source, published: slim.published,
      summary: slim.summary.slice(0, 360), threat: slim.threat.label, threat_key: slim.threat.key, theme: slim.theme.label,
      industries: slim.industries.map((i) => i.label), cves: slim.cves, urgency: slim.urgency, kev: slim.kev, epss: slim.epss,
      primary_cve: slim.primary_cve, remediation: slim.remediation, audience: (slim.kev || slim.cves.length) ? slim.audience : null,
      authority: slim.authority, evidence: (slim.evidence || []).map((e) => ({ source: e.source, link: e.link })),
      first_prioritized: prev.first_prioritized || stamp,
      last_prioritized: stamp,
      best_rank: Math.min(prev.best_rank || 99, idx + 1),
      last_rank: idx + 1,
      runs: (prev.runs || 0) + 1,
    };
  });
  const keepAfter = Date.now() - PRIORITY_KEEP_DAYS * 864e5;
  for (const [k, v] of Object.entries(ledger.items)) {
    if (new Date(v.last_prioritized).getTime() < keepAfter) delete ledger.items[k];
  }
  ledger.updated_at = stamp;
  fs.writeFileSync(statePath, JSON.stringify(ledger));
  data.priority_log = Object.entries(ledger.items)
    .map(([k, v]) => {
      // Re-label stored history with today's rules so period comparisons are like for like.
      let threat = v.threat;
      try { const t = getThreatCategory({ title: v.title || "", summary: v.summary || "", category: "", primary_cve: v.primary_cve }); if (t && t.label) threat = t.label; } catch (e) { /* keep stored label */ }
      return { ...v, threat, live: liveKeys.has(k), rank: liveKeys.get(k) || null };
    })
    .sort((a, b) => (b.first_prioritized || "").localeCompare(a.first_prioritized || "") || (a.best_rank - b.best_rank));
  data.priority_keep_days = PRIORITY_KEEP_DAYS;
  fs.writeFileSync(path.join(__dirname, "../docs/site.json"), JSON.stringify(data));
  // Tiny file for the README's live version badge (site.json is too large for badge services).
  fs.writeFileSync(path.join(__dirname, "../docs/version.json"), JSON.stringify({ version: data.version || "unknown", generated_at: data.generated_at }) + "\n");
  return data;
}
const __siteData = exportSiteData();

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "PHANTOMSignal Feed",
  description:
    "Threat signal. Not threat noise. Curated cyber news and threat insight feed. Items are limited to the last 7 days, filtered for CTI relevance, deduplicated, tagged by likely affected industry and threat category, and dynamically filterable.",
  dateModified: generatedAt,
  numberOfItems: dedupedLatestItems.length,
  itemListElement: dedupedLatestItems.map((item, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "Article",
      headline: item.title || "Untitled item",
      url: item.link || item.url || "",
      datePublished: item.published || "",
      author: item.author || "",
      publisher: item.source || "",
      articleSection: getThreatCategory(item).label,
      description: stripHtml(item.summary || ""),
      keywords: [
        ...getKeywords(item),
        getThreatCategory(item).label,
        ...getIndustryTags(item).map((industry) => industry.label)
      ].join(", ")
    }
  }))
};

// =========================================================
// PAGE SHELL — the console UI (docs/assets/console.js) renders from
// docs/site.json and docs/market.json. The shell carries the SEO data
// and a plain-HTML top-10 for readers and crawlers without JavaScript.
// =========================================================
const templatePath = path.join(__dirname, "index.template.html");
const noscriptList = `
      <div style="padding:20px 0;max-width:900px">
        <h2>PHANTOMSignal: top signals</h2>
        <p>Updated ${escapeHtml(formatDate(generatedAt))}. Enable JavaScript for the full console.</p>
        <ol>${topInsights
          .map((item) => `<li><a href="${escapeHtml(item.link || item.url || "")}">${escapeHtml(item.title || "Untitled item")}</a> (${escapeHtml(item.source || "")})</li>`)
          .join("")}</ol>
      </div>`;
const html = fs
  .readFileSync(templatePath, "utf8")
  .replace("<!--JSONLD-->", `<script type="application/ld+json">\n${JSON.stringify(jsonLd, null, 2).replace(/</g, "\\u003c")}\n</script>`)
  .replace("<!--NOSCRIPT-->", noscriptList)
  .replace("<!--INLINE-DATA-->", "");

fs.writeFileSync(outputPath, html);

console.log(`Generated ${outputPath}`);
console.log(`Rendered ${dedupedLatestItems.length} deduplicated CTI items from the last ${LOOKBACK_DAYS} days.`);
console.log(`Selected ${topInsights.length} unique breach/threat insights.`);
console.log(`Mapped items across ${industryGroups.length} industry groupings.`);
console.log(`Mapped items across ${threatCategoryGroups.length} threat categories.`);
console.log(`Mapped items across ${sourceCohortGroups.length} source cohorts.`);
console.log(`Filtered out ${languageFilteredOutCount} items by language/source rules.`);
console.log(`Filtered out ${dateFilteredOutCount} items outside the date window.`);
console.log(`Filtered out ${ctiFilteredOutCount} non-CTI items.`);
console.log(`Removed ${dedupeFilteredOutCount} duplicate or near-duplicate items.`);
console.log(`Detected ${parseErrors.length} source warnings.`);
