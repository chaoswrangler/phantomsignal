# PHANTOMSignal

![Live version](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fchaoswrangler.github.io%2Fphantomsignal%2Fversion.json&query=%24.version&label=live&color=0b3d91)
![Build in this repo](https://img.shields.io/badge/build-v2026.12.10.3-1f6feb)

**Version 2026.12.10.3**: what's in this repo. The **live** badge reads the version the site is actually serving; if the two differ, the latest upload hasn't been rebuilt yet (run **Aggregate Feeds**).

A threat and market intelligence console built entirely from public sources. Every hour it reads about 175 security feeds and about 160 market and vendor sources, groups the coverage into distinct developments, enriches vulnerabilities with CISA and FIRST data, and publishes a single-page site on GitHub Pages.

The pipeline is deterministic: no language model writes or ranks anything. Every summary line traces back to a source you can open.

**Live site:** https://chaoswrangler.github.io/phantomsignal/
**Version history:** [`CHANGELOG.md`](CHANGELOG.md). The site footer also shows the live version.

---

## What's on the site

| View | What it answers |
|---|---|
| **01 Brief** | The 30-second read: one line per part of the threat landscape (exploitation, breaches, ransomware, malware, phishing, supply chain, identity and cloud, AI security, policy, actors, sectors, market) for the chosen window (24 hours, 7 days or 30 days), the top priorities with actions, CISA deadlines coming due and recently passed, and how priorities are shifting. Every finding cites its sources. |
| **02 Themes** | The storylines behind the week: clusters of related coverage, how fast each is growing, and which sources carry it. |
| **03 Feed** | Every development in a sortable table, each with a short excerpt. Coverage of the same event from several outlets is one row ("Also covered by"). Sort by time, threat, industry, exploitation, outlets or score; search forgives stylized names, so "Nemesis" finds NemesIIS. |
| **04 Market** | The Market Desk. **Overview** is built like a broadcast prep sheet: breakout themes (storylines at least doubling week on week, with what's driving them), stock tape against cyber ETFs, the week's numbers against the week before (each figure opens the events behind it), league tables for acquirers, rounds, valuations and investors, and the pipeline of pending deals and IPOs. Further tabs: segment rundown, market brief, deal tape, earnings and tape, theme momentum, headline risk, and method. |
| **05 Compete** | The Compete Bench. **Bench**: a sortable scoreboard of competitors, first-party moves with four-question cards (what changed, who can sell or deliver, how customers buy, check next), a company profile per vendor (position, portfolio by segment, cited strengths and weaknesses, live evidence), and a two-vendor head to head. **Stack planner**: model a change to your own security stack and see its multi-year cost, one-time cost, payback, and the live signals on every vendor involved. |
| **06 Sources** | Health of every source: failing, empty, undated or stale feeds, and cohorts that are running thin. |
| **07 About** | Method and definitions. |

Named vulnerabilities (NemesIIS, IIS2Bleed, Java4Shell…) are learned from headlines and shown next to their CVE everywhere.

---

## How it works

```
GitHub Actions, hourly at :17
│
├─ aggregate.py      reads feeds.yaml → fetches, dedupes, filters to cyber, tags threat/industry → docs/feed.json
├─ vulnintel.py      CISA KEV + FIRST EPSS for every CVE seen → docs/vuln_intel.json
├─ market.py         reads market_feeds.yaml → deals, rounds, IPOs, earnings, stock quotes,
│                    competitor moves (compete_intel.py) and profiles (compete_profiles.json) → docs/market.json
└─ scripts/build-page.js
                     groups articles into events, ranks priorities, learns CVE names,
                     builds docs/site.json and docs/index.html from scripts/index.template.html
│
└─ commits docs/ back to main → GitHub Pages serves docs/
   (build-pages.yml then rebuilds the page once more when the aggregate run succeeds)
```

The browser app is plain JavaScript (`docs/assets/console.js`, `docs/assets/console.css`); there is no build step and no framework.

**State that carries between runs** (committed to `docs/`):
- `priority_state.json`: how each event has ranked over time, for "how priorities are changing" and "dropped from the top 10".
- `market_state.json`: the 120-day market ledger, so deals and rounds are counted once even as coverage trickles in.
- `signals_state.json`: competitor moves already seen.

---

## Running it

### Refresh the data now
1. Open the repo on GitHub and go to **Actions**.
2. Choose **Aggregate Feeds** in the left list.
3. Click **Run workflow**. Leave the lookback at 168 hours (one week) unless you need more.
4. When the run finishes (a few minutes), reload the site.

The workflow also runs on its own every hour, and whenever one of the pipeline files or config files is pushed.

### Upload a new build
Builds are delivered as `phantomsignal-vYYYY.MM.DD.N.zip` and contain code only. They never include the generated `docs/*.json` or `docs/index.html`, so uploading a build can't overwrite live data.

1. Unzip the build on your computer.
2. In the repo, click **Add file**, then **Upload files**.
3. Drag in everything from the unzipped folder, keeping its folders (`.github`, `docs`, `scripts`).
4. Commit to `main`.
5. Run **Aggregate Feeds** as above.
6. Check the site footer shows the new version.

### Run locally
```bash
pip install -r requirements.txt
python aggregate.py
python vulnintel.py
python market.py            # add --offline to rebuild from the saved ledger without fetching
node scripts/build-page.js
# then open docs/index.html through any static server, e.g.:
python -m http.server -d docs 8000
```
Requires Python 3.11+ and Node 20+ (what the workflows use).

---

## Configuration

| File | What it controls |
|---|---|
| `feeds.yaml` | CTI sources, grouped into cohorts (threat research, government, vendor advisories, offensive research, detection and response, cloud and identity, AI security, ransomware and eCrime, news and breach reporting, policy and geopolitics, practitioner analysis, supply chain, secondary vendor research). The `cyber_only_filter` keeps general outlets on topic. |
| `market_feeds.yaml` | Market sources, the tracked companies and tickers, the Compete bench (which vendors count as competitors, which one is "home"), and windows: `lookback_days` (30), `momentum_days` (7), `ledger_days` (120). Kept separate so commercial content never leaks into the CTI views. |
| `compete_profiles.json` | The reviewed baseline for each bench vendor: status, position, portfolio by segment, and strengths, weaknesses and watch items, each citing a public source by number. Re-review after earnings, deals or ownership changes and update the `reviewed` date. |
| `taxonomy.py`, `scoring.py`, `signals.py`, `affinity.py` | Tagging, scoring and clustering rules for the CTI side. |
| `VERSION`, `CHANGELOG.md` | The build number (YEAR.MONTH.DAY.BUILD) and what changed in each build. Each build also updates the version line and badge at the top of this README. The pipeline publishes the live version to `docs/version.json`. |

### Common changes
- **Add a source:** add a line under the right cohort in `feeds.yaml` (or under `sources:` in `market_feeds.yaml`). The Sources view shows whether it loads on the next run.
- **Add a competitor:** make sure the company is on the watchlist in `market_feeds.yaml` (same name), add it to `compete: bench:`, then add a profile to `compete_profiles.json` with at least one cited source. Without a profile the vendor still gets moves and signals, just no baseline.
- **Set "home":** `compete: home:` is empty by default, which keeps the bench neutral. Set it to your own company to highlight it on the matrix and default the head to head to it.

---

## Reading the data correctly

- **Developments, not articles.** Counts on the site are events. Five outlets covering one deal or one CVE count once.
- **CISA deadlines** are patch-by dates for US federal civilian agencies under CISA's Known Exploited Vulnerabilities program. Other organizations aren't bound by them; every entry is confirmed exploited, which makes the date a useful outside benchmark. A recent past deadline only means the federal date has passed, not that anyone failed to patch.
- **EPSS** is FIRST's estimated probability of exploitation in the next 30 days.
- **Materiality beats money on the Market Desk.** Government urgency (CISA, NSA, NIST and peers urging, warning, setting deadlines or issuing directives), joint statements by several companies or an industry body, and CISA KEV additions in tracked companies' products take the first rundown slots and get their own brief cards, whatever the dollars. Breakout themes are ranked by acceleration, not volume.
- **Market numbers** count distinct events. Stock commentary that mentions a deal is not counted as a deal; an announced deal is counted once even when outlets name the parties differently. Every figure on the Numbers board opens its sources.
- **Company profiles** are a dated, reviewed snapshot with citations. Live evidence on the same panel updates every run. Where no public source supported a strength or weakness, the profile says so rather than guessing.
- **Stack planner** figures are the user's own: it never assumes list prices. Organization size, maturity and industry set how big the lift is (estimated migration hours and dual-run months, overridable); the migration team (people × hourly rate × share of their time) turns those hours into weeks and labor cost. Plans are saved in the user's browser only; use **Download JSON** to keep or share one. "Signal risk" measures news exposure (ownership changes, exploited-product headlines, open CISA deadlines, reported weaknesses), not product quality.
- **Stock prices** come from Yahoo Finance's public chart endpoint, with Stooq as a fallback. If neither answers, the tape says so and the rest of the desk still builds.

---

## Repository layout

```
.github/workflows/aggregate.yml     hourly pipeline and commit
.github/workflows/build-pages.yml   rebuilds index.html + site.json after each aggregate run
aggregate.py  vulnintel.py  market.py  compete_intel.py
taxonomy.py  scoring.py  signals.py  affinity.py  render.py
feeds.yaml  market_feeds.yaml  compete_profiles.json
scripts/build-page.js  scripts/index.template.html
docs/                               the published site (generated JSON + HTML, plus assets/)
VERSION  CHANGELOG.md  requirements.txt
```

---

## Limits

- Only public sources. Paywalled, login-only or bot-protected feeds show up as failing or empty on the Sources view; replace or remove them there.
- GitHub runs scheduled workflows on a best-effort basis; a run can be late or skipped. The header always shows how old the data is.
- Classification is rule-based. It's tuned to favor the headline and whole words, but an odd headline can still be mis-tagged; the source link is always one click away.
