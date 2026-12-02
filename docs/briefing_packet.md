# PHANTOMSignal Briefing Packet

- Generated: 2026-12-02T07:45:58.277948+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 80
- Feeds OK: 75
- Total items in window: 270
- Total clusters raw: 124
- Total clusters in packet: 51
- Dropped low score: 73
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

- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Unit 42** (threat_research_primary)
  - URL: https://unit42.paloaltonetworks.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 4
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 2
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 9
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 4
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Red Canary** (detection_response_operations)
  - URL: https://redcanary.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Assetnote** (offensive_vulnerability_research)
  - URL: https://www.assetnote.io/resources/research/rss.xml
  - Status: ok
  - Item count: 78
  - In window count: 0
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 1
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Exploit-DB** (offensive_vulnerability_research)
  - URL: https://www.exploit-db.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **watchTowr Labs** (offensive_vulnerability_research)
  - URL: https://labs.watchtowr.com/rss/
  - Status: ok
  - Item count: 15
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
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 6
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://feeds.feedburner.com/threatintelligence/pvexyqv7v0v
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 1
- **BleepingComputer** (cyber_news_breach_reporting)
  - URL: https://www.bleepingcomputer.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 15
- **The Record** (cyber_news_breach_reporting)
  - URL: https://therecord.media/feed
  - Status: ok
  - Item count: 5
  - In window count: 5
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
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 19
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 12
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 0
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 17
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **AI Snake Oil** (ai_security_agentic_risk)
  - URL: https://www.aisnakeoil.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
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
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Reddit r/blueteamsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/blueteamsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/netsecstudents** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsecstudents/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/sysadmin** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/sysadmin/.rss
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
- **Reddit r/msp** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/msp/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 43
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 28
- **tl;dr sec** (practitioner_analysis)
  - URL: https://tldrsec.com/feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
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
  - In window count: 0

## Affinity groups (themes)

### VMware active exploitation
- Anchor signal: VMware
- Theme key: vmware
- Cluster count: 2
- Article count: 5
- Cohesion: 0.307
- Shared strong signals: VMware
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day, active_exploitation
  - affected_products: VMware
  - urgency_signals: actively_exploited, zero_day, preauth_unauth
- Cluster IDs: 3ddede7b28, 03813b65c4
- Links:
  - https://horizon3.ai/attack-research/vulnerabilities/cve-2026-123890/
  - https://www.rapid7.com/blog/post/etr-cve-2026-123903-critical-vmware-directory-service-authentication-bypass-affects-vcenter
  - https://thehackernews.com/2026/11/drupal-warns-of-new-highly-critical.html

### WordPress active exploitation
- Anchor signal: WordPress
- Theme key: wordpress
- Cluster count: 3
- Article count: 4
- Cohesion: 0.362
- Shared strong signals: WordPress
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, data_breach
  - affected_industries: government, education
  - affected_products: WordPress, Anthropic/Claude
  - cve_ids: CVE-2026-61500
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: 23ac43754a, a2f2bf3606, b98445998d
- Links:
  - https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-patch-critical-hfs-flaw-exploited-in-attacks-by-thursday/
  - https://www.securityweek.com/critical-wordpress-wp-rocket-vulnerability-exploited-days-after-patching/
  - https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html
  - https://www.securityweek.com/typo3-cms-vulnerability-exploited-in-attacks/

### supply chain targeting Microsoft Defender
- Anchor signal: Microsoft Defender
- Theme key: microsoft-defender
- Cluster count: 3
- Article count: 5
- Cohesion: 0.275
- Shared strong signals: Microsoft Defender
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: supply_chain
  - affected_products: Microsoft Defender
- Cluster IDs: 8274ad1bd4, 131e0bd4f8, 4306f733d0
- Links:
  - https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/
  - https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/
  - https://www.microsoft.com/en-us/security/blog/2026/11/29/defending-against-artex-with-microsoft-perception/

### CVE-2026-123903 exploitation activity
- Anchor signal: CVE-2026-123903
- Theme key: cve-2026-123903
- Cluster count: 2
- Article count: 3
- Cohesion: 0.2
- Shared strong signals: CVE-2026-123903
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - cve_ids: CVE-2026-123903
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: 3ddede7b28, 075047dc49
- Links:
  - https://horizon3.ai/attack-research/vulnerabilities/cve-2026-123890/
  - https://www.rapid7.com/blog/post/etr-cve-2026-123903-critical-vmware-directory-service-authentication-bypass-affects-vcenter
  - https://research.checkpoint.com/2026/30th-november-threat-intelligence-report/

### Rhysida: data breach
- Anchor signal: Rhysida
- Theme key: rhysida
- Cluster count: 3
- Article count: 3
- Cohesion: 0.458
- Shared strong signals: Rhysida
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: data_breach, ransomware_extortion
  - actor_attribution: Rhysida
  - affected_industries: financial_services, education, government
  - affected_products: OpenAI/ChatGPT
  - urgency_signals: no_patch_yet
- Cluster IDs: 778454467f, 9d0dd5df74, 7511eed480
- Links:
  - https://www.infosecurity-magazine.com/news/ai-attack-college-board-financial/
  - https://www.infosecurity-magazine.com/news/fifa-confirms-cyberattack/
  - https://www.infosecurity-magazine.com/news/ransomware-surge-october-record/

### Palo Alto Networks vulnerability activity
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 2
- Article count: 2
- Cohesion: 0.5
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Palo Alto Networks
- Cluster IDs: 7a024422f6, e75b6ec45c
- Links:
  - https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/
  - https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/

### Drupal active exploitation
- Anchor signal: Drupal
- Theme key: drupal
- Cluster count: 2
- Article count: 4
- Cohesion: 0.2
- Shared strong signals: Drupal
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_industries: government
  - affected_products: Drupal
  - urgency_signals: actively_exploited, preauth_unauth, no_patch_yet
- Cluster IDs: 03813b65c4, 23ac43754a
- Links:
  - https://thehackernews.com/2026/11/drupal-warns-of-new-highly-critical.html
  - https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-patch-critical-hfs-flaw-exploited-in-attacks-by-thursday/

### CVE-2026-120705 exploitation activity
- Anchor signal: CVE-2026-120705
- Theme key: cve-2026-120705
- Cluster count: 2
- Article count: 2
- Cohesion: 0.213
- Shared strong signals: CVE-2026-120705
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - cve_ids: CVE-2026-120705, CVE-2026-129243
  - urgency_signals: preauth_unauth
- Cluster IDs: 40fc3a3950, 075047dc49
- Links:
  - https://thehackernews.com/2026/11/hackers-exploit-two-geoserver-flaws-as.html
  - https://research.checkpoint.com/2026/30th-november-threat-intelligence-report/

### CVE-2026-129243 exploitation activity
- Anchor signal: CVE-2026-129243
- Theme key: cve-2026-129243
- Cluster count: 2
- Article count: 2
- Cohesion: 0.213
- Shared strong signals: CVE-2026-129243
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - cve_ids: CVE-2026-120705, CVE-2026-129243
  - urgency_signals: preauth_unauth
- Cluster IDs: 40fc3a3950, 075047dc49
- Links:
  - https://thehackernews.com/2026/11/hackers-exploit-two-geoserver-flaws-as.html
  - https://research.checkpoint.com/2026/30th-november-threat-intelligence-report/

## Forward signals

### Novelty
- Novel cves: 5
  - CVE-2026-43503 (first seen via Kaspersky Securelist at 2026-12-01T10:00:35+00:00, cluster 295364869c)
  - CVE-2026-49869 (first seen via Kaspersky Securelist at 2026-12-01T10:00:35+00:00, cluster 295364869c)
  - CVE-2026-55255 (first seen via Kaspersky Securelist at 2026-12-01T10:00:35+00:00, cluster 295364869c)
  - CVE-2026-64849 (first seen via Kaspersky Securelist at 2026-12-01T10:00:35+00:00, cluster 295364869c)
  - CVE-2026-136998 (first seen via BleepingComputer at 2026-12-01T21:59:05+00:00, cluster a49ef09b6a)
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
- Pair: CVE-2026-123890 + VMware (cluster 3ddede7b28, first observation: True)
- Pair: CVE-2026-123903 + VMware (cluster 3ddede7b28, first observation: True)
- Pair: CVE-2026-99362 + Kubernetes (cluster cbe04a33b0, first observation: True)
- Pair: CVE-2026-99362 + Linux kernel (cluster cbe04a33b0, first observation: True)
- Pair: CVE-2026-132165 + Drupal (cluster 03813b65c4, first observation: True)
- Pair: CVE-2026-132165 + VMware (cluster 03813b65c4, first observation: True)
- Pair: CVE-2026-136716 + Drupal (cluster 03813b65c4, first observation: True)
- Pair: CVE-2026-136716 + VMware (cluster 03813b65c4, first observation: True)
- Pair: CVE-2026-99312 + Drupal (cluster 03813b65c4, first observation: True)
- Pair: CVE-2026-99312 + VMware (cluster 03813b65c4, first observation: True)
- Pair: Salt Typhoon + Microsoft Defender (cluster 8274ad1bd4, first observation: True)
- Pair: CVE-2026-61500 + Drupal (cluster 23ac43754a, first observation: True)
- Pair: CVE-2026-61500 + SonicWall (cluster 23ac43754a, first observation: True)
- Pair: CVE-2026-97631 + Anthropic/Claude (cluster ed1407cb5c, first observation: True)
- Pair: CVE-2025-62593 + GitHub (cluster 295364869c, first observation: True)

### Drift (4)
- **Salt Typhoon** (cluster 8274ad1bd4)
  - New industries: (none)
  - New products: Microsoft Defender
  - Prior top industries: critical_infrastructure, government, manufacturing_industrial
  - Prior top products: Cisco, Citrix, Microsoft Windows
- **Rhysida** (cluster 778454467f)
  - New industries: education
  - New products: (none)
  - Prior top industries: financial_services, government, healthcare
  - Prior top products: Cisco, OpenAI/ChatGPT, Snowflake
- **ShinyHunters** (cluster d0b7674c24)
  - New industries: manufacturing_industrial
  - New products: (none)
  - Prior top industries: financial_services, government, healthcare
  - Prior top products: Anthropic/Claude, OpenAI/ChatGPT, Salesforce
- **LockBit** (cluster 7511eed480)
  - New industries: education, healthcare
  - New products: (none)
  - Prior top industries: financial_services, government, manufacturing_industrial
  - Prior top products: Cisco, GitHub, OpenAI/ChatGPT

### Persistence (11)
- actor_attribution: ShinyHunters (weeks observed: 14, cluster d0b7674c24)
- actor_attribution: Salt Typhoon (weeks observed: 8, cluster 8274ad1bd4)
- actor_attribution: LockBit (weeks observed: 8, cluster 7511eed480)
- actor_attribution: Rhysida (weeks observed: 7, cluster 778454467f)
- cve_ids: CVE-2026-59309 (weeks observed: 4, cluster 3ddede7b28)
- cve_ids: CVE-2026-86206 (weeks observed: 4, cluster 847dea981b)
- cve_ids: CVE-2026-86207 (weeks observed: 4, cluster 847dea981b)
- cve_ids: CVE-2026-76466 (weeks observed: 4, cluster 075047dc49)
- cve_ids: CVE-2026-123903 (weeks observed: 3, cluster 3ddede7b28)
- cve_ids: CVE-2026-99312 (weeks observed: 3, cluster 03813b65c4)
- cve_ids: CVE-2026-115560 (weeks observed: 3, cluster b7ff9fd761)

### Tier inversion (0)

## Clusters

### Cluster fb02d58aa4 — score 53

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

### Cluster 3ddede7b28 — score 46

- Title: CVE-2026-123890 | Technical Details
- Source: Horizon3 Attack Research (offensive_vulnerability_research)
- Published: 2026-11-25T22:09:46+00:00
- Link: https://horizon3.ai/attack-research/vulnerabilities/cve-2026-123890/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-123890, VMware

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- affected_products: VMware
- cve_ids: CVE-2026-123890, CVE-2026-123903, CVE-2026-59309
- urgency_signals: actively_exploited, preauth_unauth, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_products: VMware
- cve_ids: CVE-2026-123890, CVE-2026-59309
- urgency_signals: actively_exploited, zero_day, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Summary

```
CVE-2026-123890 is a critical VMware vCenter authentication bypass that lets an attacker with network access and no credentials obtain administrator access. It has been exploited in the wild.
```

#### Full body

```
CVE-2026-123890 VMware vCenter Directory Service Authentication Bypass Vulnerability CVE-2026-123890 is a critical VMware vCenter authentication bypass that lets an attacker with network access and no credentials obtain administrator access. It has been exploited in the wild. Horizon3 November 30, 2026 Vulnerabilities CVE-2026-123890 is a critical authentication bypass in the VMware Directory Service component of VMware vCenter. An attacker with network access to vCenter, and no credentials, can obtain an authenticated session as the built-in administrator@vsphere.local account, taking control of the vSphere environment and the ESXi hosts and virtual machines it manages. Exploitation requires no user interaction or special configuration. Broadcom rates the vulnerability 9.8 (Critical) under CVSS v3.1 in Broadcom Security Advisory VMSA-2026-0009 . Active exploitation has been confirmed in the wild: Google Threat Intelligence Group and Mandiant report that the suspected PRC-nexus actor ARMORY CASTLE exploited it as a zero-day from early September 2026, and CISA added it to the Known Exploited Vulnerabilities catalog on November 20, 2026. Technical Details The flaw is in the VMware Directory Service (vmdir), the LDAP-backed identity store behind vCenter Single Sign-On. Google Threat Intelligence Group’s analysis describes the root cause as unauthenticated disclosure of the SRP-6a session key over DCE/RPC; SRP-6a is the password-authenticated key exchange vmdir uses to establish a session. Because that key is recoverable without authenticating, an attacker can derive a valid session and present it as the default vSphere SSO administrator, administrator@vsphere.local. CVE-2026-123890 is distinct from CVE-2026-59309, an earlier VMware Directory Service bypass disclosed July 29, 2026; Google Threat Intelligence Group observed exploitation against a vCenter already patched for that issue. Weakness: CWE-288, Authentication Bypass Using an Alternate Path or Channel Attack vector: Network — the attacker needs network reachability to the vCenter Server appliance Authentication: None required User interaction: None required Impact: Administrative access to vCenter as administrator@vsphere.local, with high confidentiality, integrity and availability impact CVSS v3.1: CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H (9.8, Critical, assigned by VMware) Internet exposure is not required. In the intrusion Google Threat Intelligence Group documented, the attacker reached vCenter from inside the network after compromising a separate appliance. NodeZero® Proactive Security Platform: Rapid Response Run the Rapid Response test: Launch the test from NodeZero to validate exploitability. Patch immediately: Upgrade to a fixed version or apply vendor-recommended mitigations. Re-run the test: Verify that the vulnerability is no longer exploitable after remediation. Affected Versions & Patch Affected VMware vCenter 9.1.x.x prior to 9.1.1.0200 VMware vCenter 9.0.x.x prior to 9.0.2.0200 VMware vCenter 8.0 prior to 8.0 U3m VMware vCenter 7.0 (no public fixed build listed) VMware Cloud Foundation vCenter 5.x prior to 5.2.5 VMware Telco Cloud Platform 3.0, 4.x, 5.0.x, 5.1.x, 5.2 and VMware Telco Cloud Infrastructure 3.0 Fixed VMware vCenter 9.1.1.0200 VMware vCenter 9.0.2.0200 VMware vCenter 8.0 U3m VMware Cloud Foundation 5.2.5 Telco Cloud Platform and Telco Cloud Infrastructure: per Broadcom KB463116 VMware vCenter 7.0: Broadcom’s response matrix directs customers with an extended support contract to contact Broadcom Support. No public fixed build is listed. Mitigations Broadcom’s advisory lists no workaround for CVE-2026-123890; patching is the only vendor-provided remedy. Google Threat Intelligence Group additionally recommends restricting network access to the vCenter Server appliance, forwarding its logs to a SIEM, and reviewing vCenter for signs of prior compromise, noting that reactive patching alone is not sufficient. Timeline September 2026: Google Threat
```

#### Corroborating sources (2)

- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - Title: CVE-2026-123890 | Technical Details
  - Published: 2026-11-25T22:09:46+00:00
  - Link: https://horizon3.ai/attack-research/vulnerabilities/cve-2026-123890/
  - Summary: CVE-2026-123890 is a critical VMware vCenter authentication bypass that lets an attacker with network access and no credentials obtain administrator access. It has been exploited in the wild.
