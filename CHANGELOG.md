# PHANTOMSignal changelog

Versions are dated: YEAR.MONTH.DAY.BUILD (the build number counts deliveries that day). The live site shows its version in the footer and on the About page.

## 2026.12.10.4
- Executive summary, "The picture": a plain-English blurb instead of a tally. How heavy the period was for confirmed exploitation and where it landed, which breaches and ransomware drove the news, which sectors took the most hits, then the counts as a closing "By the numbers" line. Victim extraction also picks up "X halts / investigates / suspends…" headlines and ignores dates and "dark web" phrases.

## 2026.12.10.3
- Brief executive summary covers the whole threat landscape, one scannable line each and always in the same order: the picture, exploitation, breaches and incidents (named victims with scale), ransomware and extortion, malware (named families), phishing and fraud, supply chain, identity and cloud, AI security (attacks counted apart from product news), vulnerabilities, policy and enforcement, threat actors, sectors hit, market, act now. Lines without activity drop out. The old six-line cap, which pushed breaches and phishing off the summary, is gone. Roundups, guides and product announcements no longer lead a line, and generic words are no longer read as victim names.

## 2026.12.10.2
- Feed: every row shows an excerpt under the headline (the article sentence that adds to the headline, else the summary's opening; up to three lines). Industry and Score columns give way to the headline below 1900px; source names no longer spill into the next column.

## 2026.12.10.1
- Brief, "How priorities are changing": category rows name the priorities behind each shift instead of repeating a stock note; only rising categories get an action.
- Vendor concentration: vendors are detected from headlines and KEV products (it used to know the vendor for about 1 in 25 priorities), counted once per event, and shown only when one vendor holds at least 10% of priorities, has at least 4, and leads the next by 2. The card names the top issues and any open CISA deadlines.
- Stored priority history is relabeled with the current classifier each build, so 15-day comparisons are like for like.

## 2026.12.09.16
- Stack planner inputs split in two. **Organization** (size, industry, maturity) sets how big the lift is. **Migration team** is people × hourly rate × share of their time, with the napkin math shown live ("3 people × $120/hr = $360 an hour…") and, per change, hours ÷ team-hours a week = weeks, and hours × rate = labor cost. The renewal-timing check uses the team's capacity.

## 2026.12.09.15
- Market materiality, regardless of dollars: **government urgency** (CISA, NSA, NIST, FBI, NCSC, White House, SEC urging, warning, setting deadlines or issuing directives), **joint industry statements** (several companies or an industry body urging or pledging together; awards and appointments excluded) and **CISA KEV additions** in tracked companies' products. Material stories take the first rundown slots (one per event), get their own Market brief cards with cited sources, and carry a "Material" tag.
- The rundown's "theme to watch" leads with the fastest-accelerating theme (8+ stories, at least double the week before) instead of the biggest.

## 2026.12.09.14
- Market: **Breakout themes** callout at the top of Overview and the Market brief: themes with at least 8 stories and at least double the week before, with the coverage behind them grouped into policy and standards push, market reaction, launches and money, plus the stock moves named in the coverage. This week: post-quantum (22 stories vs 2) and identity (15 vs 2).

## 2026.12.09.13
- README shows the version: a static build line plus a live badge that reads `docs/version.json`, which every run now publishes.

## 2026.12.09.12
- README: what each view answers, how the pipeline works, how to refresh, upload and run locally, configuration, how to read the data, repository layout and limits.
- Editing `compete_profiles.json` now triggers a rebuild on upload (added to the workflow's watched files).

## 2026.12.09.11
- No horizontal scrolling anywhere (checked at 1880, 1440, 1280, 1024, 768 and 390 px): the planner's scenario is cards and the current stack a wrapping grid; the feed table, scoreboard and matrix fit the page and drop secondary columns as the screen narrows; on phones every table turns into stacked, labeled rows; the header readout wraps at tablet widths.
- Planner chart: the break-even label no longer clips at the right edge.

## 2026.12.09.10
- Stack planner estimates migration hours and dual-run months from organization size, security maturity and industry (regulated +15%), with a likely range and the formula shown. Type your own figure to override; "re-estimate" restores it.
- Priorities: "What changed" now uses the article's substance (the first summary sentence that adds to the headline) instead of "Source reported this on…". The line is omitted when there's nothing substantive.

## 2026.12.09.9
- Stack planner fields explained: total employees means the whole organization (used only for cost per employee); labor rate is the fully loaded hourly cost of whoever does the work (your staff or a partner); migration hours, dual-run months and ops hours defined in place.

## 2026.12.09.8
- Stack planner example is now vendor-neutral of Microsoft: a regional bank weighing a SASE move from Zscaler (being acquired by CrowdStrike) to Cloudflare One. Any vendor, Microsoft included, can still be chosen.
- "How hard is this switch" guidance generalized for email and expanded for SASE.

## 2026.12.09.7
- Compete → **Stack planner**: enter your org and current stack, model changes, get multi-year cost, one-time cost, payback and a cumulative cost chart, plus live signals on every vendor involved and "how hard is this switch" guidance.
- Microsoft profile lists Defender for Office 365 under email.

## 2026.12.09.6
- Deadlines strip split into **Coming due** (next 7 days) and **Recent past deadlines** (last 7 days); "overdue" wording removed.
- Version number added to build names, the site footer and About.

## 2026.12.09.5
- Named vulnerabilities (NemesIIS, IIS2Bleed, Java4Shell…) shown next to their CVE everywhere; search forgives stylized spellings.
- Compete: company profiles (position, portfolio, cited strengths/weaknesses, live evidence) and a profile-based head-to-head.
- Compete moves credited only to vendors named in the headline; "What changed" no longer repeats the headline.

## 2026.12.09.4
- Market Numbers cite the events behind each figure; deal counting fixed (duplicates, stock commentary, swapped parties).

## 2026.12.09.3
- Feed is a sortable table; threat and industry tagging uses whole words with the headline deciding first.

## 2026.12.09.2
- Market Overview (tape, numbers, league tables, pipeline); Compete scoreboard and head-to-head; event consolidation across modules; source hydration panel.
