#!/usr/bin/env python3
"""
PHANTOMSignal MARKET DESK
=========================
Aggregates commercial / product news about the security market and turns it
into a broadcast-ready desk: a deal tape, earnings board, theme momentum,
headline-risk board for public names, and a segment rundown with chyrons,
on-screen numbers and talking points.

Deterministic by design: no LLM calls. Every number on the desk comes from a
headline, a summary, a filing or a price file, and every story keeps its links.

Inputs
  market_feeds.yaml        commercial sources, watchlist, settings
  docs/feed.json           the CTI pipeline's items (deal news already hides in there)
  docs/market_state.json   rolling ledger so trends survive RSS roll-off
Outputs
  docs/market.json         everything the Market Desk view renders
  docs/market_state.json   updated ledger

Usage
  python market.py                    # normal run (fetches sources)
  python market.py --offline          # skip network; reuse feed.json + ledger only
  python market.py --seed FILE.json   # add test items (list of {title, link, source, published, summary})
"""

import argparse
import csv
import hashlib
import io
import json
import math
import os
import re
import sys
import time
from collections import Counter, defaultdict
from datetime import datetime, timedelta, timezone
from pathlib import Path
from urllib.parse import quote_plus

import yaml

import compete_intel as CI

ROOT = Path(__file__).resolve().parent
DOCS = ROOT / "docs"
NOW = datetime.now(timezone.utc)
UA = "PHANTOMSignal-MarketDesk/1.0 (+https://chaoswrangler.github.io/phantomsignal/)"

# ---------------------------------------------------------------------------
# Vocabulary
# ---------------------------------------------------------------------------

STORY_TYPES = {
    # key: (label, weight, patterns)
    "acquisition": ("M&A", 5.0, [
        r"\bto (acquire|buy)\b", r"\bacquir(es|ed|ing)\b", r"\bacquisition\b", r"\bbuys\b", r"\bbought\b",
        r"\bmerger\b", r"\bmerg(e|es|ing) with\b", r"\btakeover (bid|offer|deal)\b", r"\btake[- ]private\b", r"\bsnaps up\b",
        r"\bscoops up\b", r"\bagrees? to (acquire|buy)\b", r"\bdeal to (acquire|buy)\b",
    ]),
    "market_stat": ("Market data", 2.0, [
        r"\b(startups|start-ups|companies|firms|vendors|unicorns)\b.{0,40}\b(raise[sd]?|raising|drew|attract\w*|secured|pulled in)\b",
        r"\b(raised|funding|investment|vc)\b.{0,50}\b(in 20\d\d|this year|year-to-date|so far this year|in q[1-4]|in (january|february|march|april|may|june|july|august|september|october|november|december))\b",
        r"\bstartup funding\b", r"\bfunding (report|totals?|hits|reached|data)\b", r"\b(venture|vc) (investment|funding) in\b",
    ]),
    "incident": ("Cyber incident (SEC)", 4.5, [
        r"\bmaterial cybersecurity incident\b", r"\bItem 1\.05\b",
        r"\b(discloses?|reports?|reveals?)\b.{0,40}\b(cyber ?attack|cybersecurity incident|ransomware attack|breach)\b.{0,30}\b(SEC|8-K|filing)\b",
    ]),
    "ipo": ("IPO", 5.0, [
        r"\bIPO\b", r"\bgo(es|ing)? public\b", r"\bfiles? (confidentially )?(for|to go public)\b", r"\bS-1\b",
        r"\b(market|stock market|nasdaq|nyse) debut\b", r"\bprices? (its )?(ipo|offering)\b",
    ]),
    "earnings": ("Earnings", 4.0, [
        r"\bearnings\b", r"\bquarter(ly)? (results|revenue)\b", r"\b(first|second|third|fourth) quarter\b.*\bresults\b",
        r"\bQ[1-4]\b.*\b(revenue|results|earnings|beat|miss)", r"\bfiscal (year )?\d{4}\b.*\bresults\b",
        r"\b(raises?|raised|cuts?|lowers?|lowered|reaffirms?|lifts?|boosts?|full-year|annual|fiscal)\b.{0,30}\b(guidance|outlook|forecast)\b", r"\bbeats? (estimates|expectations)\b", r"\bmiss(es)? (estimates|expectations)\b",
        r"\bARR\b", r"\brevenue (rises|grows|jumps|falls|up|down)\b",
    ]),
    "funding": ("Funding", 3.0, [
        r"\braises?\b(?! (the bar|risk|concerns|questions|alarm))", r"\braised\b", r"\bfunding\b", r"\bseries [a-h]\b",
        r"\bseed (round|funding)\b", r"\bpre-seed\b", r"\bemerges? from stealth\b", r"\bvaluation\b", r"\bunicorn\b",
        r"\bsecures? \$", r"\blands? \$", r"\binvestment (led|round)\b",
    ]),
    "layoffs": ("Layoffs", 3.0, [
        r"\blay(s)? off\b", r"\blayoffs?\b", r"\bcuts? (\d+ )?(jobs|staff|employees|workforce)\b",
        r"\breduction in force\b", r"\brestructur(e|es|ing)\b", r"\bworkforce reduction\b",
    ]),
    "stock": ("Stock move", 2.5, [
        r"\b(shares|stock)\b.*\b(jump|jumps|jumped|surge|surges|surged|soar|soars|soared|rall(y|ies|ied)|climb|climbs|rose|rises|"
        r"fall|falls|fell|drop|drops|dropped|plunge|plunges|plunged|slide|slides|slid|sink|sinks|sank|tumble|tumbles|tumbled)\b",
        r"\bstocks? (surge|rally|slump|sell-?off)\b", r"\b(shares|stock) (is |are )?(up|down)\b", r"\bupgrade(s|d)?\b.*\b(to buy|outperform|overweight)\b", r"\bdowngrade",
        r"\bprice target\b",
    ]),
    "product": ("Product", 2.0, [
        r"\blaunch(es|ed)?\b", r"\bunveil(s|ed)?\b", r"\bintroduc(es|ed)\b", r"\bdebuts?\b", r"\bgeneral(ly)? availab",
        r"\bnow available\b", r"\brolls? out\b", r"\bannounces? (new|the)\b", r"\breleases?\b.*\b(platform|agent|product)\b",
    ]),
    "partnership": ("Partnership", 1.5, [
        r"\bpartner(s|ship)? with\b", r"\bpartnership\b", r"\balliance\b", r"\bteams? up\b", r"\bcollaborat(e|es|ion)\b",
        r"\bintegrat(es|ion) with\b", r"\bselects?\b.*\bto (secure|protect)\b",
    ]),
    "people": ("Leadership", 2.0, [
        r"\bappoints?\b", r"\bnames?\b.*\b(CEO|CFO|CISO|CTO|president|chief)\b", r"\b(CEO|CFO|founder)\b.*\b(steps down|resigns|departs|exits|to retire)\b",
        r"\bhires?\b.*\b(chief|CEO|CFO|president)\b",
    ]),
    "filing": ("SEC filing", 1.0, [r"^8-K\b"]),
}
# Priority when several types match: first wins.
TYPE_PRIORITY = ["incident", "acquisition", "ipo", "earnings", "market_stat", "funding", "layoffs", "people", "stock", "product", "partnership", "filing"]

THEMES = {
    "ai": ("AI & agent security", [r"\bai agents?\b", r"\bagentic\b", r"\bllm\b", r"\bai security\b", r"\bprompt injection\b",
                                    r"\bsecur(e|ing) ai\b", r"\bai[- ]native\b", r"\bai soc\b", r"\bai-driven\b", r"\bgenai\b", r"\bai\b"]),
    "identity": ("Identity", [r"\bidentit(y|ies)\b", r"\biam\b", r"\bprivileged access\b", r"\bpam\b", r"\bauthenticat", r"\bpasskey", r"\bpasswordless\b"]),
    "network": ("Network, SASE & zero trust", [r"\bsase\b", r"\bsse\b", r"\bzero trust\b", r"\bztna\b", r"\bfirewall\b", r"\bnetwork security\b"]),
    "cloud": ("Cloud security", [r"\bcloud security\b", r"\bcnapp\b", r"\bcspm\b", r"\bkubernetes\b", r"\bcontainer", r"\bruntime\b", r"\bserverless\b"]),
    "data": ("Data security", [r"\bdata security\b", r"\bdspm\b", r"\bdlp\b", r"\bdata loss\b", r"\bencryption\b", r"\bdata protection\b", r"\bbackup\b"]),
    "secops": ("SecOps, SIEM & MDR", [r"\bsiem\b", r"\bsoc\b", r"\bxdr\b", r"\bmdr\b", r"\bsecurity operations\b", r"\bdetection and response\b", r"\bmssp?s?\b", r"\bmsps?\b"]),
    "endpoint": ("Endpoint", [r"\bendpoint\b", r"\bedr\b", r"\bantivirus\b", r"\bfalcon\b"]),
    "appsec": ("AppSec & supply chain", [r"\bappsec\b", r"\bapplication security\b", r"\bsupply chain\b", r"\bsbom\b", r"\bdevsecops\b", r"\bapi security\b", r"\bcode security\b", r"\bsecrets?\b"]),
    "exposure": ("Exposure & vuln management", [r"\bexposure management\b", r"\bvulnerability management\b", r"\battack surface\b", r"\bpentest", r"\bpenetration test"]),
    "ot_iot": ("OT, IoT & cyber-physical", [r"\b(ot|ics)\b", r"\biot\b", r"\bindustrial\b", r"\bconnected devices?\b", r"\bcyber-physical\b"]),
    "email": ("Email & human risk", [r"\bemail security\b", r"\bphishing\b", r"\bhuman risk\b", r"\bsecurity awareness\b"]),
    "browser": ("Browser security", [r"\bbrowser\b"]),
    "quantum": ("Post-quantum", [r"\bpost-quantum\b", r"\bquantum\b", r"\bpqc\b"]),
    "platform": ("Platform consolidation", [r"\bplatform(ization)?\b", r"\bconsolidat", r"\bsingle (control plane|platform)\b"]),
}

SEGMENT_TO_THEME = {"endpoint": "endpoint", "network": "network", "identity": "identity", "exposure": "exposure",
                    "data": "data", "cloud": "cloud", "ot_iot": "ot_iot", "appsec": "appsec", "secops": "secops",
                    "email": "email", "browser": "browser", "ai": "ai", "platform": "platform", "consumer": "endpoint"}

# Analyst framing per theme. Generic by design: they frame a story, they never
# assert a fact the story didn't contain.
THEME_FRAMING = {
    "ai": "Buyers are paying up for anything that can see and control AI agents; it is the fastest-moving budget line in security right now.",
    "identity": "Identity is becoming the control point for both people and AI agents, which is why it keeps showing up in platform deals.",
    "network": "Network security is the largest addressable segment, and the zero-trust edge is where platforms are colliding.",
    "cloud": "Cloud security remains the scale market; consolidation pressure is high and runtime is the new battleground.",
    "data": "Data security is being pulled into AI governance: you cannot control what an agent touches if you cannot see the data.",
    "secops": "The SOC is being rebuilt around automation; the question is whether AI SOC tools replace headcount or just triage.",
    "endpoint": "Endpoint is the beachhead the big platforms sell everything else from.",
    "appsec": "AI-written code is expanding the attack surface faster than review teams can keep up, which is driving AppSec spend.",
    "exposure": "Exposure management is the budget that wins when boards ask 'are we patched?' after every headline breach.",
    "ot_iot": "Connected devices and industrial systems are under-protected and increasingly in scope for regulators.",
    "email": "Email is still the front door for most intrusions; the category is consolidating into broader human-risk platforms.",
    "browser": "The browser is becoming the new endpoint for SaaS and AI work, and incumbents are buying their way in.",
    "quantum": "Post-quantum migration is moving from research to procurement deadlines.",
    "platform": "Platformization is the market's dominant story: vendors are buying adjacent categories to own the whole contract.",
}

GUEST_QUESTIONS = {
    "incident": ["What did the company say about operational and financial impact?", "Is this the first disclosure, or an update to an earlier one?",
                 "Which vendors or suppliers are implicated?"],
    "acquisition": ["What does the buyer get that it could not build?", "How much customer overlap is there, and what is the cross-sell math?",
                    "Does this trigger a regulatory review or a counter-bid?"],
    "funding": ["What will the money actually be spent on?", "Is this valuation earned by revenue or by the AI narrative?",
                "Who are the incumbents most exposed to this company?"],
    "earnings": ["Was the beat driven by new customers or by existing ones buying more?", "What did guidance imply about next year's budgets?",
                 "How much revenue is coming from AI security products yet?"],
    "ipo": ["Is the IPO window really open for security again?", "How does the valuation compare with the last private round?"],
    "product": ["Is this a real product or a rebrand?", "Who does this put pressure on?", "When does it actually ship and how is it priced?"],
    "layoffs": ["Is this cost discipline or a demand problem?", "Which teams are being cut, and does AI explain it?"],
    "stock": ["Is the move about this company or the whole group?", "What would change the market's mind?"],
    "partnership": ["Is there money changing hands, or is this co-marketing?"],
    "people": ["What does the new leader inherit, and what will they change first?"],
    "filing": ["What did the filing disclose that the press release did not?"],
}

DESCRIPTOR_WORDS = set("""
ai agent agents agentic security cybersecurity cyber firm startup start-up company provider providers specialist specialists maker
data identity cloud browser network networking enterprise israeli israel-based us-based uk-based belgian french german dutch indian
canadian swedish rival platform vendor developer giant leader stalwart pioneer software app application api email endpoint ot iot
connected device devices exposure management vulnerability risk privacy compliance threat intelligence firm's company's the a an its
open-source opensource defense defence soc siem mdr xdr sase zero trust posture fraud quantum post-quantum consultancy services
managed mssp msp detection response analytics observability governance runtime code supply chain secrets
""".split())

MONEY_RE = re.compile(r"(?:US)?[$€£]\s?(\d[\d,]*(?:\.\d+)?)\s*(billion|million|bn|mn|b|m|k)\b", re.I)
PCT_MOVE_RE = re.compile(
    r"\b(shares?|stock)\b(?:[^.%]|\.(?=\d)){0,22}?\b(jump\w*|surg\w*|soar\w*|rall\w*|climb\w*|rose|rise\w*|gain\w*|up|"
    r"fell|fall\w*|drop\w*|plung\w*|slid\w*|slide\w*|sank|sink\w*|tumbl\w*|down|declin\w*)\s+(?:by\s+|about\s+|nearly\s+|almost\s+|more than\s+|over\s+|as much as\s+)?(\d+(?:\.\d+)?)\s?%", re.I)
