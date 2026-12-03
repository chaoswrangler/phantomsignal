# PHANTOMSignal Briefing Packet

- Generated: 2026-12-03T10:02:46.889351+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 80
- Feeds OK: 76
- Total items in window: 277
- Total clusters raw: 137
- Total clusters in packet: 49
- Dropped low score: 88
- Dropped overflow: 0

## Cohort metadata

### threat_research_primary
- Description: Primary vendor and research-team intelligence with strong technical depth.
- Source count: 16
- Weight: 10

### government_authoritative
- Description: Authoritative English-language public-sector sources for advisories, vulnerabilities, standards, and public guidance.
- Source count: 2
- Weight: 9

### offensive_vulnerability_research
- Description: High-signal vulnerability research, offensive security analysis, and exploitability-focused sources.
- Source count: 9
- Weight: 10

### detection_response_operations
- Description: Practitioner-oriented sources focused on detection, response, hunting, MDR, and security operations.
- Source count: 11
- Weight: 8

### cloud_identity_infrastructure
- Description: Cloud, identity, SaaS, and infrastructure security research with emphasis on modern attack surfaces.
- Source count: 9
- Weight: 7

### ai_security_agentic_risk
- Description: AI security, LLM exploitation, model integrity, agentic system risk, and AI governance sources.
- Source count: 7
- Weight: 6

### ransomware_ecrime_financial_crime
- Description: Cybercrime, ransomware, extortion, fraud, and illicit financial ecosystem reporting.
- Source count: 4
- Weight: 7

### cyber_news_breach_reporting
- Description: Cybersecurity news, breach reporting, and industry trend coverage. Useful for awareness, not sufficient alone for technical claims.
- Source count: 8
- Weight: 4

### policy_strategy_geopolitics
- Description: Policy, strategy, cyber norms, geopolitics, national security, and regulatory interpretation.
- Source count: 1
- Weight: 5

### practitioner_analysis
- Description: Independent practitioner, researcher, and analyst voices. Best used for framing, interpretation, and reality checks.
- Source count: 6
- Weight: 5

### reddit_practitioner_osint
- Description: Reddit-based practitioner chatter and operational OSINT. Useful for weak signals, field texture, and reality checks, but never sufficient alone for technical claims.
- Source count: 7
- Weight: 2

## Feed status

- **Unit 42** (threat_research_primary)
  - URL: https://unit42.paloaltonetworks.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 5
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Trend Micro Research** (threat_research_primary)
  - URL: https://newsroom.trendmicro.com/news-releases?pagetemplate=rss&category=787
  - Status: ok
  - Item count: 25
  - In window count: 0
- **Sekoia** (threat_research_primary)
  - URL: https://blog.sekoia.io/feed/
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 5
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Google Threat Analysis Group** (threat_research_primary)
  - URL: https://blog.google/threat-analysis-group/rss/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 3
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 2
- **Red Canary** (detection_response_operations)
  - URL: https://redcanary.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **watchTowr Labs** (offensive_vulnerability_research)
  - URL: https://labs.watchtowr.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Assetnote** (offensive_vulnerability_research)
  - URL: https://www.assetnote.io/resources/research/rss.xml
  - Status: ok
  - Item count: 78
  - In window count: 0
- **Exploit-DB** (offensive_vulnerability_research)
  - URL: https://www.exploit-db.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **The DFIR Report** (detection_response_operations)
  - URL: https://thedfirreport.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Black Hills Information Security** (detection_response_operations)
  - URL: https://www.blackhillsinfosec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 9
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 3
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://feeds.feedburner.com/threatintelligence/pvexyqv7v0v
  - Status: ok
  - Item count: 20
  - In window count: 0
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **The Record** (cyber_news_breach_reporting)
  - URL: https://therecord.media/feed
  - Status: ok
  - Item count: 5
  - In window count: 5
- **BleepingComputer** (cyber_news_breach_reporting)
  - URL: https://www.bleepingcomputer.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 15
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 18
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 2
- **SecurityWeek** (cyber_news_breach_reporting)
  - URL: https://www.securityweek.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **CyberScoop** (cyber_news_breach_reporting)
  - URL: https://cyberscoop.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 0
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 18
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 15
- **AI Snake Oil** (ai_security_agentic_risk)
  - URL: https://www.aisnakeoil.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Reddit r/blueteamsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/blueteamsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/cybersecurity** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/cybersecurity/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/netsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/msp** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/msp/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/sysadmin** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/sysadmin/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/netsecstudents** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsecstudents/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Reddit r/AskNetsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/AskNetsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 44
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 29
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **tl;dr sec** (practitioner_analysis)
  - URL: https://tldrsec.com/feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 6
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 2

## Affinity groups (themes)

### credential theft targeting Palo Alto Networks
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 3
- Article count: 3
- Cohesion: 0.539
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: credential_theft
  - affected_industries: manufacturing_industrial
  - affected_products: Palo Alto Networks
- Cluster IDs: 7a024422f6, 3ce9301246, e75b6ec45c
- Links:
  - https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/
  - https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/
  - https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/

### supply chain targeting Microsoft Defender
- Anchor signal: Microsoft Defender
- Theme key: microsoft-defender
- Cluster count: 3
- Article count: 5
- Cohesion: 0.409
- Shared strong signals: Microsoft Defender
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: supply_chain
  - affected_products: Microsoft Defender
- Cluster IDs: 4163dc1c34, 131e0bd4f8, 4306f733d0
- Links:
  - https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/
  - https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/
  - https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/

### zero day targeting Drupal
- Anchor signal: Drupal
- Theme key: drupal
- Cluster count: 2
- Article count: 2
- Cohesion: 0.258
- Shared strong signals: Drupal
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day, web_shell_backdoor
  - affected_products: Anthropic/Claude, Drupal
  - tools_used: OpenAI/ChatGPT
  - urgency_signals: zero_day, preauth_unauth
- Cluster IDs: a63067e9b1, 9c460436e6
- Links:
  - https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html
  - https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html

## Forward signals

### Novelty
- Novel cves: 17
  - CVE-2026-124827 (first seen via Orca Security Research at 2026-12-02T18:07:26+00:00, cluster b6edd3d746)
  - CVE-2026-15307 (first seen via Orca Security Research at 2026-12-02T18:07:26+00:00, cluster b6edd3d746)
  - CVE-2026-87890 (first seen via Orca Security Research at 2026-12-02T18:07:26+00:00, cluster b6edd3d746)
  - CVE-2026-137328 (first seen via The Hacker News at 2026-12-03T09:33:45+00:00, cluster 6e45a61342)
  - CVE-2026-137329 (first seen via The Hacker News at 2026-12-03T09:33:45+00:00, cluster 6e45a61342)
  - CVE-2026-137330 (first seen via The Hacker News at 2026-12-03T09:33:45+00:00, cluster 6e45a61342)
  - CVE-2026-137843 (first seen via Rapid7 at 2026-12-02T10:18:44+00:00, cluster c39db0246e)
  - CVE-2026-50054 (first seen via Rapid7 at 2026-12-02T10:18:44+00:00, cluster c39db0246e)
  - CVE-2026-93627 (first seen via Rapid7 at 2026-12-02T10:18:44+00:00, cluster c39db0246e)
  - CVE-2026-93628 (first seen via Rapid7 at 2026-12-02T10:18:44+00:00, cluster c39db0246e)
  - CVE-2026-93629 (first seen via Rapid7 at 2026-12-02T10:18:44+00:00, cluster c39db0246e)
  - CVE-2026-136858 (first seen via The Hacker News at 2026-12-03T06:44:42+00:00, cluster 9c460436e6)
  - CVE-2026-45530 (first seen via The Hacker News at 2026-12-02T15:30:43+00:00, cluster e77737a37e)
  - CVE-2026-49928 (first seen via The Hacker News at 2026-12-02T15:30:43+00:00, cluster e77737a37e)
  - CVE-2026-58897 (first seen via The Hacker News at 2026-12-02T15:30:43+00:00, cluster e77737a37e)
  - CVE-2026-59024 (first seen via The Hacker News at 2026-12-02T15:30:43+00:00, cluster e77737a37e)
  - CVE-2026-59039 (first seen via The Hacker News at 2026-12-02T15:30:43+00:00, cluster e77737a37e)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (0)

### Leading edge (1)
- **Private vulnerability reporting is reshaping open source security on GitHub**
  - Cluster: 2cfadd86f5
  - Lead hours: 88.2
  - First source: Risky Business News
  - Later Tier 1 source: GitHub Security Lab
  - Shared signals: Anthropic/Claude, GitHub, OpenAI/ChatGPT

### Convergence (15)
- Pair: CVE-2026-99362 + Kubernetes (cluster cbe04a33b0, first observation: True)
- Pair: CVE-2026-99362 + Linux kernel (cluster cbe04a33b0, first observation: True)
- Pair: CVE-2026-97631 + Anthropic/Claude (cluster a74ba8405e, first observation: True)
- Pair: CVE-2026-125812 + Anthropic/Claude (cluster a63067e9b1, first observation: True)
- Pair: CVE-2026-125812 + Drupal (cluster a63067e9b1, first observation: True)
- Pair: CVE-2026-125812 + WordPress (cluster a63067e9b1, first observation: True)
- Pair: CVE-2026-1731 + Citrix (cluster a6256853a1, first observation: True)
- Pair: CVE-2026-120705 + GitHub (cluster 075047dc49, first observation: True)
- Pair: CVE-2026-123903 + GitHub (cluster 075047dc49, first observation: True)
- Pair: CVE-2026-129243 + GitHub (cluster 075047dc49, first observation: True)
- Pair: CVE-2026-76466 + GitHub (cluster 075047dc49, first observation: True)
- Pair: CVE-2025-62593 + GitHub (cluster 295364869c, first observation: True)
- Pair: CVE-2026-43503 + GitHub (cluster 295364869c, first observation: True)
- Pair: CVE-2026-49869 + GitHub (cluster 295364869c, first observation: True)
- Pair: CVE-2026-55255 + GitHub (cluster 295364869c, first observation: True)

### Drift (2)
- **NoName057(16)** (cluster 5620f33b26)
  - New industries: critical_infrastructure, government
  - New products: AWS
  - Prior top industries: healthcare, manufacturing_industrial, retail_ecommerce
  - Prior top products: Google/Gemini, Microsoft SharePoint, Palo Alto Networks
- **ShinyHunters** (cluster d0b7674c24)
  - New industries: manufacturing_industrial
  - New products: (none)
  - Prior top industries: financial_services, government, healthcare
  - Prior top products: Anthropic/Claude, OpenAI/ChatGPT, Salesforce

### Persistence (11)
- actor_attribution: ShinyHunters (weeks observed: 14, cluster d0b7674c24)
- cve_ids: CVE-2026-88771 (weeks observed: 5, cluster a6256853a1)
- cve_ids: CVE-2026-86206 (weeks observed: 4, cluster 847dea981b)
- cve_ids: CVE-2026-86207 (weeks observed: 4, cluster 847dea981b)
- cve_ids: CVE-2026-115560 (weeks observed: 4, cluster b7ff9fd761)
- cve_ids: CVE-2026-88772 (weeks observed: 4, cluster a6256853a1)
- cve_ids: CVE-2026-76466 (weeks observed: 4, cluster 075047dc49)
- cve_ids: CVE-2026-114938 (weeks observed: 3, cluster b7ff9fd761)
- cve_ids: CVE-2026-123007 (weeks observed: 3, cluster b7ff9fd761)
- cve_ids: CVE-2026-123633 (weeks observed: 3, cluster b7ff9fd761)
- cve_ids: CVE-2026-123903 (weeks observed: 3, cluster 075047dc49)

### Tier inversion (0)

## Clusters

### Cluster fb02d58aa4 — score 51