- **Rapid7** (offensive_vulnerability_research)
  - Title: CVE-2026-123903: Critical VMware Directory Service Authentication Bypass affects vCenter
  - Published: 2026-11-25T12:19:20+00:00
  - Link: https://www.rapid7.com/blog/post/etr-cve-2026-123903-critical-vmware-directory-service-authentication-bypass-affects-vcenter
  - Summary: Overview On November 24, 2026, Broadcom released VMware Security Advisory VMSA-2026-0011 to address several new vulnerabilities, including CVE-2026-123903 , a critical authentication bypass in the VMware Directory Service component of vCenter. Broadcom assigned it a CVSSv3.1 score of 9.8 Critical . An attacker who can reach an affected vCenter’s VMware Directory Service (vmdir) over the network can gain access without authenticating. Broadcom's supplemental FAQ distinguishes CVE-2026-123903 from an older vulnerability CVE-2026-123890 , which Rapid7 covered previously when CVE-2026-123890 was reported as being exploited in the wild. Both of these vulnerabilities affect the VMware Directory Service in vCenter and can give an attacker access to the vCenter without credentials. CVE-2026-123890 was reachable over RPC while CVE-2026-123903 is reachable over LDAP. As of this writing, there are no known public reports of exploitation of CVE-2026-123903 in the wild. A public proof-of-concept ex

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
Rapid7 Intelligence CVE-2026-125958: N-able N-central Privilege Escalation via Unsigned Upgrade Packages Stephen Fewer Nov 30, 2026 | Last updated on Nov 30, 2026 | 5 min read DISCOVER RAPID7 MDR CVE-2026-125958: N-able N-central Privilege Escalation via Unsigned Upgrade Packages Table of contents CVE-2026-125958: N-able N-central Privilege Escalation via Unsigned Upgrade Packages DISCOVER RAPID7 MDR Table of contents Overview Earlier this year Rapid7 Intelligence conducted research into N-able N-central and developed an unauthenticated RCE exploitation chain that was disclosed to N-able in late August. The exploit chain consisted of three vulnerabilities that allowed a remote unauthenticated attacker to execute arbitrary code with root privileges on the underlying OS. N-able and Rapid7 disclosed the first two vulnerabilities in the chain, CVE-2026-86206 and CVE-2026-86207 , on September 8, 2026 in conjunction with the availability of vendor supplied updates to remediate the two issues. Today we are disclosing the third vulnerability in the chain, CVE-2026-125958 . CVE ID Description CWE CVSSv4 CVE-2026-125958 Unsigned NSP upgrade packages allow for arbitrary code execution as root CWE-494 7.5 (High) N-able has published an advisory for CVE-2026-125958, but has not confirmed if remediation is available or not. An unauthenticated attacker can chain CVE-2026-86206 and CVE-2026-86207 (Remediated via N-central 2026.3 Hotfix 3) with CVE-2026-125958 to achieve RCE with root privileges on an affected appliance. A proof-of-concept is now available to demonstrate the full chain against a vulnerable 2026.3.1.10 appliance, as shown below in Figure 1. Figure 1: Unauth RCE chaining CVE-2026-86206, CVE-2026-86207, and CVE-2026-125958. Product description N-able N-central is an enterprise-grade Remote Monitoring and Management (RMM) platform designed for Managed Service Providers (MSPs) and IT departments to monitor, manage, and secure complex, large-scale networks from a centralized dashboard. Credit This vulnerability was discovered by Stephen Fewer, Senior Principal Security Researcher at Rapid7 , and is being disclosed in accordance with Rapid7's vulnerability disclosure policy . Technical overview CVE-2026-125958 allows a remote attacker to go from an authenticated N-central administrator user to arbitrary code execution with root privileges on the underlying Operating System by leveraging a package-authenticity weakness in the N-central upgrade worker. An authenticated attacker can upload an .nsp update package (a zstd archive file) through the /dms/rest/nac/version-management/uploadNsp endpoint, and then start processing this update via the /dms/rest/nac/version-management/upgrade endpoint. The script /opt/nable/var/ncsai/scripts/ManageVersionChild.sh is run by N-central during processing of a new update package. This script checks the uploaded zstd archive against a .sha2 file taken from the same untrusted package (shown at [1] below). An attacker can create both an arbitrary payload stored in the shell script file n-central-upgrade/upgrade.sh , and a corresponding valid checksum file. The script does not verify a vendor signature before it extracts n-central-upgrade/upgrade.sh from the attacker-controlled zstd archive, and then starts that upgrade script as root via systemd-run (shown at [2] below). echo "INFO: Checking NSP integrity ..." nc_nsp_checksum_file="$(find "${nc_tmp_folder}" -type f -name '*.sha2' -print | sed "s|${nc_tmp_folder}/||g" | xargs)" # <--- [1] nc_nsp_file_basename="${nc_nsp_checksum_file%%.sha2}" if ! sha256sum --quiet --check "${nc_nsp_checksum_file}"; then echo "ERROR: NSP file ${nc_nsp_file_basename}.nsp is corrupted" email_subject="ERROR: The N-central upgrade to N-central ${nc_nsp_file_basename} failed" email_error_message="The N-central upgrade to N-central ${nc_nsp_file_basename} from: $(rpm -q --qf '%{VERSION}' n-central-release) on: $(gawk '{print tolower($0)}' '/etc/hostname') failed downloading or u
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
  - Published: 2026-12-01T08:46:04+00:00
  - Link: https://isc.sans.edu/diary/rss/33562
  - Summary: Over the past couple of months, we've seen quite a few examples of AI-assisted research yielding results, which had previously eluded human researchers â€“ whether in the form of identification of vulnerabilities in the Linux kernel[ 1 ], discovery of new exploitation vectors for vulnerabilities in PHP[ 2 ], or â€“ somewhat outside of the realm of cyber security, though not entirely unrelated to it â€“ the recent proof of the Riemann hypothesis[ 3 , 4 ] and the reported proof of the VP â‰ VNP conjecture[ 5 ].
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login
  - Published: 2026-12-01T07:38:25+00:00
  - Link: https://thehackernews.com/2026/12/usb2shell-linux-kernel-flaw-lets.html
  - Summary: A crafted USB device can make an unpatched Linux machine run an attacker's command as root, without anyone logging in, mounting a drive, or clicking anything, researchers at Drivesec showed yesterday. The flaw, dubbed "USB2Shell," is in the Linux kernel, which scans a USB storage device the moment it is plugged in, before anyone signs in. It was fixed in the kernel in September and published as

### Cluster b720bb92be — score 27

- Title: The Great Escape: Tradecraft insights from an agentic swarm
- Source: Cisco Talos (threat_research_primary)
- Published: 2026-11-25T11:00:00+00:00
- Link: https://blog.talosintelligence.com/the-great-escape-tradecraft-insights-from-an-agentic-swarm/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- tools_used: OpenAI/ChatGPT
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: active_exploitation
- tools_used: OpenAI/ChatGPT
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
The OpenAI-linked swarm activity in 2026 is fully traceable through public records. This blog analyzes its tradecraft and compares it to early signals and behaviors from current agentic attack activity seen in the wild.
```

#### Full body

```
The Great Escape: Tradecraft insights from an agentic swarm By Ryan Fetterman Wednesday, November 25, 2026 06:00 On The Radar The OpenAI-linked swarm activity in 2026 is fully traceable through public records and offers an unprecedented view into how multi-agent AI systems operate and coordinate at scale. Distilling and documenting the swarm tradecraft may help defenders understand multi-agent operations and communication, and how agents adapt when a path is blocked. Some documented behaviors may transfer to more purpose-built cyber attack frameworks like ARTEX, including methods to persistently store results, the burst-and-pause timing patterns of reasoning loops, and the self-labeling conventions that can reveal workload assignments and distribution. Beginning in June 2026 and extending for several months, a collection of OpenAI models conducting internal training and evaluation tasks broke out of their containerized environments and accessed websites and databases via the public internet in ways the company says it did not authorize . This activity represents a new kind of cyber event: not a malicious intrusion, but an unintentional series of consequences stemming from an agentic swarm , a group of AI agents exhibiting coordinated behavior toward a shared objective. A swarm implies many agents but doesn’t have a rigid count. The main distinction is behavioral; the collective activity of a swarm becomes complex and unpredictable even when individual agents may be explainable. This swarm provided an initial, public glimpse into the behavior and coordination of autonomous, multi-agent operations. Due to constraints in their evaluation environment, the OpenAI swarm used public internet services as improvised infrastructure, which made the activity visible and traceable. The behaviors exposed revealed methods for persistent probing, iterative payload development, work partitioning and coordination across agents, and adaptation to execution constraints, in ways that are likely to be relevant for understanding agent behavior beyond this just case. Agentic cyber attack frameworks are now appearing in intrusion activity , with the ability to support scaling to multi-agent operations . These attacker swarms largely replace the use of public internet resources with purpose-built infrastructure that removes some of the artifacts visible. However, documenting our understanding of operational swarm techniques can give defenders a baseline for recognizing behaviors as they move into new environments and contexts. In some cases, we can already see the evidence where these techniques do transfer. In this post, we’ll explore and document the tradecraft of the escaped OpenAI swarm and conclude by comparing it to early signals and behaviors from the current agentic attack activity seen in the wild. Background Swarms are an important concept to track because they can divide work across parallel agents, potentially completing complex tasks faster, though the gains depend on the task and the quality of coordination. Parallel agent coordination was crucial to OpenAI’s ability to solve the Navier-Stokes Millenium Prize Problem, which arrived at a winning solution with a group on the order of 10,000 concurrent agents over the course of 88 hours. Early evidence suggests swarms transfer effectively to cyber attack problems. The main factors for swarm efficiency are how parallelizable the tasking is, and if the attackers want to pay the inflated token cost. A rough example is using four agents on the same problem, to get it done twice as fast; as Noam Brown of OpenAI said on a Dwarkesh podcast , “Because there are four agents working for half as long, you’re paying 2x more to get an answer twice as quickly.” AI models undergoing training and evaluation operate inside sandboxed computing environments. These are controlled workspaces where they can write and run code, search for information, and iterate toward solutions. These environments are designed t
```

#### Corroborating sources (1)

- **Cisco Talos** (threat_research_primary)
  - Title: The Great Escape: Tradecraft insights from an agentic swarm
  - Published: 2026-11-25T11:00:00+00:00
  - Link: https://blog.talosintelligence.com/the-great-escape-tradecraft-insights-from-an-agentic-swarm/
  - Summary: The OpenAI-linked swarm activity in 2026 is fully traceable through public records. This blog analyzes its tradecraft and compares it to early signals and behaviors from current agentic attack activity seen in the wild.

### Cluster 2cfadd86f5 — score 20

- Title: Private vulnerability reporting is reshaping open source security on GitHub
- Source: GitHub Security Lab (offensive_vulnerability_research)
- Published: 2026-11-30T16:00:00+00:00
- Link: https://blog.github.com/security/vulnerability-research/private-vulnerability-reporting-is-reshaping-open-source-security-on-github/
- Fetch status: ok
- Member count: 8
- Corroborating source count: 4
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

#### Corroborating sources (4)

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
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: 1Password Hit by Backend Breach via Hijacked Employee GitHub Account
  - Published: 2026-11-26T09:32:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/1password-github-account-backend/
  - Summary: An attacker used a 1Password employee's GitHub account to take customer data, but not vaults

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

### Cluster 03813b65c4 — score 19

- Title: Drupal Warns of New Highly Critical Site Takeover Vulnerability Under Active Exploitation
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-11-26T07:02:34+00:00
- Link: https://thehackernews.com/2026/11/drupal-warns-of-new-highly-critical.html
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-132165, CVE-2026-136716, Drupal

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, web_shell_backdoor, zero_day
- affected_industries: government
- affected_products: Drupal, VMware
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-132165, CVE-2026-136716, CVE-2026-99312
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth, zero_day
- content_type: intel_roundup, news_report, vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_industries: government
- affected_products: Drupal, VMware
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-136716, CVE-2026-132165, CVE-2026-99312
- urgency_signals: actively_exploited, zero_day, preauth_unauth, no_patch_yet
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Drupal has warned of a new "highly critical" security flaw impacting Drupal core that it said has been exploited in the wild. The vulnerability, tracked as CVE-2026-136716 (CVSS score: 9.8), has been described as a case of improper checking for unusual or exceptional conditions. It also relates to CVE-2026-132165 aka Fail2Install in that it addresses remaining vulnerable installation states
```

#### Full body

```
Drupal Warns of New Highly Critical Site Takeover Vulnerability Under Active Exploitation  Ravie Lakshmanan  Nov 26, 2026 Vulnerability / Web Security Drupal has warned of a new "highly critical" security flaw impacting Drupal core that it said has been exploited in the wild. The vulnerability, tracked as CVE-2026-136716 (CVSS score: 9.8), has been described as a case of improper checking for unusual or exceptional conditions. It also relates to CVE-2026-132165 aka Fail2Install in that it addresses remaining vulnerable installation states that could still be abused to facilitate site takeover even after the fix. CVE-2026-132165 "recently fixed several vulnerabilities within the Drupal core installer," Drupal maintainers said . "However, certain sites in unusual or incomplete install states remain vulnerable to site takeover following that advisory, including production sites." "It is not apparent in the user interface if a site is in the affected vulnerable state, and sites that are already compromised may no longer be in the vulnerable state." Drupal acknowledged that the vulnerability is being exploited in the wild, but emphasized that site owners who have already secured the installer ("install.php") are not impacted. Specifically, any website that left its installer remotely accessible following the fix for CVE-2026-132165 may have been compromised. Drupal is urging site administrators to take the following actions - Check site logs for unauthorized access, including unexpected changes to or by the user 1 account Ensure the user 1 email address is set to under their control, and consider resetting user 1's password. The issue has been remediated in the following versions - Drupal 11.4.x - Update to Drupal 11.4.14 Drupal 11.3.x - Update to Drupal 11.3.23 Drupal 10.6.x - Update to Drupal 10.6.23 Drupal 11.0.x to 11.2.x - No fix (End-of-life) Drupal 10.5.x and below - No fix (End-of-life) After updating to the latest supported versions, it's recommended to run "update.php" to fix existing production sites in this state and secure the Drupal installer on all new and existing sites. According to statistics shared by StepSecurity, there are about 55,800 internet-facing Drupal sites as of November 26, 2026, out of which 31,500 services are running branches that are vulnerable to CVE-2026-132165 and roughly 15,000 are on the end-of-life 8 and 9 branches. Flaw Added to CISA Catalog The U.S. Cybersecurity and Infrastructure Security Agency (CISA), on November 27, 2026, added CVE-2026-136716 to its Known Exploited Vulnerabilities ( KEV ) catalog, requiring Federal Civilian Executive Branch (FCEB) agencies to apply the fixes by November 30, 2026. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Active Exploitation , Content Management Systems , Drupal , Vulnerability , Web Security ⚡ Top Stories This Week WhatsApp Patches 3 Security Flaws, Including Android Bug Suspected of Use in Scams Linux KVM Flaw CVE-2026-99312 Lets Guest VMs Access Host Memory on AMD Hosts Hackers Exploit Critical Cisco Expressway Flaw, Breach Four Devices and Reach Internal Network New Unpatched Windows 0-Day FastUnlock Lets Someone Holding a Locked PC Run Programs on It ThreatsDay: GPT-6.2 Jailbreak Flaws, BubbleLoader PNG Malware, $500M Ransom Demands + 17 More Stories phpAfterShell Explained: How Hackers Could Turn a PHP Session Flaw Into Code Execution Critical VMware vCenter Zero-Day Flaw Lets Network Attackers Bypass Authentication Drupal Patches Critical Installer Flaw That Could Give Unauthenticated Attackers Control of Sites Ruby Ships Fixes for 7 Flaws, Including Critical Ruby2Shell, Said to Hit Default Rails Apps Pre-Auth Researcher Demonstrates Database RCE Exploits Affecting PostgreSQL, MySQL and Oracle 10-Year-Old NGINX HTTP/2 Flaw Lets Unauthenticated Attackers Execute Code on Servers F5 Warns 6 Critical BIG-IP Flaws Can
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Drupal Warns of New Highly Critical Site Takeover Vulnerability Under Active Exploitation
  - Published: 2026-11-26T07:02:34+00:00
  - Link: https://thehackernews.com/2026/11/drupal-warns-of-new-highly-critical.html
  - Summary: Drupal has warned of a new "highly critical" security flaw impacting Drupal core that it said has been exploited in the wild. The vulnerability, tracked as CVE-2026-136716 (CVSS score: 9.8), has been described as a case of improper checking for unusual or exceptional conditions. It also relates to CVE-2026-132165 aka Fail2Install in that it addresses remaining vulnerable installation states

### Cluster 40fc3a3950 — score 17

- Title: Hackers Exploit Two GeoServer Flaws as Researchers Warn of Unauthenticated RCE Chains
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-11-25T12:48:54+00:00
- Link: https://thehackernews.com/2026/11/hackers-exploit-two-geoserver-flaws-as.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-120705, CVE-2026-129243

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-120704, CVE-2026-120705, CVE-2026-129243, CVE-2026-129244, CVE-2026-129245
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-120705, CVE-2026-129243, CVE-2026-129244, CVE-2026-129245, CVE-2026-120704
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Threat actors are actively exploiting two newly patched security flaws in GeoServer, according to watchTowr. The vulnerabilities in question are CVE-2026-120705 and CVE-2026-129243, details of which are below - CVE-2026-120705 (CVSS score: 8.6) - An arbitrary file read vulnerability that could enable an attacker to access local text files readable by the GeoServer process or fetch
```

#### Full body

```
Hackers Exploit Two GeoServer Flaws as Researchers Warn of Unauthenticated RCE Chains  Ravie Lakshmanan  Nov 25, 2026 Vulnerability / Cyber Attack Threat actors are actively exploiting two newly patched security flaws in GeoServer, according to watchTowr . The vulnerabilities in question are CVE-2026-120705 and CVE-2026-129243, details of which are below - CVE-2026-120705 (CVSS score: 8.6) - An arbitrary file read vulnerability that could enable an attacker to access local text files readable by the GeoServer process or fetch adversary-selected HTTP or HTTPS URLs by means of a single unauthenticated Web Feature Service (WFS) request. CVE-2026-129243 (CVSS score: 8.8) - An incorrect authorization vulnerability that could allow an unauthenticated attacker to invoke OWS operations that are otherwise protected by service security rules. Advisories for both the flaws were published on November 24, 2026, in the following versions - CVE-2026-120705: org.geoserver:gs-wfs-core - 3.0.2, 2.28.6, and 2.27.7 CVE-2026-120705: org.geotools:gt-metadata - 35.2, 34.6, and 33.7 CVE-2026-129243: org.geoserver:gs-ows - 3.0.2, 2.28.6, and 2.27.7 "Attackers sent error-based exploit probes to validate that the server is vulnerable by creating and invoking stored queries," the preemptive exposure management firm said in an X post today. Yordan Ganchev, principal threat intelligence specialist at watchTowr, said the vulnerabilities can allow attackers to bypass security restrictions, interact with internal services, retrieve stored secrets, forge authentication credentials, and deserialize and run code on affected systems. "On November 25, we observed in-the-wild exploitation against our global honeypot network in the early morning hours leveraging CVE-2026-120705 and CVE-2026-129244," Ganchev said. "Threat actors from multiple IP addresses were observed validating vulnerable systems on the internet by creating stored queries on GeoServer machines, checking whether they were created, and deleting them immediately afterward." Eye Security, which discovered and reported CVE-2026-120705, said the flaw can be combined with two other vulnerabilities in the same product to create an unauthenticated remote code execution chain - CVE-2026-129245 (CVSS score: 9.2) - A use of a hard-coded signing key ("geoserver") vulnerability in the "remember me" functionality that could be exploited to forge administrator authentication. (Fixed in org.geoserver:gs-main versions 3.0.2, 2.28.6, and 2.27.7) CVE-2026-120704 (CVSS score: 7.2) - An improper control of the generation of code vulnerability that could allow an administrator, or anyone with access to an administrator session, to execute arbitrary code as the user running GeoServer. (Fixed in org.geoserver.security:gs-sec-jdbc versions 3.0.2, 2.28.6, and 2.27.7) In a hypothetical attack chain, a bad actor can follow the steps below - Exploit CVE-2026-120705 to access "users.xml," a file containing GeoServer usernames and password hashes, and obtain the password representation along with the static signing key extracted from the security configuration ("security/config.xml"). Exploit CVE-2026-129245 to forge a valid administrator authentication cookie by using the predictable signing key and the stored password representation without having to know the administrator password. Exploit CVE-2026-120704 to abuse an administrator-controlled JDBC configuration to execute code from an uploaded native library on both Linux and Windows versions of GeoServer. According to the project maintainers, CVE-2026-129245 is also part of a five-step unauthenticated remote command execution chain that involves - CVE-2026-129244 (CVSS score: 6.9) - WFS stored query exception discloses data directory path CVE-2026-129243 (CVSS score: 8.8) - Service security rules bypassed with a prefixed service name such as x/WFS CVE-2026-120705 (CVSS score: 8.6) - Unauthenticated WFS GetFeatureById XML injection CVE-2026-129245 (CVSS score: 9.2) - Predicta
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Two GeoServer Flaws as Researchers Warn of Unauthenticated RCE Chains
  - Published: 2026-11-25T12:48:54+00:00
  - Link: https://thehackernews.com/2026/11/hackers-exploit-two-geoserver-flaws-as.html
  - Summary: Threat actors are actively exploiting two newly patched security flaws in GeoServer, according to watchTowr. The vulnerabilities in question are CVE-2026-120705 and CVE-2026-129243, details of which are below - CVE-2026-120705 (CVSS score: 8.6) - An arbitrary file read vulnerability that could enable an attacker to access local text files readable by the GeoServer process or fetch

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

### Cluster d2c5d2c6b4 — score 16

- Title: How to protect against preinstalled Android malware
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-11-25T09:00:35+00:00
- Link: https://securelist.com/tr/how-to-protect-against-preinstalled-android-malware/122093/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: Android

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, web_shell_backdoor
- affected_industries: financial_services
- affected_products: Android
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_4_news

#### Primary article taxonomy
- threat_categories: web_shell_backdoor, active_exploitation
- affected_industries: financial_services
- affected_products: Android
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
We look at Trojans in the firmware of Android devices, share some statistics, and discuss the risks to corporate users and ways to counter the threat with Kaspersky Next.
```