GROWTH_RE = re.compile(r"\b(revenue|ARR|sales|subscription revenue)\b(?:[^.%]|\.(?=\d)){0,40}?\b(up|rose|grew|grows|increase[sd]?|jump\w*|accelerat\w*)\b(?:[^.%]|\.(?=\d)){0,15}?(\d+(?:\.\d+)?)\s?%", re.I)
GROWTH_RE2 = re.compile(r"\b(revenue|ARR|sales)\b[^.%]{0,25}?(\d+(?:\.\d+)?)\s?%", re.I)
ROUND_RE = re.compile(r"\b(pre-series [a-h]|pre-seed|seed|series [a-h]|growth|strategic|pre-ipo)\b", re.I)
GUIDE_UP = re.compile(r"\b(rais(es|ed|ing)|lifts?|lifted|boosts?|boosted|increases?|ups)\b[^.]{0,40}\b(guidance|outlook|forecast)\b|\b(guidance|outlook|forecast)\b[^.]{0,20}\b(raised|lifted|boosted)\b", re.I)
GUIDE_DOWN = re.compile(r"\b(cuts?|lowers?|lowered|trims?|trimmed|reduces?)\b[^.]{0,40}\b(guidance|outlook|forecast)\b|\b(guidance|outlook|forecast)\b[^.]{0,30}\b(below|disappoint\w*|miss\w*|weak\w*|cut|lowered)\b", re.I)
BEAT = re.compile(r"\b(beats?|beat|tops?|topped|above|exceed\w*)\b[^.]{0,30}\b(estimates?|expectations|consensus|forecasts?)\b", re.I)
MISS = re.compile(r"\b(miss(es|ed)?|below|falls? short)\b[^.]{0,30}\b(estimates?|expectations|consensus|forecasts?)\b", re.I)
ACQ_RE = re.compile(
    r"^(?P<a>.+?)\s+(?:has\s+|have\s+)?(?:agrees?\s+to\s+|agreed\s+to\s+|signs?\s+deal\s+to\s+|to\s+|will\s+|completes?\s+(?:its\s+)?|confirms?\s+(?:plans?\s+to\s+)?)?"
    r"(?:acquire[sd]?|acquisition\s+of|buys?|bought|purchase[sd]?|snaps?\s+up|scoops?\s+up)\s+(?P<b>.+?)"
    r"(?=\s+(?:for|in|at|to|amid|as|after|with|from|on|worth|valued)\b|[,:;(–—-]|$)", re.I)


def clean(s):
    s = re.sub(r"<[^>]+>", " ", s or "")
    s = re.sub(r"&nbsp;|&#160;", " ", s)
    s = re.sub(r"&amp;", "&", s)
    s = re.sub(r"&#8217;|&rsquo;", "’", s)
    s = re.sub(r"&#8216;|&lsquo;", "‘", s)
    s = re.sub(r"&#8220;|&#8221;|&ldquo;|&rdquo;", '"', s)
    s = re.sub(r"&#\d+;|&\w+;", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def parse_dt(v):
    if not v:
        return None
    if isinstance(v, datetime):
        return v if v.tzinfo else v.replace(tzinfo=timezone.utc)
    try:
        d = datetime.fromisoformat(str(v).replace("Z", "+00:00"))
        return d if d.tzinfo else d.replace(tzinfo=timezone.utc)
    except ValueError:
        return None


def money_to_musd(num, unit):
    n = float(num.replace(",", ""))
    u = unit.lower()
    if u in ("billion", "bn", "b"):
        return n * 1000
    if u in ("million", "mn", "m"):
        return n
    if u == "k":
        return n / 1000
    return n


def fmt_musd(m):
    if m is None:
        return None
    if m == 0:
        return "$0"
    if m >= 1000:
        v = m / 1000
        return f"${v:.1f}B".replace(".0B", "B")
    if m >= 1:
        return f"${m:.0f}M" if m >= 10 else f"${m:.1f}M".replace(".0M", "M")
    return f"${m * 1000:.0f}K"


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", (s or "").lower()).strip("-")


def sha(s):
    return hashlib.sha1(s.encode("utf-8")).hexdigest()[:10]


# ---------------------------------------------------------------------------
# Fetching
# ---------------------------------------------------------------------------

def google_news_url(q, days):
    return f"https://news.google.com/rss/search?q={quote_plus(q + f' when:{days}d')}&hl=en-US&gl=US&ceid=US:en"


def fetch_sources(cfg, offline=False):
    """Return (items, status) from the commercial RSS sources."""
    items, status = [], {}
    if offline:
        return items, status
    import feedparser  # local import so --offline runs without it

    days = int(cfg.get("lookback_days", 30))
    for src in cfg.get("sources", []):
        name = src["name"]
        url = src.get("url") or google_news_url(src["google_news"], days)
        try:
            parsed = feedparser.parse(url, agent=UA)
        except Exception as e:  # network or parser blow-up
            status[name] = {"status": "fetch_error", "url": url, "items": 0, "error": str(e)[:200]}
            continue
        if parsed.bozo and not parsed.entries:
            status[name] = {"status": "parse_error", "url": url, "items": 0}
            continue
        n = 0
        for e in parsed.entries[:100]:
            title = clean(e.get("title", ""))
            link = e.get("link", "")
            if not title or not link:
                continue
            publisher = name
            if src.get("google_news"):
                # Google News titles end with " - Publisher"; keep the publisher as the source.
                pub = (e.get("source") or {}).get("title") if isinstance(e.get("source"), dict) else None
                m = re.match(r"^(.*)\s+-\s+([^-]{2,60})$", title)
                if m:
                    title, publisher = m.group(1).strip(), (pub or m.group(2).strip())
                elif pub:
                    publisher = pub
            t = e.get("published_parsed") or e.get("updated_parsed")
            published = datetime(*t[:6], tzinfo=timezone.utc).isoformat() if t else None
            items.append({"title": title, "link": link, "source": publisher, "via": name,
                          "published": published, "summary": clean(e.get("summary", ""))[:700]})
            n += 1
        status[name] = {"status": "ok", "url": url, "items": n}
        time.sleep(0.6 if src.get("google_news") else 0.3)
    return items, status


def fetch_edgar(cfg, watch, offline=False):
    """8-K filings for public watchlist names via EDGAR's Atom feed."""
    items, status = [], {}
    ed = cfg.get("edgar") or {}
    if offline or not ed.get("enabled"):
        return items, status
    import feedparser

    contact = os.environ.get("EDGAR_CONTACT", "phantomsignal market desk github.com/chaoswrangler/phantomsignal")
    agent = f"PHANTOMSignal {contact}"
    forms = ed.get("forms") or [ed.get("form", "8-K")]
    for co in watch:
      tk = co.get("ticker")
      if not tk:
          continue
      for form in forms:
        url = ("https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany"
               f"&CIK={tk}&type={form}&dateb=&owner=include&count=10&output=atom")
        try:
            parsed = feedparser.parse(url, agent=agent)
        except Exception:
            status[f"EDGAR {tk} {form}"] = {"status": "fetch_error", "url": url, "items": 0}
            continue
        n = 0
        for e in parsed.entries[:10]:
            t = e.get("updated_parsed") or e.get("published_parsed")
            published = datetime(*t[:6], tzinfo=timezone.utc).isoformat() if t else None
            summ = clean(e.get("summary", ""))
            item_codes = re.findall(r"Item\s+(\d\.\d\d)", summ) if form == "8-K" else [form]
            label = "deal communication" if form == "425" else form
            items.append({"title": f"{form} - {co['name']} ({tk}) {label}".strip(), "link": e.get("link", ""), "source": "SEC EDGAR",
                          "via": "EDGAR", "published": published, "summary": summ[:400],
                          "edgar_items": item_codes, "edgar_company": co["name"]})
            n += 1
        status[f"EDGAR {tk} {form}"] = {"status": "ok" if parsed.entries else "empty", "url": url, "items": n}
        time.sleep(0.15)  # SEC fair-access: stay well under 10 req/s

    # Material cyber incidents (8-K Item 1.05) from ANY public company, via EDGAR full-text search.
    if ed.get("incident_search"):
        import requests
        start = (NOW - timedelta(days=int(cfg.get("lookback_days", 30)))).date().isoformat()
        url = "https://efts.sec.gov/LATEST/search-index"
        params = {"q": '"Item 1.05"', "forms": "8-K", "dateRange": "custom", "startdt": start, "enddt": NOW.date().isoformat()}
        try:
            r = requests.get(url, params=params, headers={"User-Agent": agent}, timeout=30)
            r.raise_for_status()
            hits = (r.json().get("hits") or {}).get("hits") or []
            n = 0
            for h in hits[:60]:
                src = h.get("_source") or {}
                codes = [str(c) for c in (src.get("items") or [])]
                if codes and "1.05" not in codes:
                    continue
                name = re.sub(r"\s*\(CIK.*$", "", (src.get("display_names") or ["Unknown filer"])[0]).strip()
                adsh = (src.get("adsh") or h.get("_id", "").split(":")[0]).replace("-", "")
                cik = (src.get("ciks") or [""])[0].lstrip("0")
                fname = h.get("_id", "").split(":")[-1] if ":" in h.get("_id", "") else ""
                link = (f"https://www.sec.gov/Archives/edgar/data/{cik}/{adsh}/{fname}" if cik and adsh and fname
                        else f"https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK={cik}&type=8-K")
                items.append({"title": f"{name} discloses material cybersecurity incident (8-K Item 1.05)", "link": link,
                              "source": "SEC EDGAR", "via": "EDGAR", "published": (src.get("file_date") or NOW.date().isoformat()) + "T12:00:00+00:00",
                              "summary": f"{name} filed an 8-K under Item 1.05 (Material Cybersecurity Incidents).",
                              "edgar_items": ["1.05"], "edgar_company": name})
                n += 1
            status["EDGAR Item 1.05 search"] = {"status": "ok", "url": url, "items": n}
        except Exception as e:
            status["EDGAR Item 1.05 search"] = {"status": "fetch_error", "url": url, "items": 0, "error": str(e)[:160]}
    return items, status


def fetch_quotes(cfg, watch, offline=False):
    """Daily closes for tracked tickers and benchmark ETFs. Yahoo Finance's public chart endpoint first
    (works from GitHub Actions without a key), Stooq CSV as a per-ticker fallback. Returns ({ticker: {...}}, status)."""
    q = cfg.get("quotes") or {}
    if offline or not q.get("enabled"):
        return {}, {}
    import requests

    hdr = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
           "Accept": "application/json,text/csv,*/*"}
    tickers = list(dict.fromkeys([c["ticker"] for c in watch if c.get("ticker")] + list(q.get("benchmarks", []))))
    out, used, errors = {}, Counter(), []

    def from_yahoo(tk):
        for host in ("query1", "query2"):
            r = requests.get(f"https://{host}.finance.yahoo.com/v8/finance/chart/{tk}", params={"range": "1y", "interval": "1d"}, headers=hdr, timeout=15)
            if r.status_code != 200:
                errors.append(f"yahoo {tk} {r.status_code}")
                continue
            res = (r.json().get("chart") or {}).get("result") or []
            if not res:
                continue
            ts, cl = res[0].get("timestamp") or [], ((res[0].get("indicators") or {}).get("quote") or [{}])[0].get("close") or []
            rows = [(datetime.fromtimestamp(t, timezone.utc).date().isoformat(), c) for t, c in zip(ts, cl) if c is not None]
            if len(rows) >= 2:
                return rows
        return []

    def from_stooq(tk):
        r = requests.get(f"https://stooq.com/q/d/l/?s={tk.lower()}.us&i=d", headers=hdr, timeout=15)
        rows = [(row["Date"], float(row["Close"])) for row in csv.DictReader(io.StringIO(r.text)) if row.get("Close") not in (None, "", "null")]
        if len(rows) < 2:
            errors.append(f"stooq {tk}: {r.text[:60].strip()!r}")
        return rows

    for tk in tickers:
        closes, src = [], None
        for name, fn in (("Yahoo", from_yahoo), ("Stooq", from_stooq)):
            try:
                closes = fn(tk)
            except Exception as e:  # network, JSON or CSV failure: try the next source
                errors.append(f"{name.lower()} {tk}: {type(e).__name__}")
                closes = []
            if len(closes) >= 2:
                src = name
                break
        if not src:
            continue
        used[src] += 1
        closes = closes[-260:]
        last_d, last = closes[-1]

        def chg(n):
            if len(closes) > n:
                prev = closes[-1 - n][1]
                return round((last / prev - 1) * 100, 2) if prev else None
            return None

        out[tk] = {"date": last_d, "close": round(last, 2), "d1": chg(1), "d5": chg(5), "m1": chg(21), "y1": chg(252),
                   "hi52": round(max(c for _, c in closes), 2), "lo52": round(min(c for _, c in closes), 2),
                   "spark": [round(c, 2) for _, c in closes[-30:]], "source": src}
        time.sleep(0.2)
    status = {"status": "ok" if out else "fetch_error", "url": "https://finance.yahoo.com", "items": len(out), "failed": len(tickers) - len(out),
              "by_source": dict(used)}
    if errors and not out:
        status["error"] = "; ".join(errors[:4])
    return out, {"Stock quotes": status}


# ---------------------------------------------------------------------------
# Understanding a headline
# ---------------------------------------------------------------------------

def build_matchers(watch):
    out = []
    for co in watch:
        # Company names match case-insensitively; aliases (often product names that double as
        # ordinary words, like "Defender" or "Falcon") only match with their exact capitalization.
        pats = [re.compile(r"(?<![\w-])" + re.escape(co["name"]) + r"(?![\w-])", re.I if len(co["name"]) > 3 else 0)]
        pats += [re.compile(r"(?<![\w-])" + re.escape(a) + r"(?![\w-])") for a in co.get("aliases", [])]
        out.append((co, pats))
    return out


def find_companies(text, matchers):
    hits = []
    for co, pats in matchers:
        pos = min((m.start() for p in pats for m in [p.search(text)] if m), default=None)
        if pos is not None:
            hits.append((pos, co))
    hits.sort(key=lambda x: x[0])
    seen, out = set(), []
    for _, co in hits:
        if co["name"] not in seen:
            seen.add(co["name"])
            out.append(co)
    return out


def strip_descriptors(phrase):
    toks = re.split(r"\s+", phrase.strip(" '\"‘’“”"))
    while toks and toks[0].lower().strip(",.") in DESCRIPTOR_WORDS:
        toks.pop(0)
    while toks and toks[-1].lower().strip(",.") in DESCRIPTOR_WORDS | {"inc", "inc.", "ltd", "corp", "llc"}:
        toks.pop()
    name = " ".join(toks).strip(" ,.'’")
    name = re.sub(r"[’']s$", "", name)
    return name if 1 <= len(name) <= 40 and len(toks) <= 5 else None


