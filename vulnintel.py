#!/usr/bin/env python3
"""
PHANTOMSignal vulnerability enrichment
======================================
Joins every CVE mentioned in docs/feed.json to:
  * CISA Known Exploited Vulnerabilities (KEV): proof of exploitation, federal due date, ransomware use
  * FIRST EPSS: probability of exploitation in the next 30 days (and its percentile)

Writes docs/vuln_intel.json, which scripts/build-page.js reads to tag items, rank the
Priority list (KEV first) and show a KEV card on the Brief. Best-effort: any source that
fails is skipped and the previous file's data for it is kept.
"""
import json
import re
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parent
DOCS = ROOT / "docs"
OUT = DOCS / "vuln_intel.json"
UA = {"User-Agent": "PHANTOMSignal/1.0 (+https://chaoswrangler.github.io/phantomsignal/)"}
KEV_URLS = [
    "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json",
    "https://raw.githubusercontent.com/cisagov/kev-data/develop/known_exploited_vulnerabilities.json",
]
EPSS_URL = "https://api.first.org/data/v1/epss"
CVE_RE = re.compile(r"\bCVE-\d{4}-\d{4,7}\b", re.I)
NOW = datetime.now(timezone.utc)


def load_prior():
    try:
        return json.loads(OUT.read_text())
    except (FileNotFoundError, json.JSONDecodeError):
        return {}


def fetch_kev():
    for url in KEV_URLS:
        try:
            r = requests.get(url, headers=UA, timeout=40)
            r.raise_for_status()
            d = r.json()
            return d, url
        except Exception as e:  # try the mirror next
            print(f"  KEV fetch failed from {url}: {e}", file=sys.stderr)
    return None, None


def fetch_epss(cves):
    out = {}
    cves = sorted(cves)
    for i in range(0, len(cves), 80):  # the API accepts comma-separated batches
        batch = cves[i:i + 80]
        try:
            r = requests.get(EPSS_URL, params={"cve": ",".join(batch)}, headers=UA, timeout=30)
            r.raise_for_status()
            for row in r.json().get("data", []):
                out[row["cve"].upper()] = {"epss": round(float(row["epss"]), 4), "percentile": round(float(row["percentile"]), 4),
                                           "date": row.get("date")}
        except Exception as e:
            print(f"  EPSS batch failed: {e}", file=sys.stderr)
            return out, False
        time.sleep(0.3)
    return out, True


def main():
    try:
        feed = json.loads((DOCS / "feed.json").read_text())
    except (FileNotFoundError, json.JSONDecodeError):
        print("No feed.json yet; skipping enrichment.")
        return
    prior = load_prior()

    cves = set()
    for it in feed.get("items", []):
        text = " ".join([it.get("title", ""), it.get("summary", "")] + list((it.get("taxonomy") or {}).get("cve_ids") or []))
        cves.update(c.upper() for c in CVE_RE.findall(text))

    kev_doc, kev_src = fetch_kev()
    status = {}
    if kev_doc:
        catalog = {v["cveID"].upper(): v for v in kev_doc.get("vulnerabilities", [])}
        status["kev"] = {"status": "ok", "source": kev_src, "catalog_version": kev_doc.get("catalogVersion"), "count": len(catalog)}
        recent_cut = (NOW - timedelta(days=31)).date().isoformat()
        kev_recent = sorted(
            [{"cve": c, "vendor": v.get("vendorProject"), "product": v.get("product"), "name": v.get("vulnerabilityName"),
              "added": v.get("dateAdded"), "due": v.get("dueDate"), "ransomware": v.get("knownRansomwareCampaignUse") == "Known"}
             for c, v in catalog.items() if (v.get("dateAdded") or "") >= recent_cut],
            key=lambda x: x["added"], reverse=True)
        kev = {c: {"added": catalog[c].get("dateAdded"), "due": catalog[c].get("dueDate"),
                   "ransomware": catalog[c].get("knownRansomwareCampaignUse") == "Known",
                   "vendor": catalog[c].get("vendorProject"), "product": catalog[c].get("product"),
                   "name": catalog[c].get("vulnerabilityName"), "action": (catalog[c].get("requiredAction") or "")[:280]}
               for c in cves if c in catalog}
    else:
        status["kev"] = {"status": "fetch_error"}
        kev, kev_recent = prior.get("kev", {}), prior.get("kev_recent", [])

    epss, ok = fetch_epss(cves | {k["cve"] for k in kev_recent})
    status["epss"] = {"status": "ok" if ok else "partial", "scored": len(epss)}
    if not ok:
        epss = {**prior.get("epss", {}), **epss}

    out = {"generated_at": NOW.isoformat(), "kev_recent_days": 31, "cves_seen": len(cves), "kev": kev, "kev_recent": kev_recent, "epss": epss, "status": status}
    OUT.write_text(json.dumps(out))
    print(f"Vuln intel: {len(cves)} CVEs in feed · {len(kev)} in KEV · {len(kev_recent)} KEV additions in 14 days · {len(epss)} EPSS scores")


if __name__ == "__main__":
    main()