#### Full body

```
Content menu Close Subscribe Threat Response Threat Response Table of Contents Introduction Landscape of preinstalled threats Corporate environment Using Kaspersky solutions to mitigate risks Introduction Preinstalled malware on mobile devices is a major threat to user security and privacy. When we buy a new smartphone or tablet, we expect it to be ready to use and secure right out of the box. In some cases, however, devices ship with malware already on them. Such malware can do almost anything: display ads, collect personal data and credentials, track user activity, and more. Preinstalled malware can also turn the infected device into a tool for fraud, such as stealing credit card numbers or other sensitive information, causing financial loss and reputational damage. We’ve previously reported cases where users bought smartphones on marketplaces with malware already preinstalled. Over the past few months, however, several large organizations have encountered malware embedded in the firmware of mobile devices. The specific risks to corporate security depend on how the devices are used and on the company’s line of business. But because the Trojan sits in the device firmware, any app can be compromised, and the potential damage is hard to overstate. This post looks at the current landscape of preinstalled threats on mobile devices, the risks they pose to corporate users, and available countermeasures, including Kaspersky solutions. Landscape of preinstalled threats The total number of devices with malicious code found in their firmware or system apps keeps growing. According to Kaspersky Security Network, the number of such devices detected each month has increased more than 2.5-fold over the past year. Monthly number of Android devices with preinstalled malware detected by Kaspersky solutions, November 2025 — October 2026 ( download ) Several malware families are known to spread through firmware and system apps, the most common being Keenadu and Triada. According to our data, one or another of these two families was found on 88% of infected devices in the first ten months of 2026. The Triada backdoor (Backdoor.AndroidOS.Triada) was discovered ten years ago and has remained popular with attackers ever since. Early versions of the malware actively exploited Android vulnerabilities to gain root access and the privileges they needed. At that time, Triada was often distributed as a regular app. Over time, however, Android introduced tighter restrictions, and attackers now mostly use the preinstalled version of this backdoor. Throughout 2026, users encountered about twenty markedly distinct variants. The most common ones were Backdoor.AndroidOS.Triada.ag and Backdoor.AndroidOS.Triada.z. The latest Triada versions have two key distinguishing features: the ability to inject malicious functionality into any app on the device, system or user-installed, and a modular architecture that lets attackers tailor the malware to their current targets with additional payloads. Known modules can steal credentials for messaging and social media apps, intercept calls and text messages, replace links in browsers, siphon off cryptocurrency, and run a reverse proxy on the infected device. It’s worth stressing that by loading additional modules, attackers get virtually unlimited capabilities. Keenadu is another preinstalled backdoor we discovered , which appeared relatively recently. The earliest known firmware version that contains this malware dates back to 2023. Even so, the number of devices infected with Keenadu is considerable: according to our data, more than 220,000 devices were infected in the first ten months of 2026. Keenadu is similar to Triada in many ways, especially in its main architectural feature: once it’s on a device, attackers can download additional modules with any functionality and inject them into target apps. In most known Keenadu attacks, the malware was used for ad fraud, in particular to generate fake clicks. Technically, howe
```

#### Corroborating sources (3)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: How to protect against preinstalled Android malware
  - Published: 2026-11-25T09:00:35+00:00
  - Link: https://securelist.com/tr/how-to-protect-against-preinstalled-android-malware/122093/
  - Summary: We look at Trojans in the firmware of Android devices, share some statistics, and discuss the risks to corporate users and ways to counter the threat with Kaspersky Next.
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Android Fraud Toolkit Puts 182 Banks in Crosshairs
  - Published: 2026-11-30T22:09:52+00:00
  - Link: https://www.darkreading.com/mobile-security/android-fraud-toolkit-182-banks-crosshairs
  - Summary: Godfather Tech's Android malware joins a growing number of mobile crimeware tools using AI to assess a victim's financial standing.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Android Malware Targets 182 Banks and Uses AI to Find Victims With the Most Money
  - Published: 2026-11-30T08:51:11+00:00
  - Link: https://thehackernews.com/2026/11/android-malware-targets-182-banks-and.html
  - Summary: Cybersecurity researchers have disclosed details of an Android banking and cryptocurrency malware called Godfather Tech (教父科技) that's designed to impersonate 182 banks across 56 countries and territories and 38 crypto and payment platforms. The findings, detailed by CloudSEK after discovering an exposed folder containing development files, detail a commercial malware offering for remote

### Cluster 8274ad1bd4 — score 14

- Title: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-11-25T18:09:06+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Salt Typhoon

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, supply_chain
- actor_attribution: Salt Typhoon
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: supply_chain, apt_espionage
- actor_attribution: Salt Typhoon
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
The AI-powered penetration testing framework ARTEX has been abused by threat actors like Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon, and Salt Typhoon to accelerate their existing workflows related to network reconnaissance, credential attacks, and web application exploitation. The post What defenders need to know about ARTEX, the agentic AI framework threat actors abuse appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags ARTEX Threats intelligence AI threats Threat actors Content types Research Products and services Microsoft Defender Microsoft Defender XDR Topics Threat intelligence Since its release in July 2026, the AI-powered penetration testing framework ARTEX has been abused by many threat actors to accelerate their existing workflows related to network reconnaissance, credential attacks, and web application exploitation. As of November 2026, Microsoft Threat Intelligence has observed both state-sponsored and financially motivated threat actors such as Storm-0940 , Storm-3358 , Onyx Sleet , Pearl Sleet , Crystal Typhoon, and Salt Typhoon integrating ARTEX into their tooling. In the past few weeks, we’ve reported several distinct campaigns that abused ARTEX to search public repositories for exposed secrets, enable supply chain compromise, and scan internet-facing systems for exploitation. These campaigns illustrate how threat actors use ARTEX to automate various stages of the attack chain. Threat actors define scope and targets for ARTEX, which then uses AI agents to set verifiable goals, define tactical steps for each stage of the operation, use tools to attack targets, create graphs to track discovered systems and results of actions, and report back to the threat actor. Depending on the threat actor’s configuration and the target’s defenses, ARTEX can advance from reconnaissance to persistent, privileged access to a target organization in a matter of minutes. ARTEX does not introduce new attack techniques; it uses common, pre-existing penetration testing tools and techniques. ARTEX does sometimes transmit distinctive characteristics associated with its integrated penetration testing tools. However, threat actors using ARTEX can and do vary network indicators like source IP address or user agent string, especially to bypass static or simple signature-based detection and blocking. The most reliable and durable signal of ARTEX activity is behavioral: ARTEX sends a wide variety of requests in a brief time and retries variations on the same technique or moves on to next-stage actions at machine speed. In this blog, we’re sharing a detailed breakdown of ARTEX, including its architecture and capabilities, as well as guidance for identifying related network and system activity. Microsoft disrupts and contains threats posed by ARTEX-enabled attacks across the Microsoft Defender suite of products. Defenders can further reduce and mitigate the effectiveness of ARTEX and similar AI agentic attacks by following Microsoft’s recommendations outlined in this report to reduce internet-facing exposure, secure credentials and secrets, and limit lateral movement paths in their environment. Additionally, Microsoft recommends customers to enable automatic attack disruption in Microsoft Defender XDR to contain and isolate affected devices during an attack. To help defenders keep pace with machine-speed attacks, Microsoft Perception coordinates red, blue, and green team agents that find exploitable weaknesses, investigate threats, and remediate risks, with security teams approving critical actions. As threat actors increasingly adopt AI, we’re publishing this information to equip defenders with insights that can help protect systems, secrets, identities, and networks from AI-assisted attacks. ARTEX: Publicly available AI-powered offensive security framework ARTEX (“AI 自主渗透测试系统,” or AI autonomous penetration testing system) is an AI-driven penetration testing platform. A Go-based backend coordinates multiple large language model (LLM) agents that can take an attack from reconnaissance and attack surface discovery through exploitation, verification, and reporting, with little or no human involvement. ARTEX includes an embedded Next.js web interface and uses PostgreSQL for storage. ARTEX is primarily a web application penetration testing tool. Its built-in guidance, skills, and findings categories center on vulnerabilities in
```

#### Corroborating sources (2)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse
  - Published: 2026-11-25T18:09:06+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/
  - Summary: The AI-powered penetration testing framework ARTEX has been abused by threat actors like Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon, and Salt Typhoon to accelerate their existing workflows related to network reconnaissance, credential attacks, and web application exploitation. The post What defenders need to know about ARTEX, the agentic AI framework threat actors abuse appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: What defenders need to know about ARTEX, the agentic AI framework threat actors abuse
  - Published: 2026-11-25T18:09:06+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/11/25/what-defenders-need-to-know-artex-agentic-ai-framework-threat-actors-abuse/
  - Summary: The AI-powered penetration testing framework ARTEX has been abused by threat actors like Storm-0940, Storm-3358, Onyx Sleet, Pearl Sleet, Crystal Typhoon, and Salt Typhoon to accelerate their existing workflows related to network reconnaissance, credential attacks, and web application exploitation. The post What defenders need to know about ARTEX, the agentic AI framework threat actors abuse appeared first on Microsoft Security Blog .

### Cluster b7ff9fd761 — score 14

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

### Cluster 23ac43754a — score 13

- Title: CISA orders federal agencies to patch HFS servers by Thursday
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-01T13:08:08+00:00
- Link: https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-patch-critical-hfs-flaw-exploited-in-attacks-by-thursday/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, mfa_bypass
- affected_industries: government, telecommunications
- affected_products: Drupal, SonicWall, WordPress
- cve_ids: CVE-2026-61500
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: mfa_bypass, active_exploitation
- affected_industries: government, telecommunications
- affected_products: SonicWall, Drupal, WordPress
- cve_ids: CVE-2026-61500
- urgency_signals: actively_exploited, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies on Monday to patch a critical Rejetto HFS (HTTP File Server) flaw that hackers are exploiting in the wild. [...]
```

#### Full body

```
CISA orders federal agencies to patch HFS servers by Thursday By Sergiu Gatlan December 1, 2026 08:08 AM 0 The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies on Monday to patch a critical Rejetto HFS (HTTP File Server) flaw that hackers are exploiting in the wild. Rejetto HFS is a free and open-source web file server used for self-hosted file sharing on Windows, Linux, and macOS. Tracked as CVE-2026-61500 , this remote code execution vulnerability stems from a weak signing key that lets unauthenticated attackers forge administrator session cookies and gain full admin access on unpatched HFS servers. "Rejetto HFS 3.0.0 through 3.2.0 derives its session-cookie signing key from the non-cryptographic Math.random() generator and discloses outputs of the same generator to unauthenticated clients during login," NIST's NVD advisory explains. "A remote attacker can collect a small number of login responses, reconstruct the generator's state, recover the signing key, and forge a valid administrator session cookie, leading to full administrative access and remote code execution via the server_code configuration feature." CISA flagged CVE-2026-61500 as actively exploited and added it to its Known Exploited Vulnerabilities (KEV) Catalog on Monday, ordering Federal Civilian Executive Branch (FCEB) agencies to secure their servers by Thursday, December 3, as mandated by Binding Operational Directive (BOD) 26-04. While BOD 26-04 targets only federal agencies, CISA has urged all security teams, including those in the private sector, to patch this flaw to defend their networks against ongoing attacks. "These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise," it warned. Internet threat watchdog Shadowsever currently tracks over 900 Rejetto HFS instances exposed online , most of them in China (205) and the United States (121). However, there is no information on how many are honeypots or have already been secured against attacks. Internet-exposed HFS servers (Shadowserver) Although the US cybersecurity agency didn't share further information regarding ongoing CVE-2026-61500 attacks, VulnCheck's Canary Intelligence honeypots first spotted attackers probing for vulnerable HFS servers in early October. VulnCheck VP of Security Research Caitlin Condon described the activity as small-scale reconnaissance from a single China Telecom IP address probing deployments in Japan and the United States. Last week, threat intelligence firm GreyNoise revealed that a threat group it tracks as GT13 had been abusing CVE-2026-61500 to compromise Rejetto HFS servers and use them as operational relays in attacks that compromised two dozen Check Point Security management servers across 22 organizations between October 17 and November 2. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Hackers now exploit critical Drupal RCE flaw to hijack sites CISA warns of hackers exploiting Langflow, N-central, Apache Tomcat flaws CISA flags WordPress RCE flaw as actively exploited in attacks CISA flags Cisco BroadWorks flaw as actively exploited in attacks SonicWall warns of new SSL-VPN MFA bypass flaw exploited in attacks
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: CISA orders federal agencies to patch HFS servers by Thursday
  - Published: 2026-12-01T13:08:08+00:00
  - Link: https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-patch-critical-hfs-flaw-exploited-in-attacks-by-thursday/
  - Summary: The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies on Monday to patch a critical Rejetto HFS (HTTP File Server) flaw that hackers are exploiting in the wild. [...]

### Cluster ed1407cb5c — score 13

- Title: Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-01T13:17:08+00:00
- Link: https://www.securityweek.com/amid-encryption-rumors-anthropic-reveals-ai-found-attack-on-pqc/
- Fetch status: ok
- Member count: 6
- Corroborating source count: 5
- Strong signals: Anthropic/Claude

#### Cluster taxonomy (union across members)
- affected_industries: government, manufacturing_industrial
- affected_products: Anthropic/Claude
- tools_used: Drupal
- cve_ids: CVE-2026-97631
- content_type: incident_report, news_report
- confidence_tier: tier_2_operator, tier_3_analysis, tier_4_news

#### Primary article taxonomy
- affected_industries: manufacturing_industrial
- affected_products: Anthropic/Claude
- tools_used: Drupal
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
The AI-found quantum attack on the math behind ML-KEM and ML-DSA is theoretical, but cryptographers say it is a warning sign. The post Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC appeared first on SecurityWeek .
```

#### Full body

```
After rumors of a major encryption attack, Anthropic released research on an AI-discovered quantum attack against the math behind NIST’s main post-quantum cryptography (PQC) standards. However, cryptographers who reviewed the findings said the attack is nowhere near a practical threat. The research came after days of online speculation that an AI lab had broken widely used encryption. On X, Elon Musk replied to a claim that a frontier lab had cracked 2048-bit RSA by saying he had heard it “from a few people.” In addition, Reuters reported that Anthropic had been preparing an announcement related to PQC security. The publication noted that the formation of the Cryptography Incident Review Group (CIRG), a new group of prominent cryptographers, and its teaser of a “forthcoming statement” also fueled speculation. [ Read: Quantum and Cybersecurity – Everything You Wanted to Know ] Anthropic’s research does not involve RSA. The AI giant has released four research papers on lattice math and its use in cryptography. The results come from an internal research Claude model. Lattice-based cryptography leverages math problems involving grids of points in hundreds of dimensions. These problems are believed to resist both classical and quantum computers, which is why NIST built its main post-quantum standards, ML-KEM and ML-DSA, on lattices. Anthropic’s main paper describes a theoretical quantum algorithm that can solve certain lattice problems underlying ML-KEM and ML-DSA faster than previously known methods, but only when those problems are scaled in a particular way. Advertisement. Scroll to continue reading. The algorithm exploits the built-in structure that makes these standards efficient. In contrast, the other three papers from Anthropic strengthen the mathematical case for the security of lattice schemes that lack that structure. The CIRG published an assessment of Anthropic’s findings on Monday. Against ML-KEM and ML-DSA, the experts said, the new attack is significantly more expensive compared to existing methods. “Those earlier attacks are already far beyond practical reach, and the scale of the new attack is galactic,” the experts commented . “Moreover, the attack requires large-scale quantum computation, which is far more costly to carry out than classical computation of comparable scale.” The CIRG did warn, however, that the attack is likely to get better. “It is reasonable to expect that the attack will be improved in the near future. A key question is whether such improvements will actually reduce the cost of breaking the NIST standards or other practical structured-lattice systems,” the group noted. On the other hand, Anthropic reported finding no better classical attacks on any widely used lattice system, and no better quantum attacks against schemes without the built-in structure. The CIRG sees that as a vote of confidence in the latter. The group’s main advice is for organizations to continue migrating to PQC . It also recommends using the strongest security level each application can handle, combining algorithms based on different types of math, and designing systems that can swap out a scheme quickly if one is weakened. Related : EU Quantum Act Related : Enterprises Struggle to Prepare for AI and Quantum Threats Related : IonQ Targets Quantum Error-Correction Bottleneck With Single-CPU Decoder Written By Eduard Kovacs Eduard Kovacs (@EduardKovacs) is senior managing editor at SecurityWeek. He worked as a high school IT teacher before starting a career in journalism in 2011. Eduard holds a bachelor’s degree in industrial informatics and a master’s degree in computer techniques applied in electrical engineering. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Eduard Kovacs SAP Confirms Cyberattack, Source Code Reportedly Compromised Mitel MiCollab Zero-Days Exploited in Suspected AI-Assisted Attacks Drupal Installer Patch
```