def classify(item, matchers):
    title = item["title"]
    text = f"{title}. {item.get('summary', '')}"
    if item.get("edgar_items"):
        codes = item["edgar_items"]
        stype = "incident" if "1.05" in codes else "earnings" if "2.02" in codes else \
            "acquisition" if ({"1.01", "2.01", "425"} & set(codes)) else "people" if "5.02" in codes else "filing"
        types = [stype]
    else:
        types = [k for k in TYPE_PRIORITY if any(re.search(p, title, re.I) for p in STORY_TYPES[k][2])]
        if not types and any(c.get("ticker") for c in find_companies(title, matchers)):
            # A public name in the headline with results language in the summary is an earnings story.
            if any(re.search(p, item.get("summary", ""), re.I) for p in STORY_TYPES["earnings"][2]):
                types = ["earnings"]
    if not types:
        return None
    stype = types[0]

    companies = find_companies(text, matchers)
    title_cos = find_companies(title, matchers)

    # Money: deal amount vs valuation vs revenue
    amount = valuation = None
    for seg in (title, item.get("summary", "")):
        for m in MONEY_RE.finditer(seg):
            val = money_to_musd(m.group(1), m.group(2))
            after = seg[m.end(): m.end() + 14].lower()
            before = seg[max(0, m.start() - 32): m.start()].lower()
            if "valuation" in after or re.search(r"valuation|valued|valuing|worth", before[-24:]):
                valuation = valuation or val
            elif stype == "earnings" or re.search(r"\b(arr|revenue|rpo|sales|total funding|to date|series [a-h] in)\b", before + after):
                continue
            elif amount is None:
                amount = val
    if stype not in ("acquisition", "funding", "ipo", "market_stat"):
        amount = None  # money in other story types is context, not a deal value

    acquirer = target = None
    if stype == "acquisition" and item.get("edgar_company"):
        acquirer = item["edgar_company"]
    elif stype == "acquisition":
        m = ACQ_RE.search(title)
        if m:
            a = strip_descriptors(m.group("a"))
            b = strip_descriptors(m.group("b"))
            ca = find_companies(m.group("a"), matchers)
            cb = find_companies(m.group("b"), matchers)
            acquirer = ca[0]["name"] if ca else a
            target = cb[0]["name"] if cb else b
            if not cb and len(title_cos) >= 2 and title_cos[0]["name"] == acquirer:
                target = title_cos[1]["name"]
        elif len(title_cos) >= 2:
            acquirer, target = title_cos[0]["name"], title_cos[1]["name"]

    move = None
    mm = PCT_MOVE_RE.search(item.get("summary", "")) or PCT_MOVE_RE.search(title)
    if mm:
        word = mm.group(2).lower()
        sign = -1 if re.match(r"fell|fall|drop|plung|slid|slide|sank|sink|tumbl|down|declin", word) else 1
        move = sign * float(mm.group(3))
    growth = None
    g = GROWTH_RE.search(text) or (GROWTH_RE2.search(title) if stype == "earnings" else None)
    if g:
        growth = float(g.group(3) if g.re is GROWTH_RE else g.group(2))
    guidance = "raised" if GUIDE_UP.search(text) else "lowered" if GUIDE_DOWN.search(text) else None
    vs_est = "beat" if BEAT.search(text) else "miss" if MISS.search(text) else None
    rnd = None
    if stype == "funding":
        r = ROUND_RE.search(text)
        rnd = r.group(1).title().replace("Series", "Series") if r else None

    themes = []
    low = text.lower()
    for key, (_, pats) in THEMES.items():
        if any(re.search(p, low) for p in pats):
            themes.append(key)
    for co in companies[:2]:
        t = SEGMENT_TO_THEME.get(co.get("segment"))
        if t and t not in themes:
            themes.append(t)
    if stype == "acquisition" and "platform" not in themes and any(c.get("ticker") for c in companies):
        themes.append("platform")
    # "ai" is very broad: keep it only when something more specific about AI matched or it's the only theme
    themes = themes[:4]

    primary = title_cos[0] if title_cos else (companies[0] if companies and stype not in ("stock", "earnings") else None)
    if not primary and item.get("edgar_company"):
        primary = {"name": item["edgar_company"]}
    if not primary and stype == "acquisition" and acquirer:
        primary = {"name": acquirer}
    if not primary and stype in ("funding", "product", "layoffs", "ipo"):
        guess = re.match(r"^([A-Z][\w.&-]*(?:\s+[A-Z][\w.&-]*){0,2}?)\s+(?i:raises|raised|lands|secures|launches|unveils|introduces|"
                         r"debuts|lays|cuts|files|emerges|announces|rolls)\b", title)
        if guess:
            primary = {"name": guess.group(1)}

    return {
        "type": stype,
        "type_label": STORY_TYPES[stype][0],
        "companies": [c["name"] for c in companies],
        "tickers": sorted({c["ticker"] for c in companies if c.get("ticker")}),
        "primary": primary["name"] if primary else None,
        "acquirer": acquirer, "target": target,
        "amount_musd": round(amount, 2) if amount else None,
        "valuation_musd": round(valuation, 2) if valuation else None,
        "round": rnd, "move_pct": move, "growth_pct": growth, "guidance": guidance, "vs_estimates": vs_est,
        "themes": themes,
    }


def is_relevant(item, info):
    """Keep commercial stories about the security market; drop CTI noise that happens to say 'raises' or 'launches'."""
    t = item["title"].lower()
    if info is None or info["type"] == "filing":
        return False
    if info["type"] == "incident":
        return True
    noise = [r"botnet launches", r"raises (the bar|risk|concern)", r"\bcampaign\b", r"\bmalware\b", r"\bransomware gang\b",
             r"\bhackers?\b", r"\bexploit", r"\bvulnerabilit", r"\bcve-\d", r"\bphishing campaign\b", r"acquire and retain",
             r"\btrip report\b", r"\bstolen\b", r"\bbreach(ed)?\b"]
    noise += [r"\bzero-day\b", r"\bpatch(es|ed)?\b", r"\bflaws?\b", r"\bfbi\b", r"\bcisa\b", r"\bncsc\b", r"\binterpol\b",
              r"\bdoj\b", r"\bpolice\b", r"\blaw enforcement\b", r"\bkill chain\b", r"\bactively exploited\b"]
    if any(re.search(n, t) for n in noise):
        return False
    secure_words = r"secur|cyber|identity|zero trust|threat|soc\b|firewall|siem|xdr|edr|fraud|privacy|encryption|ai agent|agentic"
    if info["type"] in ("funding", "market_stat"):
        if re.search(r"\bin (orders|contracts|revenue|sales|bookings)\b", t):
            return False  # "secures $600M in orders" is not a funding round
        if info["type"] == "market_stat" and not re.search(secure_words, t):
            return False  # general startup-funding statistics
        if info["type"] == "funding" and not (re.search(secure_words, t) or info["companies"]):
            return False
    if not (info["companies"] or re.search(secure_words, t + " " + item.get("summary", "").lower())):
        return False
    return True


# ---------------------------------------------------------------------------
# Stories: cluster items that describe the same event
# ---------------------------------------------------------------------------

STOP = set("the a an of to in for and on with at by from as is are be its it this that new how why what after amid over into "
           "deal deals says said report reports announces announced inc company firm startup".split())


def tokens(s):
    return {w for w in re.findall(r"[a-z0-9$.]+", s.lower()) if w not in STOP and len(w) > 2}


def story_key(info, item):
    if info["type"] == "acquisition" and info["acquirer"] and info["target"]:
        return f"acq:{key_word(info['acquirer']) or slug(info['acquirer'])}>{key_word(info['target']) or slug(info['target'])}"
    if info["type"] == "ipo":
        kw = key_word(info.get("primary") or subject_name(item["title"]))
        if kw:
            return f"ipo:{kw}"
    if info["type"] in ("earnings", "stock") and info["primary"]:
        d = parse_dt(item.get("published")) or NOW
        # one earnings story per company per ~10-day window (stock moves fold into it)
        return f"earn:{slug(info['primary'])}:{d.strftime('%Y')}-{(d.timetuple().tm_yday // 10):03d}"
    if info["type"] == "incident" and info["primary"]:
        return f"inc:{slug(info['primary'])}"
    if info["type"] == "funding":
        subj = funding_subject(item["title"], info.get("primary"))
        if subj:
            d = parse_dt(item.get("published")) or NOW
            return f"fund:{subj}:{d.strftime('%Y')}-{(d.timetuple().tm_yday // 21):02d}"
    if info["type"] == "market_stat" and info.get("amount_musd"):
        return f"stat:{round(info['amount_musd'])}"
    return None


GENERIC_FIRST = {"japan", "japans", "japan's", "japan’s", "japanese", "tokyo", "bain-backed", "backed", "exclusive", "report", "sources", "israeli", "us", "u.s.", "uk", "european", "french", "german", "indian", "chinese", "cybersecurity", "cyber", "security",
                 "ai", "startup", "start-up", "unicorn", "the", "a", "an", "new", "stealth"}


SUBJECT_VERBS = (r"raises|raised|secures|secured|lands|landed|closes|closed|bags|nabs|gets|hits|reaches|funding|valuation|series [a-h]|seed round|"
                 r"emerges|cancels|cancelled|canceled|pulls|postpones|delays|withdraws|files|filed|prices|priced|plans|ipo|debuts")


def subject_name(title):
    """Display name of the company a headline is about: the capitalized run right before the action verb."""
    m = re.search(r"((?:[A-Z][\w.&-]*\s+){0,2}[A-Z][\w.&-]*)[’']?s?\s+(?i:" + SUBJECT_VERBS + r")\b", title or "")
    if not m:
        return None
    words = [w for w in m.group(1).split() if w.lower().strip("’'s") not in GENERIC_FIRST and w.lower() not in GENERIC_FIRST
             and w.lower() not in NAME_STOP and not re.search(r"-(backed|based|led|owned|funded)$", w, re.I)]
    name = " ".join(words).strip(" ,.:")
    return name if name and not re.fullmatch(r"[\d$.,]+", name) else None


NAME_STOP = {"series", "round", "funding", "firm", "company", "companies", "lab", "labs", "startup", "software", "stock", "exchange", "ipo", "cfo", "ceo", "following",
             "successful", "of", "planned", "largest", "biggest", "foil", "maker", "provider", "vendor", "giant", "unicorn", "platform"}


def key_word(name):
    words = [w for w in re.findall(r"[a-z0-9]+", (name or "").lower()) if w not in GENERIC_FIRST and w not in ("inc", "corp", "holdings", "the")]
    return words[0] if words else None


def clean_party(n):
    """Acquirer/target names from older parses can carry verbs or amounts ("Visa completes $2.4bn")."""
    if not n:
        return None
    n = re.split(r"\s+(?:completes?|completed|agrees?|agreed|to|buys?|bought|acquires?|acquired|in|for|signs?|signed|executes?|explores?|enters?|nears?|eyes|announces?|officially|plans?|set|reaches?|inks?|closes?)\b|\$", n)[0].strip(" ,.:'’")
    n = re.sub(r"\bBusinesse\b", "Businesses", n)
    if n.lower().rstrip("s") in ("companie", "company", "firm", "startup", "business", "asset", "unit"):
        return None
    return n if len(n) >= 2 and not re.fullmatch(r"[\d\W]+", n) else None


def funding_subject(title, primary=None):
    """One short, stable key word for the company a funding story is about."""
    return key_word(primary or subject_name(title))


def build_stories(items, matchers):
    stories = []
    by_key = {}
    for it in items:
        info = classify(it, matchers)
        if not is_relevant(it, info):
            continue
        key = story_key(info, it)
        target = by_key.get(key) if key else None
        if target is None and not key:
            tk = tokens(it["title"])
            for s in stories:
                if s["type"] != info["type"]:
                    continue
                j = len(tk & s["_tok"]) / max(1, len(tk | s["_tok"]))
                same_fig = info.get("amount_musd") and s.get("amount_musd") and abs(info["amount_musd"] - s["amount_musd"]) <= 0.03 * s["amount_musd"]
                shared = {w for w in tk & s["_tok"] if not w.startswith("$") and not re.match(r"^\d", w)}
                if j >= 0.5 or (same_fig and (j >= 0.2 or shared)):
                    target = s
                    break
        if target is None:
            target = {"id": sha(key or it["link"]), "key": key, "_tok": tokens(it["title"]), "items": [], **info}
            stories.append(target)
            if key:
                by_key[key] = target
        target["items"].append(it)
        if target["type"] == "stock" and info["type"] == "earnings":
            target["type"], target["type_label"] = "earnings", STORY_TYPES["earnings"][0]
        # merge extracted facts the first item didn't have
        for f in ("amount_musd", "valuation_musd", "round", "move_pct", "growth_pct", "guidance", "vs_estimates", "acquirer", "target", "primary"):
            if target.get(f) in (None, "") and info.get(f) not in (None, ""):
                target[f] = info[f]
        target["companies"] = list(dict.fromkeys(target["companies"] + info["companies"]))
        target["tickers"] = sorted(set(target["tickers"]) | set(info["tickers"]))
        target["themes"] = list(dict.fromkeys(target["themes"] + info["themes"]))[:4]

    # Follow-through: a filing or article about an acquirer's pending deal that doesn't name the target
    # (Form 425s, "deal faces review", etc.) attaches to that acquirer's announced deal, so the deal is
    # counted once, on its announcement date, with later coverage hanging off it.
    announced = {}
    for st in stories:
        if st["type"] == "acquisition" and st.get("acquirer") and st.get("target"):
            announced.setdefault(st["acquirer"], st)
            announced.setdefault(st["target"], st)  # a Form 425 can be filed by either side of the deal
    for st in list(stories):
        if st["type"] == "acquisition" and not st.get("target"):
            who = st.get("acquirer") or st.get("primary")
            host = announced.get(who)
            if host and host is not st:
                host["items"].extend(st["items"])
                stories.remove(st)

    for s in stories:
        s["items"].sort(key=lambda i: parse_dt(i.get("published")) or NOW)
        lead = max(s["items"], key=lambda i: (i.get("via") != "EDGAR", len(i.get("summary", ""))))
        s["headline"] = lead["title"]
        s["summary"] = lead.get("summary", "")[:420]
        s["first_seen"] = s["items"][0].get("published") or NOW.isoformat()
        s["last_seen"] = s["items"][-1].get("published") or NOW.isoformat()
        s["sources"] = [{"source": i["source"], "title": i["title"], "link": i["link"], "published": i.get("published"),
                         **({"form": "425"} if "425" in (i.get("edgar_items") or []) else {})}
                        for i in s["items"]][:8]
        s["source_count"] = len({i["source"] for i in s["items"]})
        s.pop("_tok", None)
        s.pop("items", None)
    return stories


# ---------------------------------------------------------------------------
# Ledger: keeps stories after the RSS feeds roll them off
# ---------------------------------------------------------------------------

def lower_label(t):
    return " ".join(w if sum(c.isupper() for c in w) >= 2 else w.lower() for w in t.split())