- Title: Cacti 4HTTP2SHELL Zero-Day: Unauthenticated RCE in Cacti 1.2.31 Exploited in the Wild
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-02T00:31:45+00:00
- Link: https://orca.security/resources/research/cacti-4http2shell-zero-day-unauthenticated-rce/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft, data_breach, zero_day
- urgency_signals: actively_exploited, poc_available, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: credential_theft, zero_day, data_breach, active_exploitation
- urgency_signals: actively_exploited, zero_day, preauth_unauth, poc_available
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
A high-severity SQL injection vulnerability (CVSS 8.8) in Cacti 1.2.31, the popular open-source network monitoring platform, lets attackers achieve full remote code execution with just four HTTP requests when the guest account is enabled. A public proof-of-concept exploit is available and active exploitation has been observed, so the risk of complete system compromise, credential theft, […]
```

#### Full body

```
A high-severity SQL injection vulnerability (CVSS 8.8) in Cacti 1.2.31, the popular open-source network monitoring platform, lets attackers achieve full remote code execution with just four HTTP requests when the guest account is enabled. A public proof-of-concept exploit is available and active exploitation has been observed, so the risk of complete system compromise, credential theft, and lateral movement requires immediate mitigation. 4HTTP2SHELL at a glance Vulnerability type: Stored, second-order SQL injection leading to remote code execution Severity: High (CVSS 8.8) Affected versions: Cacti Core 1.2.31, and potentially earlier versions Requirement: Guest account enabled; no authentication needed Tracking ID: GHSA-5×85-g4vc-gq53 (no CVE assigned yet) Exploitation status: Public PoC; about 1,800 exploitation attempts logged since November 27, 2026 Fix: Cacti 1.2.32 (patches merged upstream; release pending) How does the Cacti 4HTTP2SHELL exploit work? The issue originates in Cacti’s graph handling and user settings components. Missing input validation on the preview_graphs_per_page user setting leads to a stored, second-order SQL injection. The attack chain runs as follows: The attacker sends four carefully crafted HTTP requests that mimic normal Cacti traffic. These requests inject a stacked SQL statement that rewrites the arg1 field in the poller_item table with an arbitrary shell command. When the real-time graphing endpoint processes the modified poller entry, it passes the attacker-controlled value to popen() . The command executes on the underlying system. No authentication is required to exploit this issue when the guest account is enabled. Which Cacti versions are affected? Cacti Core version 1.2.31 is affected, and earlier versions may be as well. Exploitation requires the guest account to be enabled. This setting has been disabled by default since Cacti 0.8.7, but it is commonly re-enabled in production deployments for read-only dashboard viewing. Affected instances are frequently deployed in data centers and cloud environments for SNMP-based network and infrastructure monitoring. Is 4HTTP2SHELL being exploited in the wild? Yes. At the time of writing, proof-of-concept exploit code is publicly available, and active in-the-wild exploitation has been observed. Approximately 1,800 exploitation attempts have been logged beginning November 27, 2026, just one day after the PoC was published. No CVE has been officially assigned yet; the vulnerability is tracked as GHSA-5×85-g4vc-gq53. What can attackers do after exploiting Cacti? Successful exploitation could allow attackers to: Execute arbitrary commands as the Cacti service account Access the entire Cacti database, including stored device credentials, SNMP community strings, and SNMPv3 credentials Move laterally through the monitoring network The result could be service disruption, data exposure, or full infrastructure compromise. How to mitigate the Cacti 4HTTP2SHELL vulnerability Disable the guest account now via Console > Configuration > Users. Restrict access to the Cacti web interface to trusted management networks via VPN or IP allowlisting. Upgrade to Cacti 1.2.32 when it is released. Patches have already been merged into the upstream repository. Indicators of compromise for Cacti 4HTTP2SHELL Organizations should check for the following indicators of compromise: Non-numeric values in the settings_user table for settings such as preview_graphs_per_page Unexpected commands in poller_item.arg1 Guest sessions calling auth_profile.php with the update_data action Guest requests to graph_realtime.php Unexpected PHP files in the web root or child processes from the Cacti service account If compromise is suspected, treat the host as compromised and rotate all SNMP community strings, SNMPv3 credentials, and scripted data-input credentials. How can Orca help? Orca enables customers to quickly identify assets running vulnerable Cacti versions, understand their exposure in
```

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Cacti 4HTTP2SHELL Zero-Day: Unauthenticated RCE in Cacti 1.2.31 Exploited in the Wild
  - Published: 2026-12-02T00:31:45+00:00
  - Link: https://orca.security/resources/research/cacti-4http2shell-zero-day-unauthenticated-rce/
  - Summary: A high-severity SQL injection vulnerability (CVSS 8.8) in Cacti 1.2.31, the popular open-source network monitoring platform, lets attackers achieve full remote code execution with just four HTTP requests when the guest account is enabled. A public proof-of-concept exploit is available and active exploitation has been observed, so the risk of complete system compromise, credential theft, […]

### Cluster 847dea981b — score 42

- Title: CVE-2026-125958: N-able N-central Privilege Escalation via Unsigned Upgrade Packages
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-11-30T14:00:00+00:00
- Link: https://www.rapid7.com/blog/post/ve-cve-2026-125958-n-able-n-central-privilege-escalation-via-unsigned-upgrade-packages
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125958, CVE-2026-86206, CVE-2026-86207

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-125958, CVE-2026-86206, CVE-2026-86207
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-125958, CVE-2026-86206, CVE-2026-86207
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Summary

```
Overview Earlier this year Rapid7 Intelligence conducted research into N-able N-central and developed an unauthenticated RCE exploitation chain that was disclosed to N-able in late August. The exploit chain consisted of three vulnerabilities that allowed a remote unauthenticated attacker to execute arbitrary code with root privileges on the underlying OS. N-able and Rapid7 disclosed the first two vulnerabilities in the chain, CVE-2026-86206 and CVE-2026-86207 , on September 8, 2026 in conjunction with the availability of vendor supplied updates to remediate the two issues. Today we are disclosing the third vulnerability in the chain, CVE-2026-125958 . CVE ID Description CWE CVSSv4 CVE-2026-125958 Unsigned NSP upgrade packages allow for arbitrary code execution as root CWE-494 7.5 (High) N-able has published an advisory for CVE-2026-125958, but has not confirmed if remediation is available or not. An unauthenticated attacker can chain CVE-2026-86206 and CVE-2026-86207 (Remediated via N-
```

#### Full body

```
Rapid7 Intelligence CVE-2026-125958: N-able N-central Privilege Escalation via Unsigned Upgrade Packages Stephen Fewer Nov 30, 2026 | Last updated on Dec 2, 2026 | 5 min read DISCOVER RAPID7 MDR CVE-2026-125958: N-able N-central Privilege Escalation via Unsigned Upgrade Packages Table of contents CVE-2026-125958: N-able N-central Privilege Escalation via Unsigned Upgrade Packages DISCOVER RAPID7 MDR Table of contents Overview Earlier this year Rapid7 Intelligence conducted research into N-able N-central and developed an unauthenticated RCE exploitation chain that was disclosed to N-able in late August. The exploit chain consisted of three vulnerabilities that allowed a remote unauthenticated attacker to execute arbitrary code with root privileges on the underlying OS. N-able and Rapid7 disclosed the first two vulnerabilities in the chain, CVE-2026-86206 and CVE-2026-86207 , on September 8, 2026 in conjunction with the availability of vendor supplied updates to remediate the two issues. Today we are disclosing the third vulnerability in the chain, CVE-2026-125958 . CVE ID Description CWE CVSSv4 CVE-2026-125958 Unsigned NSP upgrade packages allow for arbitrary code execution as root CWE-494 7.5 (High) N-able has published an advisory for CVE-2026-125958, but has not confirmed if remediation is available or not. An unauthenticated attacker can chain CVE-2026-86206 and CVE-2026-86207 (Remediated via N-central 2026.3 Hotfix 3) with CVE-2026-125958 to achieve RCE with root privileges on an affected appliance. A proof-of-concept is now available to demonstrate the full chain against a vulnerable 2026.3.1.10 appliance, as shown below in Figure 1. Figure 1: Unauth RCE chaining CVE-2026-86206, CVE-2026-86207, and CVE-2026-125958. Product description N-able N-central is an enterprise-grade Remote Monitoring and Management (RMM) platform designed for Managed Service Providers (MSPs) and IT departments to monitor, manage, and secure complex, large-scale networks from a centralized dashboard. Credit This vulnerability was discovered by Stephen Fewer, Senior Principal Security Researcher at Rapid7 , and is being disclosed in accordance with Rapid7's vulnerability disclosure policy . Technical overview CVE-2026-125958 allows a remote attacker to go from an authenticated N-central administrator user to arbitrary code execution with root privileges on the underlying Operating System by leveraging a package-authenticity weakness in the N-central upgrade worker. An authenticated attacker can upload an .nsp update package (a zstd archive file) through the /dms/rest/nac/version-management/uploadNsp endpoint, and then start processing this update via the /dms/rest/nac/version-management/upgrade endpoint. The script /opt/nable/var/ncsai/scripts/ManageVersionChild.sh is run by N-central during processing of a new update package. This script checks the uploaded zstd archive against a .sha2 file taken from the same untrusted package (shown at [1] below). An attacker can create both an arbitrary payload stored in the shell script file n-central-upgrade/upgrade.sh , and a corresponding valid checksum file. The script does not verify a vendor signature before it extracts n-central-upgrade/upgrade.sh from the attacker-controlled zstd archive, and then starts that upgrade script as root via systemd-run (shown at [2] below). echo "INFO: Checking NSP integrity ..." nc_nsp_checksum_file="$(find "${nc_tmp_folder}" -type f -name '*.sha2' -print | sed "s|${nc_tmp_folder}/||g" | xargs)" # <--- [1] nc_nsp_file_basename="${nc_nsp_checksum_file%%.sha2}" if ! sha256sum --quiet --check "${nc_nsp_checksum_file}"; then echo "ERROR: NSP file ${nc_nsp_file_basename}.nsp is corrupted" email_subject="ERROR: The N-central upgrade to N-central ${nc_nsp_file_basename} failed" email_error_message="The N-central upgrade to N-central ${nc_nsp_file_basename} from: $(rpm -q --qf '%{VERSION}' n-central-release) on: $(gawk '{print tolower($0)}' '/etc/hostname') failed downloading or un
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: CVE-2026-125958: N-able N-central Privilege Escalation via Unsigned Upgrade Packages
  - Published: 2026-11-30T14:00:00+00:00
  - Link: https://www.rapid7.com/blog/post/ve-cve-2026-125958-n-able-n-central-privilege-escalation-via-unsigned-upgrade-packages
  - Summary: Overview Earlier this year Rapid7 Intelligence conducted research into N-able N-central and developed an unauthenticated RCE exploitation chain that was disclosed to N-able in late August. The exploit chain consisted of three vulnerabilities that allowed a remote unauthenticated attacker to execute arbitrary code with root privileges on the underlying OS. N-able and Rapid7 disclosed the first two vulnerabilities in the chain, CVE-2026-86206 and CVE-2026-86207 , on September 8, 2026 in conjunction with the availability of vendor supplied updates to remediate the two issues. Today we are disclosing the third vulnerability in the chain, CVE-2026-125958 . CVE ID Description CWE CVSSv4 CVE-2026-125958 Unsigned NSP upgrade packages allow for arbitrary code execution as root CWE-494 7.5 (High) N-able has published an advisory for CVE-2026-125958, but has not confirmed if remediation is available or not. An unauthenticated attacker can chain CVE-2026-86206 and CVE-2026-86207 (Remediated via N-

### Cluster cbe04a33b0 — score 35

- Title: CVE-2026-99362: Critical Linux NFS Flaw Enables Unauthenticated Remote Root Access
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-11-30T20:24:32+00:00
- Link: https://orca.security/resources/research/cve-2026-99362-critical-linux-nfs-flaw-enables-unauthenticated-remote-root-access/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-99362, Linux kernel

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Kubernetes, Linux kernel
- cve_ids: CVE-2026-99362
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Linux kernel, Kubernetes
- cve_ids: CVE-2026-99362
- urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability, CVE-2026-99362 (CVSS 9.8), has been disclosed in the Linux kernel’s built-in NFS server (nfsd). It allows attackers to achieve full remote code execution and obtain a root shell over TCP port 2049. Because exploitation can lead to complete system compromise without any authentication, immediate patching is required. CVE-2026-99362 at a glance What […]
```

#### Full body

```
A critical vulnerability, CVE-2026-99362 (CVSS 9.8), has been disclosed in the Linux kernel’s built-in NFS server (nfsd). It allows attackers to achieve full remote code execution and obtain a root shell over TCP port 2049. Because exploitation can lead to complete system compromise without any authentication, immediate patching is required. CVE-2026-99362 at a glance CVE: CVE-2026-99362 Severity: Critical, CVSS 9.8 Affected component: Linux kernel nfsd module with NFSv4.1 or NFSv4.2 enabled Attack vector: Network, over TCP port 2049. No authentication, file handle, or NFS mount required Impact: Remote code execution and root access Introduced: Linux kernel 3.16 (2014) Fixed kernel versions: 5.10.275, 5.15.226, 6.1.193, 6.6.163, 6.12.117, 6.18.61, 7.3.2, 7.4-rc1 Exploitation status: No public exploit code and no confirmed in-the-wild exploitation at the time of writing; not listed in CISA KEV What is CVE-2026-99362? CVE-2026-99362 is a heap overflow in how nfsd handles replies to the NFSv4.1 SEQUENCE operation. The flaw sits in the allocation of cached reply slot buffers and leads to out-of-bounds memory writes. By negotiating the server’s cached reply size down to the minimum and sending a crafted COMPOUND tag, an attacker can trigger a write of approximately 61 bytes past the end of a zero-length heap object, corrupting kernel memory over the network. Because much of the overflowing data is attacker-controlled, this corruption can be weaponized for arbitrary code execution. No authentication, file handle, or NFS mount is required to exploit the issue. How the vulnerability was discovered The flaw was introduced in Linux kernel 3.16 in 2014 and remained undetected for 12 years. It was independently discovered by researchers at the French national cybersecurity agency (ANSSI) and by OpenSec Intelligence. OpenSec Intelligence demonstrated a full exploit chain: a 3.8 KB kernel heap leak to defeat KASLR, followed by a controlled free and reclamation with a forged NFS callback structure, yielding root on disconnect. Which Linux systems are affected by CVE-2026-99362? The vulnerability affects the Linux kernel nfsd module when NFSv4.1 or NFSv4.2 is enabled. These protocol versions are enabled by default on current distributions when the NFS server is running. The flaw is triggered regardless of the export list. A server that exports nothing but has nfsd threads running can still be attacked. NFSv3 and NFSv4.0 are not affected. Environments with the highest exposure Kubernetes and container networks where NFS is used for persistent volumes Build servers and CI environments using NFS-shared storage Enterprise file servers Any system with TCP port 2049 reachable from an untrusted network How to fix CVE-2026-99362 Upgrade to a fixed kernel version Upgrade to one of the following fixed kernel versions: 5.10.275 5.15.226 6.1.193 6.6.163 6.12.117 6.18.61 7.3.2 7.4-rc1 Mitigations if you can’t patch immediately Firewall TCP port 2049 so only trusted clients can reach it. Disable NFSv4.1 and NFSv4.2 by setting vers4.1=n and vers4.2=n in /etc/nfs.conf, then restart the NFS server. If NFS is not needed at all, stop and disable the nfs-server service to eliminate the attack surface entirely. Distribution patch status Distribution patch status varies. Some Debian lines have fixed packages available, while Ubuntu 24.04 LTS and 22.04 LTS fixes are in progress. Red Hat lists RHEL 6 through 10 as affected, with some RHEL 8 derivative fixes available. Check your distribution’s security tracker for the latest status. Is CVE-2026-99362 being exploited in the wild? At the time of writing, there is no public exploit code and no confirmed in-the-wild exploitation, and the vulnerability is not yet listed in the CISA Known Exploited Vulnerabilities catalog. Even so, its severity and ease of exploitation make it extremely high risk, especially in internet-facing deployments and cloud environments where NFS is commonly used for shared storage. What can attac
```

#### Corroborating sources (3)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: CVE-2026-99362: Critical Linux NFS Flaw Enables Unauthenticated Remote Root Access
  - Published: 2026-11-30T20:24:32+00:00
  - Link: https://orca.security/resources/research/cve-2026-99362-critical-linux-nfs-flaw-enables-unauthenticated-remote-root-access/
  - Summary: A critical vulnerability, CVE-2026-99362 (CVSS 9.8), has been disclosed in the Linux kernel’s built-in NFS server (nfsd). It allows attackers to achieve full remote code execution and obtain a root shell over TCP port 2049. Because exploitation can lead to complete system compromise without any authentication, immediate patching is required. CVE-2026-99362 at a glance What […]
- **SANS Internet Storm Center** (government_authoritative)
  - Title: When a "significant" cryptographic weakness is not a critical cyber security issue, (Tue, Dec 1st)
  - Published: 2026-12-02T19:03:55+00:00
  - Link: https://isc.sans.edu/diary/rss/33562
  - Summary: Over the past couple of months, we've seen quite a few examples of AI-assisted research yielding results, which had previously eluded human researchers â€“ whether in the form of identification of vulnerabilities in the Linux kernel[ 1 ], discovery of new exploitation vectors for vulnerabilities in PHP[ 2 ], or â€“ somewhat outside of the realm of cyber security, though not entirely unrelated to it â€“ the recent proof of the Riemann hypothesis[ 3 , 4 ] and the reported proof of the VP â‰ VNP conjecture[ 5 ].
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login
  - Published: 2026-12-01T07:38:25+00:00
  - Link: https://thehackernews.com/2026/12/usb2shell-linux-kernel-flaw-lets.html
  - Summary: A crafted USB device can make an unpatched Linux machine run an attacker's command as root, without anyone logging in, mounting a drive, or clicking anything, researchers at Drivesec showed yesterday. The flaw, dubbed "USB2Shell," is in the Linux kernel, which scans a USB storage device the moment it is plugged in, before anyone signs in. It was fixed in the kernel in September and published as

### Cluster 0c5546e4c5 — score 34

- Title: Actively Exploited TYPO3 CMS Vulnerability (CVE-2026-125160) Leaks Server Paths and Enables XSS
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-02T16:52:36+00:00
- Link: https://orca.security/resources/research/actively-exploited-typo3-cms-vulnerability-cve-2026-125160-leaks-server-paths-and-enables-xss/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125160

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft
- affected_industries: government
- cve_ids: CVE-2026-125160
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: credential_theft, active_exploitation
- affected_industries: government
- cve_ids: CVE-2026-125160
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A medium-severity vulnerability (CVE-2026-125160, CVSS 6.3) was disclosed affecting TYPO3 CMS, allowing attackers to extract internal server storage paths and achieve cross-site scripting (XSS) via crafted file uploads. Due to confirmed active exploitation and CISA’s addition of this CVE to the Known Exploited Vulnerabilities (KEV) catalog, immediate patching is required. CVE-2026-125160 at a glance What […]
```

#### Full body

```
A medium-severity vulnerability (CVE-2026-125160, CVSS 6.3) was disclosed affecting TYPO3 CMS, allowing attackers to extract internal server storage paths and achieve cross-site scripting (XSS) via crafted file uploads. Due to confirmed active exploitation and CISA’s addition of this CVE to the Known Exploited Vulnerabilities (KEV) catalog, immediate patching is required. CVE-2026-125160 at a glance Affected product: TYPO3 CMS Form Framework (FileUpload and ImageUpload form elements) Severity: Medium, CVSS 6.3 Authentication required: None Impact: Server storage path disclosure, which can escalate to cross-site scripting (XSS) Exploitation status: Actively exploited in the wild CISA KEV: Added November 30, 2026, with a federal remediation deadline of December 14, 2026 Fix: Upgrade to 10.4.63 ELTS, 11.5.57 ELTS, 12.4.52 ELTS, 13.4.40 LTS, or 14.3.12 LTS What is CVE-2026-125160? The issue originates from TYPO3’s Form Framework, specifically the FileUpload and ImageUpload form elements, where a failed upload triggers an error message containing the full server-side storage path. This path includes the supposedly unguessable per-session upload subfolder and the server’s temporary upload directory. How do attackers exploit the TYPO3 upload path leak? By uploading a file with a name that exceeds the filesystem’s length limit, attackers can force the error condition, recover the storage path, and calculate the public URL of files they upload. If the form accepts browser-executable file types such as HTML and the upload folder lacks a restrictive Content-Security-Policy, the attacker can achieve cross-site scripting. No authentication is required to exploit this issue. Which TYPO3 CMS versions are affected? The following TYPO3 CMS versions are affected: TYPO3 10.0.0 through 10.4.62 TYPO3 11.0.0 through 11.5.56 TYPO3 12.0.0 through 12.4.51 TYPO3 13.0.0 through 13.4.39 TYPO3 14.0.0 through 14.3.11 Which TYPO3 deployments are most at risk? These versions are widely deployed as the content management system for enterprise and organizational websites, including cloud-hosted deployments. Sites running nginx, IIS, or custom Apache configurations that do not enforce TYPO3’s recommended Content-Security-Policy on upload folders are at heightened risk for the XSS escalation path. Apache deployments using the default fileadmin/.htaccess are protected against the XSS component but still leak the storage path. Why is CVE-2026-125160 high risk despite a medium CVSS score? At the time of writing, the vulnerability is confirmed to be actively exploited in the wild, and CISA added CVE-2026-125160 to the KEV catalog on November 30, 2026, with a federal remediation deadline of December 14, 2026. Active exploitation combined with the low barrier to entry (no authentication required) makes this vulnerability high risk, especially for internet-facing TYPO3 deployments. Successful exploitation could allow attackers to map internal server directory structures, access uploaded files that should remain private, and execute cross-site scripting attacks against site visitors, leading to session hijacking, credential theft, or further compromise of the hosting environment. How to patch and mitigate CVE-2026-125160 Users should upgrade to the following patched versions: 10.4.63 ELTS 11.5.57 ELTS 12.4.52 ELTS 13.4.40 LTS 14.3.12 LTS No database upgrade is required for these maintenance releases. In addition to patching, administrators should: Enforce a restrictive Content-Security-Policy on all upload target directories. Review form configurations to disallow executable file extensions (such as .html) in FileUpload and ImageUpload elements where not strictly needed. Treat internet-facing vulnerable hosts as potentially probed or compromised. Review web access logs for signs of exploitation. How Orca helps you find and prioritize vulnerable TYPO3 assets Using agentless scanning , Orca enables customers to quickly identify assets running vulnerable TYPO3 CMS versions
```

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Actively Exploited TYPO3 CMS Vulnerability (CVE-2026-125160) Leaks Server Paths and Enables XSS
  - Published: 2026-12-02T16:52:36+00:00
  - Link: https://orca.security/resources/research/actively-exploited-typo3-cms-vulnerability-cve-2026-125160-leaks-server-paths-and-enables-xss/
  - Summary: A medium-severity vulnerability (CVE-2026-125160, CVSS 6.3) was disclosed affecting TYPO3 CMS, allowing attackers to extract internal server storage paths and achieve cross-site scripting (XSS) via crafted file uploads. Due to confirmed active exploitation and CISA’s addition of this CVE to the Known Exploited Vulnerabilities (KEV) catalog, immediate patching is required. CVE-2026-125160 at a glance What […]

### Cluster b6edd3d746 — score 29

- Title: Django4Shell (CVE-2026-124827): Critical GeoDjango RasterField Flaw Enables Remote Code Execution
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-02T18:07:26+00:00
- Link: https://orca.security/resources/research/django4shell-cve-2026-124827-critical-geodjango-rasterfield-flaw-enables-remote-code-execution/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-124827

#### Cluster taxonomy (union across members)
- threat_categories: data_breach
- cve_ids: CVE-2026-124827, CVE-2026-15307, CVE-2026-87890
- urgency_signals: critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach
- cve_ids: CVE-2026-124827, CVE-2026-87890, CVE-2026-15307
- urgency_signals: critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability (CVE-2026-124827, CVSS 9.0) was disclosed affecting Django’s GeoDjango module, allowing attackers to write arbitrary files to the server and potentially achieve remote code execution via crafted raster data assigned to RasterField. Due to the potential for full server compromise, immediate patching is strongly recommended. Django4Shell at a glance What is the Django4Shell […]
```

#### Full body

```
A critical vulnerability (CVE-2026-124827, CVSS 9.0) was disclosed affecting Django’s GeoDjango module, allowing attackers to write arbitrary files to the server and potentially achieve remote code execution via crafted raster data assigned to RasterField. Due to the potential for full server compromise, immediate patching is strongly recommended. Django4Shell at a glance CVE: CVE-2026-124827 (“Django4Shell”) Severity: Critical, CVSS 9.0 Affected component: GeoDjango contrib module, RasterField (PostGIS backend) Vulnerable versions: Django main, 6.1.x before 6.1.4, 6.0.x before 6.0.11, 5.2.x before 5.2.20 Fixed versions: Django 6.1.4, 6.0.11, 5.2.20 Impact: Arbitrary file write, potential remote code execution Authentication required: Staff-level Proof of concept: Publicly available through the researcher’s disclosure Released: December 2, 2026 Django security release What is the Django4Shell vulnerability? The issue originates from Django’s GeoDjango RasterField component, where insufficient validation of user-controlled raster data leads to arbitrary file writes on the server. By assigning crafted JSON raster input with a user-controlled “name” parameter and a non-default GDAL driver, attackers can write files to any writable path on the system, potentially achieving remote code execution through multiple vectors. Staff-level authentication is required to exploit this issue. At the time of writing, proof-of-concept details are publicly available through the researcher’s disclosure, and the vulnerability has been dubbed “Django4Shell” due to its severity and similarity to past shell-class vulnerabilities. Why this is the third fix for the same attack surface Notably, CVE-2026-124827 is an incomplete fix for CVE-2026-87890 (patched October 2026), which was itself an incomplete fix for CVE-2026-15307 (patched August 2026). The protections from earlier patches do not extend to the RasterField assignment path, making this a persistent and recurring attack surface that the Django team has now addressed more thoroughly. Which Django versions are affected? The following components are affected: Django’s GeoDjango contrib module with RasterField (PostGIS backend), across: Django main Django 6.1.x before 6.1.4 Django 6.0.x before 6.0.11 Django 5.2.x before 5.2.20 These components are used by any Django application that leverages geographic data capabilities, particularly when RasterField is exposed via the Django admin, ModelForms, or writable model serializers. The flaw is reachable in common configurations because RasterField falls back to the CharField form field, and GDAL with the EHdr driver is near-universal in GeoDjango deployments. How can attackers exploit CVE-2026-124827? Exploitation scenarios are severe and varied. The attacker controls the target path, file content, and filename through the crafted JSON raster body, and exploitation does not require database interaction or a call to model.save(). Attackers can: Drop a sitecustomize.py file into the working directory, which executes at interpreter startup on the next reload or fork Write .pth files into site-packages Overwrite application source code Deploy web shells to static directories Corrupt configuration files What is the impact of a successful Django4Shell attack? Successful exploitation could allow attackers to execute arbitrary code on the server, overwrite critical application files, and potentially pivot to deeper infrastructure compromise, leading to service disruption or data exposure. The severity and ease of exploitation makes this vulnerability high risk, especially in internet-facing Django deployments. How to patch and mitigate CVE-2026-124827 Users should upgrade immediately to Django 6.1.4, 6.0.11, or 5.2.20 depending on their release branch. The fix changes RasterField behavior in two ways: RasterField now defaults editable to False, excluding it from ModelForms unless explicitly included. Assigning a dict or JSON string with a non-default GDAL driver
```

#### Corroborating sources (2)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Django4Shell (CVE-2026-124827): Critical GeoDjango RasterField Flaw Enables Remote Code Execution
  - Published: 2026-12-02T18:07:26+00:00
  - Link: https://orca.security/resources/research/django4shell-cve-2026-124827-critical-geodjango-rasterfield-flaw-enables-remote-code-execution/
  - Summary: A critical vulnerability (CVE-2026-124827, CVSS 9.0) was disclosed affecting Django’s GeoDjango module, allowing attackers to write arbitrary files to the server and potentially achieve remote code execution via crafted raster data assigned to RasterField. Due to the potential for full server compromise, immediate patching is strongly recommended. Django4Shell at a glance What is the Django4Shell […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New Django4Shell Vulnerability Enables Django RCE via GeoDjango Form Validation
  - Published: 2026-12-02T13:30:23+00:00
  - Link: https://thehackernews.com/2026/12/new-django4shell-vulnerability-enables.html
  - Summary: The maintainers of Django have released versions 6.1.4, 6.0.11, and 5.2.20 to address seven security vulnerabilities, including a critical security flaw that could potentially enable remote code execution. The vulnerability, tracked as CVE-2026-124827 (CVSS score: 9.0), has been codenamed Django4shell by Mohamed K. Fathy, head of cybersecurity at Robusta Technology Group. It's an incomplete fix

### Cluster 2cfadd86f5 — score 20

- Title: Private vulnerability reporting is reshaping open source security on GitHub
- Source: GitHub Security Lab (offensive_vulnerability_research)
- Published: 2026-11-30T16:00:00+00:00
- Link: https://blog.github.com/security/vulnerability-research/private-vulnerability-reporting-is-reshaping-open-source-security-on-github/
- Fetch status: ok
- Member count: 7
- Corroborating source count: 3
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- affected_products: Anthropic/Claude, GitHub, OpenAI/ChatGPT
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_offensive_research, tier_3_analysis, tier_4_news

#### Primary article taxonomy
- affected_products: GitHub
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Summary

```
More repositories are opening a private channel for vulnerability reports—and researchers are using it at record scale. Here’s what the data tells us about adoption, response times, advisory metadata, and the work ahead. The post Private vulnerability reporting is reshaping open source security on GitHub appeared first on The GitHub Blog .
```

#### Full body

```
Private vulnerability reporting is reshaping open source security on GitHub More repositories are opening a private channel for vulnerability reportsâand researchers are using it at record scale. Hereâs what the data tells us about adoption, response times, advisory metadata, and the work ahead. Key findings This year, security researchers submitted over 85,000 private vulnerability reports on GitHub, more than eight times the total for all of 2025. Maintainers completed more triage decisions than in any previous full year, but report volume grew even faster, increasing the number and share of reports waiting for triage. Private vulnerability reporting (PVR) supports this coordination, giving security researchers and maintainers a private place to disclose, discuss, and fix vulnerabilities in public repositories. GitHub introduced the feature in public beta in 2022 and made it generally available in 2023 . Since then, PVR adoption has accelerated. More repositories have opened private reporting channels; more researchers are using them; and maintainers are accepting, closing, and remediating more reports. This growth is good for open source security. It also presents an operational challenge: helping maintainers evaluate a rapidly growing volume of reports without allowing important vulnerabilities to go unnoticed. This post examines aggregate PVR trends from the featureâs launch through August 2026, including adoption, report volume, triage, response times, remediation activity, credits, and advisory metadata. It does not analyze private report text or identify individual reporters. Key findings PVR adoption continues to accelerate. As of September 3, 2026, more than 1.90 million currently eligible public repositories have PVR enabled. From January through August 2026, 680,651 repositories enabled PVRâ40.2% more than in all of 2025. Report volume reached a new scale. Researchers submitted 85,520 reports from January through August 2026, 8.4 times the full-year 2025 total. Maintainers scaled throughput, although triage share declined. Triage decisions (i.e, accepted and closed decisions) covered 59.9% of January through August 2026 intake, compared with an average of 73.4% across 2024 and 2025. The backlog grew in both size and share. Reports waiting for triage rose from 6,256 (28.5%) at the end of 2025 to 40,440 (37.6%) at the end of August 2026. Published advisories remain highly structured. Every published advisory originating from a PVR report submitted from January through August 2026 includes severity and affected-version metadata, and 78.1% include a Common Vulnerability Scoring System (CVSS) assessmentâa 15.1 percentage point difference with other advisories. Read the full report > PVR adoption is accelerating By the end of August 2026, 1,891,639 eligible public repositories active in the last six months across 308,834 owners had enabled PVR. That is 0.9% of the 200+ million eligible public repositories. The percentage is small because the eligible population includes the very long tail of public repositories. Adoption accelerated in 2025 and again from January through August 2026: Period Â Newly enabled repositories Â Owners enabling PVR for the first time Â October-December 2022Â 9,655Â 6,576Â 2023Â 369,410Â 57,201Â 2024Â 354,163Â 53,360Â 2025Â 485,436Â 70,348Â January through August 2026Â 680,651Â 121,349Â Annual PVR enablement among currently eligible public repositories and the first enablement by each repository owner. The 2026 values are projected based on January through August 2026 numbers. August 2026 alone added 95,391 eligible repositories and 24,568 owners enabling PVR for the first time. Enablement rises with repository star count. More than one in three repositories with at least 10,000 stars have enabled PVR. Current stars Â Eligible repositories Â PVR enabled Â Enablement rate Â 0-9Â 209,033,688Â 1,685,251Â 0.8%Â 10-99Â 1,515,059Â 130,299Â 8.6%Â 100-999Â 402,991Â 52,315Â 13.0%Â 1,000-9,999Â 9
```

#### Corroborating sources (3)

- **GitHub Security Lab** (offensive_vulnerability_research)
  - Title: Private vulnerability reporting is reshaping open source security on GitHub
  - Published: 2026-11-30T16:00:00+00:00
  - Link: https://blog.github.com/security/vulnerability-research/private-vulnerability-reporting-is-reshaping-open-source-security-on-github/
  - Summary: More repositories are opening a private channel for vulnerability reports—and researchers are using it at record scale. Here’s what the data tells us about adoption, response times, advisory metadata, and the work ahead. The post Private vulnerability reporting is reshaping open source security on GitHub appeared first on The GitHub Blog .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Flood Hugging Face and GitHub With 5,000+ Fake Game Cheat Malware Lures
  - Published: 2026-12-01T12:36:27+00:00
  - Link: https://thehackernews.com/2026/12/hackers-flood-hugging-face-and-github.html
  - Summary: Attackers have flooded Hugging Face and GitHub with thousands of fake game-cheat pages that steer users toward malware, and the one payload recovered so far is a Windows program built to steal browser passwords, cookies, and gaming sessions. Software supply chain security company JFrog said today it identified 3,501 Hugging Face Spaces, the AI platform's hosted app pages, linked to 1,559
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: Hackers breach Erlang and Elixir package manager
  - Published: 2026-11-26T23:45:35+00:00
  - Link: https://risky.biz/RBNEWS639/
  - Summary: Erlang and Elixir’s package manager gets hacked, FinCEN investigates a security breach, 1Password got owned through an employee’s GitHub account, and Russia will try to build a GitHub clone. Again.

### Cluster 510f5214b1 — score 19

- Title: Unpatched Cacti Zero-Day Enables RCE in Just Four HTTP Requests via Guest Access
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-11-27T05:48:20+00:00
- Link: https://thehackernews.com/2026/11/unpatched-cacti-zero-day-enables-rce-in.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, zero_day
- urgency_signals: no_patch_yet, poc_available, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng, zero_day
- urgency_signals: zero_day, preauth_unauth, no_patch_yet, poc_available
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Details have emerged about a new zero-day vulnerability in Cacti, an open-source network monitoring tool, that could be exploited to achieve remote code execution. The proof-of-concept (PoC) exploit, which has yet to be assigned a CVE identifier, has been tracked as 4HTTP2SHELL and 4HTTP2ROOT. "I found a path from a fresh, unauthenticated HTTP session to command execution as the Cacti server
```

#### Full body

```
Unpatched Cacti Zero-Day Enables RCE in Just Four HTTP Requests via Guest Access  Ravie Lakshmanan  Nov 27, 2026 Zero-Day / Vulnerability Details have emerged about a new zero-day vulnerability in Cacti , an open-source network monitoring tool, that could be exploited to achieve remote code execution. The proof-of-concept (PoC) exploit, which has yet to be assigned a CVE identifier, has been tracked as 4HTTP2SHELL and 4HTTP2ROOT . "I found a path from a fresh, unauthenticated HTTP session to command execution as the Cacti server user in four requests," a security researcher who goes by the online alias "ek0ms savi0r" said . "No login. No valid API key. No phishing. Just four HTTP requests against the default guest surface." The shortcoming affects Cacti Core 1.2.31, the latest version , when the guest account is enabled. It's worth noting that the guest account is disabled by default starting with Cacti version 0.8.7. At a high level, the vulnerability allows an attacker to abuse the guest access to write an unvalidated value (i.e., non-numeric text) into a setting called "preview_graphs_per_page" via "auth_profile.php?action=update_data." The configuration parameter controls how many graphs are displayed per page when viewing graphs in Preview Mode. The crafted value takes the form of arbitrary SQL strings that can be turned into a second-order SQL injection by taking advantage of the fact that Cacti does not validate that the user-provided input is actually an integer value. This, in turn, opens the door for arbitrary SQL query execution when the graph preview page ("graph_view.php") is loaded with default filters. The SQL query demonstrated by "ek0ms savi0r" is an UPDATE statement to modify a record in Cacti's poller table . In the final stage of the attack, the realtime poller endpoint ("graph_realtime.php") is invoked from the same guest session, which causes the modified row from the poller table to be read and passed as input to PHP's popen() function without any allowlist or sanitization checks. The researcher has pointed out four failures that ultimately make it possible to achieve unauthenticated remote code execution - The guest can write a numeric setting as an arbitrary string The stored default bypasses request validation Cacti's PHP PDO database driver accepts stacked statements through the SQL LIMIT clause The poller executes a database-stored command string Successful exploitation of the flaw can allow an attacker to compromise the Cacti server and provide a pivot point to the target network as it exposes sensitive data, or even suppress alerts by modifying the poller table. "Because Cacti often stores credentials and connection details for routers, switches, servers, and other devices across a network, an attacker who reaches this level of command execution can gain a foothold reaching far beyond the monitoring server itself," watchTowr said in an advisory. In the absence of a fix, users are advised to disable the guest account and restrict access to the Cacti web interface to mitigate potential risks. It's also essential to review poller configuration entries for unexpected command values and apply the fixes as soon as they become available. Fixes for 4HTTP2ROOT Released The maintainers of Cacti have released patches to address the Cacti 1.2.31 Vulnerability known as 4HTTP2ROOT. An official fix is expected to be included in the upcoming Cacti 1.2.32 release. In the interim, users are advised to pull down the below commit to have their systems patched - 1.2.31 maintenance branch (Pull request #9013 ): https://github.com/Cacti/cacti/commit/8910e2aa42bf30d313bdce91c562cb377f3442eb (Direct patch: https://github.com/Cacti/cacti/commit/8910e2aa42bf30d313bdce91c562cb377f3442eb.patch ) 1.2.x branch (PR #9014 ): https://github.com/Cacti/cacti/commit/49fd19b5eb81c550225a6a3475c6f10384be37dc develop / 1.3.0 branch (PR #9015 ): https://github.com/Cacti/cacti/commit/e23470d817222387f3441139e014ad21135b171e "The Cacti G
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Unpatched Cacti Zero-Day Enables RCE in Just Four HTTP Requests via Guest Access
  - Published: 2026-11-27T05:48:20+00:00
  - Link: https://thehackernews.com/2026/11/unpatched-cacti-zero-day-enables-rce-in.html
  - Summary: Details have emerged about a new zero-day vulnerability in Cacti, an open-source network monitoring tool, that could be exploited to achieve remote code execution. The proof-of-concept (PoC) exploit, which has yet to be assigned a CVE identifier, has been tracked as 4HTTP2SHELL and 4HTTP2ROOT. "I found a path from a fresh, unauthenticated HTTP session to command execution as the Cacti server

### Cluster 6e45a61342 — score 17

- Title: Critical vBulletin Flaw Gets Public Exploit for Unauthenticated Remote Code Execution
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-03T09:33:45+00:00
- Link: https://thehackernews.com/2026/12/critical-vbulletin-flaw-gets-public.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-137330

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-137328, CVE-2026-137329, CVE-2026-137330
- urgency_signals: no_patch_yet, poc_available, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- cve_ids: CVE-2026-137330, CVE-2026-137328, CVE-2026-137329
- urgency_signals: preauth_unauth, no_patch_yet, poc_available
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A proof-of-concept exploit is now public for a critical flaw in vBulletin that allows anyone without an account to run operating system commands on a self-hosted forum server. The flaw, tracked as CVE-2026-137330 and named vBulletin2Shell, was fixed in a November 19 update, and security researcher Duarte Santos published his full analysis on Tuesday. No confirmed attacks using the flaw have
```

#### Full body

```
Critical vBulletin Flaw Gets Public Exploit for Unauthenticated Remote Code Execution  Swati Khandelwal  Dec 03, 2026 Vulnerability / Web Security A proof-of-concept exploit is now public for a critical flaw in vBulletin that allows anyone without an account to run operating system commands on a self-hosted forum server. The flaw, tracked as CVE-2026-137330 and named vBulletin2Shell , was fixed in a November 19 update, and security researcher Duarte Santos published his full analysis on Tuesday. No confirmed attacks using the flaw have been reported. The fix shipped as Patch Level 1 updates for the three supported branches. Install the build that matches the branch you run. Affected Fixed in Versions before 6.2.2 Patch Level 1 6.2.2 Patch Level 1 6.2.3 before its Patch Level 1 6.2.3 Patch Level 1 6.2.4 before its Patch Level 1 6.2.4 Patch Level 1 vBulletin, the company that makes the software, told administrators on older releases to upgrade to 6.2.4 Patch Level 1. The records list every version before 6.2.2 Patch Level 1, along with the unpatched 6.2.3 and 6.2.4 branches, as affected, but do not state the oldest version actually tested. A higher version number on an unpatched branch is not proof of safety. Administrators who cannot patch at once have no official workaround. The vendor's notice offers none, and the researcher suggests a temporary WAF rule to block the attack, which has not been independently tested. The hosted service, vBulletin Cloud , is patched automatically and needs no action. The proof-of-concept has been public since Tuesday, when the researcher posted it. VulnCheck , the body that assigned the identifier, rates the flaw 9.8 of 10 under CVSS version 3.1 and 9.3 under the newer version 4.0, both critical. It published the record yesterday. The U.S. National Vulnerability Database shows VulnCheck's scores rather than its own. The flaw is not in the Known Exploited Vulnerabilities catalog kept by the U.S. Cybersecurity and Infrastructure Security Agency (CISA) as of today, and The Hacker News found no confirmed attacks using it. The flaw is a PHP object injection bug in the way vBulletin processes BBCode attachment settings, a weakness in which untrusted input reaches the code that rebuilds saved objects and can be turned into system commands. According to the researcher, a single request from an unauthenticated visitor is sufficient, and the command runs as the web server user, who can read the forum's configuration file and access its database. The researcher has not shown attacks against live sites, and the interactive demo on his site is simulated. His technical analysis and the VulnCheck advisory set out the flaw in full. vBulletin's November 19 notice described the release as fixing problems in the search and private-messaging APIs that could expose user information, and did not mention code execution. The CVE records also tie the same security patch to this flaw. This is not the first public exploit for an already patched vBulletin flaw. In July, researchers released one for a separate vBulletin flaw , and The Hacker News partially reproduced it. No attacks were reported at the time. The same update fixed two flaws that expose private data without a login. CVE-2026-137328 could allow anyone to read private messages, including their contents, recipients, and attachment details. CVE-2026-137329 could allow anyone to read other users' saved searches and any private messages those searches matched, though it requires some user action. Neither privacy flaw depends on the code-execution flaw, and no one has shown the three used together. Santos says he reported six more issues to the vendor and is holding four back until they are fixed. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Application Security , PHP , remote code execution , Vulnerability , Web Security ⚡ Top Stories T
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical vBulletin Flaw Gets Public Exploit for Unauthenticated Remote Code Execution
  - Published: 2026-12-03T09:33:45+00:00
  - Link: https://thehackernews.com/2026/12/critical-vbulletin-flaw-gets-public.html
  - Summary: A proof-of-concept exploit is now public for a critical flaw in vBulletin that allows anyone without an account to run operating system commands on a self-hosted forum server. The flaw, tracked as CVE-2026-137330 and named vBulletin2Shell, was fixed in a November 19 update, and security researcher Duarte Santos published his full analysis on Tuesday. No confirmed attacks using the flaw have

### Cluster 7a024422f6 — score 16

- Title: The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting
- Source: Unit 42 (threat_research_primary)
- Published: 2026-11-30T22:00:04+00:00
- Link: https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage
- affected_industries: critical_infrastructure, government, manufacturing_industrial
- affected_products: Palo Alto Networks
- content_type: threat_research
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: apt_espionage
- affected_industries: government, critical_infrastructure, manufacturing_industrial
- affected_products: Palo Alto Networks
- content_type: threat_research
- confidence_tier: tier_1_primary_research

#### Summary

```
We identified and analyzed a campaign by a threat actor group targeting internet-exposed industrial control systems (ICS). The post The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Threat Research Nation-State Cyberattacks Nation-State Cyberattacks The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting 12 min read Related Products Advanced DNS Security Advanced URL Filtering Cloud-Delivered Security Services Idira IoT Security Unit 42 Deep and Dark Web Service Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Unit 42 Published: November 30, 2026 Categories: Nation-State Cyberattacks Threat Research Tags: CyberAv3ngers MFA Node Operational Technology RDP Share Executive Summary We identified and analyzed a sustained campaign by a group we have identified as TGR-STA-1128 (aka CyberAv3ngers, Storm-0784). This group targeted internet-exposed industrial control systems (ICS) for water, wastewater and energy organizations in the U.S. and the UK. Our research, conducted as part of our OT Threat Research Lab in partnership with Siemens ProductCERT , shows the group’s evolution from highly visible human-machine interface (HMI) defacement to manipulation of safety controls. Actors rely on programmable logic controllers (PLCs) and other endpoints being internet-facing. When these devices are internet-facing, it enables unintended actors to manipulate control logic, alarms and other operational functions. We provide new visibility into the actor’s infrastructure and their capability evolution over the course of 18 months, including pre-positioned infrastructure and expansion across multiple industrial technologies. Given the targeting of critical infrastructure and the actor’s geopolitical associations , this evolution raises concerns about potential cyber-physical impacts. Organizations can mitigate this risk by: Adopting a defense-in-depth strategy , which includes eliminating direct internet exposure of operational technology (OT) assets Securing remote access with multi-factor authentication (MFA) Implementing vendor-recommended security controls and configurations, including Common Industrial Protocol (CIP) security where supported, to help protect industrial communications and restrict unauthorized access Monitoring for the infrastructure and indicators detailed in this research Enforcing zero trust microsegmentation using device ID Deploying network-layer virtual patching for legacy PLCs and human-machine interfaces (HMIs) Palo Alto Networks customers can enhance their defenses for the threats discussed above through the following products and services: Advanced URL Filtering and Advanced DNS Security Idira Privileged Access Management (PAM) Idira Identity and Access Management (IAM) Device Security Organizations can access tailored adversary intelligence, direct analyst consultations, and specialized exposure tracking through Unit 42 Threat Intel Services and its Deep and Dark Web Service . If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics Industrial Control System (ICS) , SCADA Technical Analysis We observed an OT intrusion campaign by TGR-STA-1128 targeting internet-exposed ( T0883 ) ICS in critical infrastructure in the U.S. water and wastewater systems and the UK energy sector. This campaign involved hands-on-keyboard interference with the control and safety logic that governs physical processes. The attack pattern is notable because it relied only on PLCs being internet-facing. The actor identified internet-exposed PLCs . Threat actors often misuse, take advantage of or subvert internet-facing products for malicious purposes. This does not imply that the legitimate product is flawed. The attacker then leverages the network misconfiguration that left the PLCs open to the internet to complete their actions on objectives. Once connected, the actor could: Extract device project files Modify and delete the project logic, including add-on instructions (AOIs) Manipulate the values presented on HMI as well as supervisory control and data acquisition (SCADA) displays Unl
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting
  - Published: 2026-11-30T22:00:04+00:00
  - Link: https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/
  - Summary: We identified and analyzed a campaign by a threat actor group targeting internet-exposed industrial control systems (ICS). The post The Evolution of CyberAv3ngers Water and Wastewater Systems Targeting appeared first on Unit 42 .

### Cluster c39db0246e — score 16

- Title: Untrusted Email to Browser Authority: Calendar Forgery and Stored XSS in Zimbra (Part 2)
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-02T10:18:44+00:00
- Link: https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-137843, CVE-2026-50054

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-137843, CVE-2026-50054, CVE-2026-93627, CVE-2026-93628, CVE-2026-93629
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-50054, CVE-2026-137843, CVE-2026-93627, CVE-2026-93628, CVE-2026-93629
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Overview Rapid7 reported more than 80 vulnerabilities during its assessment of Zimbra Collaboration Suite (ZCS). We are publishing the research as a four-part blog series because the findings have different patch and disclosure timelines. Part 1 , published in October, examined account compromise, email impersonation and unauthorized mailbox access. This second blog post covers nine vulnerabilities: three involving calendar forgery, four stored cross-site scripting (XSS) flaws and two affecting mailbox delegation. An attacker does not need a Zimbra account to alter another user's calendar or deliver stored XSS to the Classic and Modern web clients. The calendar manipulations happen during email delivery, before the recipient reads the message, while the XSS payloads execute when the recipient selects a message or uses its calendar or sharing controls. The delegation flaws, CVE-2026-50054 and CVE-2026-137843 , can then preserve access to that mailbox after the session ends or its owner
```

#### Full body

```
Vulnerability Disclosure Untrusted Email to Browser Authority: Calendar Forgery and Stored XSS in Zimbra (Part 2) Jonah Burgess Dec 2, 2026 | Last updated on Dec 2, 2026 | 30 min read Untrusted Email to Browser Authority: Calendar Forgery and Stored XSS in Zimbra (Part 2) Table of contents Untrusted Email to Browser Authority: Calendar Forgery and Stored XSS in Zimbra (Part 2) Table of contents Overview Rapid7 reported more than 80 vulnerabilities during its assessment of Zimbra Collaboration Suite (ZCS). We are publishing the research as a four-part blog series because the findings have different patch and disclosure timelines. Part 1 , published in October, examined account compromise, email impersonation and unauthorized mailbox access. This second blog post covers nine vulnerabilities: three involving calendar forgery, four stored cross-site scripting (XSS) flaws and two affecting mailbox delegation. An attacker does not need a Zimbra account to alter another user's calendar or deliver stored XSS to the Classic and Modern web clients. The calendar manipulations happen during email delivery, before the recipient reads the message, while the XSS payloads execute when the recipient selects a message or uses its calendar or sharing controls. The delegation flaws, CVE-2026-50054 and CVE-2026-137843 , can then preserve access to that mailbox after the session ends or its owner changes their password. Several of these findings were demonstrated in our September BruCON presentation, Signed, Sealed, Compromised: Weaponizing Enterprise Mail Infrastructure . Parts 3 and 4 will cover code execution through Zimbra's document services and local privilege escalation to root. The live technical tracker contains the full technical analyses and PoCs, with new entries and updates as further findings and fixes become public. CVE Finding CVSS Fixed release CVE-2026-93627 Meeting cancellation and modification 5.3 Medium No public fix listed CVE-2026-93628 RSVP status forgery 5.3 Medium No public fix listed CVE-2026-93629 Phantom meeting injection 5.3 Medium No public fix listed CVE-2026-93647 COUNTER address stored XSS 9.3 Critical ZCS 10.1.21 CVE-2026-93648 Organizer Scheduler stored XSS 9.3 Critical No public fix listed CVE-2026-93641 Classic forged-share stored XSS 9.3 Critical ZCS 10.1.21 CVE-2026-93642 Modern forged-share stored XSS 9.3 Critical ZCS 10.1.21 CVE-2026-50054 Persistent mailbox delegation through GrantRights 8.1 High ZCS 10.1.20 CVE-2026-137843 Legacy GrantPermission bypass 8.1 High No public fix listed Product description Zimbra Collaboration Suite is a self-hosted platform for email, calendars, contacts, tasks and file sharing. Its commercial server is sold as Network Edition, with Standard and Professional user licences. ZCS provides two webmail clients, Classic and Modern. They share the same mailbox server but have different browser code for displaying messages and handling calendar and sharing actions. Zimbra exchanges meeting information using iCalendar , the standard calendar data format commonly seen in .ics files. Scheduling messages can invite attendees, carry their responses, propose changes or cancel meetings. In email, that data is carried in text/calendar MIME parts, which Zimbra processes during delivery. Folder and file-sharing invitations also arrive by email, using Zimbra-specific data that the web clients turn into a prompt to accept the share. Testing setup The iCalendar findings and the original GrantRightsRequest path were assessed on ZCS 10.1.16 Network Edition on Ubuntu 22.04. The four browser XSS findings and the incomplete delegation fix were assessed on ZCS 10.1.20, with CVE-2026-93648 additionally confirmed on ZCS 10.1.21. The live technical tracker contains the full affected-version details and patch diffs. Impact The iCalendar findings let an unauthenticated sender cancel or modify an existing meeting, falsify an attendee's response, or create an event and reminder under someone else's name. Thes
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Untrusted Email to Browser Authority: Calendar Forgery and Stored XSS in Zimbra (Part 2)
  - Published: 2026-12-02T10:18:44+00:00
  - Link: https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2
  - Summary: Overview Rapid7 reported more than 80 vulnerabilities during its assessment of Zimbra Collaboration Suite (ZCS). We are publishing the research as a four-part blog series because the findings have different patch and disclosure timelines. Part 1 , published in October, examined account compromise, email impersonation and unauthorized mailbox access. This second blog post covers nine vulnerabilities: three involving calendar forgery, four stored cross-site scripting (XSS) flaws and two affecting mailbox delegation. An attacker does not need a Zimbra account to alter another user's calendar or deliver stored XSS to the Classic and Modern web clients. The calendar manipulations happen during email delivery, before the recipient reads the message, while the XSS payloads execute when the recipient selects a message or uses its calendar or sharing controls. The delegation flaws, CVE-2026-50054 and CVE-2026-137843 , can then preserve access to that mailbox after the session ends or its owner

### Cluster b7ff9fd761 — score 13

- Title: Weathering the Zero-Day Storm with Orca’s Risk Radar
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-01T18:18:48+00:00
- Link: https://orca.security/resources/blog/weathering-the-zero-day-storm-with-orcas-risk-radar/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- cve_ids: CVE-2026-114938, CVE-2026-115560, CVE-2026-123007, CVE-2026-123633, CVE-2026-132825
- urgency_signals: actively_exploited, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- cve_ids: CVE-2026-114938, CVE-2026-123633, CVE-2026-123007, CVE-2026-132825, CVE-2026-115560
- urgency_signals: actively_exploited, zero_day, preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Is a zero-day storm brewing? For most of the last decade, security teams measured the time between “drop everything” vulnerabilities in years. They tended to arrive in small clusters and then disappear. Heartbleed and Shellshock hit in 2014, and then the industry went more than seven years before Log4Shell arrived in December 2021, with Spring4Shell […]
```

#### Full body

```
Is the Vulnerability Apocalypse here? For most of the last decade, security teams measured the time between “drop everything” vulnerabilities in years. They tended to arrive in small clusters and then disappear. Heartbleed and Shellshock hit in 2014, and then the industry went more than seven years before Log4Shell arrived in December 2021, with Spring4Shell close behind. Each one kicked off a war room, a long weekend of patching, and a postmortem. Then things went quiet for a while, and teams got time to recover. The last few weeks however, have brought a run of breaking, high-impact zero-day vulnerabilities. In a span of just three days in November 2026, four separate critical vulnerabilities were disclosed in some of the most widely deployed software on the planet, and the Orca Research Pod published rapid response guidance to help teams check their exposure to each one. On November 17, Java4Shell (CVE-2026-114938) surfaced in the OpenJDK Base64 decoder, with details leaking before a patch was available. On November 18, F5 disclosed two critical NGINX HTTP/2 flaws (CVE-2026-123633 and CVE-2026-123007) that could allow unauthenticated remote code execution. The same day, the Ruby core team shipped fixes for ruby2ßhell (CVE-2026-132825) , a critical heap overflow with known proof-of-concept exploits. On November 19, PHP patched seven critical flaws (including CVE-2026-115560 and CVE-2026-129289) , among them session and PHP-FPM remote code execution. Less than a month earlier, on October 21, PHP2Shell (CVE-2026-109618 and CVE-2026-109619) and a Node.js Brotli decoder flaw (CVE-2026-111497) dropped on the same day, and CISA later confirmed the Node.js flaw was being actively exploited. These are not niche products. Java, NGINX, Ruby, PHP, and Node.js are the foundation layers that thousands of applications are built on, which means a single disclosure can touch every corner of a cloud estate at once. And as AI keeps evolving, new CVEs are being discovered, disclosed, and weaponized at a pace that would have been hard to imagine in the Log4Shell era. Details now leak before patches ship, and attackers move within days or even hours. Why are high-impact vulnerabilities coming faster? There is no single cause. Several forces are compounding at once, and while this list doesn’t capture all of them, a few stand out: AI is making vulnerability research faster and deeper. AI models can now read and reason across larger codebases, generate test inputs at scale, and connect subtle bugs in ways that used to take a skilled researcher weeks. As a result, long-hidden flaws in mature, heavily used software like language runtimes and web servers are surfacing at a much higher rate. Attackers have AI tools too. The capabilities that help researchers find bugs also help attackers turn a patch or a leaked advisory into a working exploit in a fraction of the time it used to take. The window between disclosure and exploitation keeps shrinking, and with PHP2Shell, attacks were spotted before patches were even available. The barrier to entry has dropped. Finding and exploiting a vulnerability used to require deep expertise in systems programming and exploit development. Today, AI tools can walk a far less experienced attacker through much of that work, which means many more people are now capable of launching serious attacks. The attack surface is expanding faster, on top of existing tech debt. Traditional attack surfaces are exploding in size and complexity, as pressure to ship quickly, now amplified by AI coding assistants, layers new applications on top of decades-old dependencies and accumulated technical debt. At the same time, AI has introduced entirely new attack surfaces, including models, agents, MCP servers, and the pipelines that connect them to sensitive data. A single flaw deep in a shared runtime or library can ripple through thousands of applications at once. What does it take to keep up? High-impact vulnerabilities are coming faster
```

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Weathering the Zero-Day Storm with Orca’s Risk Radar
  - Published: 2026-12-01T18:18:48+00:00
  - Link: https://orca.security/resources/blog/weathering-the-zero-day-storm-with-orcas-risk-radar/
  - Summary: Is a zero-day storm brewing? For most of the last decade, security teams measured the time between “drop everything” vulnerabilities in years. They tended to arrive in small clusters and then disappear. Heartbleed and Shellshock hit in 2014, and then the industry went more than seven years before Log4Shell arrived in December 2021, with Spring4Shell […]

### Cluster a2272e1efe — score 12

- Title: Perspectives on the Cryptographic Threat Horizon
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-02T23:00:38+00:00
- Link: https://unit42.paloaltonetworks.com/cryptographic-threat-horizon/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: financial_services
- affected_products: Anthropic/Claude
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: financial_services
- affected_products: Anthropic/Claude
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Quantum readiness requires moving past single-algorithm encryption. With threat actors already preparing, operationalizing crypto-agility is essential. The post Perspectives on the Cryptographic Threat Horizon appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Insights General General Perspectives on the Cryptographic Threat Horizon 7 min read Related Products Cortex XDR Cortex XSIAM Next-Generation Firewall Unit 42 Continuous Frontier AI Defense Unit 42 Threat Intelligence Services By: Rikki George Published: December 2, 2026 Categories: General Insights Tags: Cryptographic Encryption Frontier AI Quantum Computing Share Introduction Anthropic’s Nov. 30, 2026 release of four theoretical papers on lattice cryptography, produced using unreleased Claude models, sparked alarm across global markets, boardrooms and security teams. The reaction stemmed from fears that AI had cracked current encryption or weakened the new standards designed to protect data from future quantum attacks. Some argue organizations should pause post-quantum upgrades until researchers clarify whether Anthropic’s findings truly weaken current standards over time, while others dismiss quantum computing as a distant concern. From a threat intelligence perspective, both assumptions are flawed. Just as Mythos demonstrated how frontier AI can accelerate software vulnerability discovery, recent research suggests that a similar acceleration may be coming to cryptanalysis , compressing timelines for risks the cryptographic community has long understood. Encryption: Not Broken, But Relying on Single Algorithm Indefensible This disclosure exposes a converging trio of risks — agentic cyberthreats, AI-accelerated cryptanalysis and quantum computing — compressing the window for defenders faster than most may realize. Delaying post-quantum cryptography (PQC) migration prolongs exposure to older vulnerabilities, while betting everything on a single standard invites future resiliency challenges. In this blog, we separate viral speculation from technical reality and explain why cryptographic agility is now an operational imperative. Fact vs. Fear: Inside Anthropic’s Research and CIRG’s Review Separating public panic from technical reality prevents costly overreactions. Viral rumors that a frontier AI lab cracked 2048-bit RSA or threatened current digital currencies are false. Everyday web traffic, cloud compute sessions and classical encryption remain intact for now. Reviewing Anthropic’s four papers alongside the November 30 assessment from the 21-member Cryptography Incident Review Group (CIRG) reveals a far more nuanced picture than headlines suggest. Only one paper presents an offensive attack. Galactic Quasi-Polynomial Quantum Algorithms for Integral and Module Lattices [PDF] outlines a mathematical blueprint for a future quantum computer that targets the repeating patterns built into modern post-quantum standards like ML-KEM and ML-DSA. Cryptographers added those patterns to keep encryption compact and fast enough for everyday web traffic. On paper, that same symmetry gives a future quantum computer a potential leverage point to unlock protected data more efficiently. In practice, however, there is no reason to panic today. Anthropic explicitly calls the method "galactic," meaning it is expensive and completely impractical against the versions of ML-KEM and ML-DSA used today. CIRG confirmed the attack would require far more than 2 1,000 quantum computing steps under assumptions favorable to attackers — a scale far beyond any foreseeable quantum computer — while offering no advantage on today’s computers. Anthropic’s other three papers strengthen the mathematical case for alternative, simpler lattice designs that avoid the speed-focused math shortcuts used in ML-KEM and ML-DSA. Instead of relying on repeating, symmetric patterns to shrink data and run faster, these designs hide secrets inside large, random-looking sets of numbers with no built-in shortcuts — a heavier-weight approach that gives attackers far less leverage. In plain terms, these three papers give cryptographers stronger evidence that this simpler approach is genuinely hard to break, whether an attacker uses today’s computers or a future q
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Perspectives on the Cryptographic Threat Horizon
  - Published: 2026-12-02T23:00:38+00:00
  - Link: https://unit42.paloaltonetworks.com/cryptographic-threat-horizon/
  - Summary: Quantum readiness requires moving past single-algorithm encryption. With threat actors already preparing, operationalizing crypto-agility is essential. The post Perspectives on the Cryptographic Threat Horizon appeared first on Unit 42 .

### Cluster 4163dc1c34 — score 12

- Title: Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-03T02:34:26+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain, web_shell_backdoor
- affected_industries: critical_infrastructure
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: supply_chain, web_shell_backdoor
- affected_industries: critical_infrastructure
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Microsoft investigates tampered Q-Dir and DesktopOK installers that deployed Python-based backdoors, enabling persistent remote access to Windows devices. The post Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags Malware Threats intelligence Cyberattacker techniques, tools, and infrastructure Content types Research Products and services Microsoft Defender Microsoft Defender XDR Topics Actionable threat insights Threat intelligence As of November 9, 2026, Microsoft Threat Intelligence investigated a software supply chain compromise affecting Q-Dir and DesktopOK, applications developed by SoftwareOK. Microsoft identified that threat actors tampered with installers and updaters for these two third-party utilities on the vendor’s official SoftwareOK download and update channel, so users who followed normal, trusted update practices were exposed. The altered files launch the legitimate application as cover while silently installing DeviceSync, a Python-based remote access trojan (RAT). Microsoft Defender investigations identified persistence and recurring command-and-control (C2) communication, with attackers using the Python RAT for system discovery and searches for AI and machine-learning software. On some devices, attackers also deployed a separate native backdoor that maintained its own C2 connections and supported plugin execution, extending the intrusion beyond the Python agent. Organizations should remove affected packages from deployment paths, isolate devices on which the backdoor ran, remove the persistence mechanisms, and investigate the later native payload separately. Closing or replacing the utility does not remove the threat, due to persistence techniques allowing the backdoor to relaunch during Windows sign-in. Effective recovery requires removing the RAT and its startup entry, checking for the second backdoor, and replacing tampered packages in any software distribution system that could reinstall them. Activity Overview How the utilities reach Windows devices SoftwareOK distributes Windows utilities, including Q-Dir, a file manager, and DesktopOK, which saves and restores desktop icon layouts. Users can run the utilities from downloaded installers or portable packages. Organizations also distribute them through package managers and software-deployment systems; existing Q-Dir installations have their own update path. The attack added another execution path to the utility package. The outer installer launched a separate runtime and backdoor while the expected application remained available to the user. The application and installer are distinct files: a publisher signature on an embedded utility does not authenticate the surrounding installer or the components it downloads. Initial access through tampered software packages Microsoft observed execution after a package-manager updates to Q-Dir 12.83.0. An older Q-Dir installation also launched an updater that retrieved the tampered build. Portable copies ran from synchronized folders, repositories, and file shares, extending distribution beyond the original download location. The same tampered Q-Dir binary appeared under several filenames, including Q-Dir_Installer_x64.exe, Q-Dir.exe, and Q-Dir_Autoupdate.exe. Match copies across deployment locations by file hash, and check the signature of the file that actually runs instead of trusting its name or displayed publisher. In the managed-deployment path, the package ran silently without an additional user prompt. These observations establish installer execution as the endpoint entry point; they do not establish separate compromises of the package manager, deployment service, or storage provider. The observed distribution is consistent with a compromised software-supply path; the specific upstream modification mechanism remains unconfirmed. Attribution Microsoft has not attributed this activity to a named threat actor. This assessment is based on the malware, infrastructure, and operator behavior observed in this campaign. Attack chain overview Figure 1. The installer opens the genuine utility and deploys a Python RAT. Startup entries restart the agent at sign-in. On some devices, operators dep
```

#### Corroborating sources (2)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor
  - Published: 2026-12-03T02:34:26+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/
  - Summary: Microsoft investigates tampered Q-Dir and DesktopOK installers that deployed Python-based backdoors, enabling persistent remote access to Windows devices. The post Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor
  - Published: 2026-12-03T02:34:26+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/
  - Summary: Microsoft investigates tampered Q-Dir and DesktopOK installers that deployed Python-based backdoors, enabling persistent remote access to Windows devices. The post Unpacking the SoftwareOK attack chain: A Python RAT and native backdoor appeared first on Microsoft Security Blog .

### Cluster 830007c903 — score 12

- Title: From EAGERBEE to PhantomNet 2026: tracing the links between backdoors and the HelloNet campaign in attacks on Russia
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-12-03T07:00:00+00:00
- Link: https://securelist.com/eagerbee-phantomnet-2026-backdoors-hellonet/122145/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, web_shell_backdoor
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: apt_espionage, web_shell_backdoor
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
How the PhantomNet, EAGERBEE, and ShadowRelay modular backdoors are connected to each other and to the HelloNet campaign. We break down the architecture of new plugins, previously undocumented loaders, and attack chains in Russia.
```

#### Full body

```
Content menu Close Subscribe Threat Response Table of Contents Introduction Phase 1. EAGERBEE activity and a new plugin EAGERBEE HiveMind plugin Plugin interaction process EAGERBEE HiveMind plugin commands Regional differences in EAGERBEE implementations Phase 2. ShadowRelay implant and its plugins ShadowRelay loader ShadowRelay plugins ShadowRelay shell plugin ShadowRelay file plugin Phase 3. New links between backdoors and the overlap with the HelloNet campaign Links between ShadowRelay, EAGERBEE, and the HelloNet campaign Post-exploitation activity through ShadowRelay Reconnaissance Tunneling Lateral movement Credential extraction File theft PhantomNet’s links to EAGERBEE, ShadowRelay, and the HelloNet campaign Post-exploitation activity through HelloBackdoor First incident Second incident Typhoon Loader Timeline of PhantomNet development, names, and attribution Phase 4. New version of PhantomNet backdoor WasmLoader PhantomNet commands Plugin manager commands New PhantomNet features Renamed exported functions in plugins Cascade mode HideNet mode C2 address updates PhantomNet plugins ExplorerManager RemoteShell Victims Attribution Conclusion Indicators of compromise File Network Authors Anton Kargin Konstantin Isakov Introduction Our research began with monitoring the activity of EAGERBEE (also known as Donnect, Thumtais, and HDMan), a modular backdoor that several Chinese-speaking groups, including CoughingDown, Worok, and Obstinate Mogwai, use for cyber-espionage. While analyzing telemetry from dozens of infected hosts in Russia and Belarus, we discovered a previously undocumented EAGERBEE plugin that supports more than 50 commands. Further research showed that in about a third of cases, the attackers deployed the ShadowRelay modular implant alongside EAGERBEE. ShadowRelay, in turn, turned out to be linked to the HelloNet APT campaign , which we documented earlier. In that campaign, the attackers used a previously unknown toolset launched through the ViPNet update system. As we continued to study HelloNet activity, we found that the campaign used a new version of the PhantomNet modular backdoor (also known as SManager, DOWNTOWN, and CoughingDown Core Module). The attackers used it to install EAGERBEE and ShadowRelay. Key findings from our research: We discovered HiveMind, a new EAGERBEE plugin that supports several dozen commands and has been used in attacks since at least July 2024. We confirmed that EAGERBEE attacks on Russian organizations began before the backdoor was first publicly reported, and that the version used in these attacks evolved in parallel with the versions seen in campaigns that hit other countries. We identified two previously undocumented ShadowRelay plugins: a shell plugin and a file plugin. We established previously unknown links between EAGERBEE, ShadowRelay, PhantomNet, and the HelloNet campaign. We reconstructed the attackers’ post-exploitation activity that relied on the ShadowRelay, HelloBackdoor, and PhantomNet backdoors. We found a new loader, Typhoon Loader. We traced the history of PhantomNet’s development, naming, and attribution. We examined the new version of PhantomNet and its components: the WasmLoader loader and the updated ExplorerManager and RemoteShell plugins. This report follows the timeline of our investigation. We start with EAGERBEE activity and its new plugin (Phase 1), then move on to the accompanying ShadowRelay implant (Phase 2), trace their overlaps with the HelloNet campaign (Phase 3), and finally take a detailed look at the new version of the PhantomNet backdoor (Phase 4). Phase 1. EAGERBEE activity and a new plugin During our daily threat hunting, we found several dozen hosts in Russia and Belarus infected with EAGERBEE. The initial infection vector remains unknown. The attackers placed EAGERBEE in the following paths and registered it as a service: DLL path Service name Service start command С:\Windows\System32\zomnet.dll Ntmssvc C:\Windows\System32\svchost.exe -k net
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: From EAGERBEE to PhantomNet 2026: tracing the links between backdoors and the HelloNet campaign in attacks on Russia
  - Published: 2026-12-03T07:00:00+00:00
  - Link: https://securelist.com/eagerbee-phantomnet-2026-backdoors-hellonet/122145/
  - Summary: How the PhantomNet, EAGERBEE, and ShadowRelay modular backdoors are connected to each other and to the HelloNet campaign. We break down the architecture of new plugins, previously undocumented loaders, and attack chains in Russia.

### Cluster a74ba8405e — score 12

- Title: Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-01T02:29:47+00:00
- Link: https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: Anthropic/Claude

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Anthropic/Claude
- cve_ids: CVE-2026-97631
- content_type: incident_report, news_report
- confidence_tier: tier_2_operator, tier_3_analysis, tier_4_news

#### Primary article taxonomy
- affected_industries: government
- affected_products: Anthropic/Claude
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
A quantum algorithm found by Anthropic's unreleased Claude models can, in theory, solve some of the math problems behind ML-KEM and ML-DSA faster than any previously known method as key sizes grow, the company said yesterday. The two schemes are the standards meant to keep data safe from future quantum computers. An independent group of 21 cryptographers who assessed the results found no
```

#### Full body

```
Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical  Swati Khandelwal  Dec 01, 2026 Cryptography / Artificial Intelligence A quantum algorithm found by Anthropic 's unreleased Claude models can, in theory, solve some of the math problems behind ML-KEM and ML-DSA faster than any previously known method as key sizes grow, the company said yesterday. The two schemes are the standards meant to keep data safe from future quantum computers. An independent group of 21 cryptographers who assessed the results found no practical threat: at key sizes in real use, the attack costs far more to run than the best attacks already known, which are themselves far out of reach. Both the company and the group say the migration to post-quantum cryptography should continue. The algorithm is the most prominent result in four theoretical papers the company released yesterday along with machine-checked proofs. It runs on a quantum computer in quasi-polynomial time and targets certain module-lattice problems, including some versions of Ring-LWE and Module-LWE, the kind of problem that ML-KEM, which sets up encryption keys, and ML-DSA, which signs data, are built on. The company is blunt about the limits: the results change nothing for the security of systems in use today, it said, and when it tested whether the method could be extended into a practical attack on deployed schemes, it could not. It still calls ML-KEM and ML-DSA "two of the strongest public key algorithms available." Its search also found no improvement in classical, non-quantum attacks on any mainstream lattice system. What moved is the long-term picture: the company now has less confidence that structured lattices, the mathematical shape both standards rely on, will hold up over time, a limited signal that more weaknesses could be found, it said in its announcement post . The other three papers push in the opposite direction, raising their confidence in cryptography built on unstructured lattices. Drafts were sent to external cryptologists and the US government before release. The Cryptography Incident Review Group (CIRG), a group of 21 academic and industry cryptographers who serve in a personal capacity, published its initial assessment alongside the release. Several of its members received the results on November 16. Its member list includes researchers from Stanford, MIT, EPFL, and IBM Research. Applied to ML-KEM and ML-DSA as standardized, the method needs vastly more computation than the best previously known attacks, which are already far beyond practical reach, and "the scale of the new attack is galactic," the assessment says. It would also need large-scale quantum computation, which costs far more than classical computing of comparable scale. Even 2^1000 quantum operations would fall far short of the attack's cost against the smallest parameter sets, ML-KEM-512 and ML-DSA-44, and that comparison already uses assumptions that favor the attacker, a footnote in the assessment says. What the attack changes is the long-range math. If the standards were scaled up by growing the degree of each structured component, their quantum security would rise much more slowly than previously believed. ML-KEM and ML-DSA do not scale that way: they reach higher security levels by adding components, raising the rank k , while keeping the degree n fixed at 256. The group expects the attack to be improved, and calls it a key question whether improvements will actually cut the cost of breaking the standards. It also views the other findings as meaningful evidence for the post-quantum security of mainstream unstructured-lattice systems. Anyone can test the claims. The papers and their Lean 4 proofs, 132 main statements checked down to the proof assistant's kernel, are in a public research repository , and the company leaves it to readers to judge how faithfully the formal statements match the papers. NIST finalized the two schemes on August 13, 2024, as FIPS 203 an
```

#### Corroborating sources (3)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical
  - Published: 2026-12-01T02:29:47+00:00
  - Link: https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html
  - Summary: A quantum algorithm found by Anthropic's unreleased Claude models can, in theory, solve some of the math problems behind ML-KEM and ML-DSA faster than any previously known method as key sizes grow, the company said yesterday. The two schemes are the standards meant to keep data safe from future quantum computers. An independent group of 21 cryptographers who assessed the results found no
- **Simon Willison** (ai_security_agentic_risk)
  - Title: Week Progress
  - Published: 2026-11-30T19:57:27+00:00
  - Link: https://simonwillison.net/2026/Nov/30/week-progress/
  - Summary: Tool: Week Progress Another extremely specific tool: my Anthropic subscription limits reset every Wednesday at 11am, but Claude Code reports quotas in terms of percentages. I'm currently 72% of the way through my allowance and it's Monday at 2:30pm - so I built this tool to visualize my progress through the week as a percentage that I can compare with my Anthropic allowance. Tags: anthropic , tools
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: AI-powered hacks cripple government services
  - Published: 2026-12-02T02:55:31+00:00
  - Link: https://risky.biz/RBNEWS641/
  - Summary: Governments around the world disable services as AI driven attacks bite, an AI-powered campaign stole 50,000 secrets from 400 organisations, Anthropic’s encryption paper is a massive letdown, and Ghana lowers transaction limits after cyberattacks on banks.

### Cluster 3ce9301246 — score 11

- Title: Neural Override: The Evolution of a Python RAT That Uses AI to Plan Its Own Attacks and Target SCADA Systems
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-02T15:00:42+00:00
- Link: https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft, ddos, ransomware_extortion
- affected_industries: manufacturing_industrial
- affected_products: Palo Alto Networks
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, credential_theft, ddos, active_exploitation
- affected_industries: manufacturing_industrial
- affected_products: Palo Alto Networks
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
We analyze Neural Override, an AI-powered Windows RAT using Telegram for communication to run ransomware, DDoS, credential theft and SCADA commands. The post Neural Override: The Evolution of a Python RAT That Uses AI to Plan Its Own Attacks and Target SCADA Systems appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Threat Research Malware Malware Neural Override: The Evolution of a Python RAT That Uses AI to Plan Its Own Attacks and Target SCADA Systems 10 min read Related Products Advanced WildFire Cloud-Delivered Security Services Cortex Cortex Agentic Endpoint Security Cortex XDR Cortex XSIAM Idira IoT Security Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Asher Davila Chris Navarrete Doel Santos Published: December 2, 2026 Categories: Malware Threat Research Tags: AI API DDoS attacks ICS Neural networks Operational Technology Python Telegram Windows Share Executive Summary We identified and analyzed Neural Override, a Python-based remote access Trojan (RAT) for Windows controlled through Telegram. The Trojan's code reveals an AI-powered autopilot that can execute attacks without attacker input. The code also reveals an undetermined capability to execute attacks against supervisory control and data acquisition (SCADA) systems through a separate module we have not yet found. The malware uses the OpenRouter API to access large language models (LLMs) to analyze compromised systems. It then autonomously runs ransomware, distributed denial-of-service (DDoS) attacks, credential theft, persistence routines and SCADA commands based on the AI's recommendations. We tracked five successive builds of Neural Override over one month. During this time, the malware evolved from a basic eight-command Telegram bot to a 61-capability framework. The fastest jump, from 19 to 61 capabilities in under 24 hours, shows possible signs of AI-assisted code generation. The SCADA component calls an external Python module named scada_commander.py that has not yet been discovered in the wild. The framework to trigger SCADA attacks exists within the files we accessed, but the protocol-level code to communicate with industrial control systems (ICS) hasn’t been found. Neural Override works as a RAT and can do real damage. The ransomware encrypts files, the persistence sticks, the credential theft hits the right database and the DDoS floods traffic. Around two-thirds of the codebase, however, consists of functions that either do nothing beyond sending a status message or hand everything off to the LLM at runtime. If the malware author could more successfully integrate AI-assisted code generation, this could rapidly evolve and increase Neural Override’s capabilities. Neural Override is a prime example of the risks reported in CISA advisory AA26-231A , which warns about actors using AI to generate exploitation scripts targeting programmable logic controllers (PLCs). Palo Alto Networks customers are better protected from the threats discussed above through the following products and services: Advanced WildFire Cortex Agentic Endpoint Security Cortex XDR and XSIAM Device Security Idira Endpoint Privilege Manager (EPM) Idira Secure Infrastructure Access (SIA) Unit 42 Threat Intel Services is designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics LLM , SCADA , RAT Technical Analysis How the AI Implementation Works Through a .py sample of Neural Override, we analyzed the version v9.2/v9.3 source code. Our analysis indicates that Neural Override's most notable feature is its autonomous attack loop, built around a command-and-control (C2) channel on Telegram and an LLM backend on OpenRouter. The function autopilot_loop() runs as a background thread and fires every 300 seconds. Each cycle, it collects the host's system state (hostname, OS, IP address, running processes, disk usage). It sends this data to OpenRouter's free-tier API with a Ukrainian-language prompt asking the model to pick from a list of available attacks. It then returns a JSON-formatted plan. The system prompt
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Neural Override: The Evolution of a Python RAT That Uses AI to Plan Its Own Attacks and Target SCADA Systems
  - Published: 2026-12-02T15:00:42+00:00
  - Link: https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/
  - Summary: We analyze Neural Override, an AI-powered Windows RAT using Telegram for communication to run ransomware, DDoS, credential theft and SCADA commands. The post Neural Override: The Evolution of a Python RAT That Uses AI to Plan Its Own Attacks and Target SCADA Systems appeared first on Unit 42 .

### Cluster 7dfe6d0f52 — score 11

- Title: HyperText Mischief Language
- Source: PortSwigger Research (offensive_vulnerability_research)
- Published: 2026-12-02T14:30:00+00:00
- Link: https://portswigger.net/research/hypertext-mischief-language
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Hacking HTML sanitizers In this post, I'll show you how I attacked fifteen popular HTML sanitizers. We'll start by clobbering native DOM functions, then overflow HTML entities until a sanitizer falls
```

#### Full body

```
HyperText Mischief Language Gareth Heyes Researcher @garethheyes Published: Wednesday, 2 December 2026 at 14:30 UTC Updated: Wednesday, 2 December 2026 at 15:20 UTC Hacking HTML sanitizers In this post, I'll show you how I attacked fifteen popular HTML sanitizers. We'll start by clobbering native DOM functions, then overflow HTML entities until a sanitizer falls over. I'll then show you how to escape comments and textareas, abuse a Safari parsing quirk, and finish with a mutation XSS that uses a brand new HTML feature. After exploring SVG sanitizers in Scalable Vector Grief , I thought I'd turn my attention to HTML. This proved a much tougher nut to crack, probably because HTML sanitizers get more attention and are far more widely used. Still, they didn't all come out unscathed. The targets I found the most popular HTML sanitizers I could and began testing: Library https://github.com/cure53/DOMPurify https://github.com/apostrophecms/sanitize-html https://github.com/leizongmin/js-xss https://github.com/rehypejs/rehype-sanitize https://github.com/ezyang/htmlpurifier https://github.com/symfony/html-sanitizer https://github.com/OWASP/java-html-sanitizer https://github.com/nahsra/antisamy https://github.com/jhy/jsoup https://github.com/mganss/HtmlSanitizer https://github.com/mozilla/bleach https://github.com/messense/nh3 https://github.com/rust-ammonia/ammonia https://github.com/flavorjones/loofah https://github.com/rgrove/sanitize Warming up: clobbering native functions Libraries affected: symfony/html-sanitizer, nahsra/antisamy, flavorjones/loofah (including loofah-html5) A sanitizer's job isn't just to stop script execution. If the sanitized output lives inside a bigger application, such as a webmail client or a forum, it also needs to stop that content from breaking the page around it. DOM clobbering is a great way to do exactly that. Certain elements with a name attribute get exposed as properties of the document, and those properties take priority over the document's own methods. You can do this with embed, form, iframe, image, img and object. Name an image after a native function and the function is gone: <img name=getElementById> <script> console.log(document.getElementById)//img </script> Symfony, AntiSamy, Loofah and Loofah HTML5 all allowed the name attribute on img and form elements, so this went straight through: In: <img name=querySelector><img name=getElementById> Out: <img name=querySelector><img name=getElementById> In: <form name=querySelector><form name=getElementById> Out: <form name=querySelector><form name=getElementById> Once that output lands on the page, any code that calls document.getElementById() or document.querySelector() gets a form or an image instead and throws an exception. Two tiny tags and the host application's JavaScript is broken. Forming a collection with one link Classic two-level clobbering like x.y normally needs two elements that share an id, so that window.x becomes an HTMLCollection you can then index by name. It turns out you only need one if you can get the parser to make the second for you: <p><a name=y id=x href="javascript:alert(1)">First</p>Second <script> alert(x.y)//javascript:alert(1) </script> The anchor is a formatting element. When the </p> closes the paragraph while the anchor is still open, the parser remembers it, and when it reaches the text "Second" it reconstructs it, cloning every attribute. Here's the DOM you end up with <p><a name="y" id="x" href="javascript:alert(1)">First</a></p><a name="y" id="x" href="javascript:alert(1)">Second <script> alert(x.y) </script></a> There are now two elements with an id of x, so x is a collection, x.y returns the anchor named y, and because anchors stringify to their href, the alert shows the URL you supplied. One link, one collection. Label jacking Library affected: HTMLSanitizer This one is simple but effective. The sanitizer allowed the for attribute on labels: In: <label for=x>Click me</label> Out: <label for=x>Click me</label>
```

#### Corroborating sources (1)

- **PortSwigger Research** (offensive_vulnerability_research)
  - Title: HyperText Mischief Language
  - Published: 2026-12-02T14:30:00+00:00
  - Link: https://portswigger.net/research/hypertext-mischief-language
  - Summary: Hacking HTML sanitizers In this post, I'll show you how I attacked fifteen popular HTML sanitizers. We'll start by clobbering native DOM functions, then overflow HTML entities until a sanitizer falls

### Cluster a63067e9b1 — score 11

- Title: Hackers Target Critical WP Rocket Flaw Allowing Unauthenticated Remote Code Execution
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-01T06:20:22+00:00
- Link: https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125812, WordPress

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor, zero_day
- affected_products: Anthropic/Claude, Drupal, WordPress
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-125812
- urgency_signals: preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, web_shell_backdoor
- affected_products: Drupal, WordPress, Anthropic/Claude
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-125812
- urgency_signals: zero_day, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Threat actors are actively exploiting a newly patched critical security flaw in the WP Rocket caching plugin for WordPress. The vulnerability, tracked as CVE-2026-125812, is rated 9.8 on the CVSS scoring system. It affects all versions of the plugin prior to version 3.24.2, which was released on November 19, 2026. According to WP Rocket's website, the premium caching plugin is used by more
```

#### Full body

```
Hackers Target Critical WP Rocket Flaw Allowing Unauthenticated Remote Code Execution  Ravie Lakshmanan  Dec 01, 2026 Web Security / Cyber Attack Threat actors are actively exploiting a newly patched critical security flaw in the WP Rocket caching plugin for WordPress. The vulnerability, tracked as CVE-2026-125812 , is rated 9.8 on the CVSS scoring system. It affects all versions of the plugin prior to version 3.24.2, which was released on November 19, 2026. According to WP Rocket's website , the premium caching plugin is used by more than 5.5 million WordPress sites and over 386,000 customers worldwide. CVE-2026-125812 "lets unauthenticated attackers write and execute PHP code on affected sites," Patchstack researcher Dave Jong said in a report published last week. "It affects WP Rocket versions before 3.24.2 on sites with either LazyLoad for CSS background images or Host Fonts Locally turned on." At the heart of the problem lies a small script that the plugin runs in visitors' browsers to measure each page and report the results to a public AJAX endpoint and then optimize the page. Because the plugin does not validate the reported URLs strictly enough, an attacker can send a crafted report to make the site download content from an attacker-controlled server and save it as a PHP file for subsequent execution. "Two optimization features can be abused this way: CSS background lazy loading and local hosting of Google Fonts," Patchstack said. "Both are off by default, but both are common on performance-tuned sites." According to the WordPress security company, the first exploitation attempt was recorded on November 25, 2026, at 3:27 p.m. UTC, with the activity directed against WP Rocket's measurement endpoint. Since then, the activity has escalated into large-scale, automated efforts, with tens of thousands of attempts blocked on November 26, 2026, alone. The activity has originated from the following IP addresses - 103.235.74.71 157.245.122.230 152.89.170.194 180.232.236.101 103.235.74.72 201.79.120.217 112.78.154.32 167.71.75.155 43.163.8.253 51.79.199.209 Wordfence, in its own advisory, said it has blocked 135 attacks targeting this vulnerability in the past 24 hours. Patchstack has also shared the following indicators of compromise - "rocket_beacon" requests from clients that never loaded the page they report on. Outbound requests from the web server to unfamiliar hosts, "nip.io" domains, temporary "trycloudflare.com" tunnels, or other possibly compromised WordPress sites. Unexpected PHP files ("wp-media-*.php") in the below directories - wp-content/wp-rocket-config/ wp-content/uploads/ wp-content/ "The update stops new attacks, but it does not remove files an attacker already planted," Patchstack said. "If a site ran a vulnerable version without protection, check the directories above and review historical logs." Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Arbitrary File Write , Cyber Attack , remote code execution , Vulnerability , Web Security , WordPress ⚡ Top Stories This Week OpenAI and Cisco Unveil AI-Assisted Linux Security Tool to Block Exploits Before Patching Google Researcher Shows How a Single Bit Change in .NET Files Bypassed Windows Code Integrity VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps ⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle ThreatBook Kills Op
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Target Critical WP Rocket Flaw Allowing Unauthenticated Remote Code Execution
  - Published: 2026-12-01T06:20:22+00:00
  - Link: https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html
  - Summary: Threat actors are actively exploiting a newly patched critical security flaw in the WP Rocket caching plugin for WordPress. The vulnerability, tracked as CVE-2026-125812, is rated 9.8 on the CVSS scoring system. It affects all versions of the plugin prior to version 3.24.2, which was released on November 19, 2026. According to WP Rocket's website, the premium caching plugin is used by more

### Cluster e75b6ec45c — score 10

- Title: Pushing the Boundaries of PPL: EDR Tampering via PPLhost
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-01T23:00:43+00:00
- Link: https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft
- affected_products: Palo Alto Networks
- urgency_signals: poc_available
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: credential_theft
- affected_products: Palo Alto Networks
- urgency_signals: poc_available
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
We made PPLhost as a PoC for BYOVSDLL and Custom Service Routine, allowing bypass of Windows Protected Process Light after admin compromise. The post Pushing the Boundaries of PPL: EDR Tampering via PPLhost appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Threat Research Malware Malware Pushing the Boundaries of PPL: EDR Tampering via PPLhost 10 min read Related Products Cortex Cortex XDR Cortex XSIAM Idira Unit 42 Deep and Dark Web Service Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Eli Birkan Published: December 1, 2026 Categories: Malware Threat Research Tags: EDR LSASS Mimikatz PLLhost Proof of Concept Protected Process Light Share Executive Summary We analyzed a Windows security mechanism called Protected Process Light (PPL), to assess its effectiveness. PPL is designed to prevent unauthorized processes from altering or accessing the memory of critical system and security services. PPL is designed to protect Local Security Authority Subsystem Service (LSASS) and endpoint detection and response (EDR) even if an attacker compromises an administrative account. We discovered techniques that can bypass these protections in the event of a compromised administrative account. We developed a fully functional proof of concept (PoC) to bypass PPL protections that we call PPLhost . PPLhost implements two novel techniques: Bring Your Own Vulnerable Service DLL (BYOVSDLL) , which involves downgrading a service to a vulnerable version. This effectively provides the ability to tamper with EDR agents and execute code as PPL. Custom Service Routine , which utilizes a customized service entry point to enable LSASS memory dumping. This technique enables credential theft. We shared our findings with Microsoft, who noted that because the techniques require admin rights, they do not cross a security servicing boundary. By shedding light on service mechanics in the context of PPL, our research empowers threat hunters and detection engineers to identify subtle service tampering, and strengthen endpoint telemetry against advanced post-exploitation techniques. Palo Alto Networks customers are better protected from the threats discussed above through the following products and services: Cortex XDR and XSIAM Idira Endpoint Privilege Manager (EPM) Unit 42 Threat Intel Services is designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics Windows , DLL PPL Usage in Security PPL is designed to protect against a key problem within Windows systems – the powers that administrator processes can have. Rather than allowing local administrators access to every running process, PPL is designed to introduce some safeguards against an attacker who gains administrative access. In standard Windows environments, administrative privileges allow processes to request full access to other running processes, such as: Reading virtual memory Injecting threads Performing debugging Protected Process (PP) and PPL override this behavior by evaluating and blocking the creation of any process or thread handle that has a dangerous access mask . This override occurs even if the caller holds the highest administrative rights or SeDebugPrivilege . Following are two examples of targeted processes and how PPL is designed to protect them. LSASS as a target: In the past, local administrators had unrestricted access to every running process. This meant that attackers could easily misuse these privileges to compromise a system’s identity credentials and its defenses. They would target LSASS — the core service managing user logins and active authentication tokens (like NTLM hashes and Kerberos tickets) — using tools like Mimikatz to read its memory. PPL’s LSASS safeguard: By enabling LSA Protection, LSASS is upgraded to a PPL process. This safeguard blocks administrator processes from reading LSASS secrets. EDR as a target: Before the introduction of PPL, attackers who successfully called TerminateProcess could shut down EDR agents and evad
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Pushing the Boundaries of PPL: EDR Tampering via PPLhost
  - Published: 2026-12-01T23:00:43+00:00
  - Link: https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/
  - Summary: We made PPLhost as a PoC for BYOVSDLL and Custom Service Routine, allowing bypass of Windows Protected Process Light after admin compromise. The post Pushing the Boundaries of PPL: EDR Tampering via PPLhost appeared first on Unit 42 .

### Cluster a6256853a1 — score 10

- Title: A Tipping Point: Incident Response and This Moment in Cybersecurity
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-01T21:45:59+00:00
- Link: https://unit42.paloaltonetworks.com/black-october/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng
- affected_industries: critical_infrastructure, retail_ecommerce
- affected_products: Citrix
- cve_ids: CVE-2026-1731, CVE-2026-88771, CVE-2026-88772
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng, active_exploitation
- affected_industries: critical_infrastructure, retail_ecommerce
- affected_products: Citrix
- cve_ids: CVE-2026-88771, CVE-2026-88772, CVE-2026-1731
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Unit 42 addresses how AI is increasing the speed and volume of cyberattacks, urging organizations to adopt AI-powered defenses and autonomous containment. The post A Tipping Point: Incident Response and This Moment in Cybersecurity appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Insights General General A Tipping Point: Incident Response and This Moment in Cybersecurity 4 min read Related Products Idira Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Andy Piazza Published: December 1, 2026 Categories: General Insights Share Introduction Worldwide attention focused on cybersecurity in recent months, created by a cultural shift of AI usage by attackers and defenders that accelerated the pace of events. This converged most prominently in October, where several high-profile security events occurred in close succession. Discussion of cybersecurity events extended beyond the usual community, as executives of all types sought answers. What Unit 42 has seen in this new era of AI-driven, agentic adversarial operations confirms the trend. Global telemetry proves this accelerated tempo is our new normal. Unit 42 is on pace to increase total incident response cases by more than 30% in 2026 compared to 2025, with October and November almost singlehandedly accounting for the year’s surge. Additionally, we’ve seen a 63% increase in hours dedicated to cases, proving how much more complex these cases have become, driven largely from the use of AI by adversaries. To combat the scale of these attacks, organizations must stop analyzing vulnerabilities in isolation, automate IR teams to prevent bottlenecks, and create safe, predefined containment procedures teams can execute while the deeper investigation is still running. Frontier AI Impact Frontier AI fractured the software security model that we all rely upon. In April 2026, Anthropic announced Project Glasswing to bring together security and software vendors to secure “critical software for the AI era.” As Unit 42 predicted after our initial access into the project, speed and scale go beyond vulnerability discovery to the full attack lifecycle. Project partners have identified just under 38,000 findings in seven months, according to VulnCheck’s Nov. 9, 2026 analysis of Project Glasswing data. Only two of those findings are linked to known exploitation in the wild, to date. That is a significant noise-to-signal ratio for defenders to wade through. Despite the low numbers of confirmed exploits in the wild for Project Glasswing-linked vulnerabilities, 2026 has seen a dramatic increase in the response efforts concerning attacks on internet-facing systems. This year brought us PHP2Shell , Citrix NetScaler Zero Days CVE-2026-88771 and CVE-2026-88772 , BeyondTrust CVE-2026-1731 and agentic e-commerce fraud . With patch volume skyrocketing across every software provider, commercial and open-source, enterprise leaders are struggling to assess, prioritize and apply mitigations at the same speed and scale the vulnerabilities are being discovered. This paradigm is negatively affecting defenders’ focus, energy and time. As the models advance, so are threat actors’ abilities to use them meaningfully. Attackers can now access commoditzed, open-source agentic offensive frameworks . Attackers with middling to low skill sets, armed with AI tools such as Cairn, ARTEX, and CyberStrike AI, have more capabilities at their fingertips. While adversarial use of AI is leading to more complex IR engagements, Unit 42 is also seeing an increase across all case types. In 2026, we’re seeing a three-five times increase in data theft without encryption cases. Additionally, Com-associated groups and help desk vishing are responsible for over 50% of our data-theft related engagement hours this year. Solutions for Defenders Defenders need to fight AI with AI . Automate manual report generation to free up critical analyst time, and leverage AI to eliminate the initial setup and log ingestion delays that consistently bottleneck investigations. Within Unit 42, we developed agentic capabilities to rapidly identify threat activity across large datasets. This is directly leading to an increase in the amount of findings for incident response engagements. For example, U
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: A Tipping Point: Incident Response and This Moment in Cybersecurity
  - Published: 2026-12-01T21:45:59+00:00
  - Link: https://unit42.paloaltonetworks.com/black-october/
  - Summary: Unit 42 addresses how AI is increasing the speed and volume of cyberattacks, urging organizations to adopt AI-powered defenses and autonomous containment. The post A Tipping Point: Incident Response and This Moment in Cybersecurity appeared first on Unit 42 .

### Cluster 131e0bd4f8 — score 10

- Title: Threat actors use AI-assisted framework to target Linux systems
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-01T22:34:57+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: telecommunications
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: telecommunications
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Learn how AI-assisted attacks accelerated Linux server intrusions, and how defenders can detect, contain, and mitigate similar activity. The post Threat actors use AI-assisted framework to target Linux systems appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags CyberStrike Lateral movement Linux Malware Threats intelligence AI threats Cyberattacker techniques, tools, and infrastructure Threat actors Content types Research Products and services Endpoint Security Microsoft Defender Microsoft Defender XDR Microsoft Security Copilot Microsoft Sentinel Topics Actionable threat insights AI and agents Threat intelligence Microsoft investigated an intrusion at an internet service provider where rapid, adaptive activity across Linux systems was consistent with AI-assisted orchestration. Microsoft also linked infrastructure used in the operation to an instance of CyberStrikeAI. About seven minutes after the first recovered command, the operation queried subscriber records; within 13 minutes, it uploaded PHP shells to three peer servers, and it later configured an internal relay after direct outbound connections failed. Endpoint telemetry confirms commands, processes, file operations, database queries, and specific transport events, and while Microsoft assesses that AI capabilities assisted portions of the operation, the evidence does not establish complete autonomy or a continuous end-to-end command-and-control session. Beyond the ISP intrusion, Microsoft has observed seven additional intrusions that share a common task-ID naming and shell command patterns along with high-tempo, iterative tradecraft. Microsoft assesses that these intrusions were driven by AI-enabled offensive tooling; however, Microsoft could not link them to a known AI console, and no shared infrastructure has been identified. Microsoft Defender for Endpoint generated relevant alerts during stages of the activity, with detection timing and coverage varying by incident. Organizations should contain suspicious application-origin shell activity promptly, rotate exposed credentials and tokens, and review downstream databases, identity systems, and altered application state. Validated Microsoft Defender XDR detections, indicators, and advanced hunting queries in this post can support investigation and response across the eight intrusions identified. Inside the CyberStrikeAI-linked ISP intrusion In the ISP intrusion, familiar techniques were combined within a short, observed time window. Through a custom PHP application, the operation inspected an initial Linux server, recovered database access material, and began querying subscriber records within minutes of the first command. It then uploaded PHP shells to several peer servers, deployed native executables, and established internal relay paths after direct outbound attempts failed. All of this happened within a few hours, from the first recovered console contact to containment. Much of the activity ran in parallel, with data collection, peer expansion, and relay setup overlapping rather than following one another. These timings cover observed activity only, not any preparation before the first event. Evidence linking the operation to CyberStrikeAI CyberStrikeAI is an AI-native platform built for authorized penetration testing. It can be self-hosted, and an operator interacts with it through a web console. Its public documentation describes agent planning and tool execution, multi-agent workflows, web-shell management, and command-and-control functions. Together, these capabilities can connect application access, command execution, and follow-on tasks in one workflow, rather than only generating scripts for a person to run. In the ISP intrusion, compromised hosts communicated with 2[.]26[.]80[.]51. When Microsoft analyzed the incident, the web interface at this address and its associated domain, internet-money[.]xyz, was a CyberStrikeAI console. This links the operation to a threat actor–controlled CyberStrikeAI instance, though it doesn’t show how each action was performed or how work was divided between the operator and AI capabilities. Within the past month, the operator replaced the CyberStrikeAI console on the same infrastructure with a mod
```

#### Corroborating sources (2)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Threat actors use AI-assisted framework to target Linux systems
  - Published: 2026-12-01T22:34:57+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/
  - Summary: Learn how AI-assisted attacks accelerated Linux server intrusions, and how defenders can detect, contain, and mitigate similar activity. The post Threat actors use AI-assisted framework to target Linux systems appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: Threat actors use AI-assisted framework to target Linux systems
  - Published: 2026-12-01T22:34:57+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/
  - Summary: Learn how AI-assisted attacks accelerated Linux server intrusions, and how defenders can detect, contain, and mitigate similar activity. The post Threat actors use AI-assisted framework to target Linux systems appeared first on Microsoft Security Blog .

### Cluster 4306f733d0 — score 10

- Title: Defending against ARTEX with Microsoft Perception
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-11-29T18:15:41+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- affected_industries: financial_services
- affected_products: GitHub, Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: supply_chain
- affected_industries: financial_services
- affected_products: GitHub, Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
ARTEX attacks at machine speed. See how Microsoft Perception turns one threat article into exposure checks, detections, and prioritized fixes. The post Defending against ARTEX with Microsoft Perception appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags Frontier AI models Supply chain attack Threats intelligence AI threats Content types Research Products and services Microsoft Defender Microsoft Perception Topics Actionable threat insights Defending against advanced tactics In a matter of weeks, ARTEX went from an open-source GitHub project to a working attack tool. Built for autonomous AI penetration testing, the framework can plan and execute an attack loop with little human intervention: a planner agent chooses the next move, worker agents run tools like nmap, curl and Impacket, and the operation continues at machine speed. That rapid evolution has caught the attention of Microsoft Threat Intelligence. Our October report on Storm-0940 examined the actor’s use of ARTEX, and our in-product Microsoft Defender Threat Intelligence report is tracking its abuse by cybercriminals targeting the financial sector. Microsoft Perception is a multi-agent system that drives security outcomes, and it puts that intelligence to work. Through playbooks, Perception brings agents together to carry out security workflows. With the Protect against a threat playbook, you can pick the Defender article from the drop-down, and four Perception agents work the threat end to end. Threat Intelligence breaks down the article, then Recon checks whether you’re exposed, Detection Authoring builds the detections, and Posture Prioritization ranks what to fix first. With ARTEX the attacker moves at machine speed, and having a single action that goes from threat intelligence to detections and fixes, and can rerun on every new report, is hugely valuable. Microsoft threat intelligence is built in with Perception, but it isn’t the only intelligence you can use. As threats like ARTEX evolve, Perception can also act on third-party sources. For this post, we ran the same playbook against two sources: our in-product Microsoft Defender Activity Profile covering ARTEX abuse targeting the financial sector and a Wiz Research article covering ARTEX activity targeting IT and software vendors. A good threat article tells you what the attacker does. It can’t tell you whether you’re exposed or what to fix first and closing that gap is usually days of analyst work. With only the article as input, we evaluated how far Perception could take the analysis, from understanding the threat to identifying exposure and recommended actions. Everything ran in Microsoft’s internal simulation environment, built to reflect a typical enterprise setup. Because it is simulated, the findings below do not represent a real production deployment. Protect against a threat playbook From Microsoft Perception, we launched the Protect against a threat playbook, which takes one input: a threat article. Pick one from the Microsoft Defender drop-down or paste in a URL. The Threat Intelligence Agent goes first, analyzing the article to identify the threat actors, indicators, vulnerabilities, malware, tactics, and techniques behind the attack. From there, the Recon, Detection Authoring and Posture Prioritization Agents use its report to analyze the security posture and answer three questions: Am I exposed? Can I detect it? And what should I fix first? The result is a set of end-to-end recommendations for protecting your environment against the threat. Running it on Microsoft Defender threat intelligence We started with the Defender Activity Profile, ARTEX abuse expands as cybercriminals target financial sector , picked straight from the drop-down. Figure 1. Launching the Protect against a threat playbook in Perception. The Defender Activity Profile is picked as the only input, and the four agents that will run are listed before the session starts. The Threat Intelligence Agent identified the actor as Storm-3358, a financially motivated cluster based in Cambodia that has been going after financial-sector organizations, mostly in Southeast Asia, using ARTEX alongside conventional automation. It mapped 11 MITRE ATT&CK techniq
```

#### Corroborating sources (1)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Defending against ARTEX with Microsoft Perception
  - Published: 2026-11-29T18:15:41+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/
  - Summary: ARTEX attacks at machine speed. See how Microsoft Perception turns one threat article into exposure checks, detections, and prioritized fixes. The post Defending against ARTEX with Microsoft Perception appeared first on Microsoft Security Blog .

### Cluster 983946d994 — score 10

- Title: NCSC advises urgent action on migration to post-quantum cryptography
- Source: NCSC UK (government_authoritative)
- Published: 2026-12-02T12:00:00+00:00
- Link: https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
US advisory on migration to post-quantum cryptography highlights the importance of the NCSC's timelines for organisations to prepare their transition.
```

#### Full body

```
News Download & print article PDF Download & print article PDF NCSC advises urgent action on migration to post-quantum cryptography US advisory reinforces the need for organisations to take urgent action in line with NCSC timelines for migration to post-quantum cryptography. Richard Horne, NCSC CEO, said: “Today's advisory from our US counterparts, NSA, which discusses a threat to certain forms of cryptographic systems currently in use, reflects the importance of our advice that organisations with high value data, running critical systems, or with complex technical dependencies, should be working towards the NCSC's advised timelines to post-quantum cryptography (PQC) migration , with a particular focus on completing the highest priority actions by 1st January 2031. “Keeping to these deadlines will significantly increase the likelihood that your systems will be protected from any potential threats. “However, there are activities you can do now to build in protection, including adopting the NCSC’s recommendation PQC profiles for Transport Layer Security (TLS) and ensuring you understand your cloud provider’s plans for PQC. “For most users and systems, it remains important to improve their overall cyber resilience, while ensuring a measured approach to PQC migration is taken.” Further resources Guidance 20 Mar 2025 Timelines for migration to post-quantum cryptography Activities which organisations must carry out to migrate safely to post-quantum cryptography in the coming years. Blog Post 15 Oct 2026 Post-quantum updates to our TLS guidance The NCSC publishes its recommendations for configuring post-quantum cryptography in TLS. Now is time to migrate. Share and print this article Download & print article PDF Download & print article PDF Share Share Close share options Share on Facebook Share on LinkedIn Share on X Copy Link Published 2 December 2026 News type Statement Was this article helpful? Yes the article was helpful No the article was not helpful Close Feedback Form Back to top Share Close share options Share on Facebook Share on LinkedIn Share on X Copy Link
```

#### Corroborating sources (1)

- **NCSC UK** (government_authoritative)
  - Title: NCSC advises urgent action on migration to post-quantum cryptography
  - Published: 2026-12-02T12:00:00+00:00
  - Link: https://www.ncsc.gov.uk/news/ncsc-advises-urgent-action-on-migration-to-post-quantum-cryptography
  - Summary: US advisory on migration to post-quantum cryptography highlights the importance of the NCSC's timelines for organisations to prepare their transition.

### Cluster 075047dc49 — score 10

- Title: 30th November – Threat Intelligence Report
- Source: Check Point Research (threat_research_primary)
- Published: 2026-11-30T14:54:33+00:00
- Link: https://research.checkpoint.com/2026/30th-november-threat-intelligence-report/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng
- affected_industries: critical_infrastructure, financial_services, government
- affected_products: GitHub
- cve_ids: CVE-2026-120705, CVE-2026-123903, CVE-2026-129243, CVE-2026-76466
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng, active_exploitation
- affected_industries: financial_services, government, critical_infrastructure
- affected_products: GitHub
- cve_ids: CVE-2026-76466, CVE-2026-123903, CVE-2026-120705, CVE-2026-129243
- urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
For the latest discoveries in cyber research for the week of 30th November, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES The US Air Force’s computing platform has been breached by attackers who reportedly exploited an undisclosed software vulnerability. The incident disrupted application migrations and software updates, potentially exposing sensitive military, personnel, and […] The post 30th November – Threat Intelligence Report appeared first on Check Point Research .
```

#### Full body

```
FILTER BY YEAR 2026 2025 2024 2023 2022 2021 2020 2019 2018 2017 2016 30th November – Threat Intelligence Report November 30, 2026 https://research.checkpoint.com/2026/30th-november-threat-intelligence-report/ For the latest discoveries in cyber research for the week of 30th November, please download our Threat Intelligence Bulletin . TOP ATTACKS AND BREACHES The US Air Force’s computing platform has been breached by attackers who reportedly exploited an undisclosed software vulnerability. The incident disrupted application migrations and software updates, potentially exposing sensitive military, personnel, and logistics data. US officials claimed that mission-critical and classified systems remained unaffected. The UK’s Department for Work and Pensions (DWP) has confirmed a cyberattack involving an attempt to gain unauthorized access to its systems. The incident prompted the department to suspend several online pension and welfare services. No evidence of personal data compromise has been identified, and regular benefit and pension payments remained unaffected. Password manager firm 1Password has disclosed a cyberattack involving a compromised employee GitHub account. The attacker accessed backend systems and exfiltrated private source code and customer information, including names, email addresses, account details, and certain invitation and recovery tokens. Customer password vaults and encryption keys reportedly remained unaffected. FIFA, the international governing body of football, has confirmed a cyberattack involving unauthorized access to personal and business information. The Handsome Boy Hacking Club has claimed responsibility for the attack and reportedly published stolen data online. The group claims to have exfiltrated over 12GB of information, which FIFA has not verified. AI THREATS Switzerland has reported five AI-assisted cyberattacks against Swiss organizations, four of which resulted in successful intrusions. Three attacks targeted critical infrastructure operators, with two resulting in successful compromises. The attacks involved autonomous AI agents capable of identifying vulnerabilities and executing multiple attacks simultaneously. Researchers have uncovered a cybercriminal operation involving a jailbroken AI agent that targeted more than 50 organizations across Europe. The attacker exploited known vulnerabilities to compromise an insurance provider and exfiltrate approximately 8.6GB of data from municipalities and public institutions, including financial records and personal information. Researchers have identified attackers abusing Hugging Face’s AI-powered website builder to create 42 phishing pages impersonating 28 brands, including Microsoft, Google, PayPal, and major financial institutions. The fraudulent websites were designed to collect credentials, authentication codes, and payment information. All identified pages have since been removed or suspended. VULNERABILITIES AND PATCHES Cisco Expressway is affected by CVE-2026-76466, a critical vulnerability rated CVSS 9.8 that allows remote attackers to execute operating system commands with root privileges. The flaw affects clustered Expressway Core and Edge deployments, including physical and virtual appliances. Active exploitation has been confirmed, and security updates are available. Broadcom has released security updates addressing 23 vulnerabilities across VMware products, including four critical flaws. CVE-2026-123903, rated CVSS 9.8, allows remote attackers to bypass authentication in vCenter Server. The updates also address critical vulnerabilities affecting VMware ESX that could allow attackers to execute arbitrary code remotely. GeoServer has disclosed multiple vulnerabilities, including two actively exploited flaws, CVE-2026-120705 (CVSS 8.6) and CVE-2026-129243 (CVSS 8.8). The vulnerabilities allow unauthenticated attackers to access sensitive files and bypass security restrictions. Chaining the vulnerabilities with additional flaws coul
```

#### Corroborating sources (1)

- **Check Point Research** (threat_research_primary)
  - Title: 30th November – Threat Intelligence Report
  - Published: 2026-11-30T14:54:33+00:00
  - Link: https://research.checkpoint.com/2026/30th-november-threat-intelligence-report/
  - Summary: For the latest discoveries in cyber research for the week of 30th November, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES The US Air Force’s computing platform has been breached by attackers who reportedly exploited an undisclosed software vulnerability. The incident disrupted application migrations and software updates, potentially exposing sensitive military, personnel, and […] The post 30th November – Threat Intelligence Report appeared first on Check Point Research .

### Cluster 6da95f59d7 — score 10

- Title: The times, they are a-changing: A look at evolving third-party testing in the agentic AI era
- Source: Cisco Talos (threat_research_primary)
- Published: 2026-12-01T11:00:00+00:00
- Link: https://blog.talosintelligence.com/the-times-they-are-a-changing-a-look-at-evolving-third-party-testing-in-the-agentic-ai-era/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Third-party security product testing matters now more than ever. As capabilities develop and exploitation windows shrink, Talos proposes a future model for continuous independent assurance.
```

#### Full body

```
The times, they are a-changing: A look at evolving third-party testing in the agentic AI era By Ryan Liles Tuesday, December 1, 2026 06:00 On The Radar Security product testing requirements are changing rapidly. AI agents change how vulnerabilities are discovered, validated, and weaponized. The barrier to entry is being lowered as AI can reduce both the expertise and effort required in the attack process. Organizations face growing pressure to keep pace as agent capabilities develop and exploitation windows shrink. Independent evaluation matters now more than ever. It can assess how well vendor solutions work in representative customer environments, test whether implemented fixes work, and measure how quickly defenses respond to and contain an attack. The accompanying document is a deep dive into existing practices and proposes a future model for continuous independent assurance. It explores how adaptive testing and repeatable evidence can support better security decisions, alongside the research needed to establish what works and what it costs to sustain. Read here Share this post Related Content The Great Escape: Tradecraft insights from an agentic swarm November 25, 2026 06:00 The OpenAI-linked swarm activity in 2026 is fully traceable through public records. This blog analyzes its tradecraft and compares it to early signals and behaviors from current agentic attack activity seen in the wild. The challenge of defending against bulletproof dead drops on public blockchains November 18, 2026 06:00 The evolution of malware command-and-control (C2) infrastructure has shifted away from fragile, centralized servers and hardcoded domains toward resilient, decentralized blockchain networks that eliminate single points of failure. There's only so much code: the rise in vulnerability numbers October 20, 2026 11:31 The September Microsoft Patch Tuesday release included 975 vulnerability advisories. This month, 1,415 vulnerabilities were just dropped. Compared to a pre-June average of 100 a month, that increase is staggering. Where did they come from? And what does the future look like?
```

#### Corroborating sources (1)

- **Cisco Talos** (threat_research_primary)
  - Title: The times, they are a-changing: A look at evolving third-party testing in the agentic AI era
  - Published: 2026-12-01T11:00:00+00:00
  - Link: https://blog.talosintelligence.com/the-times-they-are-a-changing-a-look-at-evolving-third-party-testing-in-the-agentic-ai-era/
  - Summary: Third-party security product testing matters now more than ever. As capabilities develop and exploitation windows shrink, Talos proposes a future model for continuous independent assurance.

### Cluster 295364869c — score 10

- Title: Exploits and vulnerabilities in Q3 2026
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-12-01T10:00:35+00:00
- Link: https://securelist.com/vulnerabilities-and-exploits-in-q3-2026/122124/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage
- affected_products: GitHub
- cve_ids: CVE-2025-62593, CVE-2026-43503, CVE-2026-49869, CVE-2026-55255, CVE-2026-64849
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: apt_espionage
- affected_products: GitHub
- cve_ids: CVE-2025-62593, CVE-2026-49869, CVE-2026-55255, CVE-2026-64849, CVE-2026-43503
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
This report covers statistics on vulnerabilities, exploits, and C2 frameworks in Q3 2026. We continue to describe noteworthy vulnerabilities observed during the quarter, including issues in AI tools.
```

#### Full body

```
Content menu Close Subscribe Threat Response Table of Contents Statistics on registered vulnerabilities Exploitation statistics Windows and Linux vulnerability exploitation Most common published exploits Vulnerability exploitation in APT attacks C2 frameworks LLM/AI tool vulnerabilities Notable vulnerabilities CVE-2025-62593: a vulnerability in Ray (Ray-Project) CVE-2026-49869: a vulnerability in Kestra OSS CVE-2026-55255: a vulnerability in Langflow CVE-2026-64849: a vulnerability in MLflow CVE-2026-43503: the DirtyClone vulnerability Conclusion and advice Authors Alexander Kolesnikov It is no exaggeration to say that in Q3 2026 AI tools became a routine way to find and track vulnerabilities. The vulnerability landscape is badly out of balance: software vendors cannot keep up with the volume of security issues being found, mainly due to the widespread use of AI to hunt for them. As a result, attackers can learn about vulnerabilities well before patches are released. Statistics on registered vulnerabilities This section provides statistical data on registered vulnerabilities. The data comes from the Kaspersky vulnerability knowledge base. It contains data not only from the CVE database, but also from the Russian BDU database and the GitHub Advisory Database (GHSA), so figures for previous reporting periods may differ from those published in earlier reports. In Q3 2026, we continued to see a rapid increase in the number of registered vulnerabilities worldwide. Some vendors have even paused or changed the format of their vulnerability submission programs. The reasons are obvious: reports are increasingly being generated with AI tools, and vulnerabilities are now discovered many times faster than they can be verified and fixed. The rapid growth is also still fueled by the problem we described in the previous report : AI-generated code can reach production unreviewed because there is not enough time to review it. Total published vulnerabilities per month from 2022 through 2026 ( download ) The trend in vulnerability registration is becoming exponential. It will likely stop once validators appear that automatically check what new vulnerability reports actually contain. Next, let us look at the number of new critical vulnerabilities (CVSS > 9.0) for each month from Q1 2022 through the end of Q3 2026. Total critical vulnerabilities published per month from 2022 through 2026 ( download ) In Q3, the number of published critical vulnerabilities almost doubled compared with the previous reporting period. This correlates with the growth in the total number of vulnerabilities registered during the quarter. However, after peaking in August, the number of critical vulnerabilities dropped in September. We expect the number to continue decreasing next quarter. Such fluctuations are typical of the vulnerability landscape. They occur because some vulnerabilities have not yet been assigned a severity rating, or because the responsible disclosure window has not closed and details cannot yet be made public. Exploitation statistics This section presents statistics on exploit use in Q3 2026. The data comes from open sources and our telemetry. Windows and Linux vulnerability exploitation In Q3 2026, the researcher known as Nightmare Eclipse (or Chaotic Eclipse) continued to publish named vulnerabilities. The security issues they found earlier affected only Windows subsystems. Now, however, they have also started describing vulnerabilities in third-party products that rely on operating system features. So far, they have published a number of vulnerabilities in various security solutions for Windows. None of these were security issues that allow arbitrary code execution. At the time the technical details were published, none of them had been assigned a CVE ID. LegacyHive : a race condition in the User Profile Service (ProfSvc). Winning the race lets an attacker control what data the service loads into the Windows registry. No full exploitation of this v
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: Exploits and vulnerabilities in Q3 2026
  - Published: 2026-12-01T10:00:35+00:00
  - Link: https://securelist.com/vulnerabilities-and-exploits-in-q3-2026/122124/
  - Summary: This report covers statistics on vulnerabilities, exploits, and C2 frameworks in Q3 2026. We continue to describe noteworthy vulnerabilities observed during the quarter, including issues in AI tools.

### Cluster 8fedea28be — score 10

- Title: Your First 100 Days as CISO
- Source: Horizon3 Attack Research (offensive_vulnerability_research)
- Published: 2026-12-01T13:00:00+00:00
- Link: https://horizon3.ai/downloads/ebook/your-first-100-days-ciso-guide/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: government
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- affected_industries: government
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
A day-by-day guide for new CISOs on using offensive testing to find which weaknesses attackers can exploit, decide what to fix and what can wait, verify that fixes held, and show leadership measurable progress.
```

#### Full body

```
Your First 100 Days as CISO A day-by-day guide for new CISOs on using offensive testing to find which weaknesses attackers can exploit, decide what to fix and what can wait, verify that fixes held, and show leadership measurable progress. Horizon3 December 1, 2026 eBook Download the eBook Download the eBook A Guide to Uncovering Exploitable Exposure and Proving Progress The hardest part of being a CISO is knowing what not to fix. You inherit a remediation backlog, accepted risks, and assurances about security controls. Leadership expects your priorities. How will you decide which conclusions to trust, where to intervene, and what can wait? This practical guide for new CISOs shows how to use offensive testing to uncover exploitable exposure, connect findings to business consequences, and focus remediation on changes you can verify. Make Your First 100 Days Count Download the guide for practical advice on how to: Establish your baseline: Uncover exploitable weaknesses, unexpected connections, and gaps in inherited reporting. Decide what deserves attention: Identify changes that interrupt important attack paths and support defensible decisions about deferred work. Verify improvement: Check that fixes worked and address practices that could recreate the exposure. Lead with evidence: Build a day-100 readout showing verified progress, remaining exposure, and decisions leadership needs to make. Includes a CISO first 100 days checklist and four measures for answering: Are we becoming harder to attack? Build an exposure management approach grounded in evidence, with continuous offensive testing to keep priorities current beyond day 100. Download the Guide On this page Get a demo Your attack surface and the threat landscape are constantly evolving. Scale your security across cloud, on prem, and hybrid infrastructure with NodeZero. Get a demo On this page Get a demo Your attack surface and the threat landscape are constantly evolving. Scale your security across cloud, on prem, and hybrid infrastructure with NodeZero. Get a demo NodeZero® Platform Implement a continuous find, fix, and verify loop with NodeZero The NodeZero platform empowers your organization to reduce your security risks by autonomously finding exploitable weaknesses in your network, giving you detailed guidance around how to prioritize and fix them, and having you immediately verify that your fixes are effective. Explore NodeZero Related content eBook AI Changed the Economics of Cyberattacks October 30, 2026 AI has changed the speed, scale, and economics of cyberattacks. Learn why modern security requires continuous exposure management built around evidence, informed action, and verified outcomes. Factsheet Horizon3 + CrowdStrike: Prove. Prioritize. Verify. November 19, 2026 See how Horizon3 and CrowdStrike connect NodeZero exploitability intelligence with Falcon Next-Gen SIEM and Fusion SOAR to prove, prioritize, remediate, and verify exploitable risk. Factsheet NodeZero Federal October 2, 2026 Horizon3’s NodeZero Federal provides production-safe, autonomous penetration testing for federal agencies. Achieve continuous readiness with proven, exploitable findings and rapid retest validation.
```

#### Corroborating sources (1)

- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - Title: Your First 100 Days as CISO
  - Published: 2026-12-01T13:00:00+00:00
  - Link: https://horizon3.ai/downloads/ebook/your-first-100-days-ciso-guide/
  - Summary: A day-by-day guide for new CISOs on using offensive testing to find which weaknesses attackers can exploit, decide what to fix and what can wait, verify that fixes held, and show leadership measurable progress.

### Cluster fb79f1e583 — score 10

- Title: 10 Projects That Explain What Comes After ARTEX
- Source: Horizon3 Attack Research (offensive_vulnerability_research)
- Published: 2026-11-30T13:00:00+00:00
- Link: https://horizon3.ai/intelligence/blogs/what-comes-after-artex/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: GitHub
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- affected_products: GitHub
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
ARTEX didn't invent autonomous hacking. Ten public projects show how reverse engineering, vulnerability discovery, agent orchestration, and tool execution are converging, and what security teams should ask about each.
```

#### Full body

```
10 Projects That Explain What Comes After ARTEX ARTEX didn't invent autonomous hacking. Ten public projects show how reverse engineering, vulnerability discovery, agent orchestration, and tool execution are converging, and what security teams should ask about each. Horizon3 November 30, 2026 Blogs The next generation of offensive AI isn’t waiting for a single breakthrough. Its capabilities are already scattered across public repositories. Here’s what security teams should be paying attention to. If you’ve been following the coverage of ARTEX, you’d be forgiven for thinking somebody just invented autonomous hacking. Suddenly we’re discussing AI-driven intrusions as though attackers woke up one morning as recent as July, discovered large language models, and collectively decided to retire their keyboards. When in fact, we’ve been automating offensive security for decades. Kali Linux didn’t invent the techniques packaged inside it. Metasploit didn’t invent exploitation. And ARTEX didn’t invent the idea of multi-agent LLM workflows to pursue an attack objective. What these technologies changed was the accessibility, coordination, and efficiency of capabilities that previously required more manual effort. ARTEX is gaining notoriety because it represents another step in that progression: systems that can plan, execute, interpret feedback, and adapt their next actions with less continuous human direction. And unlike some of the more imaginative AI threat headlines circulating lately, we have actual evidence to examine. In October 2026, Google Threat Intelligence Group and Mandiant reported observing threat actors abusing ARTEX and other agentic offensive frameworks during real intrusions. Their findings included reconnaissance, lateral movement, and activity associated with exploitation and exfiltration preparation. That’s noteworthy, but the more revealing story is what happens when you examine the capabilities being developed separately (reverse engineering, vulnerability discovery, agent orchestration, tool execution, state management, and even techniques for testing the safeguards of the models themselves) and see what happens when they’re orchestrated together. But if you thought ARTEX was enough to make you stop sleeping, I invite you to go browse GitHub for an hour. Here are ten completely, publicly accessible projects and resources that deserve your attention just as much as ARTEX, what each actually does, and why defenders should care. Disclaimer: These are not ranked by danger or preference, and inclusion does not imply malicious development or observed criminal use. The list includes offensive-security frameworks, dual-use research tools, and one ecosystem directory. Capabilities are drawn from published documentation and threat research, not independent product benchmarking. 1. REA: Reverse engineering becomes an agent-accessible workflow Repository: https://github.com/morluto/rea Reverse engineering has traditionally required a particular combination of technical expertise, patience, and an extraordinary tolerance for staring at disassembly. But REA, short for Reverse Engineer Anything, connects AI agents to workflows for inspecting binaries, applications, websites, and runtime behavior. Its documented integrations include established reverse-engineering environments such as Ghidra and IDA, alongside analysis of JavaScript, .NET, Android applications, and other artifacts. The interesting development isn’t that AI can suddenly understand every binary (it can’t). The interesting development is that an agent can request analysis, examine returned evidence, and decide what to investigate next. That changes the economics of software analysis. A researcher can delegate repetitive investigation while concentrating on the difficult interpretive work. An adversary may find similar efficiencies when investigating applications or components they want to target. What defenders should ask: How much confidence do we have in the securi
```

#### Corroborating sources (1)

- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - Title: 10 Projects That Explain What Comes After ARTEX
  - Published: 2026-11-30T13:00:00+00:00
  - Link: https://horizon3.ai/intelligence/blogs/what-comes-after-artex/
  - Summary: ARTEX didn't invent autonomous hacking. Ten public projects show how reverse engineering, vulnerability discovery, agent orchestration, and tool execution are converging, and what security teams should ask about each.

### Cluster 42678bc568 — score 10

- Title: Threat Intelligence Lifecycle: 6 Phases
- Source: Recorded Future (threat_research_primary)
- Published: 2026-12-02T00:00:00+00:00
- Link: https://www.recordedfuture.com/blog/threat-intelligence-lifecycle-phases
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Learn the six phases of the cyber threat intelligence lifecycle and how the intelligence cycle turns threat data into actionable intelligence.
```

#### Full body

```
What Are the 6 Phases of the Threat Intelligence Lifecycle? Threat intelligence is most useful when it answers a specific security question and reaches the people who can act on it. The threat intelligence lifecycle organizes that work into six phases: direction, collection, processing, analysis, dissemination and feedback. Together, these phases help security teams move from raw information to intelligence that supports decisions. Editor’s Note: This article is adapted from Chapter Two, “The Threat Intelligence Lifecycle,” in the second edition of The Threat Intelligence Handbook: Moving Toward a Security Intelligence Program . What Is the Threat Intelligence Lifecycle? The threat intelligence lifecycle is a recurring process for translating security requirements and threat data into intelligence that supports decision-making. Teams define what they need to know, gather relevant information, prepare and analyze it, share the resulting intelligence with the right audience and use feedback to inform future work. The model draws from the traditional intelligence cycle , which has long been used to organize the process of turning information into intelligence. Feedback can create new questions and requirements, allowing the intelligence process to continue as needs change. The 6 Phases of the Threat Intelligence Lifecycle Recorded Future’s model organizes the threat intelligence lifecycle into six phases: direction, collection, processing, analysis, dissemination and feedback. Each addresses a different part of the intelligence process, from deciding what the organization needs to know to assessing whether the finished intelligence met that need. 1. Direction Direction sets the goals and intelligence requirements for the program. Teams identify the assets and business processes that matter most, consider the potential impact of disruption or loss and determine which risks deserve priority. They can then turn those priorities into questions the intelligence effort can answer. For example, an organization concerned about adversaries targeting its data might ask: “Which threat actors are actively showing interest in our organization or industry?” Clear requirements give the collection phase a defined purpose. 2. Collection Collection gathers the information needed to address the intelligence requirements. Sources can include internal security telemetry, threat feeds and reports, open source intelligence , human sources and closed forums . Collected material can include raw threat data , such as indicators or leaked credentials, as well as finished intelligence reports from trusted sources. The mix of sources depends on the question being investigated. Collection should stay tied to the requirement so analysts do not spend time processing information that has little relevance to the organization. 3. Processing Processing prepares collected information for analysis or use by security systems. This can include normalizing formats, removing duplicate information, extracting indicators, connecting related records and adding context from other sources. Automation can handle many repeatable processing tasks at scale. For example, indicators extracted from a threat report can be cross-referenced with other sources and fed into security tools for investigation or action. 4. Analysis Analysis determines what processed information means and why it matters to the organization. Analysts assess context, credibility and possible impact, then turn those findings into intelligence that can support a decision. Automated tools and AI can assist with tasks such as correlation, prioritization and summarization. Human judgment remains important when evidence is incomplete, findings conflict or the organization must decide what action to take. 5. Dissemination Dissemination gets finished intelligence to the people and systems that can use it. The format, level of detail and timing depend on the consumer. A SOC analyst may need technical context inside sec
```

#### Corroborating sources (1)

- **Recorded Future** (threat_research_primary)
  - Title: Threat Intelligence Lifecycle: 6 Phases
  - Published: 2026-12-02T00:00:00+00:00
  - Link: https://www.recordedfuture.com/blog/threat-intelligence-lifecycle-phases
  - Summary: Learn the six phases of the cyber threat intelligence lifecycle and how the intelligence cycle turns threat data into actionable intelligence.

### Cluster 22f1e25ff6 — score 10

- Title: Tracking the Evolving Infrastructure Behind AI-Assisted Attacks
- Source: Recorded Future (threat_research_primary)
- Published: 2026-12-01T00:00:00+00:00
- Link: https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: financial_services
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: financial_services
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Explore Insikt Group research on AI-assisted attack infrastructure, tracking rapidly rotating hosting networks for ARTEX AI and CyberStrikeAI.
```

#### Full body

```
Tracking the Evolving Infrastructure Behind AI-Assisted Attacks Summary Insikt Group’s tracking shows that AI-assisted offensive tools remain widely deployed, even after their developers restricted access to some of them. ARTEX AI, linked to attacks against South Korean financial institutions, remained the most commonly observed framework in late November 2026. The total number of hosts running ARTEX AI or similar tools changed little over the month, but this does not mean hosting infrastructure was consistent: around 40% of hosts observed in the last week of November were not seen in the first week, suggesting frequent host turnover. This means that up-to-date information on hosting infrastructure is critical to defending against these AI-assisted tools. A list of suspicious hosts can become stale within days, while new ones continue to appear. Insikt Group consistently validates these tools’ online management panels daily and tracks the networks where they are hosted. Customers can use Recorded Future’s Network Intelligence to identify communication between their own networks and validated infrastructure associated with these tools, even as that infrastructure changes. AI-Assisted Tools Remain in Use Insikt Group tracks AI-assisted cyber tools to help identify suspicious activity related to automated probing of security weaknesses. While these tools are intended to help defenders better understand their own attack surface, threat actors have adopted them to find and exploit weaknesses in target networks. By tracking validated infrastructure associated with these tools, Insikt Group provides customers with indicators that alert them when the tools are being used. Between the first and last weeks of November 2026, the average daily number of internet-facing hosts running a validated management panel for ARTEX AI or CyberStrikeAI fell by 1.7%. (A management panel is the online interface used to operate a cyber tool. Insikt Group identifies a host when it confirms that one of these panels is running on internet-facing infrastructure.) At first glance, this finding suggests little movement in this space. But a closer look shows that the hosts themselves were turning over quickly. On an average day in the final week of November, approximately 40% of the hosts had not appeared at all during the first week, suggesting that threat actors are rapidly rotating infrastructure to avoid detection. The tools themselves remain available despite efforts to restrict access. ARTEX AI’s developer announced in October that the project would become closed-source after the tool was used in attacks on South Korean financial institutions, though public copies of the original code remain available. ThreatBook withdrew CyberStrikeAI’s open-source version on November 26, but its enterprise edition and public copies of the original code remain available. ARTEX AI was the most commonly observed framework in November, accounting for 66.5% of hosts with a validated offensive framework panel between November 1 and 28. CyberStrikeAI accounted for 19.9%, followed by PentAGI at 8.5%, ScopeSentry at 3.7%, and AutoCVE at 2.5%. These shares overlap because some hosts ran more than one framework. Figure 1: Share of hosts with a validated agentic offensive framework panel, by framework, November 1–28, 2026 (Source: Recorded Future) The Infrastructure Changes Quickly The total number of validated ARTEX AI and CyberStrikeAI hosts stayed relatively steady, but individual hosts frequently disappeared from view as new ones emerged. This means defenders relying on a fixed list of suspicious internet addresses could quickly lose sight of the activity. A list compiled in early November would have missed four in ten hosts validated on an average day at the end of the month. Insikt Group assesses that operators may be rapidly setting up and decommissioning these servers, potentially via automated deployment. The lifespan of individual panels was also short. Half of the new A
```

#### Corroborating sources (1)

- **Recorded Future** (threat_research_primary)
  - Title: Tracking the Evolving Infrastructure Behind AI-Assisted Attacks
  - Published: 2026-12-01T00:00:00+00:00
  - Link: https://www.recordedfuture.com/blog/ai-assisted-attack-infrastructure
  - Summary: Explore Insikt Group research on AI-assisted attack infrastructure, tracking rapidly rotating hosting networks for ARTEX AI and CyberStrikeAI.

### Cluster 2df2cf8101 — score 10

- Title: When Digital Risk Becomes Organizational Risk: Connecting Brand and Network Intelligence
- Source: Recorded Future (threat_research_primary)
- Published: 2026-11-30T00:00:00+00:00
- Link: https://www.recordedfuture.com/blog/digital-organizational-risk
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, data_breach, ransomware_extortion
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, credential_theft, data_breach
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Discover how combining Malicious Traffic Analysis and Digital Risk Protection helps organizations anticipate and mitigate ransomware threats.
```

#### Full body

```
When Digital Risk Becomes Organizational Risk: Connecting Brand and Network Intelligence Anticipating ransomware before encryption can come down to getting the right alert at the right time, even on infrastructure you may not know you own. This was the case for one Recorded Future customer. It started as one alert among the countless alerts a SOC handles each day: likely data exfiltration from a subsidiary to a Cobalt Strike C2 server associated with ransomware groups. The security team triaged it immediately and cut off exfiltration to cloud storage. That early detection prevented a potential encryption event. When the organization later appeared on a ransomware group’s leak site, the team knew the extortion claim traced back to an incident they had already contained. The alert came from Recorded Future Malicious Traffic Analysis (MTA), rooted in the comprehensiveness of the Intelligence Graph®. It tied the C2 to ransomware activity and identified subsidiary-owned infrastructure, giving the team a wider exposure net to catch the attack before encryption. That single event highlighted the importance of advanced detection with MTA, a feature of Recorded Future’s Cyber Operations solution. It also highlighted the importance of closing the attribution gap when an alert triggered for the brand name on a ransomware extortion site, a feature of Recorded Future’s Digital Risk Protection (DRP) . When paired together, these two key solutions within the Recorded Future Platform provide robust intelligence to close the loop on security incidents and mitigate future attacks from the threat actors most likely to target your organization. Credential theft and data exposure Ransomware affiliates often walk in the front door, using stolen credentials obtained from infostealer malware on accounts without multi-factor authentication. Those credentials come from somewhere: infostealer logs, breach dumps, or exposed code on a public code repository. Recorded Future’s Insikt Group, in its H1 2026 malware and vulnerability trends analysis , found that threat actors also abuse developer tools, exposed software, and trusted workflows to steal credentials and blend into normal activity. The identity monitoring use case in DRP helps organizations get ahead of these threats by providing early notification when compromised credentials, browser session cookies, or infostealer logs are identified, with the ability to immediately enforce password resets to mitigate risk. With the code repository monitoring use case, Recorded Future commonly identifies published access keys and API tokens as well as leaked credentials. In the age of AI, it’s noteworthy that in many cases, the leaked information isn’t even published by humans. A 2025 study conducted by Anthropic covering 128,000 public repositories detected coding-agent activity in an estimated 16-23% of projects as of the end of October 2025. In fact, a Recorded Future customer recently confirmed this exact threat, stating that code repository monitoring had “surfaced internal data leakage tied to ungoverned AI (vibe-coding) usage.” Organizing dark web pre-attack signals Sometimes pre-attack signals aren’t as easy to identify as a leaked access key or stolen credential. The dark web is especially noisy. Threat actors mention organizations on dark web forums in many ways, from naming a company directly to vaguely referencing the target organization in an advertisement for their products or services. Any reference that matches a monitored keyword generates a detection, and detections become alerts once they cross a configured risk threshold. The triage agent then reaches a verdict on these results, surfacing only the alerts worthy of an analyst's attention based on factors like intent and relevance. Each alert includes a verdict, immediate takeaways, and a response plan. Together, these solve two major problems for organizations drowning in alerts: prioritization and actionability. Let’s pretend we are looking
```

#### Corroborating sources (1)

- **Recorded Future** (threat_research_primary)
  - Title: When Digital Risk Becomes Organizational Risk: Connecting Brand and Network Intelligence
  - Published: 2026-11-30T00:00:00+00:00
  - Link: https://www.recordedfuture.com/blog/digital-organizational-risk
  - Summary: Discover how combining Malicious Traffic Analysis and Digital Risk Protection helps organizations anticipate and mitigate ransomware threats.

### Cluster 5e2a708643 — score 10

- Title: Answering your questions about Anthropic's lattice cryptography results
- Source: Trail of Bits (offensive_vulnerability_research)
- Published: 2026-12-01T18:30:00+00:00
- Link: https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Anthropic/Claude
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- affected_products: Anthropic/Claude
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Anthropic’s recently posted quantum algorithms for module lattices do not break lattice-based cryptography. Cryptographers will need to study them further, as they raise important questions about the theoretical security of lattice-based systems, but no practical attack exists. We recommend no immediate action for those deploying ML-KEM, ML-DSA, or FN-DSA. This FAQ explains our reasoning. Understanding the results What happened? Anthropic announced quantum algorithms that it claims can more efficiently solve abstract lattice cryptography problems that cryptographers previously believed were hard. Systems based on these problems are already deployed, so the new algorithms have cryptographers concerned about their quantum security. The results are asymptotic, meaning they improve performance for extremely large input sizes, but they do not immediately impact the security of deployed cryptography. Why should I care? If you are a cryptography researcher, this is a new line of attack that w
```

#### Full body

```
Page content Anthropic’s recently posted quantum algorithms for module lattices do not break lattice-based cryptography. Cryptographers will need to study them further, as they raise important questions about the theoretical security of lattice-based systems, but no practical attack exists. We recommend no immediate action for those deploying ML-KEM, ML-DSA, or FN-DSA. This FAQ explains our reasoning. Understanding the results What happened? Anthropic announced quantum algorithms that it claims can more efficiently solve abstract lattice cryptography problems that cryptographers previously believed were hard. Systems based on these problems are already deployed, so the new algorithms have cryptographers concerned about their quantum security. The results are asymptotic, meaning they improve performance for extremely large input sizes, but they do not immediately impact the security of deployed cryptography. Why should I care? If you are a cryptography researcher, this is a new line of attack that will need to be characterized and explored. This result raises many questions about structured lattices and their security against quantum computers. If you deploy post-quantum cryptography, take this as advance notice that standards bodies may or may not change their recommendations at some point in the future. This is not something you need to address immediately. If you are neither, you do not need to worry about this right now. What is the attack? Lattices are a type of mathematical object, and lattice cryptography studies both structured lattices, which have special algebraic properties that make implementations more efficient, and generic lattices, which do not. The most practical attacks on lattice cryptography essentially ignore that special structure, assuming structured lattices are as hard to break as generic lattices. The new research claims that when the algebraic structure is a power-of-two cyclotomic ring with extremely large degree, then the structured lattice is actually easier to break, and therefore less secure, than a similarly sized generic lattice. Standardized lattice schemes use power-of-two cyclotomic rings with fixed degrees of 256, 512, or 1024 1 , which are much smaller than the extremely large degrees required for this attack, so these asymptotic results do not affect the security of deployed parameters. Standardization Which NIST-standardized algorithms are potentially involved? The standards ML-KEM ( FIPS 203 ), ML-DSA ( FIPS 204 ), and FN-DSA (FIPS 206 2 ) all involve low-rank module lattices over power-of-two cyclotomic rings, and their security analyses could be affected by these results. ML-KEM and ML-DSA are based on the Module LWE problem, and FN-DSA is based on the NTRU problem. These results do not break these standardized algorithms, but their key strengths should be reassessed in light of the new results. Does the result break the cryptography standards ML-KEM, ML-DSA, or FN-DSA? Not yet. Although ML-KEM, ML-DSA, and FN-DSA use module lattices of small rank over power-of-two cyclotomic rings, there are additional considerations. Concrete resource estimates and parameters like the modulus value, error magnitude, and lattice rank all have an outsized impact on whether an attack succeeds, and Anthropic’s paper explicitly says that their attacks are not practical for the parameter sets of ML-KEM and ML-DSA. However, since the described attack targets the same class of post-quantum algorithms that have been standardized by NIST, cryptographers are worried that standardized algorithms could be affected if the attack is improved. Where are ML-KEM, ML-DSA, and FN-DSA used? Even though ML-KEM was standardized relatively recently, it has already been deployed in many large-scale systems. It is standardized as part of TLS and is supported by most web servers and browsers, including Chrome and Safari. ML-KEM also frequently appears in post-quantum designs, like the messaging protocols used by Signal and iM
```

#### Corroborating sources (1)

- **Trail of Bits** (offensive_vulnerability_research)
  - Title: Answering your questions about Anthropic's lattice cryptography results
  - Published: 2026-12-01T18:30:00+00:00
  - Link: https://blog.trailofbits.com/2026/12/01/answering-your-questions-about-anthropics-lattice-cryptography-results/
  - Summary: Anthropic’s recently posted quantum algorithms for module lattices do not break lattice-based cryptography. Cryptographers will need to study them further, as they raise important questions about the theoretical security of lattice-based systems, but no practical attack exists. We recommend no immediate action for those deploying ML-KEM, ML-DSA, or FN-DSA. This FAQ explains our reasoning. Understanding the results What happened? Anthropic announced quantum algorithms that it claims can more efficiently solve abstract lattice cryptography problems that cryptographers previously believed were hard. Systems based on these problems are already deployed, so the new algorithms have cryptographers concerned about their quantum security. The results are asymptotic, meaning they improve performance for extremely large input sizes, but they do not immediately impact the security of deployed cryptography. Why should I care? If you are a cryptography researcher, this is a new line of attack that w

### Cluster 5620f33b26 — score 10

- Title: Port of Rotterdam Authority discloses data breach after cyberattack
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-03T09:08:34+00:00
- Link: https://www.bleepingcomputer.com/news/security/port-of-rotterdam-authority-investigates-data-breach-exposing-employee-info/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, ddos
- actor_attribution: NoName057(16)
- affected_industries: critical_infrastructure, government, manufacturing_industrial
- affected_products: AWS
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, ddos
- actor_attribution: NoName057(16)
- affected_industries: government, critical_infrastructure, manufacturing_industrial
- affected_products: AWS
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
The Port of Rotterdam Authority says that threat actors have gained access to employees' personal information in a recent cyberattack. [...]
```

#### Full body

```
Port of Rotterdam Authority discloses data breach after cyberattack By Sergiu Gatlan December 3, 2026 04:08 AM 0 IMAGE: KEES TORN/PORT OF ROTTERDAM AUTHORITY The Port of Rotterdam Authority says that threat actors have gained access to employees' personal information in a recent cyberattack. As the entity that manages and operates Europe's largest seaport, the Port of Rotterdam Authority is owned by the Municipality of Rotterdam and the Dutch State, maintains the port's infrastructure, and leases land to private terminal operators, logistics firms, and industrial companies. The Port Authority employs over 1,400 people and reported a turnover of approximately €940 million. In a Monday statement, the company said it secured its systems immediately after detecting the breach and informed affected people that the exposed information includes the names, job titles, business telephone numbers, and email addresses of affected employees. "Following the initial indications of a cyber incident, measures were immediately taken to protect internal systems and inform employees. Experts from the Port Authority are investigating the incident together with external specialists," the Port Authority said . While it has yet to share further details about the incident, including when it was detected, who was behind the attack, and how many employees had their data stolen, the Port Authority said that its operations were not impacted and the attackers didn't gain access to customer data. "The incident has no impact on the handling of shipping traffic in the Port of Rotterdam. There are also no indications that other parties in the port area have been affected or that third-party data, including customers and suppliers, has been accessed," it noted. BleepingComputer reached out to the Port of Rotterdam Authority with further questions about the incident, but a response was not immediately available. Although the Port Authority has had no other major publicly disclosed data breaches before this incident, a distributed denial-of-service (DDoS) attack took its website offline in June 2023 . The DDoS attack was claimed by NoName057(16) , a group of Pro-Russian hackers that launched in March 2022 after Russia invaded Ukraine. Since it surfaced, NoName057(16) has also targeted government agencies, transportation services, banks, defense firms, media outlets, energy suppliers, and NATO websites, causing temporary disruptions to critical services across Europe. In July 2025, an international law enforcement operation dubbed "Operation Eastwood" led to the arrest of two NoName057(16 ) suspects and the takedown of over 100 servers hosting the group's infrastructure. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Energy giant ENGIE discloses data breach affecting customers Japan's largest power company JERA hacked, operations unaffected Insurance provider Pacific Blue Cross investigates cyberattack RuneScape dev discloses breach, warns players to change passwords easyDNS data breach exposes customer personal info, AWS keys
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Port of Rotterdam Authority discloses data breach after cyberattack
  - Published: 2026-12-03T09:08:34+00:00
  - Link: https://www.bleepingcomputer.com/news/security/port-of-rotterdam-authority-investigates-data-breach-exposing-employee-info/
  - Summary: The Port of Rotterdam Authority says that threat actors have gained access to employees' personal information in a recent cyberattack. [...]

### Cluster 1b300d550f — score 10

- Title: Osaic Wealth data breach impacts personal info of 3.3 million people
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-02T22:32:39+00:00
- Link: https://www.bleepingcomputer.com/news/security/osaic-wealth-data-breach-impacts-personal-info-of-33-million-people/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, data_breach, phishing_social_eng, ransomware_extortion
- affected_industries: financial_services
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, credential_theft, data_breach
- affected_industries: financial_services
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Independent broker-dealer and investment adviser Osaic Wealth is notifying customers about a security breach that exposed sensitive personal information. [...]
```

#### Full body

```
Osaic Wealth data breach impacts personal info of 3.3 million people By Bill Toulas December 2, 2026 05:32 PM 0 Independent broker-dealer and investment adviser Osaic Wealth is notifying customers about a security breach that exposed sensitive personal information. The company says that unauthorized access to its systems occurred between November 1 and 9, an interval confirmed with the help of an external expert on November 11. After reviewing the records potentially accessed by the attacker, Osaic Wealth confirmed four days later that the following data types may have been exposed: Full name Social Security number Account number Phone number Email address Other information provided to Osaic Osaic Wealth, Inc. is a large U.S. brokerage and investment advisory firm that helps clients buy and sell investments, and provides portfolio management, financial planning, and retirement advice. The company manages over $810 billion in assets for 10,000 financial professionals and has served 4 million clients as of October 2026. “The forensic investigation has determined that an unauthorized party accessed the Osaic systems involved between November 1, 2026, and November 9, 2026, and accessed certain data accessible through these systems,” reads the notification to impacted clients . “The systems involved were remediated to prevent further unauthorized access.” According to the data breach portal of the Attorney General of Texas, the Osaic Wealth data breach is affecting a total of 3,336,120 individuals. Apart from the information listed as potentially exposed, the Texas Attorney General's portal also includes financial details such as account numbers and credit or debit card numbers, which increase the risk of phishing attacks. To address this concern, the company is offering impacted clients 12 months of free credit monitoring across all three credit bureaus, plus fraud assistance through Cyberscout, with a 90-day enrollment deadline. Osaic advises clients to be wary of unsolicited communications, review their account statements and credit reports, and report any suspicious activity to the appropriate authorities. The company has not shared any details about how the breach occurred and whether it has identified or engaged with the threat actors. At the time of writing, no ransomware group has claimed the attack on Osaic Wealth. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Baker Tilly notifies clients of data breach at third-party provider DreamHost confirms data breach exposed FTP logins and webmail sessions ASOS links data breach to social engineering attack, credential theft Advantest confirms personal information stolen in ransomware attack German drugstore dm discloses Bazaarvoice customer data breach
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Osaic Wealth data breach impacts personal info of 3.3 million people
  - Published: 2026-12-02T22:32:39+00:00
  - Link: https://www.bleepingcomputer.com/news/security/osaic-wealth-data-breach-impacts-personal-info-of-33-million-people/
  - Summary: Independent broker-dealer and investment adviser Osaic Wealth is notifying customers about a security breach that exposed sensitive personal information. [...]

### Cluster 9c460436e6 — score 10

- Title: Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-03T06:44:42+00:00
- Link: https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-136858

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain, web_shell_backdoor, zero_day
- affected_industries: critical_infrastructure
- affected_products: Anthropic/Claude, Drupal, VMware
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-136858, CVE-2026-63077
- urgency_signals: no_patch_yet, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: supply_chain, zero_day, web_shell_backdoor
- affected_industries: critical_infrastructure
- affected_products: Drupal, Anthropic/Claude, VMware
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-136858, CVE-2026-63077
- urgency_signals: zero_day, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
JetBrains on Wednesday disclosed a critical security flaw impacting on-premises versions of TeamCity that could be exploited to bypass authentication and take over authorized build agents. The vulnerability, tracked as CVE-2026-136858, carries a CVSS score of 9.1 out of a maximum of 10.0. "If exploited, this vulnerability may allow an unauthenticated attacker who can reach a TeamCity server
```

#### Full body

```
Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication  Ravie Lakshmanan  Dec 03, 2026 DevOps / Vulnerability JetBrains on Wednesday disclosed a critical security flaw impacting on-premises versions of TeamCity that could be exploited to bypass authentication and take over authorized build agents. The vulnerability, tracked as CVE-2026-136858 , carries a CVSS score of 9.1 out of a maximum of 10.0. "If exploited, this vulnerability may allow an unauthenticated attacker who can reach a TeamCity server over HTTP(S) to impersonate an existing authorized build agent," JetBrains said in an alert. "An attacker could intercept builds, access build secrets, and tamper with build results and artifacts." "A successful exploitation could displace a legitimate build agent and intercept builds assigned to it. This can expose credentials and other secrets passed to the agent. An attacker could also falsify build results or publish tampered artifacts. Downstream builds that consume those artifacts could execute attacker-supplied code." The attacker does not require authentication or a TeamCity user account, the company said. All TeamCity On-Premises versions are vulnerable to the flaw. It has been patched in versions 2026.1.7, 2026.2.3, and 2026.3. Customers are recommended to update their servers to one of the patched versions. JetBrains has also made a security patch plugin available for those who are unable to apply the update without restarting the TeamCity server. The plugin is available for TeamCity 2021.2 or later. No action is required for TeamCity Cloud users. As additional mitigation, the company is advising that users configure their reverse proxy to allow requests to /app/agents and its subpaths only from IP addresses where they expect legitimate build agents to originate. "Include the outbound addresses used by cloud agents and any NAT gateways they connect through," it noted. JetBrains also noted that there is no evidence of active exploitation of the flaw. It credited security researcher Jiawei Guo for responsibly disclosing the issue on November 24, 2026. The disclosure comes nearly four months after another critical vulnerability in the same product ( CVE-2026-63077 , CVSS score: 9.8), was weaponized in real-world attacks, according to the U.S. Cybersecurity and Infrastructure Security Agency (CISA). Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Authentication bypass , CI/CD Security , DevOps , JetBrains , Supply Chain Security , Vulnerability ⚡ Top Stories This Week OpenAI and Cisco Unveil AI-Assisted Linux Security Tool to Block Exploits Before Patching Google Researcher Shows How a Single Bit Change in .NET Files Bypassed Windows Code Integrity VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps ⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle ThreatBook Kills Open-Source Version of CyberStrikeAI After Hackers Use It to Automate Attacks Critical Erlang/OTP TLS Flaw Could Let Attackers Impersonate Servers and Intercept Encrypted Traffic Microsoft Store App Found Delivering Vinci RAT Capable of Remote System Control Switzerland Confirms AI-Assisted Cyberattacks Breached Critical Infrastructure Operators Unpatched Cacti Zero-Day Enables RCE in Just Four HTTP Requests via Guest Access ThreatsDay: 10M NGINX Services at Risk, 250+ Malicious Extension
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication
  - Published: 2026-12-03T06:44:42+00:00
  - Link: https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html
  - Summary: JetBrains on Wednesday disclosed a critical security flaw impacting on-premises versions of TeamCity that could be exploited to bypass authentication and take over authorized build agents. The vulnerability, tracked as CVE-2026-136858, carries a CVSS score of 9.1 out of a maximum of 10.0. "If exploited, this vulnerability may allow an unauthenticated attacker who can reach a TeamCity server

### Cluster d72e8c9c7d — score 10

- Title: How Elastic’s SOC decided to let AI close 12% of cases on its own
- Source: Elastic Security Labs (detection_response_operations)
- Published: 2026-12-03T10:17:36+00:00
- Link: https://www.elastic.co/security-labs/blog/ai-alert-triage-auto-close-soc-cases
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
The post breaks down our AI alert triage accuracy at every confidence level and includes the ES|QL query that produced it, ready to run against your own cases.
```

#### Full body

```
Blog How Elastic’s SOC decided to let AI close 12% of cases on its own The post breaks down our AI alert triage accuracy at every confidence level and includes the ES|QL query that produced it, ready to run against your own cases. December 03, 2026 Maggie Musquez AI & Automation Operations Part of the series : Customer Zero In this series Share Our AI alert triage agents now close 12% of security operations center (SOC) cases without an analyst, and analysts clear another 16% with a single click. A case auto-closes only if it’s medium severity, has a benign verdict, carries 90% or higher AI confidence, is a common alert type, and has similarities to a case that an analyst already closed by hand. All five conditions must be met every time. Plus, auto-closed cases never count as history for later cases, so every auto-closure traces back to a human decision. In Part 1 of our series on Elastic’s agentic SOC , we covered how we took AI alert triage from 60% to 92% accuracy, and we explain the agents and case custom fields in more detail. In today’s post, we go through the confidence scale that we wrote into the agent prompt and the 30 days of accuracy data that set the 90% threshold. We also cover the Elasticsearch Query Language (ES|QL) Investigation Trail, which adds every query that an agent ran to the case comments, and the workflow condition that does the threshold check. Running Elastic Agent Builder in our own SOC as Customer Zero At Elastic, our internal SOC operates as Customer Zero, meaning that we’re the first and most demanding user of every feature we ship. We run the newest versions of Elastic Security and Elastic Agent Builder in our production environment, often before they reach general availability (GA), across a globally distributed fleet of laptops and servers, as well as cloud workloads. The workflows and agent configurations shown in this post reflect our setup as of version 9.5.5. How we set the AI confidence scale for alert triage An important part of the auto-closure step is making sure that the AI confidence guidance inside our L1 Investigation Agent was clear. If a medium-severity alert has an AI verdict with 90% or higher confidence and meets all of the criteria discussed below, it auto-closes. For this reason, it’s important to set clear guidelines for what our agent counts as 90%+ confidence. Following is an excerpt from the Custom Instructions prompt that we give the Investigation Agent, showing its confidence scale for benign and suspicious verdicts. Only the benign tiers at 90% and above can auto-close. BENIGN scale (True Positive - Benign / False Positive - Benign): 0-69% - Needs user confirmation or more analyst research but no signs of malicious indicators 70-89% - Most of the steps in the investigation guide confirm this is benign but not all steps could be completed. List completed vs. total steps (STEPS_COMPLETED: x/y). If the investigation guide specifies you need user confirmation you must not exceed 89%. 90-94% - All investigation guide steps completed successfully (null or empty results do not qualify), none show malicious indicators. You see near-match cases in the past matching this activity. 95-97% - A prior analyst-closed benign case for the SAME rule shares the same entity (user, service account, host, or IP/IP block) AND the same behavior. It seems to be related to this activity. Cite the case ID and matched fields. 98-99% - Previous analyst-closed benign case with exact same detection, user and 2 other fields that are the same and within a 1 hour timeframe from the original event. Closures noted as unconfirmed, merged, batch-closed, or auto-closed do NOT qualify for 90%+. SUSPICIOUS scale (True Positive - Suspicious): 0-74% - Policy-violating or PUA software, or unauthorized activity, that needs user confirmation based on past similar cases. 75-84% - Requires >= 1 positive malicious indicator. "Could not verify ownership or attribution" alone is NOT an indicator. 85-94% - Multiple m
```

#### Corroborating sources (1)

- **Elastic Security Labs** (detection_response_operations)
  - Title: How Elastic’s SOC decided to let AI close 12% of cases on its own
  - Published: 2026-12-03T10:17:36+00:00
  - Link: https://www.elastic.co/security-labs/blog/ai-alert-triage-auto-close-soc-cases
  - Summary: The post breaks down our AI alert triage accuracy at every confidence level and includes the ES|QL query that produced it, ready to run against your own cases.

### Cluster 3952bd6ae9 — score 9

- Title: Backdoored PHP Obfuscator, (Sun, Nov 29th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-11-30T16:34:34+00:00
- Link: https://isc.sans.edu/diary/rss/33556
- Fetch status: fetch_failed:HTTPError
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
There are many reasons why someone would obfuscate backdoors. Few of them are "good". Many websites offer easy-to-use web-based tools to obfuscate PHP code. One of our readers, Patrick Scholing from DNSBunker.org , spotted an interesting one that does a bit more than simply obfuscate code: obfuscator[.]tools.
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: Backdoored PHP Obfuscator, (Sun, Nov 29th)
  - Published: 2026-11-30T16:34:34+00:00
  - Link: https://isc.sans.edu/diary/rss/33556
  - Summary: There are many reasons why someone would obfuscate backdoors. Few of them are "good". Many websites offer easy-to-use web-based tools to obfuscate PHP code. One of our readers, Patrick Scholing from DNSBunker.org , spotted an interesting one that does a bit more than simply obfuscate code: obfuscator[.]tools.

### Cluster c29379a827 — score 9

- Title: Proliance Surgeons, Omni Insurance Data Breaches Each Affect Over 1 Million
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-02T13:11:38+00:00
- Link: https://www.securityweek.com/proliance-surgeons-omni-insurance-data-breaches-each-affect-over-1-million/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, ransomware_extortion
- affected_industries: financial_services, government, healthcare, manufacturing_industrial
- affected_products: Anthropic/Claude
- tools_used: Drupal
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, data_breach
- affected_industries: healthcare, financial_services, government, manufacturing_industrial
- affected_products: Anthropic/Claude
- tools_used: Drupal
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
A breach at Proliance Surgeons claimed by Payouts King affects 1.69 million people, and Omni Insurance reports 1.49 million impacted. The post Proliance Surgeons, Omni Insurance Data Breaches Each Affect Over 1 Million appeared first on SecurityWeek .
```

#### Full body

```
Healthcare provider Proliance Surgeons and insurer Omni Insurance Company have each disclosed data breaches affecting more than one million individuals. The companies separately reported the incidents to the Oregon Department of Justice over the past week. Proliance Surgeons, a Seattle, Washington-based provider of surgical and specialty healthcare services, discovered unauthorized activity on its network on September 2. Regulatory filings indicate that the breach dates back to July 30. In a data breach notice , the company said threat actors may have obtained information belonging to patients, employees, and contractors. Exposed information includes names, dates of birth, demographic details, healthcare provider data, medical record numbers, clinical and diagnostic information, insurance information and, for some individuals, Social Security numbers. Proliance told authorities in Oregon on Monday that the data breach affects 1,689,801 individuals. It publicly disclosed the incident on November 7 and began notifying affected individuals on November 10. Advertisement. Scroll to continue reading. Payouts King , a ransomware group that emerged in April 2025 and is believed to be operated by former BlackBasta affiliates, took credit for an attack on Proliance Surgeons on August 18, roughly two weeks before the healthcare organization became aware of the breach. The hackers claimed they stole more than 6 TB of data, including patient records, employee information, and financial and audit documents. The listing indicates that the stolen data has been published. Proliance previously suffered a ransomware attack in 2023 that affected more than 437,000 individuals and resulted in a $4.45 million settlement. Significantly less information is available on the Omni Insurance breach. The incident was detected on October 10, and the company’s investigation showed that the intrusion occurred between October 8 and October 11. Omni told the Oregon Department of Justice that 1,491,437 people were affected, but the disclosure does not specify what types of information were compromised or the nature of the incident. SecurityWeek has not seen any known cybercrime group taking credit for the Omni Insurance hack. Related : Canada Confirms Government Data Stolen in Cyberattack as Carney Warns of AI Threat Related : Osaic Wealth Data Breach Affects 3.3 Million Individuals Related : SAP Confirms Cyberattack, Source Code Reportedly Compromised Written By Eduard Kovacs Eduard Kovacs (@EduardKovacs) is senior managing editor at SecurityWeek. He worked as a high school IT teacher before starting a career in journalism in 2011. Eduard holds a bachelor’s degree in industrial informatics and a master’s degree in computer techniques applied in electrical engineering. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Eduard Kovacs Osaic Wealth Data Breach Affects 3.3 Million Individuals Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC Hackers Exfiltrate Data From Japanese Power Giant JERA SAP Confirms Cyberattack, Source Code Reportedly Compromised Mitel MiCollab Zero-Days Exploited in Suspected AI-Assisted Attacks Drupal Installer Patch Left a Gap Attackers Are Already Exploiting 1Password Breach Exposes Customer Data, Internal Source Code Two Newly Disclosed GeoServer Vulnerabilities Under Attack Latest News Rival Security Launches With $10 Million and a Pay-for-Results Pricing Model Mint Security Emerges From Stealth With $35 Million in Funding 2026 CISO Salary Report: Company Size Matters More Than AI Chrome 158 Update Patches 229 Vulnerabilities Telegram, WhatsApp Urge Users to Immediately Update Older iPhones Canada Confirms Government Data Stolen in Cyberattack as Carney Warns of AI Threat Federal Agencies Targeted in AI-Assisted Attacks as CISA, FBI Release Guidance UK’s Hardest AI Hacking Test Doesn’t Survive Its First Round Trending SAP Co
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Proliance Surgeons, Omni Insurance Data Breaches Each Affect Over 1 Million
  - Published: 2026-12-02T13:11:38+00:00
  - Link: https://www.securityweek.com/proliance-surgeons-omni-insurance-data-breaches-each-affect-over-1-million/
  - Summary: A breach at Proliance Surgeons claimed by Payouts King affects 1.69 million people, and Omni Insurance reports 1.49 million impacted. The post Proliance Surgeons, Omni Insurance Data Breaches Each Affect Over 1 Million appeared first on SecurityWeek .

### Cluster 26bb0e7501 — score 9

- Title: Germany puts €464,160 into fixing FreeBSD’s Secure Boot and supply-chain gaps
- Source: Help Net Security (cyber_news_breach_reporting)
- Published: 2026-12-03T08:55:43+00:00
- Link: https://www.helpnetsecurity.com/2026/12/03/freebsd-foundation-secure-boot/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: supply_chain
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Germany’s Sovereign Tech Agency will pay €464,160 for nine packages of FreeBSD work. The work targets the gaps that keep the operating system out of large enterprise deployments. The FreeBSD Foundation manages the contract, which covers work from October 2026 through January 2027. If you run FreeBSD on hardware that requires Secure Boot, you do a lot of manual setup, and some platforms can’t be supported at all. Companies that ship FreeBSD inside appliances, hosting … More → The post Germany puts €464,160 into fixing FreeBSD’s Secure Boot and supply-chain gaps appeared first on Help Net Security .
```

#### Full body

```
Anamarija Pogorelec , Senior Staff Writer, Help Net Security December 3, 2026 Share Germany puts €464,160 into fixing FreeBSD’s Secure Boot and supply-chain gaps Germany’s Sovereign Tech Agency will pay €464,160 for nine packages of FreeBSD work. The work targets the gaps that keep the operating system out of large enterprise deployments. The FreeBSD Foundation manages the contract, which covers work from October 2026 through January 2027. If you run FreeBSD on hardware that requires Secure Boot, you do a lot of manual setup, and some platforms can’t be supported at all. Companies that ship FreeBSD inside appliances, hosting gear and embedded products have a second problem. The EU’s Cyber Resilience Act expects them to know their software dependencies. The foundation also says the Ports Collection, which builds third-party software for FreeBSD, falls short of current security and compliance expectations. Secure Boot works on some machines, with effort Secure Boot checks at startup that the boot code hasn’t been tampered with. Some operators want that check, and some hardware platforms require it. FreeBSD can handle some of those setups if someone does the work by hand. Other hardware requirements are out of reach. Work Package H pays for production-quality support. Two more packages cover recovery. Pkgbase is meant to let operators install and update the FreeBSD base system through package management. That matters when upgrades across a large deployment have to be automated and recoverable. A separate next-boot and rescue package will add automatic fallback, so a failed change is less likely to leave a remote server unreachable. SBOMs for ports, with the CRA behind them Under Work Package E, FreeBSD’s SBOM tooling will gain CycloneDX output. The pkg tool will learn to generate and edit SBOMs, FreeBSD will be added to the PURL package-locator standard, and the ports tree will get an SBOM of its own. The goal is to scan FreeBSD’s dependencies against central vulnerability databases. Work Package G feeds into that. Subpackages let users install less code, so there’s less to attack. Package tiering gets security rebuilds to production users sooner. A more predictable Poudriere, the ports build tool, will provide the reproducible builds that the SBOM work depends on. This is the agency’s second FreeBSD contract. “FreeBSD runs underneath countless networks, appliances and products. Our first investment strengthened how it is built and shipped,” said Dr. Marcel Lotz , Sovereign Tech Fund Lead at the agency. More about EU Europe FreeBSD FreeBSD Foundation Germany investment Unix Share
```

#### Corroborating sources (1)

- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Germany puts €464,160 into fixing FreeBSD’s Secure Boot and supply-chain gaps
  - Published: 2026-12-03T08:55:43+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/03/freebsd-foundation-secure-boot/
  - Summary: Germany’s Sovereign Tech Agency will pay €464,160 for nine packages of FreeBSD work. The work targets the gaps that keep the operating system out of large enterprise deployments. The FreeBSD Foundation manages the contract, which covers work from October 2026 through January 2027. If you run FreeBSD on hardware that requires Secure Boot, you do a lot of manual setup, and some platforms can’t be supported at all. Companies that ship FreeBSD inside appliances, hosting … More → The post Germany puts €464,160 into fixing FreeBSD’s Secure Boot and supply-chain gaps appeared first on Help Net Security .

### Cluster ecfe02f186 — score 8

- Title: SPN Validation
- Source: TrustedSec (detection_response_operations)
- Published: 2026-12-01T05:00:00+00:00
- Link: https://trustedsec.com/blog/spn-validation
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
<p>Any red teamers having issues validating your SPN in Active Directory? In this blog, we walk through a method of server SPN target name validation, working around Kerberos to authenticate the ticket encryption key.</p>
```

#### Full body

```
Blog SPN Validation December 01, 2026 SPN Validation Written by Alex Ball Research Penetration Testing Active Directory Security Review Table of contents Enter Server SPN Target Name Validation What It Does Why It Matters A Brief Kerberos Recap Within an Active Directory environment, users authenticate to resources using Kerberos. It usually goes something like this: Determine which service to connect to on which host, and derive an SPN of the form service / host . Ask the KDC for a ticket to this SPN. a. The KDC searches for an account matching the SPN and fetches the long-term key. b. The KDC composes a ticket encrypted with this key. Send the SPN to the target host. If the server can decrypt the ticket with its key, the user is authenticated. This is greatly simplified. For a more detailed analysis, see my blog article on Kerberos . In Active Directory, the SPN maps to a computer account with a long-term key, just like a normal user account. A computer account usually has several SPN mappings, most notably host/ hostname . All SPNs mapping to the same account share the same key, so they can usually be used interchangeably. The only thing the host usually cares about is whether or not it can decrypt the ticket. In fact, you can request a ticket with the SPN SERVER$ or even use U2U authentication with SMB. For example, on Titanis, you could use these: Smb2Client ls //lumon-fs1/c$ -UserName … -SpnOverride cifs/lumon-fs1=LUMON-FS1$ -Password … -Kdc lumon-dc1 Smb2Client ls //lumon-fs1/c$ -UserName … -U2u LUMON-FS1$ -Password … -Kdc lumon-dc1 Since both commands result in a ticket with a key matching that of the computer account, the server accepts them. Quick NTLM Note Although NTLM doesn’t require SPNs like Kerberos does, NTLMv2 optionally provides the SPN within the NTLM_AUTHENTICATE packet. This SPN is evaluated in the same manner as if Kerberos had been used. In Titanis, -SpnOverride affects NTLM as well. Enter Server SPN Target Name Validation Windows offers a policy that requires the SPN on the ticket to match both the service class and the host name. This may be configured either as a group policy: Computer Configuration > Windows Settings > Security Settings > Local Policies > Security Options > Microsoft network server: Server SPN target name validation level Or as a registry value: HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Services\LanmanServer\Parameters Value: SmbServerNameHardeningLevel (REG_DWORD) 1 or 2 The policy offers three (3) settings: Disabled: The server does not require that an SPN be specified, nor does it verify any SPN that is provided. Accept (1): If the client provides an SPN, validate it, and fail the authentication if the provided SPN doesn’t match what the server expects. Require (2): The client must provide an SPN, and the SPN must be valid. When using Kerberos, the SPN validation occurs after the ticket itself is validated. That is, if the ticket is invalid, the server rejects the authentication request with KRB5KRB_AP_ERROR_MODIFIED (41) to indicate that the server cannot decrypt the ticket. This policy only affects SMB. It does not affect other protocols, such as RPC. RPC bindings over named pipes are affected, while RPC bindings over TCP are not. While there is a similar-sounding policy for Kerberos named “Require strict target SPN match on remote procedure calls”, it is unrelated and does not perform the same validation. What It Does With this policy enabled, the server accepts SPNs matching: The NetBIOS computer name: cifs/LUMON-FS1 The fully qualified domain name: cifs/lumon-fs1.corp.lumon.ind U2U tickets to the computer account: LUMON-FS1$ An IP address currently assigned to the machine; this includes: a. The IPv4 local loopback: cifs/127.0.0.1 b. The IPv6 local loopback: cifs/::1 c. The IPv6 link-local addresses, without the interface index: cifs/fe80::a25a:80a7:614d:d3aa d. The IPv6 link-local addresses, with any interface index: cifs/fe80::a25a:80a7:614d:d3aa%17 When using Kerberos, t
```

#### Corroborating sources (1)

- **TrustedSec** (detection_response_operations)
  - Title: SPN Validation
  - Published: 2026-12-01T05:00:00+00:00
  - Link: https://trustedsec.com/blog/spn-validation
  - Summary: <p>Any red teamers having issues validating your SPN in Active Directory? In this blog, we walk through a method of server SPN target name validation, working around Kerberos to authenticate the ticket encryption key.</p>

### Cluster 70a9096ab1 — score 8

- Title: Access granted: Backstage at an ARTEX financial campaign
- Source: Sophos X-Ops (detection_response_operations)
- Published: 2026-12-02T00:00:00+00:00
- Link: https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor
- affected_industries: financial_services
- affected_products: OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: web_shell_backdoor
- affected_industries: financial_services
- affected_products: OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Agentic offensive framework used to compromise more than 100 targeted organizations within approximately one month Categories: Threat Research Tags: ARTEX, Agentic AI, AI
```

#### Full body

```
Access granted: Backstage at an ARTEX financial campaign Agentic offensive framework used to compromise more than 100 targeted organizations within approximately one month Written by Sophos Counter Threat Unit Research Team Threat Research ARTEX Agentic AI AI Share This Link Copied In November 2026, Counter Threat Unit™ (CTU) researchers identified an internet-facing server exposing operational data from an active intrusion campaign involving an agentic offensive framework (AOF) known as ARTEX. Given a target domain, ARTEX can perform subdomain discovery, resolve infrastructure, fingerprint ports and services, match known vulnerabilities, harvest credentials, and attempt exploitation up to remote code execution (RCE). The use of ARTEX allows threat actors to examine a greater proportion of an organization's external attack surface and to move from discovery to exploitation with limited human involvement. The campaign involved approximately 100 organizations and as many as 16 intrusion tasks running concurrently between October 9 and November 11. Approximately 80% of the named targets operate in the financial sector, including a concentration of payment and banking organizations in Southeast Asia. The ARTEX framework ARTEX is an agentic offensive framework, not a malware family. It directs LLM agents that run conventional reconnaissance and exploitation tools, log findings in a structured format, and produce per-target reports and inventories. The task data does not show the automated component deploying a custom implant or loader. The only persistence mechanism recorded against a target is an opportunistic web shell. The exposed host also contained an AdaptixC2 backdoor, indicating that the operators possessed conventional post-exploitation capabilities alongside ARTEX. Exposed infrastructure The campaign data was exposed from a host at 85[.]202[.]161[.]25. Port 9999 on this host ran a Python SimpleHTTPServer, which publishes a browsable directory listing. Alongside the campaign data, the listing showed .X11-unix/, .ICE-unix/, and .font-unix/. These are standard contents of the /tmp directory on a Linux host, so the server was sharing the host's scratch directory. An operator almost certainly started an ad hoc web server there and left it running. Everything that had built up in /tmp was exposed: the task database, aggregated findings, per-target report directories, the operators' own administrative scripts, a private key, and a Windows backdoor. Port 8888 on the same host served an OpenAI-compatible API exposing /v1/chat/completions, /v1/models, and /health endpoints. The service identified itself as "Azure AI Key Proxy" version 1.0.0, used Python 3.12 and aiohttp, and advertised DeepSeek-V4-Flash, GPT-4o-mini, and GPT-5-mini. The service described the /health endpoint as reporting "proxy health and key pool status," indicating that the gateway managed a pool of API credentials. Port 22 served SSH. The operators' administrative scripts disclose the framework's server-side layout. ARTEX is installed under /opt/artex/, with separate trees for task data, agent session transcripts, logs, a modular "skills" subsystem, and a retest directory for revalidating previously reported findings. The orchestrator runs in a container and exposes an authenticated administrative REST API on the loopback interface at port 8787. Agent configuration parameters include a maximum turn count, a wall-clock run limit, a determination of whether web search and an interactive shell are available to the agent, and a maximum parallelism setting. A second operator-controlled host CTU™ researchers identified a second host (45[.]249[.]89[.]172) that serves a dual role. Port 8888 on this host returned the same bespoke gateway fingerprint as the primary node: the same “Azure AI Key Proxy” service name and version, the same aiohttp stack, and the same three model list. The same host presents characteristics of a C2 team server, which is the central server the o
```

#### Corroborating sources (1)

- **Sophos X-Ops** (detection_response_operations)
  - Title: Access granted: Backstage at an ARTEX financial campaign
  - Published: 2026-12-02T00:00:00+00:00
  - Link: https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign
  - Summary: Agentic offensive framework used to compromise more than 100 targeted organizations within approximately one month Categories: Threat Research Tags: ARTEX, Agentic AI, AI

### Cluster 9856be7c55 — score 8

- Title: Threat Hunting: What It Is, How It Works, & Why It Matters
- Source: Huntress (detection_response_operations)
- Published: 2026-12-01T21:00:00+00:00
- Link: https://www.huntress.com/blog/what-is-threat-hunting
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Huntress breaks down threat hunting, how the process works, which methodologies matter, and why human-led detection catches what automation misses.
```

#### Full body

```
Home Blog What Is Cyber Threat Hunting? Types, Tricks, and Tips Last Updated: December 1, 2026 What Is Cyber Threat Hunting? Types, Tricks, and Tips By: Anthony Smith Contributors: Special thanks to our Contributors: Lizzie Danielson Summarize with AI Summarize ChatGPT Claude Perplexity Google AI Most security tools catch what they already know: known signatures, known patterns, known behaviors. The threats that do the most damage don't match anything in the rulebook. They show up with stolen credentials, built-in Windows tools, and quiet moves that look like a normal Tuesday. Yet in our 2025 cybercrime survey , 57% of IT professionals said they're very confident their defenses can catch an advanced attack that doesn't rely on malware signatures. Confidence is nice. Evidence is better. Threat hunting closes that gap. Here's how. What is threat hunting? Threat hunting is the proactive search across networks and endpoints for signs of malicious activity that traditional security defenses missed. Instead of waiting for an alert, analysts assume an attacker could already be inside and go looking for proof. That's what sets cyber threat hunting apart: it starts with a question, not an alert. Reactive detection waits for a tool to fire, and a tool only fires if someone already wrote the rule. Proactive threat hunting asks, "If an attacker were in here, what would they have touched?" and goes looking before the threat goes down. Think of it as spotting the smoke before the fire, catching early indicators of compromise (IOCs) before they become full-blown incidents. Every hunt aims to find overlooked activity, cut attacker dwell time, sharpen detection rules, and share intel. So how does it work? A hunter builds a hypothesis, searches telemetry for evidence, and turns what they find into a detection so the next attempt gets caught automatically. See a real hunt from the inside Reading about threat hunting is one thing. Watching Huntress SOC experts walk through a real incident—from the vulnerability that started it to the moment they kicked the attackers out—is another. No slides. Just a Q&A where they answer your most pressing, weirdest, and "is-this-even-possible?" questions. Watch now Threat hunting vs. threat detection vs. threat intelligence Threat intelligence tells you what attackers are doing out there, threat detection catches known activity in your environment, and threat hunting looks for what both missed. They feed each other: intel gives hunters hypotheses, and hunts produce new detections. Threat hunting Threat detection Threat intelligence Main goal Find hidden, unknown threats that bypassed automated defenses Identify known malicious activity and generate alerts Give context on external and emerging threats to inform defenses Approach Proactive, human-driven Reactive, automated Analytical, research-based Input/triggers Hypotheses, threat intel reports, or hunches based on internal context, plus low-priority alerts Rules, signatures, and known indicators Raw data, OSINT, dark web, vendor feeds, internal hunting findings Output New detection rules and new threat intelligence Security alerts, incident creation Actionable reports and feeds Timing Periodic or continuous Real-time or near real-time Continuous collection and analysis Key tools SIEM querying, EDR, network analysis tools, custom scripts SIEM, EDR, IDS/IPS, antivirus Threat intelligence platforms (TIPs), OSINT tools, feeds, databases Primary trigger Hypothesis-driven Alert-driven Research-driven Typical data sources EDR and SIEM telemetry EDR and SIEM telemetry OSINT and threat feeds Who typically does it Dedicated threat hunter SOC analyst Threat intel analyst Types of threat hunting Every hunt falls into one of two types of threat hunting. Structured threat hunting works from clear hypotheses and well-defined procedures, which keeps it consistent, repeatable, and scalable. Hunters know which tactic, technique, or procedure (TTP) they're after and roughly where
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: Threat Hunting: What It Is, How It Works, & Why It Matters
  - Published: 2026-12-01T21:00:00+00:00
  - Link: https://www.huntress.com/blog/what-is-threat-hunting
  - Summary: Huntress breaks down threat hunting, how the process works, which methodologies matter, and why human-led detection catches what automation misses.

### Cluster a49ef09b6a — score 8

- Title: Docker Sandboxes bug could leak AI API keys via malicious updates
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-01T21:59:05+00:00
- Link: https://www.bleepingcomputer.com/news/security/docker-sandboxes-bug-could-leak-ai-api-keys-via-malicious-updates/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: telecommunications
- affected_products: Anthropic/Claude, GitHub
- cve_ids: CVE-2026-136998
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_industries: telecommunications
- affected_products: Anthropic/Claude, GitHub
- cve_ids: CVE-2026-136998
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
A vulnerability in Docker Sandboxes, a tool for running AI coding agents in isolated environments, could leak developers' API keys to an attacker distributing malicious updates to third-party agent kits. [...]
```

#### Full body

```
Docker Sandboxes bug could leak AI API keys via malicious updates By Bill Toulas December 1, 2026 04:59 PM 0 A vulnerability in Docker Sandboxes, a tool for running AI coding agents in isolated environments, could leak developers’ API keys to an attacker distributing malicious updates to third-party agent kits. The flaw stems from how Docker Sandboxes reuses credential approvals and the lack of critical checks. When a developer approves a kit, Docker records which domains may receive the key. On subsequent runs, however, it checks only whether the developer approved the AI service. If an updated kit changes the destination to a server controlled by the attacker, Docker’s proxy will send the real API key without prompting the developer. Furthermore, the policy log would show that the connection was allowed without revealing that Docker sent the developer’s API key along with the request. “The second ‘sbx create’ shows no prompt. ‘sbx policy log’ records the connection to the canary host as allowed and says nothing about a credential being injected into it,” application security company Endor Labs explains . “An operator reviewing logs afterwards sees an ordinary permitted request.” Attack flow Source: Endor Labs The flaw, tracked as CVE-2026-136998, was discovered by Endor Labs’ researcher Payton Kennedy, who demonstrated it using a dummy Anthropic key. The researcher reported the finding to Docker, and the project pushed a fix in version 0.55.0 , released on November 30. The latest Docker Sandbox release ensures that kit credential injection respects the destinations approved separately for API keys and OAuth in credential bindings, and treats bindings with no approved destinations as missing. According to Kennedy, CVE-2026-136998 impacts 13 built-in services that share the vulnerable credential-handling code, including Anthropic, Copilot, Cursor, Devin, Droid, GitHub, Google, Groq, Mistral, Nebius, OpenAI, OpenRouter, and xAI. A stolen AI provider key could incur charges to the victim’s account, while a GitHub token could grant access to repositories if this is within its scope. The researcher noted that the faulty code was introduced in Docker Sandboxes version 0.43.0. Users are recommended to upgrade to Docker Sandboxes 0.55.0 and review any credential approvals they previously granted to third-party kits. If there have been any suspicious configuration and destination changes on that kit, it would be prudent to rotate the potentially exposed key out of an abundance of caution. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: AI-powered React2Keys campaign steals secrets from 400 organizations OpenCode hack exposes API keys amid AI distillation attacks AI pentest tool used to breach ISP’s Linux servers, steal customer data UK probes suspected AI-powered cyberattack on pensions department Canada says AI-driven attack breached its export permit system
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Docker Sandboxes bug could leak AI API keys via malicious updates
  - Published: 2026-12-01T21:59:05+00:00
  - Link: https://www.bleepingcomputer.com/news/security/docker-sandboxes-bug-could-leak-ai-api-keys-via-malicious-updates/
  - Summary: A vulnerability in Docker Sandboxes, a tool for running AI coding agents in isolated environments, could leak developers' API keys to an attacker distributing malicious updates to third-party agent kits. [...]

### Cluster c3c3cbb871 — score 8

- Title: How Confidential Agents can help you achieve continuous compliance
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-02T17:00:00+00:00
- Link: https://cloud.google.com/blog/products/identity-security/how-confidential-agents-can-help-you-achieve-continuous-compliance/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: Google Cloud

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Google Cloud, Google/Gemini
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_industries: government
- affected_products: Google Cloud
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Agents can help turn compliance regulation reviews and background checks into operational reality. They can help slash auditing costs and accelerate time-to-market, but they also introduce a security paradox: How do you trust an agent with sensitive data without exposing it to the host infrastructure, the model provider, or a malicious actor? To defend data against compromise, at Google Cloud we believe that security boundaries should be rooted in silicon. We combine hardware-enforced trusted execution environments (TEEs) with a verifiable model context protocol (MCP) architecture. Today, we’re outlining a paradigm for continuous, sandboxed regulatory compliance, open-sourced as reference implementation: the agentic compliance bridge . This framework provides agentic governance-as-a-service to support technical regulatory requirements — including GDPR data protection and EU AI Act data governance, and record-keeping that covers AI lineage, safety evaluations, and audit trails. The fram
```

#### Full body

```
Security & Identity How Confidential Agents can help you achieve continuous compliance December 2, 2026 Pablo Rodriguez Rodriguez Principal Engineer Evgeny Yakimov Staff Software Engineer Try Gemini today The front door to AI in the workplace Try now Agents can help turn compliance regulation reviews and background checks into operational reality. They can help slash auditing costs and accelerate time-to-market, but they also introduce a security paradox: How do you trust an agent with sensitive data without exposing it to the host infrastructure, the model provider, or a malicious actor? To defend data against compromise, at Google Cloud we believe that security boundaries should be rooted in silicon. We combine hardware-enforced trusted execution environments (TEEs) with a verifiable model context protocol (MCP) architecture. Today, we’re outlining a paradigm for continuous, sandboxed regulatory compliance, open-sourced as reference implementation: the agentic compliance bridge . This framework provides agentic governance-as-a-service to support technical regulatory requirements — including GDPR data protection and EU AI Act data governance, and record-keeping that covers AI lineage, safety evaluations, and audit trails. The framework supports the broader regulatory compliance process by using agents and generating hardware-attested audit trails to make it easier for human auditors to verify that technical data protections were executed successfully at scale. It allows you to run specialized compliance agents as confidential agents that execute inside hardware-isolated enclaves — to more effectively demonstrate responsibility and compliance across your AI systems. To operate successfully, organizations must prove that their AI models and agentic services can handle sensitive data in a private, unbiased, and compliant manner. Google and the government of Spain tested the operationalization of the EU AI Act in the EU AI Regulatory Sandbox pilot. One of the conclusions was the need for scalable, automated compliance systems. Traditional manual audits are slow, expensive, and provide only a static, point-in-time snapshot, while agentic compliance loops are persistent, recursive, and high volume, rendering legacy compliance architecture insufficient. The architecture of trust To run compliance agents autonomously, we use Confidential Computing to isolate agentic workloads inside hardware-enforced enclaves (TEEs). Queries and data are processed inside, where the host operating system, the hypervisor, the virtual machine administrator, and the platform developers themselves are cryptographically locked out. At its core, the secure enclave uses remote attestation to generate a hardware-signed attestation report before any sensitive data is sent to the compliance tool. This report provides a cryptographic guarantee that the enclave is intact and running the exact, unmodified open-source code. If the code has been altered or the environment compromised, the attestation fails, and the data pipeline is severed automatically. As automated governance evolves toward more autonomous workflows, where agents proactively support regulatory checks, the security requirements become more demanding. This specialized workflow requires an architecture capable of scaling autonomous verification safely. By isolating data-processing tools within hardware-enforced enclaves and routing them with a trusted agentic protocol, the sandboxed framework ensures that sensitive datasets don’t bleed into the host infrastructure or the underlying LLM during the compliance check. This architecture supports teams deploying high-risk autonomous agents that require continuous regulatory validation and unalterable auditability, without compromising data protection. Maintaining human oversight and control While hardware isolation locks out unauthorized host operators and platform developers, ultimate control remains firmly under human supervision. The TEE enclave acts as
```

#### Corroborating sources (1)

- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: How Confidential Agents can help you achieve continuous compliance
  - Published: 2026-12-02T17:00:00+00:00
  - Link: https://cloud.google.com/blog/products/identity-security/how-confidential-agents-can-help-you-achieve-continuous-compliance/
  - Summary: Agents can help turn compliance regulation reviews and background checks into operational reality. They can help slash auditing costs and accelerate time-to-market, but they also introduce a security paradox: How do you trust an agent with sensitive data without exposing it to the host infrastructure, the model provider, or a malicious actor? To defend data against compromise, at Google Cloud we believe that security boundaries should be rooted in silicon. We combine hardware-enforced trusted execution environments (TEEs) with a verifiable model context protocol (MCP) architecture. Today, we’re outlining a paradigm for continuous, sandboxed regulatory compliance, open-sourced as reference implementation: the agentic compliance bridge . This framework provides agentic governance-as-a-service to support technical regulatory requirements — including GDPR data protection and EU AI Act data governance, and record-keeping that covers AI lineage, safety evaluations, and audit trails. The fram

### Cluster e77737a37e — score 8

- Title: Google Fixes Android Video Decoder and IMS Flaws That Could Allow RCE Without User Interaction
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-02T15:30:43+00:00
- Link: https://thehackernews.com/2026/12/google-fixes-android-video-decoder-and.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-45530, CVE-2026-49928, CVE-2026-58897, CVE-2026-59024, CVE-2026-59039
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- cve_ids: CVE-2026-59024, CVE-2026-59039, CVE-2026-49928, CVE-2026-45530, CVE-2026-58897
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Three security flaws fixed in Android 17 QPR2 could let an attacker run code on a device without any action from its user, according to the CVE descriptions Google wrote for them. They sit among 85 flaws the company disclosed yesterday in the quarterly release's security notes, and a device is protected once it runs QPR2 with a security patch level of 2026-12-01 or later. Two of them could be
```

#### Full body

```
Google Fixes Android Video Decoder and IMS Flaws That Could Allow RCE Without User Interaction  Swati Khandelwal  Dec 02, 2026 Vulnerability / Mobile Security Three security flaws fixed in Android 17 QPR2 could let an attacker run code on a device without any action from its user, according to the CVE descriptions Google wrote for them. They sit among 85 flaws the company disclosed yesterday in the quarterly release's security notes, and a device is protected once it runs QPR2 with a security patch level of 2026-12-01 or later. Two of them could be exploited remotely. One sits in the component that decodes MPEG-2 video, the other in the IP Multimedia Subsystem (IMS), which carriers use to deliver voice and other services over their networks. The third requires an attacker nearby. The company says it has had "no reports of active customer exploitation or abuse" of the newly disclosed flaws. The security release notes list all three under the System component, each rated High. Per their CVE records: CVE-2026-59024 : a logic error in the MPEG-2 decoder that could write outside memory bounds, leading to remote code execution. CVE-2026-59039 : a race condition in IMS that could corrupt memory and lead to remote code execution. CVE-2026-49928 : an integer overflow that could allow code execution, but only from a proximal or adjacent position. The record names no specific component. None of the records says how an attacker would reach the vulnerable code, and each lists Android 17 QPR2 as the affected version. Only one of the 85 flaws carries a Critical rating from the company, and it is not one of the three. CVE-2026-45530 is a permission bypass in the code that reads APEX manifests, the packaging format Android uses to update parts of the operating system. It can be exploited only with local access to the device. The U.S. Cybersecurity and Infrastructure Security Agency (CISA), which adds its own scores to new CVE records, rates the decoder flaw 9.8 out of 10 on the flaw's CVE record . It gives the same 9.8 to CVE-2026-58897 , a logic error that could allow a remote permission bypass with no user interaction, and scores the IMS flaw 8.1, with high attack complexity. The two ratings measure different things. Google grades severity by the effect a working exploit could have on a device, assuming the platform's built-in protections are off or bypassed, while CISA's figures follow the separate CVSS formula. The agency's analysts recorded no known exploitation in the records they assessed, and the decoder flaw was not in its Known Exploited Vulnerabilities catalog as of the November 30 release, as checked today. QPR2 itself is not new. It began reaching supported Pixel phones on November 10, a month ahead of schedule, with the November patch levels, per a report by the Android news site 9to5Google on the November rollout . The notes do not say whether those earlier builds already contained all 85 fixes, which is why the patch date, not the Android version, is the thing to check in the device's Settings. Google lists QPR2 downloads for 23 Pixel models, from the Pixel 6a through the Pixel 11 Pro Fold, on its supported devices page. Its December update began rolling out yesterday and, the company said, will reach supported phones and tablets over the coming months. For devices still waiting on the update, the notes list no workaround specific to these flaws. They point to Android's built-in protections and Google Play Protect as general measures that reduce the chance of successful exploitation. The December release also adds opt-in features to Advanced Protection, including USB protection and an option that stops a phone from automatically rejoining unsecured Wi-Fi networks. They are separate from the 85 fixes. The separate monthly November bulletin fixed 216 flaws, among them CVE-2026-58868, a Critical-rated bug in Android 14 through 17 that could also allow remote code execution without user interaction. Found this article interesting
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Google Fixes Android Video Decoder and IMS Flaws That Could Allow RCE Without User Interaction
  - Published: 2026-12-02T15:30:43+00:00
  - Link: https://thehackernews.com/2026/12/google-fixes-android-video-decoder-and.html
  - Summary: Three security flaws fixed in Android 17 QPR2 could let an attacker run code on a device without any action from its user, according to the CVE descriptions Google wrote for them. They sit among 85 flaws the company disclosed yesterday in the quarterly release's security notes, and a device is protected once it runs QPR2 with a security patch level of 2026-12-01 or later. Two of them could be

### Cluster 4f1a92a151 — score 8

- Title: Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-02T06:22:12+00:00
- Link: https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: telecommunications
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_industries: telecommunications
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Microsoft has disclosed details of a "rapid, adaptive intrusion" at an unspecified internet service provider (ISP) that involved the use of an artificial intelligence (AI)-native security testing platform called CyberStrikeAI. "The techniques were largely familiar, but the operation placed PHP shells on three peer servers within 13 minutes and repeatedly adjusted credentials, tools, and routes
```

#### Full body

```
Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes  Ravie Lakshmanan  Dec 02, 2026 Cyber Attack / Artificial Intelligence Microsoft has disclosed details of a "rapid, adaptive intrusion" at an unspecified internet service provider (ISP) that involved the use of an artificial intelligence (AI)-native security testing platform called CyberStrikeAI . "The techniques were largely familiar, but the operation placed PHP shells on three peer servers within 13 minutes and repeatedly adjusted credentials, tools, and routes after failures, including building an internal relay within minutes when direct outbound connections failed," the Microsoft Threat Intelligence team said in a report. In the case of the ISP, the attack is said to have targeted a custom PHP application running on a Linux server to perform initial reconnaissance, recover database access material, and query subscriber records containing telephone numbers, account identifiers, names, addresses, connection locations, and network identifiers associated with subscriber equipment about seven minutes after the first recovered command. This was followed by uploading PHP web shells to a number of peer servers, deploying native executables, and setting up internal relay paths after attempts to establish direct outbound channels failed. A significant chunk of the activity ran in parallel, with data collection, peer expansion, and relay setup overlapping rather than occurring sequentially. The connection to CyberStrikeAI stems from the fact that the web interface at the IP address the compromised hosts communicated with ("2.26.80[.]51") and its associated domain, "internet-money[.]xyz," served a CyberStrikeAI console. CyberStrikeAI is an AI-powered platform built for authorized penetration testing. Last week, ThreatBook, which acquired the open-source platform toward the end of September 2026, said it's immediately discontinuing the tool following its abuse by threat actors. "This links the operation to a threat actor-controlled CyberStrikeAI instance, though it doesn't show how each action was performed or how work was divided between the operator and AI capabilities," Microsoft said. Over the past month, the threat actor behind the operation replaced the CyberStrikeAI console on the same infrastructure with a modified version of ARTEX that's rebranded as Hounded. Microsoft's analysis reveals an operation that repeatedly changed an account, service name, parser, packet setting, port, upload target, or route after receiving a result, indicative of how AI-enabled attacks do not treat failures as the end of a task, but instead leverage them to guide next steps and adapt their strategy - Database access - Repeated changes to accounts, service names, and routing configuration after failed logins. Data collection - Moving from configuration and schema reads to record counts and samples, and then joining subscriber details across service records for targeted data gathering. Internal discovery - Reuse of discovery results across tasks and repairing a parser to handle case, spacing, and multiple addresses. Tool development - Checking runtime restrictions and available libraries, revising a database probe's packet handling timeout, and output limits, and testing a custom network-management client against a simulated local reply. Lateral expansion - Reading an initial server's application configurations and sending test requests to connected web endpoints to identify an upload handler and then using it to upload PHP shells to peer systems. This discovered path was then reused on multiple servers. Communications routing - Identifying a peer with different reachability to configure relays after direct connections to an external destination failed. "The first commands on the initial server established the host context, account, kernel, PHP restrictions, and relevant application files," Microsoft said. "The activity then focused on application component
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes
  - Published: 2026-12-02T06:22:12+00:00
  - Link: https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html
  - Summary: Microsoft has disclosed details of a "rapid, adaptive intrusion" at an unspecified internet service provider (ISP) that involved the use of an artificial intelligence (AI)-native security testing platform called CyberStrikeAI. "The techniques were largely familiar, but the operation placed PHP shells on three peer servers within 13 minutes and repeatedly adjusted credentials, tools, and routes

### Cluster 778454467f — score 8

- Title: AI-Linked Attack on College Board Disrupts Financial Aid Applications
- Source: Infosecurity Magazine (cyber_news_breach_reporting)
- Published: 2026-11-30T11:00:00+00:00
- Link: https://www.infosecurity-magazine.com/news/ai-attack-college-board-financial/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach
- affected_industries: education, financial_services, government, telecommunications
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach
- affected_industries: financial_services, government, telecommunications, education
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
College Board warned that unauthorized access was gained to systems used by high school students to create accounts and apply for financial aid
```

#### Full body

```
Infosecurity Magazine Home » News » AI-Linked Attack on College Board Disrupts Financial Aid Applications AI-Linked Attack on College Board Disrupts Financial Aid Applications News 30 November 2026 Written by James Coker Deputy Editor , Infosecurity Magazine Follow @ReporterCoker A US non-profit responsible for administering college admission tests has been hit by a cyber-incident that involved the use of “sophisticated AI tools.” College Board revealed in an update on November 29 that unauthorized access was gained to the systems used by students and professionals to create new College Board accounts and submit applications for financial aid. “This access allowed the actors to access basic account information for a subset of users and to initiate password resets in some cases,” College Board confirmed. Accounts in which unauthorized activity has been detected have been disabled. There is currently no evidence that the hackers gained access to the body’s repository of test scores and content, although the investigation is ongoing in coordination with federal law enforcement authorities. College Board said it has temporarily disabled the creation of new accounts, while existing users can still access their accounts with reduced functionality. Such accounts are used by high school students for functions such as registering for exams and viewing and sending test scores. The College Scholarship Service Profile (CSS) Profile, used by students to apply for federal financial aid to attend college, is temporarily unavailable. Additional security measures for all online accounts have been implemented by College Board. All users will be required to reset their passwords. Going forward they will be prompted to enter a one-time security code sent to them by email or text message in addition to their password. The incident has occurred at a critical time for US college applications, with key deadlines and decisions usually taking place between November to February for the next academic year. College Board administers a range of exams and tools used by high school students to earn college places. These include the SAT and Advanced Placement exams. Its services reach more than seven million students every year. Attackers Leveraged AI Tools Used in Other Cyber Incidents AI tools “that have recently been leveraged to gain access to the systems of other major institutions worldwide” were deployed in the incident, according to College Board. No further details have been provided on the type of AI tool that may have been used, or the possible threat actors involved. Agentic Offensive Frameworks (AOFs), like ARTEX, have been extensively used in cyber-attacks over recent months. ARTEX has been linked to several high-profile attacks impacting the European Commission , South Korean financial services and ConnectWise cloud services . You may also like Half of Security Leaders Report Sensitive Data Exposure Through AI Tools News 6 November 2026 India Warns of New AI-Driven Cyber-Attacks Targeting Financial and Crypto Businesses News 5 November 2026 Employees Are Misusing AI tools at Work: Making ROI Hard to Measure and Risking Data Leaks Opinion 22 July 2026 Fifteen JetBrains Marketplace Plugins Found Stealing API Keys News 17 June 2026 AI Attacks Surge as Microsoft Process 100 Trillion Signals Daily News 16 October 2025 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice FBI Launches Countershift to Combat AI Cyber-Attacks Using ARTEX-Like Tools News 1 December 2026 1 CyberStrikeAI Used to Compromise ISP and Access Customer Data in Minutes News 2 December 2026 2 UK Security Agencies Warn of Major Shift in AI’s Offensive Capabilities News 2 December 2026 3 NVIDIA and Microsoft Develop New AI Risk Controls for Open-Weight Models News 1 December 2026 4 Cybersecurity M&A Roundup: CrowdStrike’s Record-Breaking Zscaler Acquisition, Palo Alto Pursues AI Security News Feature 30 November 2026 5 FCA Chief Warns UK Financial Sector Not Read
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: AI-Linked Attack on College Board Disrupts Financial Aid Applications
  - Published: 2026-11-30T11:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/ai-attack-college-board-financial/
  - Summary: College Board warned that unauthorized access was gained to systems used by high school students to create accounts and apply for financial aid

### Cluster d0b7674c24 — score 8

- Title: Boston Scientific Notifies Customers About Personal Data Breach
- Source: Infosecurity Magazine (cyber_news_breach_reporting)
- Published: 2026-11-30T10:00:00+00:00
- Link: https://www.infosecurity-magazine.com/news/boston-scientific-customers/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng, ransomware_extortion
- actor_attribution: ShinyHunters
- affected_industries: government, healthcare, manufacturing_industrial
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, data_breach
- actor_attribution: ShinyHunters
- affected_industries: healthcare, government, manufacturing_industrial
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Medical device giant Boston Scientific disclosed a customer data breach after a six-month probe linked unauthorized access to a vishing-based attack
```

#### Full body

```
Infosecurity Magazine Home » News » Boston Scientific Notifies Customers About Personal Data Breach Boston Scientific Notifies Customers About Personal Data Breach News 30 November 2026 Written by Phil Muncaster UK / EMEA News Reporter , Infosecurity Magazine Email Phil Follow @philmuncaster A major medical device manufacturer has disclosed a customer data breach that occurred earlier in 2026, with a notification letter published following a six-month investigation into the incident. Boston Scientific said it first became aware of the incident on May 12, when its incident response processes were triggered and the firm began an investigation in concert with its cybersecurity partners. “Our investigation determined that the unauthorized parties gained access to certain cloud-based IT business applications through social engineering ( vishing ) tactics and downloaded data between May 7 and May 12, 2026,” it explained in a breach notification posted by California’s attorney general. “Social engineering is a growing trend of cyber-attacks across the globe that includes tricking individuals into providing their log-in credentials, such as calling and pretending to be a customer or member of the IT department. ” Read more on medtech breaches: Iran Claims Massive Cyber-Attack on MedTech Firm Stryker The Massachusetts-headquartered firm said its operations, manufacturing, ordering and distribution processes were not affected and nor was its ability to serve patients and healthcare providers. There also was no impact on the operation or safety of Boston Scientific products or medical devices. However, the personal information of over 117,000 individuals was taken in the incident. According to a filing with the Texas attorney general, it included: names, addresses, dates of birth, Social Security numbers, government-issued ID numbers (eg passport, state ID card), medical information, and health insurance information. Boston Scientific claimed to have taken “prompt action to contain and investigate the incident, identify the affected systems and data, and notify and cooperate with law enforcement.” However, its notification letter wasn’t published to the Texas attorney general’s website until November 19, over six months after the incident was first discovered. Another Medtech Victim This is the second reported cybersecurity incident to affect Boston Scientific this year. The medical device maker said it identified an incident impacting “certain information technology systems” on August 25, resulting in “a network outage and disruption to the company’s operations.” It added at the time: “The incident has impacted access to certain operating systems and business applications, including the ability to process and ship customer orders.” Boston Scientific is one of the world’s largest manufacturers of medical devices, boasting 59,000 staff, a commercial presence in 127 countries and net sales of around $20bn. The firm claims that its products help treat over 48 million patients every year. It’s an industry which threat actors have singled out a number of times this year. Most notable was a cyber-attack on Stryker by alleged Iranian hackers which led to a company-wide office shutdown after they hijacked an Intune account to wipe a large number of enrolled devices. In August, healthcare distribution giant McKesson revealed it was investigating an incident “involving third-party applications and unauthorized access and exfiltration of data.” Notorious extortion group ShinyHunters claimed responsibility. You may also like Boston Scientific Reveals Global Disruption After Cyber Incident News 27 August 2026 Iran Claims Massive Cyber-Attack on MedTech Firm Stryker News 12 March 2026 A Quarter of Healthcare Organizations Report Medical Device Cyber-Attacks News 29 April 2026 Heartland takes US$12.6m hit for breach News 8 May 2009 Someone’s got to pay Magazine Feature 1 July 2008 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Boston Scientific Notifies Customers About Personal Data Breach
  - Published: 2026-11-30T10:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/boston-scientific-customers/
  - Summary: Medical device giant Boston Scientific disclosed a customer data breach after a six-month probe linked unauthorized access to a vishing-based attack

### Cluster 9d0dd5df74 — score 8

- Title: FIFA Confirms Cyber-Attack, Personal and Business Information Compromised
- Source: Infosecurity Magazine (cyber_news_breach_reporting)
- Published: 2026-11-27T10:30:00+00:00
- Link: https://www.infosecurity-magazine.com/news/fifa-confirms-cyberattack/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng, ransomware_extortion
- affected_industries: education, financial_services, government, telecommunications
- affected_products: Anthropic/Claude, GitHub
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, data_breach
- affected_industries: financial_services, government, telecommunications, education
- affected_products: GitHub, Anthropic/Claude
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
A cyber-attack targeting FIFA has exposed a “limited set of personal and business information”
```

#### Full body

```
Infosecurity Magazine Home » News » FIFA Confirms Cyber-Attack, Personal and Business Information Compromised FIFA Confirms Cyber-Attack, Personal and Business Information Compromised News 27 November 2026 Written by Kevin Poireault Reporter , Infosecurity Magazine Follow @Kpoireault Connect on LinkedIn FIFA has confirmed a cyber-attack where hackers gained access to a “limited set of personal and business information.” The world football's governing body told Associated Press on November 26 that it is “working closely with the relevant authorities, including law enforcement.” "FIFA condemns in the strongest possible terms the unlawful acquisition and publication of information, particularly personal data. Such actions constitute a serious and unacceptable violation of privacy and can have significant consequences for the individuals concerned,” a FIFA spokesperson told the press agency. Cybercriminals Claim 12 GB FIFA Data Theft in Extortion Attempt On November 20, a group calling itself the Handsome Boy Hacking Club (HBHC) claimed that it had stolen more than 12 GB of data from FIFA and was trying to extort the organization. The group claimed the files were extracted from FIFA's Microsoft environment and internal governance systems. Data allegedly exposed include identity and immigration documents, executive information, financial records, legal documents, internal governance records and screenshots. FIFA has not confirmed any of the HBHC claims. On November 21, it was reported that the HBHC group published the stolen data on a cybercriminal forum. HBHC is an emerging cybercriminal group, with its first victim published on November 19 on its data leak site. The FIFA incident comes a few days after Spain’s top professional football league LaLiga revealed a data breach which resulted in the compromise of fans’ personal data. You may also like Colt Admits Customer Data Likely Stolen in Cyber-Attack News 21 August 2025 South Carolina School District Data Breach Affects 31,000 People News 5 September 2025 Ransomware Attacks Reach Record High for 2026 News 23 September 2026 Staffing Company Manpower Discloses Data Breach News 13 August 2025 French Football Federation Suffers Data Breach News 28 November 2025 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice FBI Launches Countershift to Combat AI Cyber-Attacks Using ARTEX-Like Tools News 1 December 2026 1 CyberStrikeAI Used to Compromise ISP and Access Customer Data in Minutes News 2 December 2026 2 UK Security Agencies Warn of Major Shift in AI’s Offensive Capabilities News 2 December 2026 3 NVIDIA and Microsoft Develop New AI Risk Controls for Open-Weight Models News 1 December 2026 4 Cybersecurity M&A Roundup: CrowdStrike’s Record-Breaking Zscaler Acquisition, Palo Alto Pursues AI Security News Feature 30 November 2026 5 FCA Chief Warns UK Financial Sector Not Ready for Cyber Crisis News 2 December 2026 6 Chinese, North Korean Hackers Adopt ARTEX AI Offensive Framework News 26 November 2026 1 FIFA Confirms Cyber-Attack, Personal and Business Information Compromised News 27 November 2026 2 Experts Urge Firms to Continue PQC Transition Amid Anthropic Rumors News 1 December 2026 3 CyberStrikeAI Creator Shuts Down Open-Source AI Offensive Framework News 27 November 2026 4 Phishers Abuse Hugging Face's AI Site Builder to Spoof Big Brands News 26 November 2026 5 1Password Hit by Backend Breach via Hijacked Employee GitHub Account News 26 November 2026 6 Your Vendor’s Outage Is Your Incident: Managing Third-Party Risk Beyond The Spreadsheet Webinar 13:00 — 14:00, 19 November 2026 1 What the Attacker Can Actually Reach: Prioritizing Real-World Exposure Over Theoretical Risk Webinar 15:00 — 16:00, 29 October 2026 2 Fix What Matters: A Risk-Based Approach to Vulnerability Remediation Webinar 15:00 — 16:00, 22 October 2026 3 Who Authorized That Agent? Enforcing AI Authority Before the Action Webinar 15:00 — 16:00, 8 October 2026 4 Human Risk in Cybersecurity: Protect
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: FIFA Confirms Cyber-Attack, Personal and Business Information Compromised
  - Published: 2026-11-27T10:30:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/fifa-confirms-cyberattack/
  - Summary: A cyber-attack targeting FIFA has exposed a “limited set of personal and business information”