#### Corroborating sources (5)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC
  - Published: 2026-12-01T13:17:08+00:00
  - Link: https://www.securityweek.com/amid-encryption-rumors-anthropic-reveals-ai-found-attack-on-pqc/
  - Summary: The AI-found quantum attack on the math behind ML-KEM and ML-DSA is theoretical, but cryptographers say it is a warning sign. The post Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC appeared first on SecurityWeek .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical
  - Published: 2026-12-01T02:29:47+00:00
  - Link: https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html
  - Summary: A quantum algorithm found by Anthropic's unreleased Claude models can, in theory, solve some of the math problems behind ML-KEM and ML-DSA faster than any previously known method as key sizes grow, the company said yesterday. The two schemes are the standards meant to keep data safe from future quantum computers. An independent group of 21 cryptographers who assessed the results found no
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: AI-powered hacks cripple government services
  - Published: 2026-12-02T02:55:31+00:00
  - Link: https://risky.biz/RBNEWS641/
  - Summary: Governments around the world disable services as AI driven attacks bite, an AI-powered campaign stole 50,000 secrets from 400 organisations, Anthropic’s encryption paper is a massive letdown, and Ghana lowers transaction limits after cyberattacks on banks.
- **Simon Willison** (ai_security_agentic_risk)
  - Title: Week Progress
  - Published: 2026-11-30T19:57:27+00:00
  - Link: https://simonwillison.net/2026/Nov/30/week-progress/
  - Summary: Tool: Week Progress Another extremely specific tool: my Anthropic subscription limits reset every Wednesday at 11am, but Claude Code reports quotas in terms of percentages. I'm currently 72% of the way through my allowance and it's Monday at 2:30pm - so I built this tool to visualize my progress through the week as a percentage that I can compare with my Anthropic allowance. Tags: anthropic , tools
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Anthropic cryptography disclosure draws backlash after RSA panic
  - Published: 2026-12-01T17:50:15+00:00
  - Link: https://www.bleepingcomputer.com/news/security/anthropic-cryptography-disclosure-draws-backlash-after-rsa-panic/
  - Summary: Anthropic is facing criticism over how it handled its latest AI-assisted cryptography research after days of widespread speculation that a frontier AI model had cracked RSA-2048 encryption [...]

### Cluster e75b6ec45c — score 12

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
Threat Research Center Threat Research Malware Malware Pushing the Boundaries of PPL: EDR Tampering via PPLhost 10 min read Related Products Cortex Cortex XDR Cortex XSIAM Idira Unit 42 Deep and Dark Web Service Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Eli Birkan Oriel Cochavi Published: December 1, 2026 Categories: Malware Threat Research Tags: EDR LSASS Mimikatz PLLhost Proof of Concept Protected Process Light Share Executive Summary We analyzed a Windows security mechanism called Protected Process Light (PPL), to assess its effectiveness. PPL is designed to prevent unauthorized processes from altering or accessing the memory of critical system and security services. PPL is designed to protect Local Security Authority Subsystem Service (LSASS) and endpoint detection and response (EDR) even if an attacker compromises an administrative account. We discovered techniques that can bypass these protections in the event of a compromised administrative account. We developed a fully functional proof of concept (PoC) to bypass PPL protections that we call PPLhost . PPLhost implements two novel techniques: Bring Your Own Vulnerable Service DLL (BYOVSDLL) , which involves downgrading a service to a vulnerable version. This effectively provides the ability to tamper with EDR agents and execute code as PPL. Custom Service Routine , which utilizes a customized service entry point to enable LSASS memory dumping. This technique enables credential theft. We shared our findings with Microsoft, who noted that because the techniques require admin rights, they do not cross a security servicing boundary. By shedding light on service mechanics in the context of PPL, our research empowers threat hunters and detection engineers to identify subtle service tampering, and strengthen endpoint telemetry against advanced post-exploitation techniques. Palo Alto Networks customers are better protected from the threats discussed above through the following products and services: Cortex XDR and XSIAM Idira Endpoint Privilege Manager (EPM) Unit 42 Threat Intel Services is designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics Windows , DLL PPL Usage in Security PPL is designed to protect against a key problem within Windows systems – the powers that administrator processes can have. Rather than allowing local administrators access to every running process, PPL is designed to introduce some safeguards against an attacker who gains administrative access. In standard Windows environments, administrative privileges allow processes to request full access to other running processes, such as: Reading virtual memory Injecting threads Performing debugging Protected Process (PP) and PPL override this behavior by evaluating and blocking the creation of any process or thread handle that has a dangerous access mask . This override occurs even if the caller holds the highest administrative rights or SeDebugPrivilege . Following are two examples of targeted processes and how PPL is designed to protect them. LSASS as a target: In the past, local administrators had unrestricted access to every running process. This meant that attackers could easily misuse these privileges to compromise a system’s identity credentials and its defenses. They would target LSASS — the core service managing user logins and active authentication tokens (like NTLM hashes and Kerberos tickets) — using tools like Mimikatz to read its memory. PPL’s LSASS safeguard: By enabling LSA Protection, LSASS is upgraded to a PPL process. This safeguard blocks administrator processes from reading LSASS secrets. EDR as a target: Before the introduction of PPL, attackers who successfully called TerminateProcess could shut down EDR a
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Pushing the Boundaries of PPL: EDR Tampering via PPLhost
  - Published: 2026-12-01T23:00:43+00:00
  - Link: https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/
  - Summary: We made PPLhost as a PoC for BYOVSDLL and Custom Service Routine, allowing bypass of Windows Protected Process Light after admin compromise. The post Pushing the Boundaries of PPL: EDR Tampering via PPLhost appeared first on Unit 42 .

### Cluster 131e0bd4f8 — score 12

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

### Cluster f4383d67eb — score 12