def consolidate(book):
    """Merge stored stories that describe one event (earlier runs keyed them differently) and drop ones
    today's rules reject. Keeps the earliest story, pools sources, and repairs amounts read from valuations."""
    stat_re = [re.compile(p, re.I) for p in STORY_TYPES["market_stat"][2]]
    secure_words = r"secur|cyber|identity|zero trust|threat|soc\b|firewall|siem|xdr|edr|fraud|privacy|encryption|ai agent|agentic"
    for k, v in list(book.items()):
        h = v.get("headline", "")
        if v.get("type") == "funding" and any(r.search(h) for r in stat_re):
            v["type"], v["type_label"] = "market_stat", STORY_TYPES["market_stat"][0]
        # Stock commentary that mentions a deal is not a deal: reclassify it as market commentary.
        strong = r"\b(?:franchise|short(?:s|ed|ing)?|record high|price target|levels to|buy the dip|wrap|roundup|recap|is it time|should you|redefin\w+|what (?:it|this) means|spotlight|merger talks end|end merger talks|sells \$[\d.]+\s*(?:million|billion|m|bn) in)\b"
        weak = r"\b(?:shares?|stocks?|surges?|soars?|slumps?|dives?|plunges?|analysts?|rating)\b"
        deal = r"\b(?:to acquire|acquires?|acquired|acquisition of|to buy|agrees? to buy|buys|definitive agreement|merger agreement|takeover|to merge)\b"
        if v.get("type") == "acquisition" and (
                re.search(strong, h, re.I) or (re.search(weak, h, re.I) and not re.search(deal, h, re.I))
                or not (re.search(secure_words + r"|security|cyber", h, re.I) or v.get("companies") or v.get("tickers")
                        or set(v.get("themes") or []) & {"endpoint", "network", "identity", "cloud", "data", "secops", "email", "quantum"})):
            v["type"], v["type_label"] = "stock", STORY_TYPES.get("stock", ("Stock move",))[0]
        if v.get("type") in ("funding", "market_stat"):
            if re.search(r"\bin (orders|contracts|revenue|sales|bookings)\b", h, re.I) or \
               (v["type"] == "market_stat" and not re.search(secure_words, h, re.I)) or \
               (v["type"] == "funding" and not re.search(secure_words, h + " " + " ".join(v.get("themes") or []), re.I) and not v.get("companies")):
                del book[k]
    def ckey(v):
        d = parse_dt(v.get("first_seen")) or NOW
        if v.get("type") == "acquisition":
            a, t = clean_party(v.get("acquirer")), clean_party(v.get("target"))
            h = v.get("headline", "")
            fix = lambda n: (n + "s") if n and re.search(rf"\b{re.escape(n)}s\b", h) and not re.search(rf"\b{re.escape(n)}\b", h) else n  # "Airbu" -> "Airbus"
            a, t = fix(a), fix(t)
            v["acquirer"], v["target"] = a, t
            if t:  # one target, one deal: different outlets name the buyer differently (GCAC vs Global Compliance)
                return f"acq:>{key_word(t)}"
        if v.get("type") == "ipo":
            kw = key_word(v.get("primary") or subject_name(v.get("headline", "")))
            if kw:
                return f"ipo:{kw}"
        if v.get("type") == "funding":
            sj = funding_subject(v.get("headline", ""), v.get("primary"))
            return f"fund:{sj}:{d.strftime('%Y')}-{(d.timetuple().tm_yday // 21):02d}" if sj else None
        if v.get("type") == "market_stat" and v.get("amount_musd"):
            return f"stat:{round(v['amount_musd'])}"
        return v.get("key")
    # stories with a clear key first, so key-less ones can then join them
    groups, order = {}, sorted(book.values(), key=lambda v: (ckey(v) is None, v.get("first_seen") or ""))
    for v in order:
        k = ckey(v)
        if not k:
            tk = tokens(v.get("headline", ""))
            for gk, g in list(groups.items()):
              for b in g:
                if b.get("type") != v.get("type") or abs(((parse_dt(b.get("first_seen")) or NOW) - (parse_dt(v.get("first_seen")) or NOW)).days) > 10:
                    continue
                bt = tokens(b.get("headline", ""))
                j = len(tk & bt) / max(1, len(tk | bt))
                same_fig = v.get("amount_musd") and b.get("amount_musd") and abs(v["amount_musd"] - b["amount_musd"]) <= 0.03 * b["amount_musd"]
                near = abs(((parse_dt(b.get("first_seen")) or NOW) - (parse_dt(v.get("first_seen")) or NOW)).days) <= 3
                shared = {w for w in tk & bt if not w.startswith("$") and not re.match(r"^\d", w)}
                if j >= 0.5 or (same_fig and (j >= 0.2 or (near and shared))):
                    k = gk
                    break
              if k:
                  break
        groups.setdefault(k or v["id"], []).append(v)
    ACQ_STOP = {"cybersecurity", "cyber", "security", "acquisition", "acquires", "acquire", "proposed", "signs", "mou", "memorandum",
                "understanding", "definitive", "agreement", "deal", "firm", "company", "corp", "inc", "the", "and", "for", "with", "to",
                "of", "a", "an", "in", "its", "non-binding", "executes", "announces", "completes", "set", "close", "friday", "expansion",
                "enters", "explores", "fifth", "tech", "pillar", "could", "make", "israeli", "startup", "business", "businesses", "solutions", "solution"}
    def anames(v):
        return {w.lower().strip(".,:;()'’s") for w in re.findall(r"\b(?:[A-Z][A-Za-z0-9&.-]{2,}|[A-Z]{3,})\b", v.get("headline", ""))} - ACQ_STOP
    acq_groups = [k for k, g in groups.items() if g[0].get("type") == "acquisition"]
    def gdate(g):
        return min((parse_dt(x.get("first_seen")) or NOW) for x in g)
    def gtargets(g):
        return {key_word(x["target"]) for x in g if x.get("target")}
    def gacq(g):
        return {key_word(x["acquirer"]) for x in g if x.get("acquirer")}
    merged = True
    while merged:
        merged = False
        for i, ka in enumerate(acq_groups):
            for kb in acq_groups[i + 1:]:
                if ka not in groups or kb not in groups:
                    continue
                A, B = groups[ka], groups[kb]
                if abs((gdate(A) - gdate(B)).days) > 10:
                    continue
                ta, tb = gtargets(A), gtargets(B)
                swapped = ta and tb and ta == gacq(B) and tb == gacq(A)
                if ta and tb and not (ta & tb) and not swapped:
                    continue  # two named targets: two deals
                if swapped:
                    groups[ka] = A + B; del groups[kb]; merged = True
                    continue
                na = set().union(*(anames(x) for x in A)); nb = set().union(*(anames(x) for x in B))
                shared = (na & nb) | (gacq(A) & gacq(B)) | (ta & nb) | (tb & na)
                # a buyer name alone is not enough if that buyer has another deal in the window
                if shared and (ta & tb or not (shared <= (gacq(A) | gacq(B))) or len(ta | tb) <= 1):
                    groups[ka] = A + B; del groups[kb]; merged = True
    for g in groups.values():
        if len(g) < 2:
            continue
        g.sort(key=lambda x: x.get("first_seen") or "")
        base = g[0]
        best = max(g, key=lambda x: (x.get("source_count") or 1, bool(funding_subject(x.get("headline", ""), x.get("primary")))))
        best_headline, best_amount = best.get("headline"), best.get("amount_musd")
        if base.get("type") == "acquisition":  # parties by majority, weighted by coverage: one garbled parse can't flip a deal
            votes = Counter()
            for x in g:
                if x.get("acquirer") and x.get("target"):
                    votes[(x["acquirer"], x["target"])] += x.get("source_count") or 1
            if votes:
                base["acquirer"], base["target"] = votes.most_common(1)[0][0]
        vals = [x.get("valuation_musd") for x in g if x.get("valuation_musd")]
        amts = [x.get("amount_musd") for x in g if x.get("amount_musd") and not any(abs(x["amount_musd"] - vv) <= 0.02 * vv for vv in vals)]
        links = set()
        pooled = []
        for x in sorted(g, key=lambda x: -(x.get("source_count") or 1)):
            for src in x.get("sources", []):
                if src.get("link") not in links:
                    links.add(src.get("link")); pooled.append(src)
        base["sources"] = sorted(pooled, key=lambda z: z.get("published") or "")[:10]
        base["source_count"] = len({z.get("source") for z in base["sources"]})
        if base.get("type") in ("funding", "market_stat"):
            base["headline"] = best_headline or base.get("headline")
            if amts:
                base["amount_musd"] = Counter(amts).most_common(1)[0][0] if len(set(amts)) < len(amts) else best_amount if best_amount in amts else amts[0]
            if vals and not base.get("valuation_musd"):
                base["valuation_musd"] = vals[0]
        for f in ("round", "primary", "valuation_musd", "move_pct", "growth_pct", "guidance", "vs_estimates", "acquirer", "target"):
            if base.get(f) in (None, ""):
                base[f] = next((x.get(f) for x in g if x.get(f) not in (None, "")), None)
        base["companies"] = list(dict.fromkeys(sum((x.get("companies") or [] for x in g), [])))
        base["themes"] = list(dict.fromkeys(sum((x.get("themes") or [] for x in g), [])))[:4]
        for x in g[1:]:
            book.pop(x["id"], None)
    return book


def merge_ledger(stories, state_path, keep_days):
    try:
        ledger = json.loads(state_path.read_text())
    except (FileNotFoundError, json.JSONDecodeError):
        ledger = {"stories": {}}
    book = ledger.setdefault("stories", {})
    for s in stories:
        old = book.get(s["id"])
        if old:
            links = {x["link"] for x in old.get("sources", [])}
            s["sources"] = old.get("sources", []) + [x for x in s["sources"] if x["link"] not in links]
            s["sources"] = s["sources"][:8]
            s["source_count"] = len({x["source"] for x in s["sources"]})
            s["first_seen"] = min(old.get("first_seen", s["first_seen"]), s["first_seen"])
            for f in ("amount_musd", "valuation_musd", "round", "move_pct", "growth_pct", "guidance", "vs_estimates"):
                if s.get(f) in (None, "") and old.get(f) not in (None, ""):
                    s[f] = old[f]
        book[s["id"]] = s
    cutoff = NOW - timedelta(days=keep_days)
    for k in [k for k, v in book.items() if (parse_dt(v.get("first_seen")) or NOW) < cutoff]:
        del book[k]
    consolidate(book)
    ledger["updated_at"] = NOW.isoformat()
    return ledger


# ---------------------------------------------------------------------------
# Desk analytics
# ---------------------------------------------------------------------------

def newsworthiness(s, public):
    w = STORY_TYPES[s["type"]][1]
    if s.get("amount_musd"):
        w += 2.2 * math.log10(1 + s["amount_musd"])
    if s.get("valuation_musd"):
        w += 0.8 * math.log10(1 + s["valuation_musd"])
    if s.get("tickers"):
        w += 1.5
    if s.get("move_pct") is not None:
        w += min(3, abs(s["move_pct"]) / 4)
    w += min(3, 0.8 * (s.get("source_count", 1) - 1))
    age_days = (NOW - (parse_dt(s.get("first_seen")) or NOW)).total_seconds() / 86400
    w *= math.exp(-max(0, age_days) / 6)  # half-life ~4 days
    return round(w, 3)


def window(stories, start_days, end_days=0):
    lo, hi = NOW - timedelta(days=start_days), NOW - timedelta(days=end_days)
    return [s for s in stories if lo <= (parse_dt(s.get("first_seen")) or NOW) < hi]


def pct_delta(a, b):
    if not b:
        return None
    return round((a / b - 1) * 100)


def chyron(s):
    t = s["type"]
    amt = fmt_musd(s.get("amount_musd"))
    p = (s.get("primary") or (s["companies"][0] if s["companies"] else "")).upper()
    if t == "acquisition" and s.get("acquirer") and s.get("target"):
        base = f"{s['acquirer'].upper()} TO BUY {s['target'].upper()}"
        return f"{base} FOR {amt}" if amt else base
    if t == "incident" and p:
        return f"{p} DISCLOSES CYBER INCIDENT IN SEC FILING"
    if t == "funding" and p:
        bits = [f"{p} RAISES {amt}" if amt else f"{p} RAISES NEW ROUND"]
        if s.get("valuation_musd"):
            bits.append(f"AT {fmt_musd(s['valuation_musd'])} VALUATION")
        return " ".join(bits)
    if t == "earnings" and p:
        bits = [p]
        if s.get("growth_pct") is not None:
            bits.append(f"REVENUE +{s['growth_pct']:g}%")
        if s.get("guidance"):
            bits.append(f"{s['guidance'].upper()} GUIDANCE")
        elif s.get("vs_estimates"):
            bits.append(f"{s['vs_estimates'].upper()}S ESTIMATES")
        if s.get("move_pct") is not None:
            bits.append(f"SHARES {'+' if s['move_pct'] > 0 else ''}{s['move_pct']:g}%")
        return " · ".join(bits) if len(bits) > 1 else f"{p} REPORTS RESULTS"
    if t == "stock" and p and s.get("move_pct") is not None:
        return f"{p} SHARES {'+' if s['move_pct'] > 0 else ''}{s['move_pct']:g}%"
    if t == "ipo" and p:
        st = ipo_status(s)
        return f"{p} {dict(filed='FILES FOR IPO', priced='IPO PRICES', pulled='PULLS IPO').get(st, 'IPO')}" + (f" · {amt}" if amt else "")
    return clause_cut(re.sub(r"\s+", " ", s["headline"]).upper(), 64)


def clause_cut(h, n):
    """Shorten at a natural break (" as ", " amid ", ":", " - " ...) so a chyron never stops mid-thought."""
    if len(h) <= n:
        return h
    for sep in (" AS ", " AMID ", " AFTER ", " WITH ", " WHILE ", ": ", " - ", " — ", ", ", " TO "):
        i = h.find(sep)
        if 18 <= i <= n:
            return h[:i].rstrip(" ,:-—")
    return h[:n].rsplit(" ", 1)[0].rstrip(" ,:-—")


def ipo_status(s):
    text = " ".join([s.get("headline", "")] + [x.get("title", "") for x in s.get("sources", [])]).lower()
    if re.search(r"\b(cancel|postpone|withdraw|pull|shelve|delay)", text):
        return "pulled"
    if re.search(r"\b(prices|priced|debut|begins trading|starts trading|surges|soars|jumps|opens at)", text):
        return "priced"
    if re.search(r"\b(files?|filed|confidential|plans?|prepar|s-1)\b", text):
        return "filed"
    return None


def on_screen(s, ctx):
    out = []
    if s.get("amount_musd"):
        out.append({"label": {"acquisition": "Deal value", "market_stat": "Reported total", "ipo": "Offering size"}.get(s["type"], "Raised"), "value": fmt_musd(s["amount_musd"])})
    if s.get("valuation_musd"):
        out.append({"label": "Valuation", "value": fmt_musd(s["valuation_musd"])})
    if s.get("round"):
        out.append({"label": "Round", "value": s["round"]})
    if s.get("growth_pct") is not None:
        out.append({"label": "Revenue growth", "value": f"+{s['growth_pct']:g}%"})
    if s.get("guidance"):
        out.append({"label": "Guidance", "value": s["guidance"].title()})
    if s.get("vs_estimates"):
        out.append({"label": "Vs. estimates", "value": s["vs_estimates"].title()})
    if s.get("move_pct") is not None:
        out.append({"label": "Shares", "value": f"{'+' if s['move_pct'] > 0 else ''}{s['move_pct']:g}%"})
    for tk in s.get("tickers", [])[:2]:
        q = ctx["quotes"].get(tk)
        if q and q.get("d5") is not None:
            out.append({"label": f"{tk} 5-day", "value": f"{'+' if q['d5'] > 0 else ''}{q['d5']:.1f}%"})
    return out[:4]


def talking_points(s, ctx):
    pts = []
    t = s["type"]
    amt = fmt_musd(s.get("amount_musd"))
    if t == "acquisition":
        rank = ctx["deal_rank"].get(s["id"])
        if amt and rank == 1 and ctx["deal_count_with_value"] > 1:
            pts.append(f"At {amt}, it is the largest disclosed security deal in the desk's {ctx['ledger_span']}-day ledger.")
        elif amt and rank:
            pts.append(f"At {amt}, it ranks #{rank} of {ctx['deal_count_with_value']} disclosed deals in the last {ctx['ledger_span']} days.")
        acq = s.get("acquirer")
        if acq:
            n = ctx["acquirer_counts"].get(acq, 0)
            if n > 1:
                pts.append(f"It is {acq}'s {ordinal(n)} acquisition the desk has tracked in that window.")
    if t == "funding":
        if s.get("valuation_musd") and s.get("amount_musd"):
            pts.append(f"{s['primary']} raised {amt} at a {fmt_musd(s['valuation_musd'])} valuation.")
        same = ctx["funding_by_theme"].get(s["themes"][0] if s["themes"] else "", 0)
        if s["themes"] and same > 1:
            pts.append(f"That makes {same} {lower_label(THEMES[s['themes'][0]][0])} rounds in the last {ctx['momentum_days']} days.")
    if t == "earnings":
        if s.get("growth_pct") is not None:
            pts.append(f"Revenue growth of {s['growth_pct']:g}% year over year.")
        if s.get("guidance") == "raised":
            pts.append("Management raised guidance, which tells you budgets are holding.")
        elif s.get("guidance") == "lowered":
            pts.append("Guidance came down, the number the market will trade on.")
        if s.get("move_pct") is not None:
            if s.get("guidance") == "raised" and s["move_pct"] < 0:
                pts.append(f"Shares still fell {abs(s['move_pct']):g}%: a raise was not enough for what the stock had priced in.")
            else:
                pts.append(f"Shares moved {'+' if s['move_pct'] > 0 else ''}{s['move_pct']:g}% on the print.")
    if t == "stock" and s.get("move_pct") is not None:
        pts.append(f"Shares moved {'+' if s['move_pct'] > 0 else ''}{s['move_pct']:g}%.")
    if t == "market_stat":
        pts.append("This is a sector-wide total, not a single round: use it as the backdrop for the deals that follow.")
    if t == "funding" and amt:
        rr = ctx.get("round_rank", {}).get(s["id"])
        if rr and rr <= 5 and ctx.get("round_count", 0) > 5:
            pts.insert(0, f"At {amt}, it is the {ordinal(rr)}-largest security round in the last {ctx['ledger_span']} days.")
    if t == "ipo":
        st = ipo_status(s)
        if st == "pulled":
            pts.append(f"A pulled offering{' of ' + amt if amt else ''} is a read on risk appetite: ask what changed between filing and pricing.")
        elif st == "priced":
            pts.append(f"It priced{' at ' + amt if amt else ''}; the first weeks of trading set the bar for the next security IPO.")
        elif st == "filed":
            pts.append("It has filed, not priced: watch for the range, the timing and how much is primary versus secondary.")
    for tk in s.get("tickers", [])[:1]:
        q = ctx["quotes"].get(tk)
        if q and q.get("m1") is not None:
            pts.append(f"{tk} is {'up' if q['m1'] >= 0 else 'down'} {abs(q['m1']):.1f}% over the past month.")
    if s.get("source_count", 1) >= 5:
        pts.append(f"Widely covered: {s['source_count']} outlets ran it, so viewers may already have seen it.")
    framed = ctx.setdefault("framed", set())
    theme = next((th for th in s.get("themes", []) if th in THEME_FRAMING and th not in framed), None)
    if theme:
        framed.add(theme)
        pts.append(THEME_FRAMING[theme])
    return pts[:4]


def plural(n, word):
    return word if n == 1 else word + "s"


def ordinal(n):
    return f"{n}{'th' if 10 <= n % 100 <= 20 else {1: 'st', 2: 'nd', 3: 'rd'}.get(n % 10, 'th')}"


# ---- materiality: stories that matter on the air regardless of dollars ----
GOV_RE = re.compile(r"\b(CISA|NSA|NIST|FBI|NCSC|ONCD|White House|DHS|SEC|Treasury|ENISA|Five Eyes|Pentagon|DoD|executive order|emergency directive)\b")
URGE_RE = re.compile(r"\b(urge[sd]?|warns?|orders?|directs?|directive|mandates?|mandated|deadline|requires?|required|emergency|calls? (?:on|for)|adds?|added|bans?|sanctions?)\b", re.I)
GROUP_RE = re.compile(r"\b(?:\d+|two|three|four|five|six|seven|eight|nine|ten|dozens? of|several|multiple|major|leading|rival)\s+(?:big\s+)?(?:tech|security|cyber(?:security)?|industry|AI)?\s*(?:giants|companies|firms|vendors|leaders|rivals|providers|players)\b", re.I)
JOINT_RE = re.compile(r"\b(joint(?:ly)?|coalition|consortium|alliance|open letter|letter|pledges?|pledged|sign(?:ed|s)? on|together|commit(?:ment|s|ted)|urge[sd]?|call(?:s|ed)? (?:on|for))\b", re.I)


def materiality(s, watch_names):
    h, why = s.get("headline", ""), []
    if GOV_RE.search(h) and URGE_RE.search(h):
        why.append("Government urgency")
    if re.search(r"\b(award|awards|names?|named|winner|wins|person of the year|appoints?|hires?|joins?)\b", h, re.I) and not re.search(r"\b(urge[sd]?|warns?|calls? (?:on|for))\b", h, re.I):
        return why  # awards, appointments and memberships aren't statements
    named = [n for n in watch_names if re.search(rf"\b{re.escape(n)}\b", h)]
    speaks = re.search(r"\b(urge[sd]?|warns?|warned|calls? (?:on|for)|open letter|joint statement|jointly|pledge[sd]?|commit(?:ted)? to|sign(?:ed)? on)\b", h, re.I)
    group = GROUP_RE.search(h) or re.search(r"\bbig tech\b", h, re.I) or len(named) >= 2
    body = re.search(r"\b(alliance|coalition|consortium|council|forum)\b", h, re.I)
    if speaks and (group or body):
        why.append("Joint industry statement")
    return why


def kev_material(watch, mdays):
    """CISA KEV additions this week for products of tracked companies: material to those names regardless of dollars."""
    try:
        vi = json.loads((DOCS / "vuln_intel.json").read_text())
    except (OSError, ValueError):
        return []
    cutoff = (NOW - timedelta(days=mdays)).date().isoformat()
    names = {c["name"].lower(): c for c in watch}
    alias = {"google": "alphabet", "aws": "amazon", "splunk": "cisco"}
    out = []
    for cve, k in (vi.get("kev") or {}).items():
        if (k.get("added") or "") < cutoff:
            continue
        v = (k.get("vendor") or "").lower(); v = alias.get(v, v)
        co = names.get(v) or next((c for n, c in names.items() if n.split()[0] == v.split()[0]), None)
        if not co:
            continue
        out.append({"cve": cve, "company": co["name"], "ticker": co.get("ticker"), "product": f"{k.get('vendor','')} {k.get('product','')}".strip(),
                    "added": k.get("added"), "due": k.get("due"), "ransomware": k.get("ransomware"),
                    "link": f"https://nvd.nist.gov/vuln/detail/{cve}"})
    return sorted(out, key=lambda x: x["added"], reverse=True)


def build_desk(stories, cfg, quotes, feed, watch, matchers):
    mdays = int(cfg.get("momentum_days", 7))
    ldays = int(cfg.get("lookback_days", 30))
    public = {c["name"] for c in watch if c.get("ticker")}
    for s in stories:
        s["score"] = newsworthiness(s, public)

    recent = sorted(window(stories, ldays), key=lambda s: s["score"], reverse=True)
    this_wk, prev_wk = window(stories, mdays), window(stories, 2 * mdays, mdays)
    watch_names = [c["name"] for c in watch]
    for s in stories:
        s["material"] = materiality(s, watch_names)
    material = sorted([s for s in this_wk if s.get("material")], key=lambda s: (len(s["material"]), len(s.get("sources") or []), s.get("first_seen") or ""), reverse=True)
    kev_mat = kev_material(watch, mdays)

    # ---- KPIs ----
    def kpis(ss):
        c = Counter(s["type"] for s in ss)
        return {
            "stories": len(ss),
            "deals": c["acquisition"],
            "deal_value_musd": round(sum(s.get("amount_musd") or 0 for s in ss if s["type"] == "acquisition"), 1),
            "rounds": c["funding"],
            "funding_musd": round(sum(s.get("amount_musd") or 0 for s in ss if s["type"] == "funding"), 1),
            "earnings": c["earnings"],
            "launches": c["product"],
            "layoffs": c["layoffs"],
            "ipos": c["ipo"],
            "incidents": c["incident"],
        }
    k_now, k_prev, k_window = kpis(this_wk), kpis(prev_wk), kpis(recent)

    # ---- theme momentum (share of stories, this week vs last) ----
    def theme_counts(ss):
        c = Counter()
        for s in ss:
            for th in s.get("themes", []):
                c[th] += 1
        return c
    tc_now, tc_prev, tc_win = theme_counts(this_wk), theme_counts(prev_wk), theme_counts(recent)
    themes = []
    for key, (label, _) in THEMES.items():
        if not tc_win[key]:
            continue
        money = sum(s.get("amount_musd") or 0 for s in recent if key in s.get("themes", []))
        themes.append({"key": key, "label": label, "this_week": tc_now[key], "prior_week": tc_prev[key],
                       "window": tc_win[key], "delta": tc_now[key] - tc_prev[key], "money_musd": round(money, 1),
                       "framing": THEME_FRAMING.get(key)})
    themes.sort(key=lambda t: (t["this_week"], t["window"], t["money_musd"]), reverse=True)

    # ---- company heat ----
    heat = Counter()
    for s in recent:
        for c in s["companies"][:3]:
            heat[c] += 1
    by_name = {c["name"]: c for c in watch}
    companies = [{"name": n, "ticker": by_name.get(n, {}).get("ticker"), "segment": by_name.get(n, {}).get("segment"),
                  "stories": k, "quote": quotes.get(by_name.get(n, {}).get("ticker") or "")}
                 for n, k in heat.most_common(12)]

    # ---- deal tape ----
    deals = sorted([s for s in recent if s["type"] in ("acquisition", "funding", "ipo")],
                   key=lambda s: (s.get("amount_musd") or 0, s["score"]), reverse=True)
    valued = [s for s in deals if s["type"] == "acquisition" and s.get("amount_musd")]
    deal_rank = {s["id"]: i + 1 for i, s in enumerate(sorted(valued, key=lambda s: -s["amount_musd"]))}
    acquirer_counts = Counter(s.get("acquirer") for s in recent if s["type"] == "acquisition" and s.get("acquirer"))
    funding_by_theme = Counter(th for s in this_wk if s["type"] == "funding" for th in s.get("themes", [])[:1])

    # ---- earnings board ----
    earnings = sorted([s for s in recent if s["type"] in ("earnings", "stock")], key=lambda s: s["first_seen"], reverse=True)

    # ---- headline risk: public names in this week's CTI stories ----
    risk = defaultdict(list)
    cutoff = NOW - timedelta(days=mdays)
    for it in feed.get("items", []):
        d = parse_dt(it.get("published"))
        if not d or d < cutoff:
            continue
        tx = it.get("taxonomy") or {}
        if tx.get("content_type") not in ("news_report", "vulnerability_disclosure", "incident_report", "threat_research"):
            continue
        text = it.get("title", "") + " " + " ".join(tx.get("affected_products") or [])
        for co in find_companies(text, matchers):
            if co.get("ticker"):
                risk[co["name"]].append({"title": it.get("title"), "link": it.get("link"), "source": it.get("source"),
                                         "urgent": bool(set(tx.get("urgency_signals") or []) & {"actively_exploited", "zero_day"})})
    hr_all = sorted(
        [{"name": n, "ticker": by_name[n]["ticker"], "stories": len(v), "urgent": sum(x["urgent"] for x in v),
          "examples": v[:3], "items": sorted(v, key=lambda x: not x["urgent"])[:8], "quote": quotes.get(by_name[n]["ticker"])} for n, v in risk.items()],
        key=lambda r: (r["urgent"], r["stories"]), reverse=True)
    headline_risk = [{k: r[k] for k in r if k != "items"} for r in hr_all[:8]]

    # ---- segment rundown ----
    rounds_valued = [s for s in recent if s["type"] == "funding" and s.get("amount_musd")]
    ctx = {"quotes": quotes, "deal_rank": deal_rank, "deal_count_with_value": len(valued), "ledger_span": ldays,
           "acquirer_counts": acquirer_counts, "funding_by_theme": funding_by_theme, "momentum_days": mdays,
           "round_rank": {s["id"]: i + 1 for i, s in enumerate(sorted(rounds_valued, key=lambda s: -s["amount_musd"]))}, "round_count": len(rounds_valued)}
    picks, used_cos, used_ids = [], set(), set()
    for s in material:  # material stories get the first slots regardless of dollars; one per event
        if len(picks) == 2:
            break
        d0 = parse_dt(s.get("first_seen")) or NOW
        if any((s.get("themes") or [None])[0] == (p.get("themes") or [None])[0] and abs(((parse_dt(p.get("first_seen")) or NOW) - d0).days) <= 3 for p in picks):
            continue
        picks.append(s); used_ids.add(s["id"]); used_cos |= set(s["companies"][:2])
    for s in recent:
        if s["id"] in used_ids:
            continue
        cos = set(s["companies"][:2])
        if cos and cos & used_cos:
            continue
        picks.append(s)
        used_cos |= cos
        if len(picks) == 4:
            break
    slots = ["A1 · LEAD", "A2", "A3", "A4"]
    durations = [90, 60, 45, 45]
    blocks = []
    for i, s in enumerate(picks):
        blocks.append({"slot": slots[i], "seconds": durations[i], "story_id": s["id"], "type": s["type_label"], "material": s.get("material") or [],
                       "chyron": chyron(s), "headline": s["headline"], "on_screen": on_screen(s, ctx),
                       "talking_points": talking_points(s, ctx), "questions": GUEST_QUESTIONS.get(s["type"], [])[:2],
                       "sources": s["sources"][:3]})

    # "The Number" — the single stat to put full-screen
    number = None
    if k_window["deal_value_musd"]:
        number = {"value": fmt_musd(k_window["deal_value_musd"]), "label": f"disclosed security M&A value, last {ldays} days",
                  "context": f"across {k_window['deals']} deals the desk tracked"}
    elif k_window["funding_musd"]:
        number = {"value": fmt_musd(k_window["funding_musd"]), "label": f"raised by security startups, last {ldays} days",
                  "context": f"across {k_window['rounds']} rounds"}

    # Theme to watch: the fastest-accelerating theme (at least doubling, 8+ stories) beats the biggest one.
    hot = sorted([t for t in themes if t["this_week"] >= 8 and t["this_week"] >= 2 * max(t["prior_week"], 1)],
                 key=lambda t: -(t["this_week"] / max(t["prior_week"], 1)))
    top_theme = hot[0] if hot else (themes[0] if themes else None)
    kicker = None
    if top_theme:
        kicker = (f"Theme to watch: {top_theme['label']} — {top_theme['this_week']} stories this week, {top_theme['prior_week']} the week before"
                  f"{' (' + format(top_theme['this_week'] / max(top_theme['prior_week'], 1), '.1f') + '×)' if hot else ''}. {top_theme['framing'] or ''}").strip()
    if blocks:
        blocks.append({"slot": "KICKER", "seconds": 20, "type": "Theme", "chyron": (top_theme["label"].upper() if top_theme else "WHAT TO WATCH"),
                       "headline": kicker or "", "on_screen": [], "talking_points": [kicker] if kicker else [], "questions": [], "sources": []})

    # ---- brief: big-stat cards like Cache Flow's Market Pulse ----
    brief = []
    def mref(x):
        src = (x.get("sources") or [{}])[0]
        return {"title": x["headline"], "link": src.get("link"), "source": src.get("source") or src.get("name"), "date": x.get("first_seen"),
                "why": x.get("material") or [], "outlets": len(x.get("sources") or [])}
    if material:
        top = material[0]
        brief.append({"stat": str(len(material)), "stat_label": "material stories this week, regardless of dollars",
                      "headline": "Government urgency and joint industry statements" if len({w for x in material for w in x["material"]}) > 1 else material[0]["material"][0],
                      "body": "; ".join(f"{x['headline']}" for x in material[:3]) + ".",
                      "so_what": "Agencies setting deadlines and rivals speaking with one voice move budgets and stocks before any deal does.",
                      "refs": [mref(x) for x in material[:6]]})
    if kev_mat:
        md = lambda d: (datetime.strptime(d, "%Y-%m-%d").strftime("%b ") + str(int(d[8:10]))) if d else "?"
        cos = Counter(x["company"] for x in kev_mat)
        brief.append({"stat": str(len(kev_mat)), "stat_label": "CISA KEV additions this week in tracked companies' products",
                      "headline": f"CISA urgency: {', '.join(f'{c} ({n})' for c, n in cos.most_common(3))}",
                      "body": "; ".join(f"{x['product']} ({x['cve']}), federal deadline {md(x['due'])}" for x in kev_mat[:4]) + ".",
                      "so_what": "A confirmed-exploited flaw with a federal deadline is customer-facing pressure on that vendor this week.",
                      "refs": [{"title": f"{x['product']}: {x['cve']} added to CISA KEV {md(x['added'])}, federal deadline {md(x['due'])}", "link": x["link"], "source": "CISA KEV", "date": None, "why": ["CISA urgency"], "outlets": 1} for x in kev_mat[:6]]})
    if k_now["deals"] or k_prev["deals"]:
        d = pct_delta(k_now["deals"], k_prev["deals"])
        brief.append({"stat": f"{k_now['deals']}", "stat_label": "M&A deals this week",
                      "headline": "Consolidation keeps rolling" if k_now["deals"] >= k_prev["deals"] else "Deal flow cooled this week",
                      "body": f"{k_now['deals']} security {plural(k_now['deals'], 'acquisition')} this week vs {k_prev['deals']} the week before"
                              + (f" ({'+' if d >= 0 else ''}{d}%)." if d is not None else "."),
                      "so_what": THEME_FRAMING["platform"]})
    if k_window["deal_value_musd"]:
        biggest = max(valued, key=lambda s: s["amount_musd"]) if valued else None
        brief.append({"stat": fmt_musd(k_window["deal_value_musd"]), "stat_label": f"disclosed M&A, {ldays} days",
                      "headline": f"{biggest['acquirer']}–{biggest['target']} sets the scale" if biggest and biggest.get("target") else "Disclosed deal value",
                      "body": f"{len(valued)} deals disclosed a price; the largest was {fmt_musd(biggest['amount_musd'])}." if biggest else "",
                      "so_what": "Mega-deals reset the valuation anchor for every private company in the category."})
    if k_now["rounds"] or k_window["rounds"]:
        ai_rounds = sum(1 for s in recent if s["type"] == "funding" and "ai" in s.get("themes", []))
        share = round(100 * ai_rounds / k_window["rounds"]) if k_window["rounds"] else 0
        brief.append({"stat": f"{share}%", "stat_label": "of funding rounds are AI-related",
                      "headline": "AI is where the venture money is going" if share >= 50 else "Venture money is spreading beyond AI",
                      "body": f"{ai_rounds} of {k_window['rounds']} rounds in the last {ldays} days mention AI or agents; "
                              f"{fmt_musd(k_window['funding_musd']) or '$0'} raised in total.",
                      "so_what": THEME_FRAMING["ai"]})
    if earnings:
        beats = sum(1 for s in earnings if s.get("vs_estimates") == "beat" or s.get("guidance") == "raised")
        downs = sum(1 for s in earnings if (s.get("move_pct") or 0) < 0)
        brief.append({"stat": f"{beats}/{len(earnings)}", "stat_label": "prints beat or raised",
                      "headline": "Strong numbers, mixed reactions" if downs else "Earnings season is supportive",
                      "body": f"{beats} of {len(earnings)} earnings stories show a beat or a raise; {downs} saw shares fall anyway.",
                      "so_what": "When good numbers sell off, the market is debating valuation, not demand."})
    if headline_risk:
        top = headline_risk[0]
        brief.append({"stat": str(top["stories"]), "stat_label": f"threat stories naming {top['name']}",
                      "headline": f"Headline risk: {top['name']} ({top['ticker']})",
                      "body": f"{top['stories']} threat-intel stories this week name {top['name']} products"
                              + (f", {top['urgent']} flagged actively exploited or zero-day." if top["urgent"] else "."),
                      "so_what": "Security incidents at a public vendor are a stock story when customers have to patch in a hurry."})

    def slim(s):
        return {k: s.get(k) for k in ("id", "type", "type_label", "headline", "summary", "primary", "acquirer", "target", "companies",
                                       "tickers", "amount_musd", "valuation_musd", "round", "move_pct", "growth_pct", "guidance",
                                       "vs_estimates", "themes", "first_seen", "source_count", "sources", "score")}

    return {
        "generated_at": NOW.isoformat(),
        "lookback_days": ldays, "momentum_days": mdays,
        "kpis": {"this_week": k_now, "prior_week": k_prev, "window": k_window},
        "number": number,
        "brief": brief,
        "segment": {"date": NOW.strftime("%a %b %-d, %Y"), "runtime_seconds": sum(b["seconds"] for b in blocks), "blocks": blocks},
        "themes": themes,
        "companies": companies,
        "deals": [slim(s) for s in deals[:40]],
        "earnings": [slim(s) for s in earnings[:20]],
        "headline_risk": headline_risk,
        "material": [mref(x) for x in material[:10]],
        "kev_material": kev_mat[:12],
        "_risk_all": hr_all,
        "stories": [slim(s) for s in recent[:150]],
        "quotes": quotes,
        "type_labels": {k: v[0] for k, v in STORY_TYPES.items()},
        "theme_labels": {k: v[0] for k, v in THEMES.items()},
    }