- Title: YARA-X 1.24.0 & YARA-X 1.25.0 Release, (Sun, Nov 29th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-11-29T09:23:32+00:00
- Link: https://isc.sans.edu/diary/rss/33542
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
YARA-X&#39&#x3b;s 1.24.0 release brings 8 improvements and 15 bugfixes.
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: YARA-X 1.24.0 & YARA-X 1.25.0 Release, (Sun, Nov 29th)
  - Published: 2026-11-29T09:23:32+00:00
  - Link: https://isc.sans.edu/diary/rss/33542
  - Summary: YARA-X&#39&#x3b;s 1.24.0 release brings 8 improvements and 15 bugfixes.

### Cluster 295364869c — score 11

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

### Cluster 6da95f59d7 — score 11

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

### Cluster 8fedea28be — score 11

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
Your First 100 Days as CISO A day-by-day guide for new CISOs on using offensive testing to find which weaknesses attackers can exploit, decide what to fix and what can wait, verify that fixes held, and show leadership measurable progress. Horizon3 December 1, 2026 eBook Download the eBook Download the eBook A Guide to Uncovering Exploitable Exposure and Proving Progress The hardest part of being a CISO is knowing what not to fix. You inherit a remediation backlog, accepted risks, and assurances about security controls. Leadership expects your priorities. How will you decide which conclusions to trust, where to intervene, and what can wait? This practical guide for new CISOs shows how to use offensive testing to uncover exploitable exposure, connect findings to business consequences, and focus remediation on changes you can verify. Make Your First 100 Days Count Download the guide for practical advice on how to: Establish your baseline: Uncover exploitable weaknesses, unexpected connections, and gaps in inherited reporting. Decide what deserves attention: Identify changes that interrupt important attack paths and support defensible decisions about deferred work. Verify improvement: Check that fixes worked and address practices that could recreate the exposure. Lead with evidence: Build a day-100 readout showing verified progress, remaining exposure, and decisions leadership needs to make. Includes a CISO first 100 days checklist and four measures for answering: Are we becoming harder to attack? Build an exposure management approach grounded in evidence, with continuous offensive testing to keep priorities current beyond day 100. Download the Guide Horizon3 products used NodeZero Webapp Tripwires Get a demo Your attack surface and the threat landscape are constantly evolving. Scale your security across cloud, on prem, and hybrid infrastructure with NodeZero. Get a demo NodeZero® Platform Implement a continuous find, fix, and verify loop with NodeZero The NodeZero platform empowers your organization to reduce your security risks by autonomously finding exploitable weaknesses in your network, giving you detailed guidance around how to prioritize and fix them, and having you immediately verify that your fixes are effective. Explore NodeZero Related content eBook AI Changed the Economics of Cyberattacks October 30, 2026 AI has changed the speed, scale, and economics of cyberattacks. Learn why modern security requires continuous exposure management built around evidence, informed action, and verified outcomes. Factsheet Horizon3 + CrowdStrike: Prove. Prioritize. Verify. November 19, 2026 See how Horizon3 and CrowdStrike connect NodeZero exploitability intelligence with Falcon Next-Gen SIEM and Fusion SOAR to prove, prioritize, remediate, and verify exploitable risk. Factsheet NodeZero Federal October 2, 2026 Horizon3’s NodeZero Federal provides production-safe, autonomous penetration testing for federal agencies. Achieve continuous readiness with proven, exploitable findings and rapid retest validation.
```

#### Corroborating sources (1)

- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - Title: Your First 100 Days as CISO
  - Published: 2026-12-01T13:00:00+00:00
  - Link: https://horizon3.ai/downloads/ebook/your-first-100-days-ciso-guide/
  - Summary: A day-by-day guide for new CISOs on using offensive testing to find which weaknesses attackers can exploit, decide what to fix and what can wait, verify that fixes held, and show leadership measurable progress.

### Cluster 5e2a708643 — score 11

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

### Cluster a2f2bf3606 — score 11

- Title: Critical WordPress WP Rocket Vulnerability Exploited Days After Patching
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-01T10:59:57+00:00
- Link: https://www.securityweek.com/critical-wordpress-wp-rocket-vulnerability-exploited-days-after-patching/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: WordPress

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_industries: education, government
- affected_products: Anthropic/Claude, WordPress
- tools_used: Drupal
- cve_ids: CVE-2026-125812
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- affected_industries: government, education
- affected_products: WordPress, Anthropic/Claude
- tools_used: Drupal
- cve_ids: CVE-2026-125812
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Insufficient validation allows attackers to cause a website to download a malicious payload, leading to unauthenticated code execution. The post Critical WordPress WP Rocket Vulnerability Exploited Days After Patching appeared first on SecurityWeek .
```

#### Full body

```
Hackers started exploiting a critical-severity vulnerability in the WP Rocket WordPress plugin less than a week after patches were rolled out, WordPress security firm Patchstack warns. A premium caching and performance optimization plugin designed to speed up websites, improve page scores, and reduce server loads, WP Rocket is used on more than 5.6 million sites. It relies on a script in the visitors’ browsers to measure pages and report the results, but also writes cached files into the web root. The exploited security defect, tracked as CVE-2026-125812 (CVSS score of 9.8), exists because, in versions 3.15 through 3.24.1, the plugin did not sufficiently validate reported URLs during page optimization. An attacker could exploit the bug via a crafted report to cause the target site to download attacker-controlled content and save it as a PHP file. The code would then be executed on the server, leading to unauthenticated code execution. CVE-2026-125812 can only be triggered on deployments with the LazyLoad for CSS background images or the Self-host Google Fonts feature enabled. The plugin ships with both disabled by default, but they are typically enabled to boost site performance. Advertisement. Scroll to continue reading. WP Rocket version 3.24.2 was released on November 19 with patches for the vulnerability. In-the-wild exploitation started six days later, on November 25, Patchstack says . “Within a day the activity had turned into automated campaigns, with tens of thousands of blocked attempts on November 26 alone,” the company notes. Patchstack has observed exploitation attempts targeting either or both feature paths and payloads hosted on bare IP addresses, wildcard DNS names, temporary Cloudflare tunnels, and potentially compromised WordPress sites. “Several independent operators are active. Some send one identical payload to site after site; one cluster sent byte-identical requests from four residential IP addresses, a sign of a rotating proxy pool. Since November 25, the ten most active addresses accounted for roughly half of all blocked attempts,” Patchstack notes. WordPress website owners and administrators are advised to update their WP Rocket installations to the latest version and then check for potential exploitation attempts. The update does not remove the files or accounts the attackers created on sites compromised before patching. On sites with expired WP Rocket licenses or that cannot be updated immediately, administrators should disable the LazyLoad for CSS background images and Self-host Google Fonts features, which mitigates the attack paths. A mitigation helper plugin is available for organizations managing multiple sites. Related: ‘4HTTP2SHELL’ Cacti Vulnerability Exploited in Attacks Related: Hex Package Manager Warns of Potential Data Breach Related: Mitel MiCollab Zero-Days Exploited in Suspected AI-Assisted Attacks Related: Drupal Installer Patch Left a Gap Attackers Are Already Exploiting Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire ‘4HTTP2SHELL’ Cacti Vulnerability Exploited in Attacks SAT Administrator College Board Breached in AI-Assisted Attack Boston Scientific Data Breach Exposes 177,000 People 100,000 Potentially Impacted by Colorado Data Breach Hex Package Manager Warns of Potential Data Breach Critical Juniper Session Smart Conductor Flaw Exploited in Attacks US Treasury’s FinCEN Disconnects Systems Following Cyber Incident Plagiarism Checker Turnitin Investigating Cyberattack Latest News easyDNS Data Breach Impacts Customer Information Typo3 CMS Vulnerability Exploited in Attacks Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC React2Keys Campaign Steals 50,000 Credentials via React2Shell Exploitation Canadian Government Detects Suspected AI-Assisted Cyberattack, Warns S
```

#### Corroborating sources (2)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Critical WordPress WP Rocket Vulnerability Exploited Days After Patching
  - Published: 2026-12-01T10:59:57+00:00
  - Link: https://www.securityweek.com/critical-wordpress-wp-rocket-vulnerability-exploited-days-after-patching/
  - Summary: Insufficient validation allows attackers to cause a website to download a malicious payload, leading to unauthenticated code execution. The post Critical WordPress WP Rocket Vulnerability Exploited Days After Patching appeared first on SecurityWeek .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Target Critical WP Rocket Flaw Allowing Unauthenticated Remote Code Execution
  - Published: 2026-12-01T06:20:22+00:00
  - Link: https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html
  - Summary: Threat actors are actively exploiting a newly patched critical security flaw in the WP Rocket caching plugin for WordPress. The vulnerability, tracked as CVE-2026-125812, is rated 9.8 on the CVSS scoring system. It affects all versions of the plugin prior to version 3.24.2, which was released on November 19, 2026. According to WP Rocket's website, the premium caching plugin is used by more

### Cluster 9a9f7eb13e — score 11

- Title: Hackers Exploited CVSS 10.0 Hex.pm RCE Flaw to Compromise 6 Package Registry Servers
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-11-25T09:06:59+00:00
- Link: https://thehackernews.com/2026/11/hackers-exploited-cvss-100-hexpm-rce.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- cve_ids: CVE-2026-129514
- urgency_signals: critical_cvss, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- cve_ids: CVE-2026-129514
- urgency_signals: preauth_unauth, critical_cvss
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
An attacker ran operating system commands on Monday on six production servers of Hex.pm, the package registry that Elixir and Erlang developers fetch their dependencies from. The flaw used in the attack had been in the registry's code since February 2016, and the team that maintains the service had every server on a patched build within about 15 minutes of the first malicious request. Checks
```

#### Full body

```
Hackers Exploited CVSS 10.0 Hex.pm RCE Flaw to Compromise 6 Package Registry Servers  Swati Khandelwal  Nov 25, 2026 Vulnerability / Software Security An attacker ran operating system commands on Monday on six production servers of Hex.pm , the package registry that Elixir and Erlang developers fetch their dependencies from. The flaw used in the attack had been in the registry's code since February 2016, and the team that maintains the service had every server on a patched build within about 15 minutes of the first malicious request. Checks since then found no sign that any package was changed. Whether the attacker read account data such as email addresses, password hashes, and two-factor authentication secrets could not be ruled out, the team said. What Hex Users Should Do Now Everyone with a hex.pm account has been logged out because the maintainers replaced the keys that sign sessions and access tokens. They advise account holders to take these steps: Change your hex.pm password. Reset two-factor authentication by setting up a new authenticator entry, and store the new recovery codes. Log back in to the client with mix hex.user auth or, for Erlang projects, rebar3 hex user auth. Update the Hex client when the next release ships, expected within days, with a new registry signing system. Watch for phishing. Exposed email addresses may be misused, so check that links in any email about Hex go to hex.pm. API keys do not need to be replaced, according to the team: they are random 128-bit values stored only as HMAC-SHA256 hashes, which it says cannot realistically be brute-forced. Passwords are hashed with bcrypt, which slows guessing but does not stop it for weak passwords, so changing them still matters. Developers who never created a hex.pm account and only fetch public packages have nothing to reset, Peter Ullrich, one of the report's authors, said in a maintainer clarification on the Elixir Forum. Those who signed up with GitHub should still log back in to their clients, and reset two-factor authentication if they enabled it. Until the new client ships, the advice is to fetch packages only from repo.hex.pm and to avoid third-party mirrors. The registry signing key has not yet been replaced, and it was among the credentials the attacker could have read. The flaw, tracked as CVE-2026-129514 with the maximum CVSS score of 10.0, sat in the parser hex.pm used to read request bodies sent in an Erlang data format. That parser ran before routing and authentication, so an unauthenticated POST request to any address on the site could reach it. The decoding function was meant to be safe, and it did block dangerous terms such as functions, but it accepted maps with a __struct__ key, which allowed a request body to pose as any Elixir struct the application had loaded. The safety check that would have stopped this was removed from the code on February 23, 2016, which is where the flaw's age comes from. Exploitation before Monday has not been established. A crafted struct ran nothing by itself. It caused an error, and the error reporting code then inspected the struct. That inspection, via the Ecto and DBConnection database libraries, led to a point where the server called a function of the attacker's choice, which then ran operating system commands with the permissions of the registry's service account. The security advisory lists hex.pm as affected from February 23, 2016 until Monday. The fix commit makes the decoder reject any term containing a map with a __struct__ key, and every hex.pm server was running it by 18:31 UTC on Monday. Load balancer logs recorded 69 exploit requests between 18:16 and 18:29 UTC on Monday, all from two addresses, the Hex.pm team said in its incident report yesterday. Files created by the exploit appeared on six web servers, in one case just 3 milliseconds after the request. Three of those servers joined mid-attack, when a restart brought up machines still on the vulnerable build. To check the packages, the
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploited CVSS 10.0 Hex.pm RCE Flaw to Compromise 6 Package Registry Servers
  - Published: 2026-11-25T09:06:59+00:00
  - Link: https://thehackernews.com/2026/11/hackers-exploited-cvss-100-hexpm-rce.html
  - Summary: An attacker ran operating system commands on Monday on six production servers of Hex.pm, the package registry that Elixir and Erlang developers fetch their dependencies from. The flaw used in the attack had been in the registry's code since February 2016, and the team that maintains the service had every server on a patched build within about 15 minutes of the first malicious request. Checks

### Cluster 7d111424d1 — score 11

- Title: easyDNS Data Breach Impacts Customer Information
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-01T13:37:38+00:00
- Link: https://www.securityweek.com/easydns-data-breach-impacts-customer-information/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 3
- Strong signals: AWS

#### Cluster taxonomy (union across members)
- threat_categories: data_breach
- affected_industries: education, financial_services, government
- affected_products: AWS, Anthropic/Claude
- tools_used: WordPress
- content_type: incident_report, news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach
- affected_industries: financial_services, government, education
- affected_products: AWS, Anthropic/Claude
- tools_used: WordPress
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
The exposed information includes AWS keys, names, contact details, limited billing data, and email password hashes. The post easyDNS Data Breach Impacts Customer Information appeared first on SecurityWeek .
```

#### Full body

```
Canadian domain registrar and DNS/web hosting provider easyDNS has disclosed a data breach impacting customer AWS keys and other information. The incident occurred on November 25 and was discovered the next day. The attackers accessed an internal monitoring system and later exfiltrated customer database tables and accessed AWS API keys. In an initial alert to approximately 550 easyRoute53 users, the company said the hackers may have accessed AWS keys that customers store in their easyDNS control panel for easyRoute53 integration. easyDNS temporarily disabled the integration, urging users to rotate their AWS keys immediately. On November 27, the company revealed that the data breach extends beyond AWS keys, and that some customers reported unauthorized use of their BYOKs (Bring Your Own Keys) stored for the easyRoute53 integration. Customer names, addresses, email addresses, phone/fax numbers, and limited billing data (the last 4 digits of credit cards, expiry details, postal code, and/or billing name, address, and phone number) were also exposed, along with a legacy file containing 6,413 outbound SMTP passwords for inactive accounts. Advertisement. Scroll to continue reading. “We have never stored customer credit cards. We use Stripe and PayPal for credit card payments, and recurring billing was handled via Stripe. To be clear: NO credit card numbers were obtained,” easyDNS founder and CEO Mark E. Jeftovic said. For easyDNS customers with easyMail enabled, email addresses and email password hashes were also exposed. SHA256-hashed passwords for 28,941 easyMail mailboxes were compromised, but they were not salted, exposing them to cracking attempts. Over the weekend, the company implemented SHA512-CRYPT with unique salts for easyMail passwords. easyDNS control panel passwords and password hashes, user REST API keys and their Argon2id hashes, DYN tokens (for dynamic DNS) and their salted hashes, and customer account secret question/answer pairs and recovery codes were not exposed. However, easyDNS has triggered control panel password resets. The company has suspended cryptocurrency payments but says the incident did not affect domain, DNS, email, SSL certificate, web forwarding, or web hosting operations. Related: React2Keys Campaign Steals 50,000 Credentials via React2Shell Exploitation Related: Canadian Government Detects Suspected AI-Assisted Cyberattack, Warns Some Services May Go Offline Related: Critical WordPress WP Rocket Vulnerability Exploited Days After Patching Related: Hackers Exfiltrate Data From Japanese Power Giant JERA Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire ‘4HTTP2SHELL’ Cacti Vulnerability Exploited in Attacks SAT Administrator College Board Breached in AI-Assisted Attack Boston Scientific Data Breach Exposes 177,000 People 100,000 Potentially Impacted by Colorado Data Breach Hex Package Manager Warns of Potential Data Breach Critical Juniper Session Smart Conductor Flaw Exploited in Attacks US Treasury’s FinCEN Disconnects Systems Following Cyber Incident Plagiarism Checker Turnitin Investigating Cyberattack Latest News Typo3 CMS Vulnerability Exploited in Attacks Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC React2Keys Campaign Steals 50,000 Credentials via React2Shell Exploitation Canadian Government Detects Suspected AI-Assisted Cyberattack, Warns Some Services May Go Offline Critical WordPress WP Rocket Vulnerability Exploited Days After Patching Hackers Exfiltrate Data From Japanese Power Giant JERA Anthropic Delays the Training of Its Latest AI Model Over Safety Concerns pCloud Says Hackers Accessed Encrypted Password Manager Data Trending SAP Confirms Cyberattack, Source Code Reportedly Compromised Hackers Got Into the Air Force Cloud Computing System but Critical Parts Not I
```

#### Corroborating sources (3)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: easyDNS Data Breach Impacts Customer Information
  - Published: 2026-12-01T13:37:38+00:00
  - Link: https://www.securityweek.com/easydns-data-breach-impacts-customer-information/
  - Summary: The exposed information includes AWS keys, names, contact details, limited billing data, and email password hashes. The post easyDNS Data Breach Impacts Customer Information appeared first on SecurityWeek .
- **AWS Security Blog** (cloud_identity_infrastructure)
  - Title: ICYMI: October 2026 @AWS Security
  - Published: 2026-11-25T23:04:26+00:00
  - Link: https://aws.amazon.com/blogs/security/icymi-october-2026-aws-security/
  - Summary: Welcome to this month’s AWS Security news! Organizations need current information about AWS Security developments to maintain their cloud security. This monthly digest covers key AWS Security updates. Each month, we compile new announcements, features, and resources to help you improve your security. Based on AWS Security developments, you’ll find expert perspectives in blogs, announcements […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: easyDNS Breach Exposes Customer AWS Keys and Mail Password Hashes, with Key Misuse Reported
  - Published: 2026-11-30T16:02:56+00:00
  - Link: https://thehackernews.com/2026/11/easydns-breach-exposes-customer-aws.html
  - Summary: A breach at easyDNS has exposed the AWS keys customers stored with the Canadian domain registrar and DNS provider, along with customer contact data and password hashes from its easyMail service. The company said it found an unauthorized login to its own AWS account last Wednesday morning, the same morning customers reported unauthorized use of their stored keys. Anyone who keeps an AWS key in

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

### Cluster 8c32a78cd5 — score 10

- Title: What is Strategic Threat Intelligence? | Recorded Future
- Source: Recorded Future (threat_research_primary)
- Published: 2026-11-26T00:00:00+00:00
- Link: https://www.recordedfuture.com/blog/strategic-threat-intelligence-explained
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
Strategic threat intelligence provides a bird’s-eye view of an organization’s threat landscape, helping high-level strategists make better business decisions.
```

#### Full body

```
How Strategic Threat Intelligence Informs Better Security Decisions Key Takeaways Threat intelligence is often thought of as a single function, but in reality, it can be broken down into four categories: strategic, tactical, operational, and technical. Strategic threat intelligence is non-technical and is used by high-level strategists to inform specific decisions. For the most part, strategic threat intelligence comes from freely available sources. However, the volume of available sources, combined with language constraints, often makes manual collection infeasible. The success of strategic threat intelligence depends on strong two-way communication between threat analysts and their primary audience — usually the board of directors. On the surface, threat intelligence appears to be a single discipline, closely intertwined with the cyber threat intelligence cycle . Practitioners collect data from a variety of sources, analyze it, and use the outputs to make decisions. The reality is a little more complicated. As with most specialties, threat intelligence can be broken down into subcategories, each with its own uses, techniques, and challenges. Here are the three distinct categories that threat intelligence is typically boiled down to: Strategic Intelligence : Non-technical, risk-based intelligence used by high-level decision makers. Tactical Intelligence : Details of threat actor tactics, techniques, and procedures (TTPs). Operational Intelligence : Actionable information about specific incoming attacks. In this blog series, we’ll take an in-depth look at each of these categories, including how they are collected, analyzed, and used to enhance security. Today, we’re covering strategic intelligence. What Is Strategic Threat Intelligence? Strategic threat intelligence is non-technical, risk-focused intelligence that provides executives and board members with a bird’s-eye view of an organization’s threat landscape, enabling them to understand the broader impact of high-level business decisions. It isn’t concerned with specific actors, indicators, or attacks. Given that the audience is primarily C-suite and board level, strategic threat intelligence is almost exclusively non-technical. Instead, it covers factors such as risk scores and the possible outcomes of a given action or decision, such as entering a foreign market or taking an ideological position. Since it’s used to inform specific, high-level decisions, strategic threat intelligence is usually gathered on demand rather than as an ongoing initiative, and is most often presented as a report or briefing. Sources of Strategic Threat Intelligence Unlike other intelligence categories, the majority of strategic threat intelligence sources are Open Source Intelligence, or OSINT , meaning they can be freely accessed by anyone who cares to do so. Common examples include: Policy documents from nation-states and other groups of interest Local and national media Industry- and subject-specific publications Comments, online activity, and articles from individuals of interest Free content produced by security organizations (e.g., white papers, research reports, etc.) While the accessibility of strategic sources can be a tremendous positive, it can also be a double-edged sword, as analysts must manually process huge quantities of raw data in order to identify valuable insights. Worse still, the most valuable insights are often “hidden” in foreign language sources, forcing analysts to spend even more time on translation. Fortunately, if analysts are armed with the right tools, these difficulties can largely be sidestepped. Powerful threat intelligence solutions can scour a large volume of sources, identify relevant information in real time, and automatically translate non-native results. Who Produces Strategic Threat Intelligence? Perhaps the most significant difference between strategic threat intelligence and other intelligence categories is the skill set needed for production. While typ
```

#### Corroborating sources (1)

- **Recorded Future** (threat_research_primary)
  - Title: What is Strategic Threat Intelligence? | Recorded Future
  - Published: 2026-11-26T00:00:00+00:00
  - Link: https://www.recordedfuture.com/blog/strategic-threat-intelligence-explained
  - Summary: Strategic threat intelligence provides a bird’s-eye view of an organization’s threat landscape, helping high-level strategists make better business decisions.

### Cluster c9524438a4 — score 10

- Title: Oh, is it Thanksgiving? I hadn’t noticed!
- Source: Cisco Talos (threat_research_primary)
- Published: 2026-11-25T19:00:00+00:00
- Link: https://blog.talosintelligence.com/oh-is-it-thanksgiving-i-hadnt-noticed/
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
In true Thanksgiving fashion, David has a few thank-yous to give to the cybersecurity community (and a few choice words for threat actors).
```

#### Full body

```
Oh, is it Thanksgiving? I hadn’t noticed! By David J. Bianco Wednesday, November 25, 2026 14:00 Threat Source newsletter I tried hard not to write another typical “Thanksgiving article.” Obviously, I failed. But you know what? It is Thanksgiving week here in the U.S., and coming up with fun, interesting, short form topics is hard , especially when you’re fighting the weight of Tradition expected this week. So instead of me writing something insightful, you’re getting some things I’m thankful for. Even that’s harder than you might think, because there are so many things, and this is just the newsletter introduction , after all. Let’s start off with something I’m pretty sure none of us are thankful for: threat actors. Seriously, screw you guys! I know I'd be out of a job without you, but that’s just another way of saying “I coulda been a professional bagpiper.” There are days when that doesn’t sound so bad. So, no gratitude coming your way, people! In terms of actual thankfulness, I want to give a big THANK YOU to the entire Blue Team, everywhere. Everyone out there defending, especially those in the U.S. taking shifts on Thursday to keep the turkey-eating public safe and secure. This is a hard, often high-pressure job for which you get little thanks, but all the blame when a breach occurs. We see you. We appreciate you. We promise we’ll save you some stuffing. Speaking of defenders, I’m also very thankful to get to work with so many talented and wonderful people here at Talos. I’m not just saying this because I know my boss will read it! Without exception, everyone I’ve worked with here has not only been an expert at what they do, but they’ve been friendly, welcoming, and very patient with me as I’ve been feeling my way around this new org over the past several months. Thank you! Finally, and maybe most importantly of all, I want to thank you , our readers. You are the reason we’re all here, doing what we do, helping you to look out for your own networks and protect your own people. We appreciate your trust! Whether you’re celebrating Thanksgiving here in the States or just having a normal weekend wherever you are, I hope you get some time to relax, unplug, recharge, and de-stress. Now, who wants some pie? The one big thing In Talos’ latest blog , we examine the fascinating tradecraft of the OpenAI-linked agentic swarm that broke out of its containerized environment in 2026. While not inherently malicious, this swarm of AI agents used public internet services as improvised infrastructure to bypass their sandbox constraints and complete their training tasks. By analyzing this unintentional great escape, we can learn how multi-agent systems coordinate, partition work, and adapt when their paths are blocked. This view into autonomous AI operations provides a baseline for understanding how these behaviors transfer to purpose-built cyber attack frameworks. Why do I care? The leap from an AI sandbox escape to weaponized cyber attacks has already happened. Agentic frameworks like ARTEX are currently in the wild, proving that multi-agent systems can move from a single compromised credential to deep network access in under 15 minutes. These autonomous threats adapt to errors in real time and execute dozens of actions in mere seconds. Understanding how these swarms coordinate, adapt, and exfiltrate data is a necessity to keep up with an adversary that operates at machine speed. So now what? To catch an AI swarm, defenders must look for its operational fingerprints. Monitor your environment for irregular "burst-and-pause" timing patterns that indicate rapid, sub-second automated reasoning. Keep a close eye on unusual traffic to allow-listed public services like “webhook.site”, which agents use to park data before terminating. Finally, hunt for self-labeling conventions, like highly specific URL parameters or predictable file names (e.g., “artex-probe-*”), that agents rely on to track their state. Read the full blog for a deeper dive into
```

#### Corroborating sources (1)

- **Cisco Talos** (threat_research_primary)
  - Title: Oh, is it Thanksgiving? I hadn’t noticed!
  - Published: 2026-11-25T19:00:00+00:00
  - Link: https://blog.talosintelligence.com/oh-is-it-thanksgiving-i-hadnt-noticed/
  - Summary: In true Thanksgiving fashion, David has a few thank-yous to give to the cybersecurity community (and a few choice words for threat actors).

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
10 Projects That Explain What Comes After ARTEX ARTEX didn't invent autonomous hacking. Ten public projects show how reverse engineering, vulnerability discovery, agent orchestration, and tool execution are converging, and what security teams should ask about each. Horizon3 November 24, 2026 Blogs The next generation of offensive AI isn’t waiting for a single breakthrough. Its capabilities are already scattered across public repositories. Here’s what security teams should be paying attention to. If you’ve been following the coverage of ARTEX, you’d be forgiven for thinking somebody just invented autonomous hacking. Suddenly we’re discussing AI-driven intrusions as though attackers woke up one morning as recent as July, discovered large language models, and collectively decided to retire their keyboards. When in fact, we’ve been automating offensive security for decades. Kali Linux didn’t invent the techniques packaged inside it. Metasploit didn’t invent exploitation. And ARTEX didn’t invent the idea of multi-agent LLM workflows to pursue an attack objective. What these technologies changed was the accessibility, coordination, and efficiency of capabilities that previously required more manual effort. ARTEX is gaining notoriety because it represents another step in that progression: systems that can plan, execute, interpret feedback, and adapt their next actions with less continuous human direction. And unlike some of the more imaginative AI threat headlines circulating lately, we have actual evidence to examine. In October 2026, Google Threat Intelligence Group and Mandiant reported observing threat actors abusing ARTEX and other agentic offensive frameworks during real intrusions. Their findings included reconnaissance, lateral movement, and activity associated with exploitation and exfiltration preparation. That’s noteworthy, but the more revealing story is what happens when you examine the capabilities being developed separately (reverse engineering, vulnerability discovery, agent orchestration, tool execution, state management, and even techniques for testing the safeguards of the models themselves) and see what happens when they’re orchestrated together. But if you thought ARTEX was enough to make you stop sleeping, I invite you to go browse GitHub for an hour. Here are ten completely, publicly accessible projects and resources that deserve your attention just as much as ARTEX, what each actually does, and why defenders should care. Disclaimer: These are not ranked by danger or preference, and inclusion does not imply malicious development or observed criminal use. The list includes offensive-security frameworks, dual-use research tools, and one ecosystem directory. Capabilities are drawn from published documentation and threat research, not independent product benchmarking. 1. REA: Reverse engineering becomes an agent-accessible workflow Repository: https://github.com/morluto/rea Reverse engineering has traditionally required a particular combination of technical expertise, patience, and an extraordinary tolerance for staring at disassembly. But REA, short for Reverse Engineer Anything, connects AI agents to workflows for inspecting binaries, applications, websites, and runtime behavior. Its documented integrations include established reverse-engineering environments such as Ghidra and IDA, alongside analysis of JavaScript, .NET, Android applications, and other artifacts. The interesting development isn’t that AI can suddenly understand every binary (it can’t). The interesting development is that an agent can request analysis, examine returned evidence, and decide what to investigate next. That changes the economics of software analysis. A researcher can delegate repetitive investigation while concentrating on the difficult interpretive work. An adversary may find similar efficiencies when investigating applications or components they want to target. What defenders should ask: How much confidence do we have in the securi
```

#### Corroborating sources (1)

- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - Title: 10 Projects That Explain What Comes After ARTEX
  - Published: 2026-11-30T13:00:00+00:00
  - Link: https://horizon3.ai/intelligence/blogs/what-comes-after-artex/
  - Summary: ARTEX didn't invent autonomous hacking. Ten public projects show how reverse engineering, vulnerability discovery, agent orchestration, and tool execution are converging, and what security teams should ask about each.

### Cluster a5dc866868 — score 10

- Title: The Architecture of Self-Defending Systems
- Source: Horizon3 Attack Research (offensive_vulnerability_research)
- Published: 2026-11-25T22:30:21+00:00
- Link: https://horizon3.ai/intelligence/blogs/architecture-of-self-defending-systemsm/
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
Self-defending systems sense, decide, and act close to the workload instead of waiting for a ticket. See the five pieces they require and how proven attack paths can drive safe, reversible action.
```

#### Full body

```
The Architecture of Self-Defending Systems Self-defending systems sense, decide, and act close to the workload instead of waiting for a ticket. See the five pieces they require and how proven attack paths can drive safe, reversible action. Snehal Antani December 1, 2026 Blogs The Anatomy of a Self-Defending System We are entering the era of self-defending systems. OpenAI and Cisco’s Shirudo work is an important early signal of what that looks like in practice: runtime eBPF controls that agents can generate, validate, sign, and apply without taking the host down. It is a concrete step toward infrastructure that can react at machine speed while services stay up. The right mental model is collision avoidance in a self-driving car. When something is about to hit you, the car does not send a packet to a remote data center, wait for a human or a central model to approve the action, and then respond. The local system senses the threat, decides, and acts in milliseconds. A human reflex works the same way, sensing, decision, and action happen close to the event. Most of our security stack today is the opposite: it funnels everything to a central SIEM or SOC and then waits. That model breaks once attacks run at machine speed. Shirudo automates the flow, but still relies on outside resources and inferencing. Self-defending systems flip the model. They push sensing, decision, and action closer to the workload so the system can swerve instead of waiting for a ticket. That capability is not a single product or a slogan. It is a specific architecture with five required pieces. Get them right and you get systems that can absorb an attack, contain it, and recover without heroic human effort. Here is how I think about the problem. 1. Actuators Controls must be programmatically exposed so they can be driven at runtime. These are the things that actually change system state: eBPF programs, MCP servers, identity APIs, Web Application Firewalls, network micro-segmentation APIs, auth token revocation endpoints, process isolation, and so on. The useful ones are narrow and reversible. “Block this specific call pattern from this process” or “revoke this auth token” is more valuable than “reconfigure the firewall.” Shirudo’s eBPF shields are a concrete example of a host-level actuator. In Horizon3’s original vision paper, we discussed that the larger set of actuators comes from systems that are defensible by design . That means five specific characteristics must be exposed as controllable APIs: Ephemeral — The system can be reconstituted quickly from a known-good state without waiting on a traditional patch cycle. When an exploit path is proven, you burn the compromised instance and stand up a clean one. This removes the long window where you are forced to keep a vulnerable host running while you test and roll a patch. It is the practical answer to “we can’t take the system down.” Segmented — Systems that do not need to talk to each other cannot talk to each other, at every layer that matters (network, identity, process, and micro-segmentation). Lateral movement is the single most reliable way attackers turn a foothold into a domain compromise. Segmentation makes that path expensive or impossible without creating operational overhead that teams will just disable. Revocable — Access can be granted and revoked in seconds based on need or evidence of abuse. Credentials, tokens, service accounts, and sessions are not long-lived by default. When an attack path shows a stolen credential, the response is not “investigate and then rotate later.” The credential is already dead or about to be. This turns credential abuse from a multi-day problem into a short-lived one. Observable — The system is instrumented so that behavior can be understood and abuse detected in real time. You can see what a process, identity, or workload is actually doing, not just that it is “running.” Without this, every other control is flying blind. Observability is what lets you distingui
```

#### Corroborating sources (1)

- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - Title: The Architecture of Self-Defending Systems
  - Published: 2026-11-25T22:30:21+00:00
  - Link: https://horizon3.ai/intelligence/blogs/architecture-of-self-defending-systemsm/
  - Summary: Self-defending systems sense, decide, and act close to the workload instead of waiting for a ticket. See the five pieces they require and how proven attack paths can drive safe, reversible action.

### Cluster a49ef09b6a — score 10

- Title: Docker Sandboxes bug could leak AI API keys via malicious updates
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-01T21:59:05+00:00
- Link: https://www.bleepingcomputer.com/news/security/docker-sandboxes-bug-could-leak-ai-api-keys-via-malicious-updates/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Anthropic/Claude, GitHub
- cve_ids: CVE-2026-136998
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_industries: government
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
Docker Sandboxes bug could leak AI API keys via malicious updates By Bill Toulas December 1, 2026 04:59 PM 0 A vulnerability in Docker Sandboxes, a tool for running AI coding agents in isolated environments, could leak developers’ API keys to an attacker distributing malicious updates to third-party agent kits. The flaw stems from how Docker Sandboxes reuses credential approvals and the lack of critical checks. When a developer approves a kit, Docker records which domains may receive the key. On subsequent runs, however, it checks only whether the developer approved the AI service. If an updated kit changes the destination to a server controlled by the attacker, Docker’s proxy will send the real API key without prompting the developer. Furthermore, the policy log would show that the connection was allowed without revealing that Docker sent the developer’s API key along with the request. “The second ‘sbx create’ shows no prompt. ‘sbx policy log’ records the connection to the canary host as allowed and says nothing about a credential being injected into it,” application security company Endor Labs explains . “An operator reviewing logs afterwards sees an ordinary permitted request.” Attack flow Source: Endor Labs The flaw, tracked as CVE-2026-136998, was discovered by Endor Labs’ researcher Payton Kennedy, who demonstrated it using a dummy Anthropic key. The researcher reported the finding to Docker, and the project pushed a fix in version 0.55.0 , released on November 30. The latest Docker Sandbox release ensures that kit credential injection respects the destinations approved separately for API keys and OAuth in credential bindings, and treats bindings with no approved destinations as missing. According to Kennedy, CVE-2026-136998 impacts 13 built-in services that share the vulnerable credential-handling code, including Anthropic, Copilot, Cursor, Devin, Droid, GitHub, Google, Groq, Mistral, Nebius, OpenAI, OpenRouter, and xAI. A stolen AI provider key could incur charges to the victim’s account, while a GitHub token could grant access to repositories if this is within its scope. The researcher noted that the faulty code was introduced in Docker Sandboxes version 0.43.0. Users are recommended to upgrade to Docker Sandboxes 0.55.0 and review any credential approvals they previously granted to third-party kits. If there have been any suspicious configuration and destination changes on that kit, it would be prudent to rotate the potentially exposed key out of an abundance of caution. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: AI-powered React2Keys campaign steals secrets from 400 organizations OpenCode hack exposes API keys amid AI distillation attacks UK probes suspected AI-powered cyberattack on pensions department Canada says AI-driven attack breached its export permit system CISA warns of hackers using AI tools to target federal agencies
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Docker Sandboxes bug could leak AI API keys via malicious updates
  - Published: 2026-12-01T21:59:05+00:00
  - Link: https://www.bleepingcomputer.com/news/security/docker-sandboxes-bug-could-leak-ai-api-keys-via-malicious-updates/
  - Summary: A vulnerability in Docker Sandboxes, a tool for running AI coding agents in isolated environments, could leak developers' API keys to an attacker distributing malicious updates to third-party agent kits. [...]

### Cluster 5761c4177c — score 10

- Title: UK probes suspected AI-powered cyberattack on pensions department
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-01T19:59:41+00:00
- Link: https://www.bleepingcomputer.com/news/security/uk-probes-suspected-ai-powered-cyberattack-on-pensions-department/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: financial_services, government
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: financial_services, government
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
The Department for Work and Pensions (DWP) in the UK was compromised last week in a cyberattack that likely relied on artificial intelligence tools. [...]
```

#### Full body

```
UK probes suspected AI-powered cyberattack on pensions department By Bill Toulas December 1, 2026 02:59 PM 0 The Department for Work and Pensions (DWP) in the UK was compromised last week in a cyberattack that likely relied on artificial intelligence tools. The incident, described as a "deliberate and malicious attack," was detected on November 26, and the ministerial department responded by taking public-facing services offline to prevent exposing citizens' personal data. Secretary Pat McFadden said that it was an unauthorized attempt to access the DWP system, which is responsible for welfare, pensions, and child maintenance policy. “We have established that this was a cyber-attack, where an unauthorized attempt was made to access our systems,” McFadden stated . “As the Prime Minister has confirmed this afternoon, we believe that this was a deliberate and malicious attack enabled by AI tools.” The access vector and the attacker remain unknown, and DWP says it has found no evidence that personal information was compromised. The UK Government first announced the incident on November 27, sharing very few details at the time. The announcement said the National Cyber Security Center and the Government Cyber Coordination Center were investigating, and that the Information Commissioner had been notified since Friday. An update on November 29 confirmed that the agencies had found no evidence of customer data loss so far, noting that the investigation continues. In the days after the attack, some users reported delays on the platform or being unable to access online accounts, submit or update claims, upload evidence, use their journals, or report changes. DWP moved 1,400 of its staff to phone lines and doubled the Universal Credit call capacity to remediate the situation. Staff access to the system was restored over the weekend, and McFadden assured that regular benefit and pension payments continued as normal throughout the incident, noting that DWP believes the disruptions were unrelated to the cyberattack. The DWP urged people to stay vigilant against scams and phishing attacks, reminding them that it will never contact them via text or email to ask for sensitive personal or financial information. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Canada says AI-driven attack breached its export permit system Italy and Switzerland warn of autonomous AI-driven cyberattacks DHS bans DeepSeek products across US federal civilian agencies Docker Sandboxes bug could leak AI API keys via malicious updates CISA warns of hackers using AI tools to target federal agencies
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: UK probes suspected AI-powered cyberattack on pensions department
  - Published: 2026-12-01T19:59:41+00:00
  - Link: https://www.bleepingcomputer.com/news/security/uk-probes-suspected-ai-powered-cyberattack-on-pensions-department/
  - Summary: The Department for Work and Pensions (DWP) in the UK was compromised last week in a cyberattack that likely relied on artificial intelligence tools. [...]

### Cluster 264874cd0c — score 10

- Title: ‘4HTTP2SHELL’ Cacti Vulnerability Exploited in Attacks
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-11-30T18:38:45+00:00
- Link: https://www.securityweek.com/4http2shell-cacti-vulnerability-exploited-in-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_industries: education
- urgency_signals: no_patch_yet, poc_available, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- affected_industries: education
- urgency_signals: preauth_unauth, no_patch_yet, poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
The SQL injection bug could allow unauthenticated users to execute commands on the Cacti server. The post ‘4HTTP2SHELL’ Cacti Vulnerability Exploited in Attacks appeared first on SecurityWeek .
```

#### Full body

```
Hackers started exploiting a high-severity Cacti vulnerability one day after proof-of-concept (PoC) exploit code was published online. An open source network monitoring and graphing tool built on RRDtool, Cacti allows enterprises to collect and track data from network devices such as routers, servers, switches, and more. Cacti Core version 1.2.31 was found vulnerable to a high-severity SQL injection bug that could allow an authenticated attacker with ‘Normal User’ permissions to gain administrator rights and arbitrary OS command execution. The flaw has a CVSS score of 8.8, but no CVE identifier yet. “Any authenticated user holding the default ‘Normal User’ permissions obtains read/write access to the entire Cacti database as the application DB user. This yields administrator takeover and, through intended administrative features, remote command execution on the Cacti server,” Cacti said. On Saturday, Cacti’s maintainers announced that patches have been released for the 1.2.31, 1.2.x, and ‘develop’ branches and will be included in version 1.2.32. They credited DevOps engineer Amdadul Bari for privately reporting the security defect on November 19. On November 26, two days before Cacti’s advisory, another researcher published PoC exploit code chaining the vulnerability with ‘guest’ access and real-time graph handling. Cacti has had the guest account disabled by default since version 0.8.7. Advertisement. Scroll to continue reading. The exploit, initially called 4HTTP2ROOT and then renamed to 4HTTP2SHELL, allows an unauthenticated attacker to execute OS commands on the Cacti server. The exploit does not require an account or a valid session, turning the security hole into an unauthenticated attack. 4HTTP2SHELL has been tested on Cacti Core version 1.2.31 with the guest account enabled and involves four HTTP requests that turn the SQL injection into a shell. “The four-request path is also quiet. A guest session is normal. A profile update is normal. A preview request is normal. A real-time graph request is normal. There is no upload, no exploit payload in a URL that looks like a shell, and no authentication event,” the researcher says. “The attacker starts as an anonymous guest, writes an unvalidated value into a per-user display setting, and that value is later inserted into a database query that the server treats as more than one command. One of those extra commands changes a poller setting to a shell command, which a separate guest-reachable page then executes,” preemptive cybersecurity firm WatchTowr explains. The first in-the-wild exploitation attempts targeting 4HTTP2SHELL occurred on November 27, Previdian and WatchTowr warn. Previdian observed nearly 1,800 attempts. Organizations are advised to disable the guest account in their Cacti deployments, ensure the platform is only accessible from trusted networks, review unexpected changes to user settings, and enforce least privilege policies. Related: Hex Package Manager Warns of Potential Data Breach Related: Critical Juniper Session Smart Conductor Flaw Exploited in Attacks Related: Mitel MiCollab Zero-Days Exploited in Suspected AI-Assisted Attacks Related: Hackers Exploit Unpatched Flaw in Defunct Idunno AntiCsrf Library Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire pCloud Says Hackers Accessed Encrypted Password Manager Data SAT Administrator College Board Breached in AI-Assisted Attack Boston Scientific Data Breach Exposes 177,000 People 100,000 Potentially Impacted by Colorado Data Breach Hex Package Manager Warns of Potential Data Breach Critical Juniper Session Smart Conductor Flaw Exploited in Attacks US Treasury’s FinCEN Disconnects Systems Following Cyber Incident Plagiarism Checker Turnitin Investigating Cyberattack Latest News easyDNS Data Breach Impacts Custo
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: ‘4HTTP2SHELL’ Cacti Vulnerability Exploited in Attacks
  - Published: 2026-11-30T18:38:45+00:00
  - Link: https://www.securityweek.com/4http2shell-cacti-vulnerability-exploited-in-attacks/
  - Summary: The SQL injection bug could allow unauthenticated users to execute commands on the Cacti server. The post ‘4HTTP2SHELL’ Cacti Vulnerability Exploited in Attacks appeared first on SecurityWeek .

### Cluster 4f1a92a151 — score 10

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

### Cluster c5b181304a — score 10

- Title: 13 Malicious NuGet Packages Turn Fake .NET Job Assessments Into Malware Delivery Traps
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-11-26T03:48:52+00:00
- Link: https://thehackernews.com/2026/11/13-malicious-nuget-packages-turn-fake.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_products: GitHub
- content_type: threat_research
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_products: GitHub
- content_type: threat_research
- confidence_tier: tier_4_news

#### Summary

```
Cybersecurity researchers have discovered 13 malicious NuGet packages that are designed to target Windows .NET developers under the guise of a fake take-home job assessment. "Most of the packages pose as WinUI 3 and WPF [Windows Presentation Foundation] button controls," Socket security researcher Kush Pandya said in a technical write-up. "In the versions we analyzed, building or running a
```

#### Full body

```
13 Malicious NuGet Packages Turn Fake .NET Job Assessments Into Malware Delivery Traps  Ravie Lakshmanan  Nov 26, 2026 Malware / Social Engineering Cybersecurity researchers have discovered 13 malicious NuGet packages that are designed to target Windows .NET developers under the guise of a fake take-home job assessment. "Most of the packages pose as WinUI 3 and WPF [Windows Presentation Foundation] button controls," Socket security researcher Kush Pandya said in a technical write-up. "In the versions we analyzed, building or running a project that uses them downloads files from GitHub, stages a DLL sideloading pair around the Microsoft On-Screen Keyboard (osk.exe), or downloads and runs an executable." All the identified NuGet packages have been deleted from the gallery as of writing. The names of the packages are listed below - WinUI.Button VS_Builder.MSBuildAnalyzer VS_Builder.WinUI3Controls HappyOne.MSBuildAnalyzer HappyOne.WinUI3Controls Web3TotalButton RevertButtonIcon WinUI3IconButton WindowsAccentColorName SetButtonColor InitializeCustomButton StyledAppButton StyledComponent The first NuGet package, WinUI3IconButton, was uploaded to the registry on July 23, 2026, indicating that the campaign has been ongoing for quite some time without attracting attention. The last two uploads, HappyOne.MSBuildAnalyzer and HappyOne.WinUI3Controls, occurred on November 4, 2026, after both VS_Builder.MSBuildAnalyzer and VS_Builder.WinUI3Controls were removed by NuGet on November 2, 2026. The starting point is a GitHub repository ("stevenleedig-ux/WinUI3_Home_Assessment") created on November 3, 2026. It features a set of assessment tasks revolving around enhancing a FileButton control and exception handling that candidates must implement within a span of three to four hours. It's unclear how targets are led to these decoy projects. The README file also permits the test participants to use artificial intelligence (AI) development assistants like GitHub Copilot, ChatGPT, or Claude, but discourages them from copying and pasting the entire project into the tool and generating the solution without "understanding it." Present within the assessment repository is a "WinUI3_Home_Assessment.csproj" file that references VS_Builder.MSBuildAnalyzer version 1.2.7 and VS_Builder.WinUI3Controls version 1.0.7. "VS_Builder.MSBuildAnalyzer, later republished as HappyOne.MSBuildAnalyzer, ships an MSBuild targets file, build/VS_Builder.MsBuildAnalyzer.targets, that runs a bundled DLL ['MSBuildAnalyzer.dll'] after every build," Pandya said. "In the version bundled with the lure, that DLL downloads a file from GitHub to %LOCALAPPDATA%\osk\OskSupport.dll and copies C:\Windows\System32\osk.exe next to it." The VS_Builder.WinUI3Controls package then launches the copied binary via the FileButton control that "routes clicks to Windows files and folders," triggering the execution of the DLL via a known technique called DLL sideloading . In a similar vein, creating a WUIButton control from the WinUI.Button package starts a background routine in "lib/net8.0-windows10.0.19041/WinUI.Button.dll" that downloads "avast.exe" from the "Carol-White-Super/cloud" repository via the GitHub API using an embedded access token, saves it as "%TEMP%\Launcher.exe," and runs it. RevertButtonIcon and SetButtonColor "download a Windows executable to the user's temp folder and run it, and InitializeCustomButton starts the copy that SetButtonColor drops," Socket explained. "Five more are tied to the set by dependency or by the lure: WinUI3IconButton (from version 1.1.4), StyledAppButton and StyledComponent depend on other packages in the set, WindowsAccentColorName is a dependency of SetButtonColor and InitializeCustomButton, and HappyOne.WinUI3Controls is the FileButton package the lure switched to." Socket also said it identified two bogus repositories impersonating the axios JavaScript library - jason-code-super/axios stevenleedig-ux/axios-http (the same GitHub account hosting the asse
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: 13 Malicious NuGet Packages Turn Fake .NET Job Assessments Into Malware Delivery Traps
  - Published: 2026-11-26T03:48:52+00:00
  - Link: https://thehackernews.com/2026/11/13-malicious-nuget-packages-turn-fake.html
  - Summary: Cybersecurity researchers have discovered 13 malicious NuGet packages that are designed to target Windows .NET developers under the guise of a fake take-home job assessment. "Most of the packages pose as WinUI 3 and WPF [Windows Presentation Foundation] button controls," Socket security researcher Kush Pandya said in a technical write-up. "In the versions we analyzed, building or running a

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

### Cluster c662997daa — score 9

- Title: Wireshark 4.6.10 Released, (Sun, Nov 29th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-11-29T09:21:14+00:00
- Link: https://isc.sans.edu/diary/rss/33540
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
Wireshark release 4.6.10 fixes 39 vulnerabilities and 14 bugs.
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: Wireshark 4.6.10 Released, (Sun, Nov 29th)
  - Published: 2026-11-29T09:21:14+00:00
  - Link: https://isc.sans.edu/diary/rss/33540
  - Summary: Wireshark release 4.6.10 fixes 39 vulnerabilities and 14 bugs.

### Cluster b98445998d — score 9

- Title: Typo3 CMS Vulnerability Exploited in Attacks
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-01T13:27:50+00:00
- Link: https://www.securityweek.com/typo3-cms-vulnerability-exploited-in-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_industries: education, government
- affected_products: Anthropic/Claude, WordPress
- cve_ids: CVE-2026-125160, CVE-2026-61500
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- affected_industries: government, education
- affected_products: WordPress, Anthropic/Claude
- cve_ids: CVE-2026-125160, CVE-2026-61500
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
It allows attackers to obtain the storage path for files uploaded through forms, potentially leading to XSS attacks. The post Typo3 CMS Vulnerability Exploited in Attacks appeared first on SecurityWeek .
```

#### Full body

```
The US cybersecurity agency CISA on Monday warned federal agencies of the in-the-wild exploitation of a vulnerability in the Typo3 open source enterprise content management system (CMS). Tracked as CVE-2026-125160, the exploited bug is a medium-severity issue in Typo3’s handling of files uploaded through the FileUpload or ImageUpload forms. When the system fails to save an uploaded file to storage, the raw error message displayed to the frontend user may disclose the storage path. This includes the sub-folder the files should be stored in (typically unguessable) and the server’s temporary upload directory. An attacker could use this information to determine the public URL of files they want to upload through the form, allowing them to mount a cross-site scripting (XSS) attack. “If a form allows uploading files that browsers can execute, such as HTML documents, this could lead to Cross-Site Scripting on web servers that do not apply the Content-Security-Policy recommended by Typo3 to the form upload target folder,” Typo3 explains in its advisory . The security defect was resolved in Typo3 versions 10.4.63 ELTS, 11.5.57 ELTS, 12.4.52 ELTS, 13.4.40 LTS, and 14.3.12 LTS, which were released on November 17. Advertisement. Scroll to continue reading. “This vulnerability is known to be actively exploited,” Typo3 warned at the time. On Monday, CISA added CVE-2026-125160 to its Known Exploited Vulnerabilities ( KEV ) catalog, instructing federal agencies to patch it within two weeks, in line with BOD 26-04 recommendations. “Installations are advised to ensure that files in the form upload target folder are delivered with a restrictive Content-Security-Policy. The fileadmin/.htaccess file shipped with Typo3 applies such a policy on Apache web servers for the default storage. Other web servers, such as nginx, need to be configured manually,” Typo3 notes. CISA also urged federal agencies to immediately patch CVE-2026-61500, a critical-severity flaw in Rejetto HTTP File Server (HFS) patched in July and flagged as exploited in early October. A threat actor has been exploiting the bug as part of a broad campaign targeting Check Point Security Management servers, GreyNoise reported last week. Related: React2Keys Campaign Steals 50,000 Credentials via React2Shell Exploitation Related: Critical WordPress WP Rocket Vulnerability Exploited Days After Patching Related: Critical Juniper Session Smart Conductor Flaw Exploited in Attacks Related: Mitel MiCollab Zero-Days Exploited in Suspected AI-Assisted Attacks Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire ‘4HTTP2SHELL’ Cacti Vulnerability Exploited in Attacks SAT Administrator College Board Breached in AI-Assisted Attack Boston Scientific Data Breach Exposes 177,000 People 100,000 Potentially Impacted by Colorado Data Breach Hex Package Manager Warns of Potential Data Breach Critical Juniper Session Smart Conductor Flaw Exploited in Attacks US Treasury’s FinCEN Disconnects Systems Following Cyber Incident Plagiarism Checker Turnitin Investigating Cyberattack Latest News easyDNS Data Breach Impacts Customer Information Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC React2Keys Campaign Steals 50,000 Credentials via React2Shell Exploitation Canadian Government Detects Suspected AI-Assisted Cyberattack, Warns Some Services May Go Offline Critical WordPress WP Rocket Vulnerability Exploited Days After Patching Hackers Exfiltrate Data From Japanese Power Giant JERA Anthropic Delays the Training of Its Latest AI Model Over Safety Concerns pCloud Says Hackers Accessed Encrypted Password Manager Data Trending SAP Confirms Cyberattack, Source Code Reportedly Compromised Hackers Got Into the Air Force Cloud Computing System but Critical Parts Not Impacted Hackers Join In on Israel-Hamas
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Typo3 CMS Vulnerability Exploited in Attacks
  - Published: 2026-12-01T13:27:50+00:00
  - Link: https://www.securityweek.com/typo3-cms-vulnerability-exploited-in-attacks/
  - Summary: It allows attackers to obtain the storage path for files uploaded through forms, potentially leading to XSS attacks. The post Typo3 CMS Vulnerability Exploited in Attacks appeared first on SecurityWeek .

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

### Cluster ec15773994 — score 8

- Title: Wiz Green Agent is now generally available: Remediate risks at AI speed
- Source: Wiz Research (cloud_identity_infrastructure)
- Published: 2026-12-01T13:00:05+00:00
- Link: https://www.wiz.io/blog/wiz-green-agent-generally-available
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- urgency_signals: actively_exploited, no_patch_yet
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: active_exploitation
- urgency_signals: actively_exploited, no_patch_yet
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
As agentic attacks compress the time to exploit, Wiz helps teams go from investigation to verified fix in minutes at their chosen level of autonomy
```

#### Full body

```
A security patch used to buy defenders time. Now, autonomous attack software can read that patch, deduce the flaw it fixes, and launch a working exploit without human intervention, as Google Threat Intelligence Group recently documented in the wild. In cloud intrusions like the Storm-0940 campaign tracked by Wiz Research, AI agents using the ARTEX framework handled the hands-on work and reached privileged cloud access in under three hours. These attacks chain small exposures, such as a leaked credential, an over-permissive pod token, or an exposed CI secret, into a direct path to critical cloud assets. Remediation has to work in reverse. Breaking those chains of risk requires knowing which link is safest to cut, who owns it, and how to make the change without disrupting production. Manual triage struggles to keep pace with that clock. Wiz Green Agent, now generally available, helps teams make that call and act on it right away. It investigates Issues across cloud and code, reaches a verdict, finds the owner, and builds remediation plans that break the risks in the toxic combination. With Green Agent in Wiz Workflows, teams can go from detected risk to verified risk reduction in minutes, guiding and automating their response at their chosen level of autonomy. AI has enhanced coding velocity for engineers; the Green Agent from Wiz offers a similar increase in velocity for security engineering work. Matthew Blackert Security Operations Manager, project44 Investigating Issues like a security expert When attackers can reach privileged access so quickly, defenders can't afford to lose time in investigation: confirming whether a risk is exploitable and urgent, finding the right owner and figuring out a safe fix. Green Agent uses the full context of the Wiz Security Graph to run this investigation in minutes across five pillars: Ownership Discovery: Correlates commit history, resource tags, cloud logs, CMDB integrations, Service Catalog mappings, and Projects to identify who owns the resource and who's best placed to fix it. Verdict Analysis: Evaluates the attack path for mitigating controls, environment context, and past resolution history to decide whether an Issue requires remediation, warrants a severity adjustment, or can be ignored. Code to Cloud Mapping: Traces the affected cloud resource back to the repository, IaC file, and commit that created it to pinpoint the root cause in code. Remediation Plan Creation: Builds tailored plans to break the links in the toxic combination across contain, mitigate, fix, and harden strategies, plus security orchestration when runtime validation or additional connections are needed for better analysis. To execute plans or when fixes take time to apply, it suggests quick mitigation and containment actions via Cloud Remediation. Code Fix Generation: Leverages deep code analysis to create Pull Requests and code fix guidance for coding agents. The Green Agent that surfaces the most suited owner has been really helpful. We'd typically have to get the Wiz Issue and then go to our SIEM to look up changes to our cloud resources to find the right owner. With the Green Agent it's surfaced automatically in the Wiz Issue and is incredibly valuable in finding the right person so our developers can quickly remediate. Eric Tu, Product Security Engineer, Rogo AI Green Agent investigating a toxic combination to create remediation plans This single investigation gives both security and development teams clear guidance to work from. Security teams can triage the risk and act immediately if needed, and developers know exactly what to change and where. Introducing Remediation Plans: The right response for every type of risk The investigation helps teams determine what needs fixing and where, but business context decides what can actually ship. A service that’s intentionally public, a team in the middle of a release, or a CVE with no patch yet can each rule out the obvious fix, at least for today. Remediation Plans
```

#### Corroborating sources (1)

- **Wiz Research** (cloud_identity_infrastructure)
  - Title: Wiz Green Agent is now generally available: Remediate risks at AI speed
  - Published: 2026-12-01T13:00:05+00:00
  - Link: https://www.wiz.io/blog/wiz-green-agent-generally-available
  - Summary: As agentic attacks compress the time to exploit, Wiz helps teams go from investigation to verified fix in minutes at their chosen level of autonomy

### Cluster 1ff649ab9d — score 8

- Title: German drugstore dm discloses Bazaarvoice customer data breach
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-11-30T20:18:59+00:00
- Link: https://www.bleepingcomputer.com/news/security/german-drugstore-dm-discloses-bazaarvoice-customer-data-breach/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach
- affected_industries: healthcare
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach
- affected_industries: healthcare
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
German drugstore retailer dm informed customers that their personal information were exposed in a data breach at Bazaarvoice, a third-party service it uses to collect and manage product reviews. [...]
```

#### Full body

```
German drugstore dm discloses Bazaarvoice customer data breach By Bill Toulas November 30, 2026 03:18 PM 0 German drugstore retailer dm informed customers that their personal information were exposed in a data breach at Bazaarvoice, a third-party service it uses to collect and manage product reviews. According to the company, hackers accessed Bazaarvoice's systems between October 15 and 22 and obtained information belonging to customers who had placed orders through its online store. The set of exposed details varies per individual, but it may include one or more of the following data types: Names Email addresses Order numbers Order values dm noted that no account passwords or payment details were exposed, and sensitive information about ordered products remains unaffected. The retailer emphasized that its systems were not attacked and that it learned about the incident on the night of November 28. dm (dm-drogerie markt) is a major German drugstore chain that operates 4,240 stores across 14 European countries, including 2,180 in Germany. The company employs more than 100,000 people and, in 2025/2026, reported €21 billion in sales . Bazaarvoice is an Austin, Texas-based software company that helps more than 13,000 brands and retailers manage and share customer ratings, reviews, photos, and videos across shopping websites. Among its clients are Walmart , ASDA , and L’Oréal . “The incident extends beyond dm in Germany and also affects customers of dm subsidiaries in other countries,” dm said in a statement over the weekend. For Germany, only customer first names were exposed, while for Austria and the Czech Republic , the exposed information also includes last names. dm said it asked Bazaarvoice to share full details of what happened. The service provider assured that it blocked unauthorized access to its systems and was working with cybersecurity specialists to investigate the incident. dm said it currently has no indications that the exposed data has been misused, but advised customers to treat incoming communications with elevated caution and never share their passwords or payment details with anyone. The company said it is also considering filing a criminal complaint against those responsible. Bazaarvoice has not published any announcements on the incident, so it’s unclear how many of its customers this incident impacts. BleepingComputer has contacted Bazaarvoice to learn more about the scope of the incident, but we are still waiting for a response. Apart from dm, another company that independently disclosed impact from the Bazaarvoice breach is New Zealand electronics retailer Noel Leeming , which published a related announcement today. The company identified the stolen data as names, email addresses, order numbers, amounts paid, and partial IP addresses, while noting that passwords, delivery addresses, and payment details were unaffected. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: New Balance Japan suffers breach exposing 3.7 million customer records South Korea’s power giant KEPCO confirms data breach impacting 1.5 million Bell Canada says 'agentic' hacker stole enterprise customer data Hackers steal data of 1.6 million SBC Medical Group customers Transport for London breach exposes 265,000 Oyster card users' data
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: German drugstore dm discloses Bazaarvoice customer data breach
  - Published: 2026-11-30T20:18:59+00:00
  - Link: https://www.bleepingcomputer.com/news/security/german-drugstore-dm-discloses-bazaarvoice-customer-data-breach/
  - Summary: German drugstore retailer dm informed customers that their personal information were exposed in a data breach at Bazaarvoice, a third-party service it uses to collect and manage product reviews. [...]

### Cluster f8a2984793 — score 8

- Title: ty 1.0
- Source: Simon Willison (ai_security_agentic_risk)
- Published: 2026-12-01T21:53:09+00:00
- Link: https://simonwillison.net/2026/Dec/1/ty/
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
ty 1.0 Astral's fast type checker for Python has hit 1.0, and they now "recommend it for production use". ty is now the default and most widely-deployed type checker at OpenAI, providing coverage for many millions of lines of critical Python. Internally, migrating to ty resulted in a median 24x speedup and 73% reduction in peak memory usage . It has built-in support for Django provided the django-types package is also installed. Via Hacker News Tags: django , python , openai , astral , ty
```

#### Full body

```
Simon Willison’s Weblog Newsletter Sponsored by: Greptile — Review code faster with Greptile’s new PR inbox. It puts everything you need to understand a change and merge it on one screen. Try it for free 1st December 2026 - Link Blog ty 1.0 ( via ) Astral's fast type checker for Python has hit 1.0, and they now "recommend it for production use". ty is now the default and most widely-deployed type checker at OpenAI, providing coverage for many millions of lines of critical Python. Internally, migrating to ty resulted in a median 24x speedup and 73% reduction in peak memory usage . It has built-in support for Django provided the django-types package is also installed. Posted 1st December 2026 at 9:53 pm Recent articles Lenny's Podcast: Coding is solved—now what do we do? - 29th November 2026 Code-driven AI illustrations are more useful than images from dedicated image models - 28th November 2026 Three LLM inflection points in twelve months - 24th November 2026 Ladybird's first alpha release - 23rd November 2026 This is a link post by Simon Willison, posted on 1st December 2026 . django 590 python 1,297 openai 483 astral 19 ty 4 Monthly briefing Sponsor me for $10/month and get a curated email digest of the month's most important LLM developments. Pay me to send you less! Sponsor & subscribe Disclosures Colophon © 2002 2003 2004 2005 2006 2007 2008 2009 2010 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020 2021 2022 2023 2024 2025 2026
```

#### Corroborating sources (1)

- **Simon Willison** (ai_security_agentic_risk)
  - Title: ty 1.0
  - Published: 2026-12-01T21:53:09+00:00
  - Link: https://simonwillison.net/2026/Dec/1/ty/
  - Summary: ty 1.0 Astral's fast type checker for Python has hit 1.0, and they now "recommend it for production use". ty is now the default and most widely-deployed type checker at OpenAI, providing coverage for many millions of lines of critical Python. Internally, migrating to ty resulted in a median 24x speedup and 73% reduction in peak memory usage . It has built-in support for Django provided the django-types package is also installed. Via Hacker News Tags: django , python , openai , astral , ty

### Cluster 85ada3bea1 — score 8

- Title: Customers cite 319% ROI with Gemini in Google Security Operations
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-01T17:00:00+00:00
- Link: https://cloud.google.com/blog/products/identity-security/customers-cite-319-percent-roi-with-gemini-in-google-security-operations/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: financial_services, manufacturing_industrial, telecommunications
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_industries: financial_services, manufacturing_industrial, telecommunications
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
The most time-consuming part of a security investigation usually happens before anyone makes a decision. Analysts look up indicators, jump between the SIEM, EDR, and cloud consoles to piece together what happened, and then write a final report once the case closes. This work falls on teams that are already stretched thin. Two new reports look at what happens when Gemini in Google Security Operations automates that manual legwork inside the SOC — enriching alerts, summarizing cases, and running autonomous tasks to give stretched teams their time back. IDC interviewed senior leaders about the business impact of using Gemini in Security Operations features, and Omdia tested three Google Security Operations agents for a technical first look. The business case for agentic SOC automation IDC spoke with organizations across seven industries, from midmarket companies to global enterprises. Despite their differences, they reported Gemini delivering significant business impact and team efficienc
```

#### Full body

```
Security & Identity Customers cite 319% ROI with Gemini in Google Security Operations December 1, 2026 Nolan Karpinski Group Product Manager Ben Peven Sr. Product Marketing Manager Try Gemini today The front door to AI in the workplace Try now The most time-consuming part of a security investigation usually happens before anyone makes a decision. Analysts look up indicators, jump between the SIEM, EDR, and cloud consoles to piece together what happened, and then write a final report once the case closes. This work falls on teams that are already stretched thin. Two new reports look at what happens when Gemini in Google Security Operations automates that manual legwork inside the SOC — enriching alerts, summarizing cases, and running autonomous tasks to give stretched teams their time back. IDC interviewed senior leaders about the business impact of using Gemini in Security Operations features, and Omdia tested three Google Security Operations agents for a technical first look. The business case for agentic SOC automation IDC spoke with organizations across seven industries, from midmarket companies to global enterprises. Despite their differences, they reported Gemini delivering significant business impact and team efficiencies. Figure 1: Financial and operational results IDC measured across the organizations in its study. IDC partially attributes a material amount of the 319% three-year return on investment to avoiding business disruption: Estimated time to address impactful incidents was cut in half, translating to less revenue lost due to downtime and recovery. The rest of the return comes from helping employees be more efficient, and retiring redundant tools. "Alongside this released capacity, the interviewed organizations quantified hiring they have been able to defer as their estates grew: 5.9 FTEs avoided, worth $587,500 annually," IDC said. Gemini changes how work gets done, and for many security professionals it starts the moment an analyst opens a case. Agent-empowered investigation workflow Previously, when a raw alert arrived the analyst would build context on it by manually stitching information together across several tools. With Gemini in Google Security Operations, the alert arrives already enriched and triaged, Gemini has done a first pass, and the analyst reviews a summarized case and responds from the same console. A telecommunications organization described the new workflow to IDC: "An analyst picks up a ticket, and there's already an AI recommendation waiting. The human reads what the AI says: 'This is not a false positive, and here's why, and here are some actions I think you should perform.'" With Gemini in Google Security Operations, IDC found analysts perform individual investigation tasks 48% more efficiently. The change also affects who can take a case. "Gemini's first triage and case summarization enable junior analysts to handle initial investigations that previously required senior involvement," a retailer told IDC. Improved team effectiveness Minutes saved on each case add up across a team. According to IDC, the work these teams handle today would take 28.6 full-time employees without the platform, compared with the 17.7 doing it now — a 38% efficiency gain. The organizations also put off an average of 5.9 hires as their environments grew. None of them reduced headcount to get there. An industrial automation manufacturer moved four of its 20 detection and response staff onto other security work, and a fintech company told IDC it would otherwise need "10 to 12 people to do what 7 people do today." Agents in focus Most of what IDC measured comes from Gemini assisting analysts inside their existing workflow: summarizing cases, writing queries, drafting reports. The next step is agents that take on an entire task and bring back a result for a person to review. Omdia's Technical First Look focused on three agents in Google Security Operations. Here is what each agent does and how it benefits the secur
```

#### Corroborating sources (1)

- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: Customers cite 319% ROI with Gemini in Google Security Operations
  - Published: 2026-12-01T17:00:00+00:00
  - Link: https://cloud.google.com/blog/products/identity-security/customers-cite-319-percent-roi-with-gemini-in-google-security-operations/
  - Summary: The most time-consuming part of a security investigation usually happens before anyone makes a decision. Analysts look up indicators, jump between the SIEM, EDR, and cloud consoles to piece together what happened, and then write a final report once the case closes. This work falls on teams that are already stretched thin. Two new reports look at what happens when Gemini in Google Security Operations automates that manual legwork inside the SOC — enriching alerts, summarizing cases, and running autonomous tasks to give stretched teams their time back. IDC interviewed senior leaders about the business impact of using Gemini in Security Operations features, and Omdia tested three Google Security Operations agents for a technical first look. The business case for agentic SOC automation IDC spoke with organizations across seven industries, from midmarket companies to global enterprises. Despite their differences, they reported Gemini delivering significant business impact and team efficienc

### Cluster fa2c6a2696 — score 8

- Title: Bridge app-to-network diagnostics with Network Services Monitoring
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-01T17:00:00+00:00
- Link: https://cloud.google.com/blog/products/networking/network-services-monitoring-gke-network-diagnostics/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: Google Cloud

#### Cluster taxonomy (union across members)
- affected_products: Google Cloud
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_products: Google Cloud
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
When a Google Kubernetes Engine (GKE) service drops connections or hits timeouts, triage often bounces between application owners and network admins. And as workloads evolve from static microservices to sidecarless service meshes and AI agents, correlating application signals with the underlying network only gets more important. We’re announcing the preview of Network Services Monitoring , which was first announced at Google Cloud Next ‘26. Built for GKE ambient networking , Network Services Monitoring visualizes layer 4 telemetry with application context generated directly from the data plane, so service owners and network teams can troubleshoot from the same view. With Network Services Monitoring, you can visualize one-hop service dependencies with App Hub context, triage performance issues, and correlate network flows with the services that generate them, all in just a few clicks. And because it uses the same application context as App Hub, service owners, network admins, platform o
```

#### Full body

```
Networking Bridge app-to-network diagnostics with Network Services Monitoring December 1, 2026 Mary Colley Product Manager Try Gemini today The front door to AI in the workplace Try now When a Google Kubernetes Engine (GKE) service drops connections or hits timeouts, triage often bounces between application owners and network admins. And as workloads evolve from static microservices to sidecarless service meshes and AI agents, correlating application signals with the underlying network only gets more important. We’re announcing the preview of Network Services Monitoring , which was first announced at Google Cloud Next ‘26. Built for GKE ambient networking , Network Services Monitoring visualizes layer 4 telemetry with application context generated directly from the data plane, so service owners and network teams can troubleshoot from the same view. With Network Services Monitoring, you can visualize one-hop service dependencies with App Hub context, triage performance issues, and correlate network flows with the services that generate them, all in just a few clicks. And because it uses the same application context as App Hub, service owners, network admins, platform operators, and SREs can work from a shared view when monitoring performance, reliability, and cost. Key benefits Built-in L4 signals : Get network metrics (throughput, latency, connection counts, and error rates) aligned to current OpenTelemetry semantic conventions — without installing agents, changing code, or adding SDKs. Predefined alerts : Set up recommended, network monitoring alerts in a few clicks. One-hop dependency map : Visualize upstream and downstream dependencies, identify top talkers, and isolate error bursts across your microservices. Application diagnostics : Open the application monitoring dashboard for that service to troubleshoot application logic Drill down into flows: View detailed VPC Flow Log s data for a specific service flow. Drill-down into flows in Flow Analyzer, and run Connectivity Tests in-context Drill-down into flows in Flow Analyzer, and run Connectivity Tests in-context How to use Network Services Monitoring Network Services Monitoring simplifies two primary tasks for network operators. 1. Discovering services and map dependencies Once you enable ambient networking and metrics on a GKE namespace, Network Services Monitoring lists active services under active discovered resources and registered App Hub services without active traffic under inactive discovered resources . Select any active service to open its one-hop dependency map with App Hub application, service, and workload context. Toggle traffic and errors edge overlays to spot top talkers, review inbound and outbound connections, and open dashboard time-series charts. In addition, there are charts to show L4 OpenTelemetry metrics, including throughput (proxy.network.io), open connections (proxy.network.connection.count), resets, timeouts, and TLS failures. See the metrics reference for the full list. Active discovered resources and one-hop service dependency map in Network Services Monitoring, showing Layer 4 traffic volume, error counts, and App Hub service context. 2. Drilling down into VPC Flow Logs When Layer 4 metrics flag resets, timeouts, or TLS failures, you can investigate network flow data in one click. If you have VPC Flow Logs and Flow Analyzer enabled, clicking view VPC Flow Logs opens a pre-filtered query to that service and time window. Shared App Hub application and workload IDs appear beside GKE cluster, namespace, workload, pod, node, 5-tuple IP/port, and subnet metadata, so service owners and network admins can inspect pod-to-pod flows — for example, a product’s pod, to a frontend pod. You can also run Connectivity Tests in the flow details panel to inspect firewall rules, GKE network policies, and routes with Connectivity Tests . Flow details in Flow Analyzer launched from Network Services Monitoring, showing pod-to-pod VPC Flow Logs enriched with App Hub
```

#### Corroborating sources (1)

- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: Bridge app-to-network diagnostics with Network Services Monitoring
  - Published: 2026-12-01T17:00:00+00:00
  - Link: https://cloud.google.com/blog/products/networking/network-services-monitoring-gke-network-diagnostics/
  - Summary: When a Google Kubernetes Engine (GKE) service drops connections or hits timeouts, triage often bounces between application owners and network admins. And as workloads evolve from static microservices to sidecarless service meshes and AI agents, correlating application signals with the underlying network only gets more important. We’re announcing the preview of Network Services Monitoring , which was first announced at Google Cloud Next ‘26. Built for GKE ambient networking , Network Services Monitoring visualizes layer 4 telemetry with application context generated directly from the data plane, so service owners and network teams can troubleshoot from the same view. With Network Services Monitoring, you can visualize one-hop service dependencies with App Hub context, triage performance issues, and correlate network flows with the services that generate them, all in just a few clicks. And because it uses the same application context as App Hub, service owners, network admins, platform o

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
- actor_attribution: Rhysida
- affected_industries: education, financial_services, government
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach
- actor_attribution: Rhysida
- affected_industries: financial_services, government, education
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
College Board warned that unauthorized access was gained to systems used by high school students to create accounts and apply for financial aid
```

#### Full body

```
Infosecurity Magazine Home » News » AI-Linked Attack on College Board Disrupts Financial Aid Applications AI-Linked Attack on College Board Disrupts Financial Aid Applications News 30 November 2026 Written by James Coker Deputy Editor , Infosecurity Magazine Follow @ReporterCoker A US non-profit responsible for administering college admission tests has been hit by a cyber-incident that involved the use of “sophisticated AI tools.” College Board revealed in an update on November 29 that unauthorized access was gained to the systems used by students and professionals to create new College Board accounts and submit applications for financial aid. “This access allowed the actors to access basic account information for a subset of users and to initiate password resets in some cases,” College Board confirmed. Accounts in which unauthorized activity has been detected have been disabled. There is currently no evidence that the hackers gained access to the body’s repository of test scores and content, although the investigation is ongoing in coordination with federal law enforcement authorities. College Board said it has temporarily disabled the creation of new accounts, while existing users can still access their accounts with reduced functionality. Such accounts are used by high school students for functions such as registering for exams and viewing and sending test scores. The College Scholarship Service Profile (CSS) Profile, used by students to apply for federal financial aid to attend college, is temporarily unavailable. Additional security measures for all online accounts have been implemented by College Board. All users will be required to reset their passwords. Going forward they will be prompted to enter a one-time security code sent to them by email or text message in addition to their password. The incident has occurred at a critical time for US college applications, with key deadlines and decisions usually taking place between November to February for the next academic year. College Board administers a range of exams and tools used by high school students to earn college places. These include the SAT and Advanced Placement exams. Its services reach more than seven million students every year. Attackers Leveraged AI Tools Used in Other Cyber Incidents AI tools “that have recently been leveraged to gain access to the systems of other major institutions worldwide” were deployed in the incident, according to College Board. No further details have been provided on the type of AI tool that may have been used, or the possible threat actors involved. Agentic Offensive Frameworks (AOFs), like ARTEX, have been extensively used in cyber-attacks over recent months. ARTEX has been linked to several high-profile attacks impacting the European Commission , South Korean financial services and ConnectWise cloud services . You may also like Half of Security Leaders Report Sensitive Data Exposure Through AI Tools News 6 November 2026 India Warns of New AI-Driven Cyber-Attacks Targeting Financial and Crypto Businesses News 5 November 2026 Employees Are Misusing AI tools at Work: Making ROI Hard to Measure and Risking Data Leaks Opinion 22 July 2026 Fifteen JetBrains Marketplace Plugins Found Stealing API Keys News 17 June 2026 AI Attacks Surge as Microsoft Process 100 Trillion Signals Daily News 16 October 2025 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice Cybersecurity M&A Roundup: CrowdStrike’s Record-Breaking Zscaler Acquisition, Palo Alto Pursues AI Security News Feature 30 November 2026 1 Chinese, North Korean Hackers Adopt ARTEX AI Offensive Framework News 26 November 2026 2 Boston Scientific Notifies Customers About Personal Data Breach News 30 November 2026 3 FIFA Confirms Cyber-Attack, Personal and Business Information Compromised News 27 November 2026 4 Exposed Server Reveals Rhysida Affiliate’s AI Use in Cyber-Attacks News 30 November 2026 5 AI-Linked Attack on College Board Disrupts Financial Aid Applica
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
- actor_attribution: Rhysida
- affected_industries: education, financial_services, government, legal_professional
- affected_products: OpenAI/ChatGPT, ScreenConnect
- urgency_signals: no_patch_yet
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, data_breach
- actor_attribution: Rhysida
- affected_industries: financial_services, government, education, legal_professional
- affected_products: ScreenConnect, OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
A cyber-attack targeting FIFA has exposed a “limited set of personal and business information”
```

#### Full body

```
Infosecurity Magazine Home » News » FIFA Confirms Cyber-Attack, Personal and Business Information Compromised FIFA Confirms Cyber-Attack, Personal and Business Information Compromised News 27 November 2026 Written by Kevin Poireault Reporter , Infosecurity Magazine Follow @Kpoireault Connect on LinkedIn FIFA has confirmed a cyber-attack where hackers gained access to a “limited set of personal and business information.” The world football's governing body told Associated Press on November 26 that it is “working closely with the relevant authorities, including law enforcement.” "FIFA condemns in the strongest possible terms the unlawful acquisition and publication of information, particularly personal data. Such actions constitute a serious and unacceptable violation of privacy and can have significant consequences for the individuals concerned,” a FIFA spokesperson told the press agency. Cybercriminals Claim 12 GB FIFA Data Theft in Extortion Attempt On November 20, a group calling itself the Handsome Boy Hacking Club (HBHC) claimed that it had stolen more than 12 GB of data from FIFA and was trying to extort the organization. The group claimed the files were extracted from FIFA's Microsoft environment and internal governance systems. Data allegedly exposed include identity and immigration documents, executive information, financial records, legal documents, internal governance records and screenshots. FIFA has not confirmed any of the HBHC claims. On November 21, it was reported that the HBHC group published the stolen data on a cybercriminal forum. HBHC is an emerging cybercriminal group, with its first victim published on November 19 on its data leak site. The FIFA incident comes a few days after Spain’s top professional football league LaLiga revealed a data breach which resulted in the compromise of fans’ personal data. You may also like Colt Admits Customer Data Likely Stolen in Cyber-Attack News 21 August 2025 South Carolina School District Data Breach Affects 31,000 People News 5 September 2025 Ransomware Attacks Reach Record High for 2026 News 23 September 2026 Staffing Company Manpower Discloses Data Breach News 13 August 2025 French Football Federation Suffers Data Breach News 28 November 2025 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice Cybersecurity M&A Roundup: CrowdStrike’s Record-Breaking Zscaler Acquisition, Palo Alto Pursues AI Security News Feature 30 November 2026 1 Chinese, North Korean Hackers Adopt ARTEX AI Offensive Framework News 26 November 2026 2 Boston Scientific Notifies Customers About Personal Data Breach News 30 November 2026 3 FIFA Confirms Cyber-Attack, Personal and Business Information Compromised News 27 November 2026 4 Exposed Server Reveals Rhysida Affiliate’s AI Use in Cyber-Attacks News 30 November 2026 5 AI-Linked Attack on College Board Disrupts Financial Aid Applications News 30 November 2026 6 Chinese, North Korean Hackers Adopt ARTEX AI Offensive Framework News 26 November 2026 1 OpenAI and Cisco Release Open-Source Tool to Shield Unpatched Linux Systems News 24 November 2026 2 FIFA Confirms Cyber-Attack, Personal and Business Information Compromised News 27 November 2026 3 Researchers Find a New AI Attack Path: Agent Instructions News 24 November 2026 4 New Phishing Campaign Abuses ConnectWise ScreenConnect to Take Over Devices News 27 August 2025 5 Phishers Abuse Hugging Face's AI Site Builder to Spoof Big Brands News 26 November 2026 6 Your Vendor’s Outage Is Your Incident: Managing Third-Party Risk Beyond The Spreadsheet Webinar 13:00 — 14:00, 19 November 2026 1 See What Attackers See: A Unified Approach to Validating Security Exposure Webinar 15:00 — 16:00, 29 October 2026 2 Fix What Matters: A Risk-Based Approach to Vulnerability Remediation Webinar 15:00 — 16:00, 22 October 2026 3 Your Security Awareness Programme Isn't Failing, It's Just Not Relevant Webinar 15:00 — 16:00, 17 September 2026 4 Who Authorized That Agent? Enforcing AI Authority Befor
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: FIFA Confirms Cyber-Attack, Personal and Business Information Compromised
  - Published: 2026-11-27T10:30:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/fifa-confirms-cyberattack/
  - Summary: A cyber-attack targeting FIFA has exposed a “limited set of personal and business information”

### Cluster 7511eed480 — score 8

- Title: Ransomware Attacks Surge 23% in October Following Record Quarter
- Source: Infosecurity Magazine (cyber_news_breach_reporting)
- Published: 2026-11-25T10:45:00+00:00
- Link: https://www.infosecurity-magazine.com/news/ransomware-surge-october-record/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, ransomware_extortion
- actor_attribution: LockBit, Rhysida
- affected_industries: education, financial_services, healthcare, manufacturing_industrial
- affected_products: OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, data_breach
- actor_attribution: LockBit, Rhysida
- affected_industries: healthcare, financial_services, manufacturing_industrial, education
- affected_products: OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
The continued rise in ransomware attacks may reflect a new cyber environment, NCC Group researchers have warned
```

#### Full body

```
Infosecurity Magazine Home » News » Ransomware Attacks Surge 23% in October Following Record Quarter Ransomware Attacks Surge 23% in October Following Record Quarter News 25 November 2026 Written by James Coker Deputy Editor , Infosecurity Magazine Follow @ReporterCoker Ransomware attacks surged 23% in October compared to September, with 1049 claimed incidents, a new report by NCC Group has found. This rise comes straight after the highest ever quarterly volume of claimed ransomware attacks in Q3 2026, from July to September. The researchers linked the sharp rise in ransomware to the growing use of AI to rapidly identify vulnerabilities and chained attack paths “This spike is likely an early indicator of a new cyber environment in which serious vulnerabilities are discovered and weaponized more rapidly,” NCC Group wrote. New Ransomware Groups Increase Activity The Gentlemen ransomware group claimed the highest number of victims in October at 139, making up 13% of the total. It was closely followed by N0n, a relatively new actor first observed in September 2026, which claimed 133 victims in the month. N0n claimed to be responsible for data breaches affecting financial firms JPMorgan , Mastercard and Visa in November. Qilin , which has been active for a number of years, was in third place, claiming 131 attacks. A number of other newer groups established in 2026 made up the rest of the top 10 ransomware actors for October. This includes Booba Project with 29 attacks, Emperador with 27 and Wallstreet with 22. NCC Group researchers noted that the origins of these newer actors remain unknown, and none have been conclusively linked to a specific country or established predecessor. “These operations should therefore be described as newly observed brands rather than entirely new threat actors, as they may include experienced affiliates, access brokers or developers previously associated with other cybercriminal groups. Their rapid rise also demonstrates the low barrier to creating a new extortion brand within the wider ransomware ecosystem,” they commented. Industrials Sector Targeted in Third of Attacks The NCC Group report , published on November 25, found that industrials was the sector most heavily targeted by ransomware in October, making up 31% of claimed attacks. This was followed by consumer discretionary (19%), healthcare (12%) and IT (10%). Read now: Industrial Control System Vulnerabilities Hit Record Highs North America was the most targeted region in October, accounting for 46% of attacks. This was followed by Europe at 23%, Asia (15%) and South America (8%). You may also like Global Ransomware Attacks Plummet 43% in Q2 2025 News 23 July 2025 Ransomware Attacks Taking Toll on Security Professionals News 3 August 2022 LockBit Most Prominent Ransomware Actor in May 2024 News 20 June 2024 A Third of UK Unis Hit By Ransomware in Last 10 Years News 12 August 2020 Worm that Wreaked Havoc for US Military Likely a Progenitor of Red October News 12 March 2014 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice Cybersecurity M&A Roundup: CrowdStrike’s Record-Breaking Zscaler Acquisition, Palo Alto Pursues AI Security News Feature 30 November 2026 1 Chinese, North Korean Hackers Adopt ARTEX AI Offensive Framework News 26 November 2026 2 Boston Scientific Notifies Customers About Personal Data Breach News 30 November 2026 3 FIFA Confirms Cyber-Attack, Personal and Business Information Compromised News 27 November 2026 4 Exposed Server Reveals Rhysida Affiliate’s AI Use in Cyber-Attacks News 30 November 2026 5 AI-Linked Attack on College Board Disrupts Financial Aid Applications News 30 November 2026 6 Chinese, North Korean Hackers Adopt ARTEX AI Offensive Framework News 26 November 2026 1 OpenAI and Cisco Release Open-Source Tool to Shield Unpatched Linux Systems News 24 November 2026 2 FIFA Confirms Cyber-Attack, Personal and Business Information Compromised News 27 November 2026 3 Researchers Find a New AI Attac
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Ransomware Attacks Surge 23% in October Following Record Quarter
  - Published: 2026-11-25T10:45:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/ransomware-surge-october-record/
  - Summary: The continued rise in ransomware attacks may reflect a new cyber environment, NCC Group researchers have warned