# ---------------------------------------------------------------------------
# Compete bench: competitor moves read through seller / customer / marketing lenses
# ---------------------------------------------------------------------------

PLAY_LABELS = {
    "expand": "Buys into a new segment", "tuck_in": "Tuck-in acquisition", "acquired": "Being acquired",
    "ai_push": "AI push", "launch": "Product launch", "ecosystem": "Partnership", "numbers": "Financial signal",
    "leadership": "Leadership change", "restructuring": "Restructuring", "funding": "Funding",
    "numbers_up": "Strong quarter", "numbers_down": "Stock or guidance pressure",
    "pricing": "Pricing & packaging", "channel": "Channel & MSSP", "public": "Public sector",
}
PLAY_KEYWORDS = [
    ("pricing", r"\b(pricing|price cut|bundl\w*|free tier|licens\w*|flex|consumption|credits)\b"),
    ("channel", r"\b(mssps?|msps?|partner program|channel|marketplace|resellers?|distributors?)\b"),
    ("public", r"\b(fedramp|federal|government|public sector|dod|il[456]|gsa|cmmc)\b"),
]

# {v}=vendor, {seg}=segment/theme label, {t}=target, {head}=headline. Framing, not fact: every line is a prompt
# for what to check or say, built only from the move's type.
LENSES = {
    "expand": {
        "seller": "{v} now sells {seg} too. Expect it bundled into renewals. Lead with integration time, roadmap risk, and what happens to {t} customers' contracts.",
        "customer": "If you run {t}, ask for its roadmap and support terms in writing. If you run {v}, ask whether {seg} will be included or charged as an add-on.",
        "marketing": "{v} will tell a platform story about {seg}. Counter with proof of depth: outcomes, benchmarks and time-to-value, not feature lists.",
        "partner": "Partners of {t} need to know where they stand under {v}: program terms, margins and deal registration can change at close.",
    },
    "tuck_in": {
        "seller": "{v} is filling a gap in {seg}. Find out whether it is shipping or still on the roadmap before it shows up in a bake-off.",
        "customer": "A tuck-in usually takes 2–4 quarters to integrate. Do not let it delay a decision you need today.",
        "marketing": "Expect {v} launch messaging around {seg} within a quarter. Get comparison content out first.",
        "partner": "Partners selling {seg} should ask whether {v} will route the new product through existing partners or sell it direct.",
    },
    "acquired": {
        "seller": "{v} customers are now in play: ownership changes create renewal uncertainty. Reach out before the acquirer does.",
        "customer": "Check change-of-control terms, price-protection and the product's support commitment.",
        "marketing": "Speak to {v} customers directly: continuity, migration help and no forced bundling.",
        "partner": "Partners carrying {v} should get program and margin terms confirmed before renewals come up.",
    },
    "ai_push": {
        "seller": "{v} will demo AI. Ask the buyer what it does in production, what it costs and who checks its output.",
        "customer": "Ask {v} for measured outcomes (time saved, accuracy) from live customers, plus how data is used for training.",
        "marketing": "AI claims are everywhere; differentiate on evidence, governance and what your AI is allowed to do on its own.",
        "partner": "Partners can package deployment and governance services around it. Check whether {v} pays for that work.",
    },
    "launch": {
        "seller": "New {v} capability in {seg}. Check availability, packaging and price before you treat it as a real competitor.",
        "customer": "Ask whether it is generally available, included in your current license, and supported in your region.",
        "marketing": "Map it against your messaging for {seg}. If it overlaps, publish the honest comparison before the analysts do.",
        "partner": "Check whether partners can resell and deliver it now, and whether it counts toward partner incentives.",
    },
    "ecosystem": {
        "seller": "Partnerships change who gets invited to the deal. Find out which side owns the customer relationship.",
        "customer": "Integrations announced are not integrations shipped. Ask for a reference customer using it.",
        "marketing": "Look for a joint story you can match with your own partners, or a gap the partnership leaves open.",
        "partner": "The partnership decides who gets the referral. Make sure you're registered with both sides.",
    },
    "numbers": {
        "seller": "Pressure on numbers means pressure on deals: expect aggressive discounting from {v} near quarter end.",
        "customer": "Quarter-end is leverage. Time renewals and multi-year terms with {v}'s fiscal calendar.",
        "marketing": "The market narrative on {v} has shifted. Use analyst and press framing, not your own spin.",
        "partner": "Pressure on {v}'s numbers usually means richer partner incentives near quarter end. Time deal registrations to it.",
    },
    "numbers_up": {
        "seller": "{v} has momentum and money to spend. Expect confident pricing and more bundling; compete on outcomes, not discounts.",
        "customer": "A strong {v} quarter means investment is likely to continue. It also means less pressure on them to discount.",
        "marketing": "{v} will amplify the win. Don't argue with the numbers; reframe the comparison around your strengths.",
        "partner": "{v} has budget to spend on partners. Expect bigger market development funds and co-sell pushes.",
    },
    "numbers_down": {
        "seller": "Pressure on {v}'s stock or guidance means pressure on deals: expect aggressive discounting near quarter end.",
        "customer": "Quarter-end is leverage. Time renewals and multi-year terms with {v}'s fiscal calendar.",
        "marketing": "The market narrative on {v} has shifted. Use analyst and press framing, not your own spin.",
        "partner": "Pressure on {v}'s numbers usually means richer partner incentives near quarter end. Time deal registrations to it.",
    },
    "leadership": {
        "seller": "New leaders re-plan territories and pricing. Expect changes to {v}'s go-to-market within two quarters.",
        "customer": "Ask your {v} account team what changes, and lock any promised terms into the contract.",
        "marketing": "Watch the new leader's first public messages; they signal the next year's positioning.",
        "partner": "New leaders often rework partner programs. Get current incentives and terms in writing.",
    },
    "restructuring": {
        "seller": "Cuts at {v} can mean thinner support and slower roadmaps. Ask prospects how support has been lately.",
        "customer": "Confirm your {v} support team and named contacts are unchanged; ask about roadmap commitments.",
        "marketing": "Do not gloat. Lead with stability and investment in your own customer success.",
        "partner": "Partners may be asked to pick up support and services {v} is cutting back. Price that work properly.",
    },
    "funding": {
        "seller": "Freshly funded challengers buy deals. Expect aggressive pricing and free proofs of concept from {v}.",
        "customer": "Well-funded startups can be great partners. Ask about runway, references and exit risk.",
        "marketing": "New money buys share of voice. Expect {v} at every event and in every analyst briefing this quarter.",
        "partner": "Funded challengers recruit partners with rich margins and free licenses. Weigh that against staying power.",
    },
    "pricing": {
        "seller": "{v} changed how it sells. Reprice your comparison and find the customers it just made more expensive.",
        "customer": "New packaging can raise or lower your bill. Model your actual usage before renewal.",
        "marketing": "Pricing moves get attention fast. Clarify your own packaging so buyers can compare like for like.",
        "partner": "Repricing changes partner margins. Recalculate before quoting.",
    },
    "channel": {
        "seller": "{v} is courting partners. Check which MSSPs and resellers in your territory now carry it.",
        "customer": "If you buy through a provider, ask which vendors they recommend and why.",
        "marketing": "Partner marketing is now a front. Arm your partners with co-branded content and incentives.",
        "partner": "{v} is recruiting partners in your space. Compare its terms with your current programs.",
    },
    "public": {
        "seller": "{v} is moving on public sector. Check its authorizations (FedRAMP level, IL) against your deals.",
        "customer": "Verify authorization scope and data residency, not just the announcement.",
        "marketing": "Public-sector proof is a trust signal. Publish your own certifications and case studies.",
        "partner": "Public-sector authorizations open contract vehicles for partners. Check which vehicles carry {v}.",
    },
}

THEME_SHIFT_LENS = {
    "seller": "Expect {seg} to come up in every competitive deal. Get your proof points and references ready.",
    "customer": "When several vendors push into {seg} at once, prices fall and claims rise. Demand proof before consolidating.",
    "marketing": "{seg} is getting crowded. Differentiate on evidence and outcomes; claims alone will blur together.",
    "partner": "Customers will want help sorting {seg} claims. Assessments and bake-off services sell well in a crowded segment.",
}


def classify_play(story, vendor, watch_by_name):
    text = (story["headline"] + " " + story.get("summary", "")).lower()
    vseg = SEGMENT_TO_THEME.get((watch_by_name.get(vendor) or {}).get("segment"), "")
    t = story["type"]
    if t == "acquisition":
        if story.get("target") == vendor:
            return "acquired"
        new_seg = [th for th in story.get("themes", []) if th not in (vseg, "platform", "ai")]
        return "expand" if new_seg else "tuck_in"
    for key, pat in PLAY_KEYWORDS:
        if re.search(pat, text):
            return key
    if t == "product":
        return "ai_push" if "ai" in story.get("themes", []) else "launch"
    if t in ("earnings", "stock"):
        down = (story.get("move_pct") or 0) < 0 or story.get("guidance") == "lowered" or story.get("vs_estimates") == "miss"
        up = (story.get("move_pct") or 0) > 0 or story.get("guidance") == "raised" or story.get("vs_estimates") == "beat"
        return "numbers_down" if down else "numbers_up" if up else "numbers"
    return {"partnership": "ecosystem", "earnings": "numbers", "stock": "numbers", "people": "leadership",
            "layoffs": "restructuring", "funding": "funding", "ipo": "numbers"}.get(t, "launch")


def lens_text(play, vendor, seg, target, headline):
    tpl = LENSES.get(play, LENSES["launch"])
    return {k: v.format(v=vendor, seg=seg or "this segment", t=target or "the acquired product", head=headline) for k, v in tpl.items()}


def themes_of(text):
    low = text.lower()
    return [k for k, (_, pats) in THEMES.items() if any(re.search(p, low) for p in pats)][:3]


INVESTOR_RE = re.compile(r"\b(?:led by|co-led by|backed by|with participation from|participation from|from investors(?: including)?|investors including|"
                         r"(?:raise[sd]?|raising|secures?|secured|lands?|landed)\s+\S+(?:\s+(?:million|billion))?\s+from)\s+"
                         r"([A-Za-z0-9][^.;:()]{1,140}?)(?=[.;:()]|\s+(?:to|at|as|after|with|for|bringing|valuing|in a)\b|$)")
NOT_INVESTOR = re.compile(r"^(the|its|existing|new|other|several|a|an|investors?|funds?|partners?|participation|series)\b", re.I)


def investors_of(s):
    """Lead and named investors from the headline, summary and coverage titles ("led by a16z and Thrive")."""
    text = " ".join([s.get("headline", ""), s.get("summary", "")] + [x.get("title", "") for x in s.get("sources", [])])
    names = []
    for m in INVESTOR_RE.finditer(text):
        for part in re.split(r",\s*|\s+and\s+|\s*&\s*(?=[A-Z])", m.group(1)):
            n = re.sub(r"^(?:and|plus|including)\s+", "", part.strip()).strip(" .,'’")
            n = re.sub(r"\s+(?:Capital|Ventures|Partners|VC)$", lambda mm: mm.group(0), n)
            if 2 <= len(n) <= 40 and (n[0].isupper() or re.search(r"\d", n)) and not NOT_INVESTOR.search(n) and len(n.split()) <= 5:
                names.append(n)
    alias = {"Andreessen Horowitz": "a16z", "Andreessen": "a16z"}
    return list(dict.fromkeys(alias.get(n, n) for n in names))


def build_breakouts(stories, themes, momentum_days=7):
    """Themes accelerating this week (at least 8 stories and at least double the week before),
    with the coverage behind them grouped the way a producer would: policy push, market reaction,
    launches, money."""
    now = NOW
    wk = [s for s in stories if (parse_dt(s.get("first_seen")) or now) >= now - timedelta(days=momentum_days)]
    out = []
    for t in themes:
        tw, pw = t.get("this_week") or 0, t.get("prior_week") or 0
        if tw < 8 or tw < 2 * max(pw, 1):
            continue
        mine = [s for s in wk if t["key"] in (s.get("themes") or [])]
        def ref(s):
            src = (s.get("sources") or [{}])[0]
            return {"title": s["headline"], "link": src.get("link"), "source": src.get("source") or src.get("name"),
                    "date": s.get("first_seen"), "amount": s.get("amount_musd"), "outlets": len(s.get("sources") or [])}
        groups = [
            ("Policy and standards push", [s for s in mine if s["type"] in ("partnership", "people", "regulation", "policy") or s["type"] not in ("product", "funding", "acquisition", "ipo", "earnings") and re.search(r"\b(NSA|NIST|CISA|urge[sd]?|mandate|deadline|guidance|standard|alliance|letter)\b", s["headline"])]),
            ("Market reaction", sorted([s for s in mine if s["type"] in ("stock", "earnings")], key=lambda s: s["type"] != "stock")),
            ("Launches", [s for s in mine if s["type"] == "product"]),
            ("Money", [s for s in mine if (s["type"] == "funding" and s.get("amount_musd") and not re.search(r"\btarget\b|\bCEO\b|says|raise[sd]? (?:its|their)", s["headline"], re.I)) or s["type"] in ("acquisition", "ipo")]),
        ]
        seen, drivers = set(), []
        for label, ss in groups:
            ss = [x for x in sorted(ss, key=lambda x: (x["type"] == "earnings", -(len(x.get("sources") or [])))) if x["headline"] not in seen]
            for x in ss:
                seen.add(x["headline"])
            if ss:
                drivers.append({"label": label, "count": len(ss), "items": [ref(x) for x in ss[:4]]})
        movers = []
        for x in mine:
            if x["type"] != "stock":
                continue
            h = x["headline"]
            for pm in re.finditer(r"(\d{1,3}(?:\.\d)?)%", h):
                before = h[:pm.start()]
                if not re.search(r"\b(?:jumps?|surges?|soars?|rall(?:y|ies)|gains?|climbs?|rises?|up)\b", before[-40:], re.I):
                    continue
                names = [c for c in (x.get("companies") or []) if c.lower() in before.lower()] + re.findall(r"\b[A-Z]{2,5}\b(?=[^A-Za-z]*(?i:jumps?|surges?|soars?|gains?|climbs?|rises?)\b)", before)
                if names:
                    movers.append({"name": names[-1], "pct": float(pm.group(1)), "link": ((x.get("sources") or [{}])[0]).get("link")})
        movers = sorted({m["name"]: m for m in movers}.values(), key=lambda m: -m["pct"])[:6]
        out.append({"key": t["key"], "label": t["label"], "this_week": tw, "prior_week": pw, "framing": t.get("framing"),
                    "money_musd": round(sum(x.get("amount_musd") or 0 for x in mine if x["type"] in ("funding", "acquisition")), 1),
                    "drivers": drivers, "movers": movers})
    out.sort(key=lambda b: -(b["this_week"] / max(b["prior_week"], 1)))
    return out[:2]


def build_board(stories, quotes, watch, cfg):
    """The analyst's board: tape (cyber stocks vs benchmarks, movers and their catalysts), numbers week over week,
    league tables, and the deal and IPO pipeline. Everything comes from tracked stories and daily closes."""
    mdays = int(cfg.get("momentum_days", 7))
    ldays = int(cfg.get("lookback_days", 30))
    now_w, prev_w, month = window(stories, mdays), window(stories, 2 * mdays, mdays), window(stories, ldays)
    by_tk = {c["ticker"]: c for c in watch if c.get("ticker")}
    bench = list((cfg.get("quotes") or {}).get("benchmarks", []))

    # ---- tape ----
    basket = [tk for tk, c in by_tk.items() if c.get("segment") not in ("platform",) and c["name"] not in ("Cisco",) and tk in quotes]
    def avg(k, tks):
        v = [quotes[t][k] for t in tks if quotes[t].get(k) is not None]
        return round(sum(v) / len(v), 2) if v else None
    def catalyst(tk):
        name = by_tk[tk]["name"]
        cands = [x for x in window(stories, mdays) if tk in (x.get("tickers") or []) or name in (x.get("companies") or [])]
        cands.sort(key=lambda x: (x.get("score") or 0, x.get("first_seen") or ""), reverse=True)
        if not cands:
            return None
        c = cands[0]
        return {"headline": c["headline"], "type": c.get("type_label"), "link": (c.get("sources") or [{}])[0].get("link"), "date": c.get("first_seen")}
    movers = [{"ticker": tk, "name": by_tk[tk]["name"], "segment": by_tk[tk].get("segment"), **{k: quotes[tk].get(k) for k in ("close", "d1", "d5", "m1", "y1", "hi52", "lo52", "spark")}}
              for tk in basket if quotes[tk].get("d5") is not None]
    movers.sort(key=lambda m: m["d5"], reverse=True)
    for m in movers[:5] + movers[-5:]:
        m["catalyst"] = catalyst(m["ticker"])
    tape = {"basket": {"tickers": len(basket), "d1": avg("d1", basket), "d5": avg("d5", basket), "m1": avg("m1", basket), "y1": avg("y1", basket)},
            "benchmarks": [{"ticker": b, **{k: quotes[b].get(k) for k in ("close", "d1", "d5", "m1", "y1")}} for b in bench if b in quotes],
            "up": movers[:5], "down": list(reversed(movers[-5:])) if len(movers) > 5 else [], "all": movers}

    # ---- numbers, this week vs the week before ----
    def nums(ss):
        rounds = [x for x in ss if x["type"] == "funding"]
        amts = sorted(x["amount_musd"] for x in rounds if x.get("amount_musd"))
        return {"deals": sum(1 for x in ss if x["type"] == "acquisition"),
                "deal_value": round(sum(x.get("amount_musd") or 0 for x in ss if x["type"] == "acquisition"), 1),
                "rounds": len(rounds), "raised": round(sum(amts), 1),
                "mega": sum(1 for a in amts if a >= 100), "median": amts[len(amts) // 2] if amts else None,
                "unicorns": sum(1 for x in rounds if (x.get("valuation_musd") or 0) >= 1000),
                "ipos": sum(1 for x in ss if x["type"] == "ipo" and ipo_status(x)), "layoffs": sum(1 for x in ss if x["type"] == "layoffs"),
                "incidents": sum(1 for x in ss if x["type"] == "incident")}
    def members(ss):  # the stories each figure was counted from, so every number can be traced
        f = {"deals": lambda x: x["type"] == "acquisition", "deal_value": lambda x: x["type"] == "acquisition" and x.get("amount_musd"),
             "rounds": lambda x: x["type"] == "funding", "raised": lambda x: x["type"] == "funding" and x.get("amount_musd"),
             "mega": lambda x: x["type"] == "funding" and (x.get("amount_musd") or 0) >= 100,
             "median": lambda x: x["type"] == "funding" and x.get("amount_musd"),
             "unicorns": lambda x: x["type"] == "funding" and (x.get("valuation_musd") or 0) >= 1000,
             "ipos": lambda x: x["type"] == "ipo" and ipo_status(x), "layoffs": lambda x: x["type"] == "layoffs",
             "incidents": lambda x: x["type"] == "incident"}
        def ref(x):
            src = (x.get("sources") or [{}])
            return {"title": x["headline"], "link": src[0].get("link"), "source": src[0].get("source") or src[0].get("name"),
                    "date": x.get("first_seen"), "amount": x.get("amount_musd"), "valuation": x.get("valuation_musd"),
                    "outlets": len(src), "status": ipo_status(x) if x["type"] == "ipo" else None}
        out = {}
        for k, fn in f.items():
            hit = [x for x in ss if fn(x)]
            hit.sort(key=lambda x: (-(x.get("amount_musd") or 0), x.get("first_seen") or ""))
            out[k] = [ref(x) for x in hit]
        return out
    a, b = nums(now_w), nums(prev_w)
    ma, mb = members(now_w), members(prev_w)
    numbers = [{"key": k, "label": l, "now": a[k], "prev": b[k], "money": k in ("deal_value", "raised", "median"),
                "refs_now": ma[k], "refs_prev": mb[k]} for k, l in (
        ("deals", "M&A deals"), ("deal_value", "Disclosed M&A value"), ("rounds", "Funding rounds"), ("raised", "Disclosed funding"),
        ("mega", "Rounds of $100M+"), ("median", "Median round"), ("unicorns", "Rounds at $1B+ valuation"), ("ipos", "IPOs filed, priced or pulled"),
        ("layoffs", "Layoff stories"), ("incidents", "SEC cyber incident filings"))]

    # ---- league tables (last ldays) ----
    acq = defaultdict(lambda: {"deals": 0, "value": 0.0, "targets": []})
    for x in month:
        a_, t_ = clean_party(x.get("acquirer")), clean_party(x.get("target"))
        if x["type"] == "acquisition" and a_:
            r = acq[a_]; r["deals"] += 1; r["value"] += x.get("amount_musd") or 0
            if t_:
                r["targets"].append(t_)
    acquirers = sorted([{"name": k, **v, "value": round(v["value"], 1)} for k, v in acq.items()], key=lambda r: (-r["deals"], -r["value"]))[:8]
    def row(x):
        nm = subject_name(x["headline"])
        if not nm or re.search(r"\b(million|billion|mn|bn)\b", nm, re.I):
            nm = x.get("primary") or (x.get("companies") or [None])[0] or ""
        return {"name": nm, "amount": x.get("amount_musd"),
                "valuation": x.get("valuation_musd"), "round": x.get("round"), "headline": x["headline"], "date": x.get("first_seen"),
                "link": (x.get("sources") or [{}])[0].get("link"), "sources": x.get("source_count") or 1, "investors": investors_of(x)[:3]}
    SEC = re.compile(r"secur|cyber|identity|zero trust|threat|soc\b|firewall|siem|xdr|edr|fraud|privacy|encryption|ai agent|agentic", re.I)
    VC_FUND = re.compile(r"\b(?:opportunity|venture|vc|growth|new|second|third|fourth|early-stage)?\s*funds?\b(?!ing)", re.I)
    def is_round(x):  # a company's own round about security, not a VC raising a fund
        h = x["headline"]
        return x["type"] == "funding" and not VC_FUND.search(h) and bool(SEC.search(h) or x.get("companies"))
    funded = [x for x in month if is_round(x) and x.get("amount_musd")]
    def once(rows, n):  # one row per company
        seen, out = set(), []
        for r in rows:
            k = key_word(r["name"])
            if r["name"] and k not in seen:
                seen.add(k); out.append(r)
        return out[:n]
    rounds = once((row(x) for x in sorted(funded, key=lambda x: -x["amount_musd"])), 10)
    valuations = once((row(x) for x in sorted([x for x in month if is_round(x) and x.get("valuation_musd")], key=lambda x: -x["valuation_musd"])), 8)
    inv = defaultdict(lambda: {"rounds": 0, "amount": 0.0, "companies": []})
    for x in month:
        if not is_round(x):
            continue
        for n in investors_of(x):
            r = inv[n]; r["rounds"] += 1; r["amount"] += x.get("amount_musd") or 0
            nm = row(x)["name"]
            if nm and nm not in r["companies"]:
                r["companies"].append(nm)
    investors = sorted([{"name": k, **v, "amount": round(v["amount"], 1)} for k, v in inv.items()], key=lambda r: (-r["rounds"], -r["amount"]))[:10]

    # ---- pipeline: announced deals not yet closed, and IPOs by status ----
    pending = []
    for x in window(stories, 120):
        if x["type"] != "acquisition" or not (clean_party(x.get("acquirer")) and clean_party(x.get("target"))):
            continue
        txt = " ".join([x["headline"]] + [y.get("title", "") for y in x.get("sources", [])]).lower()
        closed = bool(re.search(r"\b(completes?|completed|closes|closed|finaliz\w*)\b", txt))
        if closed:
            continue
        d = parse_dt(x.get("first_seen")) or NOW
        pending.append({"acquirer": clean_party(x["acquirer"]), "target": clean_party(x["target"]), "amount": x.get("amount_musd"), "announced": x.get("first_seen"),
                        "days": (NOW - d).days, "link": (x.get("sources") or [{}])[0].get("link"), "headline": x["headline"],
                        "followups": sum(1 for y in x.get("sources", []) if y.get("form") == "425")})
    pending.sort(key=lambda r: (-(r["amount"] or 0), r["days"]))
    ipos = [{"name": subject_name(x["headline"]) or x.get("primary") or (x.get("companies") or [""])[0], "status": ipo_status(x) or "reported", "amount": x.get("amount_musd"),
             "date": x.get("first_seen"), "headline": x["headline"], "link": (x.get("sources") or [{}])[0].get("link"), "sources": x.get("source_count") or 1}
            for x in sorted(window(stories, 60), key=lambda x: x.get("first_seen") or "", reverse=True) if x["type"] == "ipo"]
    ipos = [i for i in ipos if i["name"] and i["status"] != "reported"]
    seen_ipo, uniq_ipo = set(), []
    for i in ipos:
        k = key_word(i["name"])
        if k and k not in seen_ipo:
            seen_ipo.add(k); uniq_ipo.append(i)
    ipos = uniq_ipo[:10]
    return {"tape": tape, "numbers": numbers, "league": {"acquirers": acquirers, "rounds": rounds, "valuations": valuations, "investors": investors},
            "pipeline": {"pending": pending[:12], "ipos": ipos}, "momentum_days": mdays, "lookback_days": ldays}


def build_compete(stories, cfg, quotes, feed, watch, matchers, headline_risk, signals=(), catalysts=()):
    comp = cfg.get("compete") or {}
    bench = list(comp.get("bench") or [])
    home = comp.get("home") or ""
    if home and home not in bench:
        bench = [home] + bench
    by_name = {c["name"]: c for c in watch}
    mdays, ldays = int(cfg.get("momentum_days", 7)), int(cfg.get("lookback_days", 30))
    recent = window(stories, ldays)
    wk, prev = window(stories, mdays), window(stories, 2 * mdays, mdays)

    def involved(s, v):
        # A move belongs to the vendor that made it (or the deal's target); a passing mention doesn't count.
        if v in (s.get("acquirer"), s.get("target")):
            return True
        if v == s.get("primary"):
            # the headline has to name the vendor: a launch by Enclave that mentions Microsoft in its summary isn't Microsoft's move
            return any(co["name"] == v for co in find_companies(s.get("headline", ""), matchers))
        return s["type"] == "partnership" and v in s.get("companies", [])[:2]

    # research share of voice: posts the vendor itself published (vendor blogs in the CTI feed)
    research = Counter(); research7 = Counter()
    cut30, cut7 = NOW - timedelta(days=ldays), NOW - timedelta(days=mdays)
    for it in feed.get("items", []):
        d = parse_dt(it.get("published"))
        if not d or d < cut30:
            continue
        for co in find_companies(it.get("source", ""), matchers)[:1]:
            research[co["name"]] += 1
            if d >= cut7:
                research7[co["name"]] += 1
    total_research = sum(research[v] for v in bench) or 1

    moves, vendors = [], []
    theme_vendors = defaultdict(set)
    cutL = (NOW - timedelta(days=ldays)).isoformat()
    sigs = [g for g in signals if g["vendor"] in bench and (g.get("date") or "") >= cutL]
    used_sig = set()
    for v in bench:
        mine = [s for s in recent if involved(s, v)]
        vt = []
        for s in sorted(mine, key=lambda s: s["first_seen"], reverse=True):
            play = classify_play(s, v, by_name)
            seg_key = next((th for th in s.get("themes", []) if th not in ("platform",)), None)
            seg = THEMES[seg_key][0] if seg_key in THEMES else ""
            if play in ("expand", "tuck_in", "launch", "ai_push", "ecosystem") and seg_key:
                theme_vendors[seg_key].add(v)
            # A first-party signal about the same event wins: it carries the detail the news summary drops.
            twin = next((g for g in sigs if g["vendor"] == v and g["id"] not in used_sig and CI.same_event(g["title"], s["headline"])
                         and abs(((parse_dt(g["date"]) or NOW) - (parse_dt(s["first_seen"]) or NOW)).days) <= 4), None)
            sig = twin or (CI.analyze(s["headline"], s.get("summary", ""), v, s["first_seen"], kind="news") if s["type"] not in ("acquisition", "earnings", "stock", "funding", "people", "layoffs") else None)
            if twin:
                used_sig.add(twin["id"])
            lens = lens_text(play, v, seg, s.get("target"), s["headline"])
            m = {"vendor": v, "story_id": s["id"], "play": play, "play_label": PLAY_LABELS[play], "type_label": s["type_label"],
                 "group": "deal" if s["type"] == "acquisition" else "numbers" if play.startswith("numbers") or s["type"] == "funding" else "news",
                 "headline": s["headline"], "link": (s["sources"][0] if s["sources"] else {}).get("link"),
                 "source": (s["sources"][0] if s["sources"] else {}).get("source"), "date": s["first_seen"], "theme": seg,
                 "amount": fmt_musd(s.get("amount_musd")), "lens": lens, "first_party": False, "weight": 2.0}
            if sig and (sig["group"] != "product" or play in ("launch", "ai_push")):
                # signal detail (stage, dates, pairing, four answers) replaces the generic play framing
                m.update({k: sig.get(k) for k in ("stage", "effective_date", "effective_label", "pair", "rival_product", "tags", "answers", "weight")})
                m.update({"play": sig["subtype"], "play_label": sig["subtype_label"], "group": sig["group"], "lens": sig["lens"]})
                if play == "ai_push" and sig["group"] == "product":
                    m["lens"] = {**sig["lens"], "seller": LENSES["ai_push"]["seller"].format(v=CI.disp(v))}
                if twin:
                    m.update({"first_party": True, "first_party_link": twin["link"], "first_party_source": twin["source"]})
            if s["type"] == "acquisition":
                f425 = [x for x in s.get("sources", []) if x.get("form") == "425"]
                m["answers"] = {"changed": (f"{s.get('acquirer') or v} agreed to buy {s['target']}" + (f" for {fmt_musd(s['amount_musd'])}" if s.get('amount_musd') else "") + ".")
                                if s.get("target") else (f"Deal value: {fmt_musd(s['amount_musd'])}." if s.get("amount_musd") else None),
                                "who": None, "buy": None,
                                "next": CI.check_next("stated_plans", {"vendor": v}, "") if f425 else
                                "Track regulatory review and the close date, and map the target's customers in your accounts."}
                if f425:
                    m["followups"] = [{"date": x.get("published"), "label": "Form 425: management's stated plans", "link": x.get("link")} for x in f425][:3]
                    m["tags"] = ["Form 425 on file"]
            elif "answers" not in m:
                m["answers"] = {"changed": CI.what_changed(s["headline"], s.get("summary", ""), []), "who": None, "buy": None,
                                "next": "Check the primary source for dates, packaging and who it applies to."}
            moves.append(m); vt.append(m)
        # first-party signals with no matching news story
        for g in sigs:
            if g["vendor"] != v or g["id"] in used_sig:
                continue
            used_sig.add(g["id"])
            th = themes_of(g["title"] + " " + g.get("summary", ""))
            if g["group"] in ("product", "switch") and th:
                theme_vendors[th[0]].add(v)
            m = {"vendor": v, "signal_id": g["id"], "play": g["subtype"], "play_label": g["subtype_label"], "type_label": g["group_label"],
                 "group": g["group"], "headline": g["title"], "link": g["link"], "source": g["source"], "date": g["date"],
                 "theme": THEMES[th[0]][0] if th else "", "amount": None, "lens": g["lens"], "first_party": g.get("first_party", False),
                 **{k: g.get(k) for k in ("stage", "effective_date", "effective_label", "pair", "rival_product", "tags", "answers", "weight")}}
            moves.append(m); vt.append(m)
        vt.sort(key=lambda m: m["date"] or "", reverse=True)
        themes_c = Counter(th for s in mine for th in s.get("themes", []) if th != "platform")
        risk = next((r for r in headline_risk if r["name"] == v), None)
        co = by_name.get(v, {})
        groups = Counter(m["group"] for m in vt)
        vendors.append({
            "name": v, "display": CI.disp(v), "ticker": co.get("ticker"), "segment": co.get("segment"), "home": v == home,
            "moves": len(vt), "moves_7d": sum(1 for m in vt if (m["date"] or "") >= (NOW - timedelta(days=mdays)).isoformat()),
            "moves_prev_7d": sum(1 for m in vt if (NOW - timedelta(days=2 * mdays)).isoformat() <= (m["date"] or "") < (NOW - timedelta(days=mdays)).isoformat()),
            "plays": dict(Counter(m["play_label"] for m in vt)), "groups": dict(groups),
            "distribution": sum(groups.get(k, 0) for k in ("buy", "sell", "adoption")),
            "themes": [THEMES[k][0] for k, _ in themes_c.most_common(3)],
            "latest": sorted(vt, key=lambda m: (m.get("weight", 2), m["date"] or ""), reverse=True)[:3], "research": research[v], "research_7d": research7[v],
            "voice_pct": round(100 * research[v] / total_research), "risk": risk["stories"] if risk else 0,
            "risk_urgent": risk["urgent"] if risk else 0, "quote": quotes.get(co.get("ticker") or ""),
            "risk_items": risk["items"] if risk and risk.get("items") else [],
        })
    vendors.sort(key=lambda x: (x["home"], x["moves"], x["research"]), reverse=True)

    # vendor x theme matrix: where each competitor is showing up
    theme_keys = [k for k, _ in Counter(th for s in recent for v in bench if involved(s, v) for th in s.get("themes", []) if th != "platform").most_common(9)]
    matrix = {"themes": [{"key": k, "label": THEMES[k][0]} for k in theme_keys], "rows": []}
    for vd in vendors:
        cells = Counter(th for s in recent if involved(s, vd["name"]) for th in s.get("themes", []))
        matrix["rows"].append({"name": vd["name"], "home": vd["home"], "cells": {k: cells.get(k, 0) for k in theme_keys}})

    # market shifts: segments several bench vendors are pushing into at once
    shifts = []
    for k, vs in sorted(theme_vendors.items(), key=lambda kv: len(kv[1]), reverse=True)[:4]:
        if len(vs) < 2:
            continue
        seg = THEMES[k][0]
        shifts.append({"stat": str(len(vs)), "stat_label": f"bench vendors moving into {seg}",
                       "headline": f"The field is converging on {seg}",
                       "body": f"{', '.join(sorted(vs))} all made moves in {seg} in the last {ldays} days.",
                       "lens": {k2: v2.format(seg=seg) for k2, v2 in THEME_SHIFT_LENS.items()}})
    acq = Counter(m["vendor"] for m in moves if m["play"] in ("expand", "tuck_in"))
    if acq:
        v, n = acq.most_common(1)[0]
        shifts.append({"stat": str(n), "stat_label": f"{plural(n, 'acquisition')} by {v}", "headline": f"{v} is the most acquisitive on the bench",
                       "body": f"{v} made {n} {'acquisition' if n == 1 else 'acquisitions'} in the last {ldays} days; the bench made {sum(acq.values())} in total.",
                       "lens": {"seller": f"Map {v}'s acquired products against your accounts: those customers face integration change.",
                                "customer": f"If you depend on a product {v} bought, ask now about roadmap, pricing and support continuity.",
                                "marketing": f"{v} is selling consolidation. Your story should be about outcomes per dollar, not product count.",
                                "partner": f"Partners of the companies {v} bought should confirm program terms and deal registration before close."}})
    loud = max(vendors, key=lambda x: x["research"], default=None)
    if loud and loud["research"]:
        shifts.append({"stat": f"{loud['voice_pct']}%", "stat_label": "of bench research output", "headline": f"{loud['name']} owns the research conversation",
                       "body": f"{loud['name']} published {loud['research']} research posts in {ldays} days, the most on the bench.",
                       "lens": {"seller": f"Prospects read {loud['name']} research. Know its latest findings before your call.",
                                "customer": "Vendor research is marketing too. Weigh it against independent sources.",
                                "marketing": f"Share of voice is earned with research. Match {loud['name']}'s cadence or out-specialize it in one area.",
                                "partner": f"Customers read {loud['name']} research too. Partners can turn it into briefings and assessments."}})
    risky = [vd for vd in vendors if vd["risk_urgent"]]
    if risky:
        r = max(risky, key=lambda x: x["risk_urgent"])
        shifts.append({"stat": str(r["risk_urgent"]), "stat_label": f"exploited / zero-day stories naming {r['name']}", "headline": f"{r['name']} carries the most security headline risk",
                       "body": f"{r['risk']} threat stories this week name {r['name']} products; {r['risk_urgent']} are flagged actively exploited or zero-day.",
                       "lens": {"seller": "Customers will ask about it. Stick to facts and patch guidance; fear-based selling backfires.",
                                "customer": "Check exposure and patch status first; vendor choice is a later conversation.",
                                "marketing": "Do not exploit a competitor's incident. Publish neutral, useful guidance instead.",
                                "partner": "Customers will want help checking exposure. Offer the assessment, not the pitch."}})

    today = NOW.date().isoformat()
    upcoming = sorted([m for m in moves if (m.get("effective_date") or "") >= today], key=lambda m: m["effective_date"])[:12]
    cats = [{**c, "vendors_display": [CI.disp(x) for x in c.get("vendors", [])]} for c in catalysts if (c.get("date") or "") >= cutL]
    cats.sort(key=lambda c: c["date"] or "", reverse=True)
    try:
        profiles = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "compete_profiles.json"), encoding="utf-8"))
    except (OSError, ValueError):
        profiles = None
    return {"bench": vendors, "home": home, "matrix": matrix, "shifts": shifts, "profiles": profiles,
            "moves": sorted(moves, key=lambda m: m["date"] or "", reverse=True)[:200], "play_labels": PLAY_LABELS,
            "groups": CI.GROUPS, "upcoming": upcoming, "catalysts": cats[:8],
            "intake": {"signals": len(sigs), "first_party_sources": len([x for x in (comp.get("sources") or []) if x.get("vendor")]),
                       "news_queries": len([x for x in (comp.get("sources") or []) if x.get("google_news")])}}


# ---------------------------------------------------------------------------

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--offline", action="store_true")
    ap.add_argument("--seed", help="JSON list of extra items for testing")
    ap.add_argument("--out", default=str(DOCS / "market.json"))
    ap.add_argument("--compete-seed", help="JSON list of compete intake items for testing")
    args = ap.parse_args()

    cfg = yaml.safe_load((ROOT / "market_feeds.yaml").read_text())
    watch = cfg.get("watchlist", [])
    matchers = build_matchers(watch)

    try:
        feed = json.loads((DOCS / "feed.json").read_text())
    except (FileNotFoundError, json.JSONDecodeError):
        feed = {"items": []}

    rss_items, status = fetch_sources(cfg, args.offline)
    edgar_items, edgar_status = fetch_edgar(cfg, watch, args.offline)

    # Quotes change once a day; refetch at most every 4 hours to stay within the free source's limits.
    state_path = DOCS / "market_state.json"
    try:
        prior = json.loads(state_path.read_text())
    except (FileNotFoundError, json.JSONDecodeError):
        prior = {}
    cached = prior.get("quotes") or {}
    fresh_enough = cached.get("fetched_at") and (NOW - parse_dt(cached["fetched_at"])) < timedelta(hours=4)
    if fresh_enough or args.offline:
        quotes, q_status = cached.get("data", {}), ({"Stock quotes": {"status": "ok", "url": "https://finance.yahoo.com", "items": len(cached.get("data", {})), "cached": True}} if cached.get("data") else {})
    else:
        quotes, q_status = fetch_quotes(cfg, watch, args.offline)
        if not quotes and cached.get("data"):
            quotes = cached["data"]  # keep yesterday's tape rather than an empty one
    status.update(edgar_status)
    status.update(q_status)
    ci_items, ci_status = CI.fetch_intake({**cfg, "_ua": UA}, args.offline)
    # Market news and investor-relations releases also feed Compete (distribution, adoption, switching, catalysts)
    for it in rss_items:
        ir = (it.get("via") or "").startswith("IR: ")
        ci_items.append({"title": it["title"], "summary": it.get("summary", ""), "link": it.get("link", ""), "published": it.get("published"),
                         "source": it.get("source"), "vendor": it["via"][4:] if ir else None, "kind": "ir" if ir else "news", "first_party": ir})
    if args.compete_seed:
        ci_items += json.loads(Path(args.compete_seed).read_text())
    status.update(ci_status)

    # The CTI feed already carries commercial items it hides from CTI views.
    cti_items = [{"title": i.get("title", ""), "link": i.get("link", ""), "source": i.get("source", ""), "via": "CTI feed",
                  "published": i.get("published"), "summary": clean(i.get("summary", ""))[:700]}
                 for i in feed.get("items", [])]
    seed = json.loads(Path(args.seed).read_text()) if args.seed else []
    for s in seed:
        s.setdefault("via", "seed")

    cutoff = NOW - timedelta(days=int(cfg.get("lookback_days", 30)))
    pool, seen = [], set()
    for it in rss_items + edgar_items + seed + cti_items:
        d = parse_dt(it.get("published"))
        if not d or d < cutoff or d > NOW + timedelta(hours=6):
            continue
        k = it["link"] or it["title"]
        if k in seen:
            continue
        seen.add(k)
        pool.append(it)

    stories = build_stories(pool, matchers)
    ledger = merge_ledger(stories, state_path, int(cfg.get("ledger_days", 120)))
    if quotes and not (fresh_enough or args.offline):
        ledger["quotes"] = {"fetched_at": NOW.isoformat(), "data": quotes}
    elif cached:
        ledger["quotes"] = cached
    all_stories = list(ledger["stories"].values())
    bench = list((cfg.get("compete") or {}).get("bench") or [])
    new_sigs, new_cats = CI.build_signals(ci_items, bench, lambda t: find_companies(t, matchers))
    all_sigs, all_cats = CI.merge_signal_ledger(ledger, new_sigs, new_cats, int(cfg.get("ledger_days", 120)))

    desk = build_desk(all_stories, cfg, quotes, feed, watch, matchers)
    desk["board"] = build_board(all_stories, quotes, watch, cfg)
    desk["board"]["breakouts"] = build_breakouts(all_stories, desk.get("themes") or [], int(cfg.get("momentum_days", 7)))
    desk["compete"] = build_compete(all_stories, cfg, quotes, feed, watch, matchers, desk.pop("_risk_all"), all_sigs, all_cats)
    desk["source_status"] = [{"name": k, **v} for k, v in status.items()]
    desk["inputs"] = {"rss_items": len(rss_items), "edgar_items": len(edgar_items), "cti_items_scanned": len(cti_items),
                      "seed_items": len(seed), "pool": len(pool), "stories_this_run": len(stories), "ledger_stories": len(all_stories),
                      "compete_items": len(ci_items), "compete_signals_this_run": len(new_sigs), "compete_signals_ledger": len(all_sigs)}

    Path(args.out).write_text(json.dumps(desk, indent=1))
    state_path.write_text(json.dumps(ledger))
    k = desk["kpis"]["window"]
    print(f"Market desk: {len(all_stories)} stories in ledger · {k['deals']} deals ({fmt_musd(k['deal_value_musd']) or '$0'}) · "
          f"{k['rounds']} rounds ({fmt_musd(k['funding_musd']) or '$0'}) · {k['earnings']} earnings · {k['launches']} launches")
    bad = [s for s in desk["source_status"] if s.get("status") not in ("ok",)]
    if bad:
        print(f"  {len(bad)} market sources not ok: " + ", ".join(s["name"] for s in bad[:10]), file=sys.stderr)


if __name__ == "__main__":
    main()
