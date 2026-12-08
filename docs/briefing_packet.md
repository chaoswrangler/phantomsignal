# PHANTOMSignal Briefing Packet

- Generated: 2026-12-08T04:09:43.871891+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 80
- Feeds OK: 75
- Total items in window: 321
- Total clusters raw: 146
- Total clusters in packet: 60
- Dropped low score: 86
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

- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Unit 42** (threat_research_primary)
  - URL: https://unit42.paloaltonetworks.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 6
- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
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
  - In window count: 2
- **Trend Micro Research** (threat_research_primary)
  - URL: https://newsroom.trendmicro.com/news-releases?pagetemplate=rss&category=787
  - Status: ok
  - Item count: 25
  - In window count: 0
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 5
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 3
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 2
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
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
  - In window count: 2
- **Red Canary** (detection_response_operations)
  - URL: https://redcanary.com/feed/
  - Status: ok
  - Item count: 10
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
- **watchTowr Labs** (offensive_vulnerability_research)
  - URL: https://labs.watchtowr.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Black Hills Information Security** (detection_response_operations)
  - URL: https://www.blackhillsinfosec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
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
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 6
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 8
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 4
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://feeds.feedburner.com/threatintelligence/pvexyqv7v0v
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **The Record** (cyber_news_breach_reporting)
  - URL: https://therecord.media/feed
  - Status: ok
  - Item count: 5
  - In window count: 5
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 22
- **BleepingComputer** (cyber_news_breach_reporting)
  - URL: https://www.bleepingcomputer.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 15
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
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 20
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 0
- **CyberScoop** (cyber_news_breach_reporting)
  - URL: https://cyberscoop.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **AI Snake Oil** (ai_security_agentic_risk)
  - URL: https://www.aisnakeoil.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 23
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 7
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
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Reddit r/blueteamsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/blueteamsec/.rss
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
- **Reddit r/msp** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/msp/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/AskNetsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/AskNetsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 28
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **tl;dr sec** (practitioner_analysis)
  - URL: https://tldrsec.com/feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 4

## Affinity groups (themes)

### CVE-2026-145693 exploitation (Microsoft 365)
- Anchor signal: CVE-2026-145693
- Theme key: cve-2026-145693
- Cluster count: 5
- Article count: 9
- Cohesion: 0.503
- Shared strong signals: CVE-2026-145693
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day, active_exploitation, data_breach, apt_espionage
  - affected_products: Microsoft 365, Azure
  - cve_ids: CVE-2026-145693, CVE-2026-42897
  - urgency_signals: actively_exploited, zero_day
- Cluster IDs: 1d936f2400, 1f289fbbbd, a42a37400d, d2941d4001, 77cbb6eed0
- Links:
  - https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
  - https://www.helpnetsecurity.com/2026/12/07/exchange-server-zero-day-cve-2026-145693-exploited/
  - https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - https://www.infosecurity-magazine.com/news/microsoft-exchange-server/
  - https://www.bleepingcomputer.com/news/security/cisa-warns-of-microsoft-azure-vulnerability-exploited-in-attacks/
  - https://www.securityweek.com/cisa-adds-exploited-azure-api-management-vulnerability-to-kev/
  - https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - https://www.securityweek.com/microsoft-warns-of-exploited-exchange-zero-day/
  - https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/

### Microsoft 365 active exploitation
- Anchor signal: Microsoft 365
- Theme key: microsoft-365
- Cluster count: 4
- Article count: 6
- Cohesion: 0.289
- Shared strong signals: Microsoft 365
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day, data_breach, active_exploitation, ransomware_extortion, phishing_social_eng
  - affected_products: Microsoft 365, PyPI
  - cve_ids: CVE-2026-145693, CVE-2026-42897
  - urgency_signals: actively_exploited, zero_day
- Cluster IDs: 1d936f2400, 1f289fbbbd, 9135ff7266, 0029fe165a
- Links:
  - https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
  - https://www.helpnetsecurity.com/2026/12/07/exchange-server-zero-day-cve-2026-145693-exploited/
  - https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - https://www.infosecurity-magazine.com/news/microsoft-exchange-server/
  - https://www.huntress.com/blog/device-code-phishing-m365-registrations
  - https://www.infosecurity-magazine.com/news/doordash-ai-attack-data-breached/

### active exploitation targeting Linux kernel
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 3
- Article count: 5
- Cohesion: 0.23
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_industries: telecommunications
  - affected_products: Linux kernel, Anthropic/Claude, OpenAI/ChatGPT
  - tools_used: Android
  - urgency_signals: critical_cvss
- Cluster IDs: 7e947a0503, 25779ecf76, 8c5e0a32fc
- Links:
  - https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
  - https://thehackernews.com/2026/12/usb2shell-linux-kernel-flaw-lets.html
  - https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html
  - https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html

### CVE-2026-58073 exploitation activity
- Anchor signal: CVE-2026-58073
- Theme key: cve-2026-58073
- Cluster count: 2
- Article count: 2
- Cohesion: 0.371
- Shared strong signals: CVE-2026-58073
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: credential_theft, web_shell_backdoor, active_exploitation
  - affected_industries: healthcare
  - cve_ids: CVE-2026-58072, CVE-2026-58073
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: 2c5b2b4c99, c5b960fae9
- Links:
  - https://orca.security/resources/blog/10-veeam-and-openemr-vulnerabilities-under-active-exploitation-in-multi-stage-attacks/
  - https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html

### CVE-2026-58072 exploitation activity
- Anchor signal: CVE-2026-58072
- Theme key: cve-2026-58072
- Cluster count: 2
- Article count: 2
- Cohesion: 0.371
- Shared strong signals: CVE-2026-58072
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: credential_theft, web_shell_backdoor, active_exploitation
  - affected_industries: healthcare
  - cve_ids: CVE-2026-58072, CVE-2026-58073
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: 2c5b2b4c99, c5b960fae9
- Links:
  - https://orca.security/resources/blog/10-veeam-and-openemr-vulnerabilities-under-active-exploitation-in-multi-stage-attacks/
  - https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html

### credential theft targeting Palo Alto Networks
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 3
- Article count: 3
- Cohesion: 0.404
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: credential_theft
  - affected_products: Palo Alto Networks
- Cluster IDs: 3ce9301246, e75b6ec45c, 9c460436e6
- Links:
  - https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/
  - https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/
  - https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html

### Drupal active exploitation
- Anchor signal: Drupal
- Theme key: drupal
- Cluster count: 3
- Article count: 9
- Cohesion: 0.2
- Shared strong signals: Drupal
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_industries: government
  - affected_products: Drupal
  - urgency_signals: actively_exploited
- Cluster IDs: b10c1dbd02, a42a37400d, ab440398cd
- Links:
  - https://www.bleepingcomputer.com/news/security/teamviewer-urges-customers-to-patch-max-severity-rce-chain/
  - https://www.bleepingcomputer.com/news/security/cisa-warns-of-microsoft-azure-vulnerability-exploited-in-attacks/
  - https://www.securityweek.com/cisa-adds-exploited-azure-api-management-vulnerability-to-kev/
  - https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - https://cloud.google.com/blog/topics/inside-google-cloud/whats-new-google-cloud/
  - https://www.helpnetsecurity.com/2026/12/07/google-token-misuse-detector-tool/
  - https://risky.biz/RBNEWS642/

### CVE-2026-125690 exploitation activity
- Anchor signal: CVE-2026-125690
- Theme key: cve-2026-125690
- Cluster count: 2
- Article count: 2
- Cohesion: 0.392
- Shared strong signals: CVE-2026-125690
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - cve_ids: CVE-2026-125690
  - urgency_signals: actively_exploited
- Cluster IDs: b10c1dbd02, 8c5e0a32fc
- Links:
  - https://www.bleepingcomputer.com/news/security/teamviewer-urges-customers-to-patch-max-severity-rce-chain/
  - https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html

### CVE-2026-93629 exploitation activity
- Anchor signal: CVE-2026-93629
- Theme key: cve-2026-93629
- Cluster count: 2
- Article count: 2
- Cohesion: 0.417
- Shared strong signals: CVE-2026-93629
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-137843, CVE-2026-93627, CVE-2026-93628, CVE-2026-93629
- Cluster IDs: c39db0246e, 0dce9ad871
- Links:
  - https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2
  - https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html

### CVE-2026-93628 exploitation activity
- Anchor signal: CVE-2026-93628
- Theme key: cve-2026-93628
- Cluster count: 2
- Article count: 2
- Cohesion: 0.417
- Shared strong signals: CVE-2026-93628
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-137843, CVE-2026-93627, CVE-2026-93628, CVE-2026-93629
- Cluster IDs: c39db0246e, 0dce9ad871
- Links:
  - https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2
  - https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html

### CVE-2026-93627 exploitation activity
- Anchor signal: CVE-2026-93627
- Theme key: cve-2026-93627
- Cluster count: 2
- Article count: 2
- Cohesion: 0.417
- Shared strong signals: CVE-2026-93627
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-137843, CVE-2026-93627, CVE-2026-93628, CVE-2026-93629
- Cluster IDs: c39db0246e, 0dce9ad871
- Links:
  - https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2
  - https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html

### CVE-2026-137843 exploitation activity
- Anchor signal: CVE-2026-137843
- Theme key: cve-2026-137843
- Cluster count: 2
- Article count: 2
- Cohesion: 0.417
- Shared strong signals: CVE-2026-137843
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-137843, CVE-2026-93627, CVE-2026-93628, CVE-2026-93629
- Cluster IDs: c39db0246e, 0dce9ad871
- Links:
  - https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2
  - https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html

## Forward signals

### Novelty
- Novel cves: 5
  - CVE-2026-124450 (first seen via Orca Security Research at 2026-12-07T19:46:10+00:00, cluster 2c5b2b4c99)
  - CVE-2026-124469 (first seen via Orca Security Research at 2026-12-07T19:46:10+00:00, cluster 2c5b2b4c99)
  - CVE-2026-124490 (first seen via Orca Security Research at 2026-12-07T19:46:10+00:00, cluster 2c5b2b4c99)
  - CVE-2026-137285 (first seen via Check Point Research at 2026-12-07T15:08:54+00:00, cluster ad2bc9b2f1)
  - CVE-2026-137286 (first seen via Check Point Research at 2026-12-07T15:08:54+00:00, cluster ad2bc9b2f1)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (0)

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-145693 + Microsoft 365 (cluster 1d936f2400, first observation: True)
- Pair: CVE-2026-42897 + Microsoft 365 (cluster 1d936f2400, first observation: True)
- Pair: CVE-2026-80325 + Azure (cluster 89190a1d23, first observation: True)
- Pair: CVE-2026-80326 + Azure (cluster 89190a1d23, first observation: True)
- Pair: CVE-2026-139281 + Linux kernel (cluster 7e947a0503, first observation: True)
- Pair: CVE-2026-119618 + Linux kernel (cluster 25779ecf76, first observation: True)
- Pair: CVE-2026-119618 + OpenAI/ChatGPT (cluster 25779ecf76, first observation: True)
- Pair: CVE-2026-129448 + Anthropic/Claude (cluster 25779ecf76, first observation: True)
- Pair: CVE-2026-129448 + OpenAI/ChatGPT (cluster 25779ecf76, first observation: True)
- Pair: CVE-2026-129817 + Anthropic/Claude (cluster 25779ecf76, first observation: True)
- Pair: CVE-2026-129817 + Linux kernel (cluster 25779ecf76, first observation: True)
- Pair: CVE-2026-129817 + OpenAI/ChatGPT (cluster 25779ecf76, first observation: True)
- Pair: CVE-2026-90436 + Linux kernel (cluster 25779ecf76, first observation: True)
- Pair: CVE-2026-126443 + Anthropic/Claude (cluster c5b960fae9, first observation: True)
- Pair: CVE-2026-126443 + OpenAI/ChatGPT (cluster c5b960fae9, first observation: True)

### Drift (4)
- **APT29** (cluster b10c1dbd02)
  - New industries: (none)
  - New products: Apple iOS/macOS, Drupal, WordPress
  - Prior top industries: financial_services, government, manufacturing_industrial
  - Prior top products: AWS, Android, Anthropic/Claude
- **APT41** (cluster b10c1dbd02)
  - New industries: (none)
  - New products: WordPress
  - Prior top industries: (none)
  - Prior top products: Apple iOS/macOS, Drupal, Microsoft Windows
- **Rhysida** (cluster ad2bc9b2f1)
  - New industries: education, healthcare, manufacturing_industrial
  - New products: Apple iOS/macOS
  - Prior top industries: financial_services, government, telecommunications
  - Prior top products: Cisco, OpenAI/ChatGPT, ScreenConnect
- **Medusa** (cluster b590bf85ec)
  - New industries: retail_ecommerce
  - New products: (none)
  - Prior top industries: critical_infrastructure, healthcare, manufacturing_industrial
  - Prior top products: (none)

### Persistence (9)
- actor_attribution: Rhysida (weeks observed: 6, cluster ad2bc9b2f1)
- cve_ids: CVE-2026-88771 (weeks observed: 6, cluster c0acd3654f)
- cve_ids: CVE-2026-88772 (weeks observed: 5, cluster c0acd3654f)
- cve_ids: CVE-2026-119618 (weeks observed: 4, cluster 25779ecf76)
- cve_ids: CVE-2026-129448 (weeks observed: 3, cluster 25779ecf76)
- cve_ids: CVE-2026-90436 (weeks observed: 3, cluster 25779ecf76)
- cve_ids: CVE-2026-114938 (weeks observed: 3, cluster b16cd9201b)
- actor_attribution: APT29 (weeks observed: 3, cluster b10c1dbd02)
- cve_ids: CVE-2026-1731 (weeks observed: 3, cluster c0acd3654f)

### Tier inversion (0)

## Clusters

### Cluster 1d936f2400 — score 52

- Title: Microsoft Exchange Server Zero-Day Actively Exploited in the Wild
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-07T19:52:07+00:00
- Link: https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-145693

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, zero_day
- affected_products: Microsoft 365
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, preauth_unauth, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, data_breach, active_exploitation
- affected_products: Microsoft 365
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, zero_day, critical_cvss
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
A critical spoofing vulnerability (CVE-2026-145693, CVSS 9.3) was disclosed affecting Microsoft Exchange Server’s Outlook Web Access (OWA), allowing attackers to execute arbitrary JavaScript in a victim’s authenticated browser session via specially crafted emails. Due to the potential for data exfiltration, business email compromise, and lateral movement, immediate application of available mitigations is required. No permanent […]
```

#### Full body

```
A critical spoofing vulnerability (CVE-2026-145693, CVSS 9.3) was disclosed affecting Microsoft Exchange Server’s Outlook Web Access (OWA), allowing attackers to execute arbitrary JavaScript in a victim’s authenticated browser session via specially crafted emails. Due to the potential for data exfiltration, business email compromise, and lateral movement, immediate application of available mitigations is required. No permanent patch is available at this time. CVE-2026-145693 at a glance Affected product: Microsoft Exchange Server (on-premises) Outlook Web Access (OWA) Severity: Critical, CVSS 9.3 Authentication required: None Impact: Arbitrary JavaScript execution in the victim’s authenticated OWA session (cross-site scripting, CWE-79) Exploitation status: Confirmed by Microsoft as actively exploited in the wild Not affected: Exchange Online (Microsoft 365) Fix: No permanent patch yet; apply Microsoft’s Exchange Emergency Mitigation (M2.1.x) or run the EOMT What is CVE-2026-145693? The issue originates from improper neutralization of input during web page generation (CWE-79), where insufficient sanitization of email content leads to cross-site scripting in the OWA interface. How do attackers exploit the Exchange OWA zero-day? By sending a specially crafted email containing malicious JavaScript, attackers can execute code in the victim’s browser context when the email is opened and interacted with in OWA, potentially gaining full access to the victim’s mailbox, sending emails on their behalf, and hijacking their session. No authentication is required to exploit this issue. Which Exchange Server versions are affected? The following components are affected: Microsoft Exchange Server Subscription Edition (SE): All deployments, regardless of update level Microsoft Exchange Server 2019: All cumulative updates (unsupported, permanently vulnerable unless enrolled in Period 2 ESU) Microsoft Exchange Server 2016: All cumulative updates (unsupported, permanently vulnerable unless enrolled in Period 2 ESU) Exchange Online (Microsoft 365) is not affected by this vulnerability. Which Exchange deployments are most at risk? These components are deployed widely across enterprise environments for on-premises email infrastructure. Organizations running any version of on-premises Exchange Server with OWA enabled are at risk, particularly those with internet-facing OWA deployments. Why is CVE-2026-145693 high risk? A security update for Exchange Server SE is forthcoming, but Microsoft has not provided a release date. At the time of writing, exploitation is confirmed in the wild, making this vulnerability high risk, especially for internet-facing OWA deployments. Successful exploitation could allow attackers to read the victim’s entire mailbox, send emails as the victim to conduct business email compromise, and potentially hijack the authenticated session, leading to data exposure, unauthorized access to sensitive communications, and further compromise of the Exchange environment. How to mitigate CVE-2026-145693 Microsoft has confirmed active exploitation in the wild and has re-applied the mitigation originally deployed for CVE-2026-42897 (a related spoofing flaw disclosed in May 2026). Administrators should take the following steps immediately: Verify that the Exchange Emergency Mitigation (EM) Service is enabled and functioning. Mitigation ID M2.1.x should be applied automatically on supported versions. Use the Exchange Health Checker script to confirm. For disconnected or air-gapped environments, run the Exchange On-premises Mitigation Tool (EOMT): .\EOMT.ps1 -CVE "CVE-2026-42897" Be aware that the mitigation does not protect sessions in Internet Explorer or Edge in IE mode, and may cause minor functional issues with OWA Print Calendar, inline images in the reading pane, and OWA light mode. Organizations still running Exchange 2016 or 2019 should plan migration to Exchange Server SE or Exchange Online, as these versions are unsupported and will
```

#### Corroborating sources (3)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Microsoft Exchange Server Zero-Day Actively Exploited in the Wild
  - Published: 2026-12-07T19:52:07+00:00
  - Link: https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
  - Summary: A critical spoofing vulnerability (CVE-2026-145693, CVSS 9.3) was disclosed affecting Microsoft Exchange Server’s Outlook Web Access (OWA), allowing attackers to execute arbitrary JavaScript in a victim’s authenticated browser session via specially crafted emails. Due to the potential for data exfiltration, business email compromise, and lateral movement, immediate application of available mitigations is required. No permanent […]
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Exchange Server OWA zero-day exploited via crafted emails, no patch yet (CVE-2026-145693)
  - Published: 2026-12-07T14:40:49+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/07/exchange-server-zero-day-cve-2026-145693-exploited/
  - Summary: Attackers are exploiting a new, still unpatched vulnerability (CVE-2026-145693) in Outlook Web Access (OWA) on on-premises Exchange servers, Microsoft’s Exchange Team warned on Sunday. About CVE-2026-145693 The cross-site scripting (XSS) flaw can be exploited by an unauthenticated attacker who sends a specially crafted email to a user (i.e., to an affected Exchange Server mailbox). “If the user opens the email in Outlook Web Access and certain interaction conditions are met, arbitrary JavaScript can be executed … More → The post Exchange Server OWA zero-day exploited via crafted emails, no patch yet (CVE-2026-145693) appeared first on Help Net Security .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New Microsoft Exchange Zero-Day CVE-2026-145693 Under Active Attack with No Patch Available
  - Published: 2026-12-07T06:16:21+00:00
  - Link: https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - Summary: Attackers are exploiting a previously unknown vulnerability in Outlook Web Access, the webmail interface of on-premises Microsoft Exchange Server, Microsoft said on Sunday. A specially crafted email can run malicious JavaScript in the reader's webmail session when it is opened and certain other interaction conditions are met. The flaw, tracked as CVE-2026-145693 (CVSS score: 9.3), affects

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

### Cluster 89190a1d23 — score 46

- Title: Critical PingIDM Vulnerabilities Actively Exploited in the Wild
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-07T19:50:36+00:00
- Link: https://orca.security/resources/blog/critical-pingidm-vulnerabilities-actively-exploited-in-the-wild/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-80325, CVE-2026-80326

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_industries: government
- affected_products: Azure
- cve_ids: CVE-2026-80325, CVE-2026-80326
- urgency_signals: actively_exploited, critical_cvss, poc_available
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- affected_industries: government
- cve_ids: CVE-2026-80325, CVE-2026-80326
- urgency_signals: actively_exploited, poc_available, critical_cvss
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Two critical vulnerabilities (CVE-2026-80325, CVSS 9.9 and CVE-2026-80326, CVSS 8.8) were disclosed affecting Ping Identity’s PingIDM (formerly ForgeRock Identity Management), allowing attackers to execute arbitrary scripts and escalate privileges via policy object validation and managed object copying flaws. Due to the confirmed active exploitation and CISA KEV listing, immediate patching is required. CVE-2026-80325 and CVE-2026-80326 […]
```

#### Full body

```
Two critical vulnerabilities (CVE-2026-80325, CVSS 9.9 and CVE-2026-80326, CVSS 8.8) were disclosed affecting Ping Identity’s PingIDM (formerly ForgeRock Identity Management), allowing attackers to execute arbitrary scripts and escalate privileges via policy object validation and managed object copying flaws. Due to the confirmed active exploitation and CISA KEV listing, immediate patching is required. CVE-2026-80325 and CVE-2026-80326 at a glance Affected product: Ping Identity PingIDM (formerly ForgeRock Identity Management) Severity: Critical, CVSS 9.9 (CVE-2026-80325) and CVSS 8.8 (CVE-2026-80326) Authentication required: Low-privileged account only; no administrator access or user interaction needed Impact: Arbitrary script execution and privilege escalation to full application takeover Exploitation status: Actively exploited in the wild CISA KEV: Both CVEs added December 4, 2026, with a federal remediation deadline of December 7, 2026 Fix: Upgrade to PingIDM 8.1.2, 8.0.3, or 7.5.4 and apply the configuration update in PingIDM-SECADV202607 What are CVE-2026-80325 and CVE-2026-80326? The issues originate from PingIDM’s permission handling mechanisms. CVE-2026-80325 (CWE-732: Incorrect Permission Assignment for Critical Resource) allows an authenticated attacker with low privileges to execute arbitrary scripts on the IDM server by abusing policy object validation, leading to complete application compromise. CVE-2026-80326 (CWE-281: Improper Preservation of Permissions) enables a lower-privileged authenticated user to bypass field-level access controls through managed object copying, resulting in privilege escalation and potential takeover of the application. How do attackers exploit the PingIDM vulnerabilities? Both vulnerabilities are network-accessible, require only low-level authentication (not administrator access), need no user interaction, and carry total technical impact per CISA’s SSVC assessment. CISA added both CVEs to its Known Exploited Vulnerabilities (KEV) catalog on December 4, 2026, with a federal remediation deadline of December 7, 2026. Which PingIDM versions are affected? The following components are affected: CVE-2026-80325: PingIDM versions 7.3.0 through 7.3.3, 7.4.0 through 7.4.3, 7.5.0 through 7.5.3, 8.0.0 through 8.0.2, and 8.1.0 through 8.1.1. CVE-2026-80326: PingIDM versions 7.0.0 through 7.0.4, 7.1.0 through 7.1.6, 7.2.0 through 7.2.2, 7.3.0 through 7.3.3, 7.4.0 through 7.4.3, 7.5.0 through 7.5.3, 8.0.0 through 8.0.2, and 8.1.0 through 8.1.1. Which PingIDM deployments are most at risk? PingIDM is widely used in enterprise environments for cloud and hybrid identity governance, provisioning, and lifecycle management. Organizations relying on PingIDM for identity management across their infrastructure are at risk. Why are the PingIDM vulnerabilities high risk? At the time of writing, no public proof-of-concept exploit has been released, but CISA has confirmed active exploitation in the wild. The severity of these flaws, combined with the low barrier to exploitation, makes them high risk, especially for internet-facing PingIDM deployments. Successful exploitation could allow attackers to execute arbitrary scripts on the server, escalate privileges from a low-level account to full application control, and potentially access sensitive identity data, leading to service disruption, data exposure, or full infrastructure compromise. How to patch and mitigate CVE-2026-80325 and CVE-2026-80326 Users should upgrade immediately to PingIDM 8.1.2, 8.0.3, or 7.5.4 and apply the required configuration update described in vendor advisory PingIDM-SECADV202607. Organizations on older branches (7.4 and below) should consult the vendor advisory for specific remediation steps. Additionally, organizations should: Restrict network access to PingIDM management interfaces. Audit policy objects and managed objects for unexpected modifications. Rotate credentials if tampering is suspected. Perform forensic triage to detect pri
```

#### Corroborating sources (2)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Critical PingIDM Vulnerabilities Actively Exploited in the Wild
  - Published: 2026-12-07T19:50:36+00:00
  - Link: https://orca.security/resources/blog/critical-pingidm-vulnerabilities-actively-exploited-in-the-wild/
  - Summary: Two critical vulnerabilities (CVE-2026-80325, CVSS 9.9 and CVE-2026-80326, CVSS 8.8) were disclosed affecting Ping Identity’s PingIDM (formerly ForgeRock Identity Management), allowing attackers to execute arbitrary scripts and escalate privileges via policy object validation and managed object copying flaws. Due to the confirmed active exploitation and CISA KEV listing, immediate patching is required. CVE-2026-80325 and CVE-2026-80326 […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Warns of 3 Critical PingIDM and Azure API Management Flaws Under Active Exploitation
  - Published: 2026-12-05T05:51:09+00:00
  - Link: https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Friday added three flaws impacting Ping Identity PingIDM (formerly ForgeRock Identity Management) and Microsoft Azure API Management to its Known Exploited Vulnerabilities (KEV) catalog, giving federal agencies time till December 7, 2026, to patch them. The vulnerabilities are listed below - CVE-2026-80325 (CVSS score: 9.3)

### Cluster 2c5b2b4c99 — score 33

- Title: 10 Veeam and OpenEMR Vulnerabilities Under Active Exploitation in Multi-Stage Attacks
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-07T19:46:10+00:00
- Link: https://orca.security/resources/blog/10-veeam-and-openemr-vulnerabilities-under-active-exploitation-in-multi-stage-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft, web_shell_backdoor
- affected_industries: healthcare
- cve_ids: CVE-2026-124450, CVE-2026-124469, CVE-2026-124490, CVE-2026-58072, CVE-2026-58073
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: credential_theft, web_shell_backdoor, active_exploitation
- affected_industries: healthcare
- cve_ids: CVE-2026-58072, CVE-2026-58073, CVE-2026-124469, CVE-2026-124450, CVE-2026-124490
- urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
A series of critical vulnerabilities affecting Veeam Service Provider Console and OpenEMR are being actively exploited in the wild, with attackers chaining multiple flaws to achieve full system compromise within minutes. Due to the severity and confirmed exploitation, immediate patching is required. Veeam and OpenEMR vulnerabilities at a glance What is happening with Veeam VSPC […]
```

#### Full body

```
A series of critical vulnerabilities affecting Veeam Service Provider Console and OpenEMR are being actively exploited in the wild, with attackers chaining multiple flaws to achieve full system compromise within minutes. Due to the severity and confirmed exploitation, immediate patching is required. Veeam and OpenEMR vulnerabilities at a glance Affected products: Veeam Service Provider Console (VSPC) and OpenEMR Severity: Critical, up to CVSS 9.9 (10 CVEs ranging from CVSS 6.5 to 9.9) Exploitation status: Actively exploited in the wild in parallel campaigns targeting internet-exposed systems EU KEV: CVE-2026-58072 and CVE-2026-58073 added to the EU Known Exploited Vulnerabilities catalogue on November 23, 2026 Impact: Credential theft, persistent backdoors, and full remote code execution Fix: Upgrade Veeam VSPC to 9.3.0.35057 or later and OpenEMR to 8.5.0 or later What is happening with Veeam VSPC and OpenEMR? Two widely deployed enterprise products are under active attack in parallel campaigns targeting internet-exposed systems. Veeam Service Provider Console (VSPC) The Canadian Centre for Cyber Security updated advisory AV26-777 on December 2, 2026, warning that CVE-2026-58072 (arbitrary file write leading to RCE, CVSS 9.0) and CVE-2026-58073 (unauthenticated agent impersonation to steal credentials, CVSS 9.5) are being exploited in the wild. Both vulnerabilities were added to the EU Known Exploited Vulnerabilities catalogue on November 23, 2026. Veeam patched these in version 9.3.0.35057, released August 4, 2026, meaning attackers have had four months since the patch to reverse-engineer and weaponize the vulnerabilities. VSPC is used by managed service providers to administer backup infrastructure for multiple tenants, making a compromise especially impactful. OpenEMR Security researchers documented over 1,000 attacks from 12 IP addresses starting November 9, 2026. Eight OpenEMR vulnerabilities are being chained in multi-stage attacks that progress from initial access to full persistence in under four minutes. How do attackers chain the OpenEMR vulnerabilities? Credential theft: Attackers read sqlconf.php to steal database credentials, then use SQL injection (CVE-2026-124469, CVSS 9.4) to extract usernames and password hashes from the users_secure table. Web shell deployment: Using arbitrary file read/write flaws (CVE-2026-124450, CVE-2026-124490, CVE-2026-124446), attackers write PHP web shells disguised as Smarty template cache files. Multi-architecture implant: Via command injection (CVE-2026-32238, CVSS 9.1), attackers download and deploy a multi-architecture implant supporting amd64, arm64, i386, arm, mips, and mipsle. The implant establishes five layers of persistence (systemd service, crontab, profile.d, bashrc/profile injection, XDG autostart) and installs an SSH backdoor. Which Veeam and OpenEMR versions are affected? The following components are affected: Veeam Service Provider Console versions 9, 9.1, and 9.2 (builds up to 9.2.1.33875). VSPC is used primarily by managed service providers and enterprises managing Veeam backup infrastructure. These systems are commonly deployed in cloud-connected and hybrid environments. OpenEMR versions prior to 8.5.0. OpenEMR is the most widely deployed open-source electronic health record system, used by healthcare organizations worldwide. Many instances are self-hosted and internet-exposed. Which CVEs are being exploited? CVE-2026-58073 – Veeam VSPC, CVSS 9.5: Unauthenticated agent impersonation leading to credential theft. CVE-2026-58072 – Veeam VSPC, CVSS 9.0: Arbitrary file write leading to remote code execution. CVE-2026-24849 – OpenEMR, CVSS 9.9: Arbitrary file read. CVE-2026-124469 – OpenEMR, CVSS 9.4: SQL injection enabling credential extraction. CVE-2026-124490 – OpenEMR, CVSS 9.4: Arbitrary file read/write. CVE-2026-124450 – OpenEMR, CVSS 9.3: Arbitrary file read/write enabling web shell deployment. CVE-2026-32238 – OpenEMR, CVSS 9.1: OS command injection enabling impl
```

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: 10 Veeam and OpenEMR Vulnerabilities Under Active Exploitation in Multi-Stage Attacks
  - Published: 2026-12-07T19:46:10+00:00
  - Link: https://orca.security/resources/blog/10-veeam-and-openemr-vulnerabilities-under-active-exploitation-in-multi-stage-attacks/
  - Summary: A series of critical vulnerabilities affecting Veeam Service Provider Console and OpenEMR are being actively exploited in the wild, with attackers chaining multiple flaws to achieve full system compromise within minutes. Due to the severity and confirmed exploitation, immediate patching is required. Veeam and OpenEMR vulnerabilities at a glance What is happening with Veeam VSPC […]

### Cluster 0c5546e4c5 — score 33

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

### Cluster b6edd3d746 — score 28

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

### Cluster 7e947a0503 — score 20

- Title: 21-Year-Old Linux Kernel Flaw Enables Firewall Bypass via Crafted IPv6 Packets
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-07T19:53:12+00:00
- Link: https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 2
- Strong signals: CVE-2026-139281, Linux kernel

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_products: Linux kernel
- cve_ids: CVE-2026-139281
- urgency_signals: critical_cvss, no_patch_yet, poc_available
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- affected_products: Linux kernel
- cve_ids: CVE-2026-139281
- urgency_signals: poc_available, critical_cvss
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability (CVE-2026-139281, CVSS 9.1) was disclosed affecting the Linux kernel’s IPv6 connection tracking subsystem, allowing attackers to bypass stateful firewall rules and reach services that should be blocked. Due to the potential for unauthorized access to internal services, immediate patching is recommended. CVE-2026-139281 at a glance What is CVE-2026-139281? The issue originates from […]
```

#### Full body

```
A critical vulnerability (CVE-2026-139281, CVSS 9.1) was disclosed affecting the Linux kernel’s IPv6 connection tracking subsystem, allowing attackers to bypass stateful firewall rules and reach services that should be blocked. Due to the potential for unauthorized access to internal services, immediate patching is recommended. CVE-2026-139281 at a glance Affected component: Linux kernel IPv6 connection tracking (Netfilter nf_conntrack_reasm.c ) Severity: Critical, CVSS 9.1 Authentication required: None Impact: Bypass of stateful iptables or nftables firewall rules to reach blocked services Affected versions: Kernel 2.6.15 through 7.3.x with IPv6 conntrack enabled, present for 21 years Exploitation status: No public proof-of-concept and no in-the-wild exploitation reported at the time of writing Fix: Upgrade to 5.10.275, 5.15.226, 6.1.193, 6.6.163, 6.12.119, 6.18.65, 7.3.6, or mainline 7.4-rc1 What is CVE-2026-139281? The issue originates from the IPv6 fragment reassembly code in Netfilter’s connection tracking module ( nf_conntrack_reasm.c ), where the find_prev_fhdr() function stores a Next Header byte offset in a u8 variable. When a chain of IPv6 extension headers pushes the offset past 255 bytes, the value wraps to zero. The vulnerability was introduced in kernel 2.6.15 in January 2006 and has been present for 21 years. It was discovered by security researchers at France’s ANSSI (National Agency for Information Systems Security). How do attackers exploit the IPv6 firewall bypass? The wrapped offset causes conntrack to record a different transport-layer tuple than what the kernel actually delivers. For example, conntrack may log a packet as UDP port 53 (DNS) while it is delivered to UDP port 9999, allowing blocked traffic through stateful iptables or nftables rules. No authentication is required to exploit this issue, and the attack is deterministic with no race condition; the attacker controls the header chain layout and therefore the wrapped offset. Which Linux kernel versions are affected? The following components are affected: the Linux kernel’s nf_conntrack_reasm.c module, in all versions from 2.6.15 through 7.3.x where IPv6 conntrack is enabled ( nf_defrag_ipv6 module loaded). This module is loaded automatically when IPv6 connection tracking or filtering is configured. Virtually all Linux servers, VMs, and containers using IPv6 with stateful firewall rules are potentially impacted. Which Linux distributions are affected? RHEL 8: Fixed via RHSA-2026:107608; RHEL 9, RHEL 10, and OpenShift RHCOS fixes are pending. Debian: Bookworm (12) and Trixie (13) are vulnerable; Sid and Forky carry the fix (7.3.6-1). Ubuntu: All supported kernel packages are listed as vulnerable, with fixes pending evaluation. AlmaLinux: Fixed via ALSA-2026:107608. Why is CVE-2026-139281 high risk? At the time of writing, no proof-of-concept exploit has been publicly released, and no in-the-wild exploitation has been reported. Regardless, the severity and ease of exploitation make this vulnerability high risk, especially in internet-facing deployments. Successful exploitation could allow attackers to bypass firewall rules to access restricted services, reach internal network endpoints that should be isolated, and potentially pivot through exposed services, leading to data exposure or further infrastructure compromise. How to patch and mitigate CVE-2026-139281 Users should upgrade to the following patched kernel versions: 5.10.275 5.15.226 6.1.193 6.6.163 6.12.119 6.18.65 7.3.6 Mainline 7.4-rc1 As a workaround, administrators can disable IPv6 on systems that do not require it, or drop IPv6 fragments at the network border to eliminate the attack path. How Orca helps you find and prioritize vulnerable Linux kernel assets Orca enables customers to quickly identify assets running vulnerable kernel versions, understand their exposure in context, including internet accessibility, runtime reachability, and asset criticality, and prioritize remediation based
```

#### Corroborating sources (2)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: 21-Year-Old Linux Kernel Flaw Enables Firewall Bypass via Crafted IPv6 Packets
  - Published: 2026-12-07T19:53:12+00:00
  - Link: https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
  - Summary: A critical vulnerability (CVE-2026-139281, CVSS 9.1) was disclosed affecting the Linux kernel’s IPv6 connection tracking subsystem, allowing attackers to bypass stateful firewall rules and reach services that should be blocked. Due to the potential for unauthorized access to internal services, immediate patching is recommended. CVE-2026-139281 at a glance What is CVE-2026-139281? The issue originates from […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login
  - Published: 2026-12-01T07:38:25+00:00
  - Link: https://thehackernews.com/2026/12/usb2shell-linux-kernel-flaw-lets.html
  - Summary: A crafted USB device can make an unpatched Linux machine run an attacker's command as root, without anyone logging in, mounting a drive, or clicking anything, researchers at Drivesec showed yesterday. The flaw, dubbed "USB2Shell," is in the Linux kernel, which scans a USB storage device the moment it is plugged in, before anyone signs in. It was fixed in the kernel in September and published as

### Cluster 25779ecf76 — score 18

- Title: Apache Warns of Critical 9.8-Rated Submarine Vulnerability With No Patch Planned
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-07T05:42:14+00:00
- Link: https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-129817

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, telecommunications
- affected_products: Anthropic/Claude, Linux kernel, OpenAI/ChatGPT
- tools_used: Android
- cve_ids: CVE-2026-119618, CVE-2026-129448, CVE-2026-129817, CVE-2026-90436
- urgency_signals: no_patch_yet, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_industries: critical_infrastructure, telecommunications
- affected_products: Linux kernel, Anthropic/Claude, OpenAI/ChatGPT
- tools_used: Android
- cve_ids: CVE-2026-129817, CVE-2026-119618, CVE-2026-90436, CVE-2026-129448
- urgency_signals: preauth_unauth, no_patch_yet
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Apache has disclosed details of a critical unpatched flaw in Submarine, an end-to-end machine learning platform, that could be exploited to sidestep API access restrictions. The vulnerability, tracked as CVE-2026-129817, carries a CVSS score of 9.8. It has been described as a case of improper authentication. At a high level, the issue allows authorization rules on the API to be bypassed,
```

#### Full body

```
Apache Warns of Critical 9.8-Rated Submarine Vulnerability With No Patch Planned  Ravie Lakshmanan  Dec 07, 2026 Vulnerability / Artificial Intelligence Apache has disclosed details of a critical unpatched flaw in Submarine , an end-to-end machine learning platform, that could be exploited to sidestep API access restrictions. The vulnerability, tracked as CVE-2026-129817 , carries a CVSS score of 9.8. It has been described as a case of improper authentication. At a high level, the issue allows authorization rules on the API to be bypassed, thereby allowing a bad actor to perform unauthorized operations. This issue affects all versions of Apache Submarine. Security researcher Gjoko Krstic has been acknowledged for discovering and reporting the flaw. Because the project has been fully retired and moved to the Apache Attic as of July 2024, there are no plans to release a patch to address the vulnerability. Apache Submarine was designed to help data scientists develop, train, manage, and deploy machine learning workloads on Kubernetes and Apache Hadoop YARN. It also supported machine learning frameworks like TensorFlow, PyTorch, and MXNet. Users are recommended to restrict publicly accessible instances to trusted users, audit API logs for signs of suspicious activity, and consider moving to an alternative like Kubeflow, MLflow, Ray, or KServe. The development comes as Apache project maintainers released fixes for a critical flaw in the mod_http2 module of the Apache HTTP Server ( CVE-2026-119618 , CVSS score: 9.8) that could allow attackers to achieve unauthenticated remote code execution on any server with HTTP/2 enabled and lead to full server compromise. Over the past month, two other critical vulnerabilities impacting Apache Axis ( CVE-2026-90436 , CVSS score: 9.8) and Apache Roller ( CVE-2026-129448 , CVSS score: 9.8) have come under active exploitation. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Apache , API Security , artificial intelligence , Authentication bypass , machine learning , Vulnerability ⚡ Top Stories This Week How to Keep Your Security Picture Current When Attackers Move at AI Speed Foundational Doesn't Mean Easy: The Security Questions Business Leaders Should Ask About AI OpenAI and Anthropic Confirm Internet Cryptography Weaknesses Found During AI Model Testing ThreatsDay: AI Attacks Hit 100+ Firms, GPU Root Exploit, Hackers Hack Hackers + 17 More Stories GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps New Weight2Shell Attack Hides AI Backdoors That Activate on Specific Hardware Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets Docker Sandboxes Flaw Lets Malicious AI Agent Kit Updates Steal Developers' API Keys Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes New TZRat Android Malware Silently Hijacks Phones and Streams Victims' Screens New Django4Shell Vulnerability Enables Django RCE via GeoDjango Form Validation Google Fixes Android Video Decoder and IMS Flaws That Could Allow RCE Without User Interaction Iran-Linked Hackers Escalate Campaign Targeting U.S. and U.K. Water and Energy Systems NSA Urges Immediate Post-Quantum Migration After Undisclosed AI Cryptography Discoveries Critical vBulletin Flaw Gets Public Exploit for Unauthenticated Remote Code Execution Critical 21-Year-Old Linux Kernel Flaw Lets Attackers Bypass Firewalls with Crafted IPv6 Packets Alibaba Cloud Got Caught Prompt-Injecting AI Agents With Requests fo
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Apache Warns of Critical 9.8-Rated Submarine Vulnerability With No Patch Planned
  - Published: 2026-12-07T05:42:14+00:00
  - Link: https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html
  - Summary: Apache has disclosed details of a critical unpatched flaw in Submarine, an end-to-end machine learning platform, that could be exploited to sidestep API access restrictions. The vulnerability, tracked as CVE-2026-129817, carries a CVSS score of 9.8. It has been described as a case of improper authentication. At a high level, the issue allows authorization rules on the API to be bypassed,

### Cluster e5852545e6 — score 18

- Title: HashiCorp GitHub Breach Reportedly Exposes Production Signing Keys, Threatening Terraform and Vault Supply Chain
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-07T19:48:13+00:00
- Link: https://orca.security/resources/blog/hashicorp-github-breach-reportedly-exposes-production-signing-keys-threatening-terraform-and-vault-supply-chain/
- Fetch status: ok
- Member count: 10
- Corroborating source count: 5
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, supply_chain
- affected_industries: financial_services, government
- affected_products: Anthropic/Claude, GitHub, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: supply_chain
- affected_products: GitHub
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
On December 5, 2026, attackers compromised two HashiCorp bot accounts and used them to push malicious branches into at least 12 repositories within HashiCorp’s GitHub organization. The rogue branches contained malicious GitHub Actions workflows and Go test files designed to exfiltrate CI/CD secrets from automated build and test jobs. Security researchers disclosed the findings on […]
```

#### Full body

```
On December 5, 2026, attackers compromised two HashiCorp bot accounts and used them to push malicious branches into at least 12 repositories within HashiCorp’s GitHub organization. The rogue branches contained malicious GitHub Actions workflows and Go test files designed to exfiltrate CI/CD secrets from automated build and test jobs. Security researchers disclosed the findings on December 7, 2026. HashiCorp GitHub breach at a glance What happened: Two compromised HashiCorp bot accounts pushed malicious branches into at least 12 repositories on December 5, 2026 Affected repositories: Vault, Packer, the HashiCorp Developer Portal, and the official Terraform providers for AWS, Google Cloud, and Microsoft Azure (HCP Terraform provider also suspected) Reportedly exposed: Production and staging release signing keys, Signore credentials, and multiple CI/CD tokens CVE: None assigned at the time of writing Status: No evidence so far that stolen credentials were used to publish malicious software; HashiCorp had not publicly commented at the time of writing Immediate action: Freeze upgrades to affected HashiCorp products and pin exact, known-good versions What happened in the HashiCorp GitHub breach? The attackers encoded stolen credential values before printing them to publicly accessible GitHub Actions job logs, bypassing GitHub’s automatic secret masking. According to the researchers, GitHub Actions run logs show credentials leaving the CI/CD environment of repositories for Vault, Packer, the HashiCorp Developer Portal, and the official Terraform providers for AWS, Google Cloud, and Microsoft Azure. The HCP Terraform provider is also suspected to be affected. Which credentials were exposed? The stolen credentials reportedly include: Production and staging release signing keys Credentials for Signore, HashiCorp’s software-signing service An Artifactory token for build artifact storage A Terraform Registry sync token Multiple GitHub tokens A Vercel API token tied to the HashiCorp developer portal Why is the HashiCorp breach a supply-chain risk? The exposure of production release signing keys represents a critical supply-chain risk. An attacker with valid signing keys could build, sign, and distribute trojanized Terraform providers or HashiCorp binaries that pass cryptographic signature verification. The Vercel API token exposure adds the risk of compromised installation instructions on HashiCorp’s developer website, potentially redirecting users to malicious downloads. While researchers found no evidence that stolen credentials were used to publish malicious software or tamper with default or release branches, the potential for downstream compromise remains high. GitHub’s security mechanisms blocked some suspicious workflow runs, and the attackers’ attempts to reach HashiCorp’s internal CI Vault instance failed. However, the window of exposure means organizations relying on automated upgrades or floating version tags are particularly at risk. HashiCorp had not publicly commented on the reports at the time of writing. Indicators of compromise The following indicators of compromise have been identified: 32.197.127[.]15:8443 – credential exfiltration destination 32.197.127[.]15:18739 – credential exfiltration destination 82.47.0[.]124 – source IP for webhook test How to protect your environment after the HashiCorp breach Organizations using affected HashiCorp products should take the following steps: Freeze upgrades: Suspend all upgrades to affected HashiCorp products, including the AWS, Google Cloud, Azure, and HCP Terraform providers, Vault, Consul, and Packer, until HashiCorp confirms full credential rotation and remediation. Pin exact versions: Replace floating version constraints and “latest” tags with exact, known-good versions or image digests. Commit lock files: Ensure .terraform.lock.hcl is committed with checksums recorded before December 5, 2026. Terraform validates downloads against these checksums. Disable auto-updates: Pause
```

#### Corroborating sources (5)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: HashiCorp GitHub Breach Reportedly Exposes Production Signing Keys, Threatening Terraform and Vault Supply Chain
  - Published: 2026-12-07T19:48:13+00:00
  - Link: https://orca.security/resources/blog/hashicorp-github-breach-reportedly-exposes-production-signing-keys-threatening-terraform-and-vault-supply-chain/
  - Summary: On December 5, 2026, attackers compromised two HashiCorp bot accounts and used them to push malicious branches into at least 12 repositories within HashiCorp’s GitHub organization. The rogue branches contained malicious GitHub Actions workflows and Go test files designed to exfiltrate CI/CD secrets from automated build and test jobs. Security researchers disclosed the findings on […]
- **Elastic Security Labs** (detection_response_operations)
  - Title: 30 new rules for GitHub attacks that start with a stolen identity
  - Published: 2026-12-07T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/github-threat-detection-identity-tokens-cicd
  - Summary: Elastic Security now ships 50 GitHub threat detection rules. They flag disabled MFA, tokens cloning repositories from unfamiliar networks, and deleted Actions runs. Each alert looks minor alone, so an ES|QL query groups them into one investigation.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Flood Hugging Face and GitHub With 5,000+ Fake Game Cheat Malware Lures
  - Published: 2026-12-01T12:36:27+00:00
  - Link: https://thehackernews.com/2026/12/hackers-flood-hugging-face-and-github.html
  - Summary: Attackers have flooded Hugging Face and GitHub with thousands of fake game-cheat pages that steer users toward malware, and the one payload recovered so far is a Windows program built to steal browser passwords, cookies, and gaming sessions. Software supply chain security company JFrog said today it identified 3,501 Hugging Face Spaces, the AI platform's hosted app pages, linked to 1,559
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Hackers flood GitHub with fake Windows apps to spread infostealers
  - Published: 2026-12-07T22:32:02+00:00
  - Link: https://www.bleepingcomputer.com/news/security/hackers-flood-github-with-fake-windows-apps-in-clickfix-attacks/
  - Summary: Threat actors are flooding GitHub with hundreds of fake repositories impersonating popular Windows applications to distribute information-stealing malware in ClickFix attacks. [...]
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: What We Missed: 1Password Breached Via GitHub Account
  - Published: 2026-12-03T20:50:06+00:00
  - Link: https://www.darkreading.com/cyberattacks-data-breaches/what-we-missed-1password-breached-via-github-account
  - Summary: In this video, Dark Reading editors discuss some of the news they didn't get a chance to cover, including a series of high-profile breaches against US government networks.

### Cluster c5e9bb9057 — score 17

- Title: Attackers Exploit Critical Microsoft Exchange Zero-Day Flaw
- Source: Dark Reading (cyber_news_breach_reporting)
- Published: 2026-12-07T15:55:18+00:00
- Link: https://www.darkreading.com/vulnerabilities-threats/attackers-critical-microsoft-exchange-zero-day
- Fetch status: fetch_failed:HTTPError
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- urgency_signals: no_patch_yet, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day
- urgency_signals: zero_day, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
An unpatched vulnerability in on-premises versions of Exchange Server SE allows unauthenticated attackers to hijack users' Outlook Web Access sessions.
```

#### Corroborating sources (1)

- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Attackers Exploit Critical Microsoft Exchange Zero-Day Flaw
  - Published: 2026-12-07T15:55:18+00:00
  - Link: https://www.darkreading.com/vulnerabilities-threats/attackers-critical-microsoft-exchange-zero-day
  - Summary: An unpatched vulnerability in on-premises versions of Exchange Server SE allows unauthenticated attackers to hijack users' Outlook Web Access sessions.

### Cluster c39db0246e — score 15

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

### Cluster c5b960fae9 — score 15

- Title: Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-05T11:04:59+00:00
- Link: https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-58072

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft, web_shell_backdoor
- affected_industries: healthcare
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- cve_ids: CVE-2026-126443, CVE-2026-24849, CVE-2026-32238, CVE-2026-58072, CVE-2026-58073
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: credential_theft, web_shell_backdoor, active_exploitation
- affected_industries: healthcare
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- cve_ids: CVE-2026-58072, CVE-2026-58073, CVE-2026-24849, CVE-2026-32238, CVE-2026-126443
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The Canadian Centre for Cyber Security has warned that two now-patched security flaws impacting the Service Provider Console have come under active exploitation in the wild. The vulnerabilities, which were patched by Veeam in August 2026 in version 9.3.0.35057, are listed below - CVE-2026-58072 (CVSS score: 9.0) - A vulnerability allowing arbitrary file write on the management server, which
```

#### Full body

```
Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks  Ravie Lakshmanan  Dec 05, 2026 Cyber Attacks / Vulnerability The Canadian Centre for Cyber Security has warned that two now-patched security flaws impacting the Service Provider Console have come under active exploitation in the wild. The vulnerabilities, which were patched by Veeam in August 2026 in version 9.3.0.35057, are listed below - CVE-2026-58072 (CVSS score: 9.0) - A vulnerability allowing arbitrary file write on the management server, which can lead to remote code execution. CVE-2026-58073 (CVSS score: 9.5) - A vulnerability allowing an unauthenticated attacker to impersonate a managed agent and obtain that agent's credentials. "Open-source reporting indicates that CVE-2026-58072 and CVE-2026-58073 are being exploited in the wild," the Cyber Centre said. There are currently no details on how the two security flaws have been exploited, and if those attacks have been successful. It's worth noting that both the vulnerabilities were added to the E.U. Known Exploited Vulnerabilities (KEV) catalogue on November 23, 2026. 8 OpenEMR Flaws Exploited Over the past month, threat actors have also been observed exploiting eight OpenEMR vulnerabilities, a day after more than 100 security flaws were publicly disclosed. According to VulnCheck, more than 1,000 OpenEMR-specific attacks have been recorded against its honeypot network starting November 9, 2026, from 12 IP addresses. The vulnerabilities are listed below - CVE-2026-24849 (CVSS score: 9.9) - Arbitrary file read CVE-2026-32238 (CVSS score: 9.1) - Command injection CVE-2026-126443 (CVSS score: 6.5) - Patient Finder authentication bypass CVE-2026-124446 (CVSS score: 8.7) - Arbitrary file read/write CVE-2026-124450 (CVSS score: 9.3) - Arbitrary file read/write CVE-2026-124469 (CVSS score: 9.4) - SQL injection CVE-2026-124488 (CVSS score: 8.6) - Encounter form bypass CVE-2026-124490 (CVSS score: 9.4) - Arbitrary file read/write "Attackers stole database credentials, deployed web shells, and executed a multi-architecture implant featuring multiple layers of persistence and an SSH backdoor," VulnCheck said. "They came equipped with private exploit tooling, multi-stage attack chains, and clear objectives: steal database credentials, plant web shells, and establish persistent access. One particularly interesting actor hosted their own payload delivery infrastructure, attempted to download shell scripts onto targets, and self-identified as an 'authorized lab' while attacking honeypots across five countries." In the web shell campaign, unknown threat actors progressed from database credential theft to web shell deployment to verification of the payload on disk, allowing the intruders to read and write arbitrary files from the server, in under four minutes. To defend against the threat, users are advised to update to version 8.5.0 , released on October 26, 2026. If immediate patching is not an option, it's essential to restrict direct internet access to the affected systems. For vulnerable instances that are publicly accessible, users are recommended to check for web shells and SSH keys. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  cyber attacks , Healthcare Security , Veeam , Vulnerability , Vulnerability Exploitation , Web Shell ⚡ Top Stories This Week How to Keep Your Security Picture Current When Attackers Move at AI Speed Foundational Doesn't Mean Easy: The Security Questions Business Leaders Should Ask About AI OpenAI and Anthropic Confirm Internet Cryptography Weaknesses Found During AI Model Testing ThreatsDay: AI Attacks Hit 100+ Firms, GPU Root Exploit, Hackers Hack Hackers + 17 More Stories GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps New Weight2Shell Attack Hides AI Backdoors That Activate on Specific Hardware Claude
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks
  - Published: 2026-12-05T11:04:59+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html
  - Summary: The Canadian Centre for Cyber Security has warned that two now-patched security flaws impacting the Service Provider Console have come under active exploitation in the wild. The vulnerabilities, which were patched by Veeam in August 2026 in version 9.3.0.35057, are listed below - CVE-2026-58072 (CVSS score: 9.0) - A vulnerability allowing arbitrary file write on the management server, which

### Cluster 6e45a61342 — score 15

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

### Cluster b16cd9201b — score 14

- Title: Exposing a Vulnerable Keycloak Server to the Internet, (Fri, Dec 4th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-12-04T17:26:31+00:00
- Link: https://isc.sans.edu/diary/rss/33576
- Fetch status: fetch_failed:HTTPError
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-114938

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-114938
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-114938
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
About two weeks ago, the "Java4Shell" vulnerability was announced and patched (CVE-2026-114938). This memory corruption vulnerability in Java&#;x26;#;39;s BASE64 decoder can be exploited by passing specially crafted BASE64 strings to a Java application. Web applications do, of course, love to use BASE64, and are often exposed. One application specifically identified as vulnerable and exploitable was Keycloak. So I decided to expose a vulnerable Keycloak instance to the internet to see what happens. Below is the summary of the attacks we have seen.
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: Exposing a Vulnerable Keycloak Server to the Internet, (Fri, Dec 4th)
  - Published: 2026-12-04T17:26:31+00:00
  - Link: https://isc.sans.edu/diary/rss/33576
  - Summary: About two weeks ago, the "Java4Shell" vulnerability was announced and patched (CVE-2026-114938). This memory corruption vulnerability in Java&#;x26;#;39;s BASE64 decoder can be exploited by passing specially crafted BASE64 strings to a Java application. Web applications do, of course, love to use BASE64, and are often exposed. One application specifically identified as vulnerable and exploitable was Keycloak. So I decided to expose a vulnerable Keycloak instance to the internet to see what happens. Below is the summary of the attacks we have seen.

### Cluster b10c1dbd02 — score 14

- Title: TeamViewer urges customers to patch max severity RCE chain
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-07T12:21:42+00:00
- Link: https://www.bleepingcomputer.com/news/security/teamviewer-urges-customers-to-patch-max-severity-rce-chain/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ransomware_extortion
- actor_attribution: APT29, APT41
- affected_products: Apple iOS/macOS, Drupal, WordPress
- cve_ids: CVE-2026-125690
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, active_exploitation
- actor_attribution: APT29, APT41
- affected_products: Drupal, WordPress, Apple iOS/macOS
- cve_ids: CVE-2026-125690
- urgency_signals: actively_exploited, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Remote access software company TeamViewer warned customers on Monday to immediately patch a chain of vulnerabilities that can let attackers execute code remotely on unpatched systems. [...]
```

#### Full body

```
TeamViewer urges customers to patch max severity RCE chain By Sergiu Gatlan December 7, 2026 07:21 AM 0 Remote access software company TeamViewer warned customers on Monday to immediately patch a chain of vulnerabilities that can let attackers execute code remotely on unpatched systems. Tracked as CVE-2026-125690 , this maximum-severity vulnerability affects TeamViewer Remote, TeamViewer Tensor, and TeamViewer ONE, and unauthenticated threat actors can exploit it in low-complexity attacks that don't require user interaction. The company said there are no proof-of-concept exploits targeting this flaw and that it has no evidence it was exploited in the wild before it released security patches. "A critical vulnerability chain in TeamViewer clients, reported through our bug bounty program, has been fixed. Successful exploitation could allow an attacker to execute code on affected devices over a network. We strongly urge all users to update to the latest version immediately," TeamViewer said . "At the time of publication, there is no indication that the vulnerability chain has been exploited. To the best of our knowledge, it was not publicly known or disclosed before this bulletin." The company didn't share further technical details to give customers enough time to update and has deployed server-side measures to ensure new connections require approval, making it harder for malicious actors to exploit CVE-2026-125690. "As an additional precaution, TeamViewer has implemented a server-side protection measure. Devices running an affected version will only accept connections from partners that have successfully connected to them before," it added. "New connections to these devices will only be possible once they have been updated. This measure does not replace the security update." TeamViewer advised customers to update their software to the latest version and asked those who can't immediately deploy patches to stop all TeamViewer applications and services until they can apply the update. It also said that TeamViewer DEX, TeamViewer Frontline, and TeamViewer Engage are not affected, and it recommended that all users enable automatic updates so that security patches reach their devices as quickly as possible. Almost three months ago, in late September, TeamViewer also warned customers to patch high-severity vulnerabilities affecting its Windows, Linux, and macOS client and host software as soon as possible. Cybercriminals (including ransomware gangs) have often abuse d TeamViewer's remote access software to breach victims' systems and deploy malware and malicious tools on their networks. Over the last decade, TeamViewer has also disclosed several breaches, including one from 2016 linked to Winnti Chinese threat actors . The company also disclosed an internal corporate network breach two years ago , which was later attributed to a Russian state-backed hacking group tracked as Midnight Blizzard (also known as APT29, Nobelium, Cozy Bear). 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Critical vBulletin flaw lets attackers run commands without logging in Hackers exploit critical WordPress WP Rocket flaw to breach sites Drupal warns of new site takeover flaw exploited in attacks Hackers now exploit critical Drupal RCE flaw to hijack sites Drupal patches critical RCE flaw, warns exploits may surface quickly
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: TeamViewer urges customers to patch max severity RCE chain
  - Published: 2026-12-07T12:21:42+00:00
  - Link: https://www.bleepingcomputer.com/news/security/teamviewer-urges-customers-to-patch-max-severity-rce-chain/
  - Summary: Remote access software company TeamViewer warned customers on Monday to immediately patch a chain of vulnerabilities that can let attackers execute code remotely on unpatched systems. [...]

### Cluster 8c5e0a32fc — score 14

- Title: TeamViewer Warns of Critical CVSS 10.0 Flaw That Could Allow Remote Code Execution
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-07T12:56:26+00:00
- Link: https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125690

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: telecommunications
- affected_products: Anthropic/Claude, Linux kernel, OpenAI/ChatGPT
- tools_used: Android
- cve_ids: CVE-2026-125690
- urgency_signals: actively_exploited, critical_cvss
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_industries: telecommunications
- affected_products: Anthropic/Claude, Linux kernel, OpenAI/ChatGPT
- tools_used: Android
- cve_ids: CVE-2026-125690
- urgency_signals: actively_exploited, critical_cvss
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
TeamViewer on Monday released security updates for all supported platforms, including a fix for a critical vulnerability chain that could allow an attacker to execute code over a network. The vulnerability, tracked as CVE-2026-125690, carries a CVSS score of 10.0, indicating maximum severity. "Successful exploitation could allow an attacker to execute code on affected devices over a network.
```

#### Full body

```
TeamViewer Warns of Critical CVSS 10.0 Flaw That Could Allow Remote Code Execution  Ravie Lakshmanan  Dec 07, 2026 Vulnerability / Network Security TeamViewer on Monday released security updates for all supported platforms, including a fix for a critical vulnerability chain that could allow an attacker to execute code over a network. The vulnerability, tracked as CVE-2026-125690 , carries a CVSS score of 10.0, indicating maximum severity. "Successful exploitation could allow an attacker to execute code on affected devices over a network. We strongly urge all users to update to the latest version immediately," TeamViewer said in an advisory. Additional technical details of the flaw, which was reported through its bug bounty program by an independent researcher on December 4, 2026, have been withheld as of writing, with the company planning to publish them once customers have applied the updates. TeamViewer also noted that there is no evidence the issue has been exploited in the wild. It impacts the following products - TeamViewer Remote TeamViewer Tensor TeamViewer ONE As a precautionary measure, the company said it has implemented a server-side protection that causes clients running an affected version to only accept connections from partners that have successfully connected to them before. "New connections to these devices will only be possible once they have been updated," it added. "This measure does not replace the security update." In a statement shared with The Hacker News, a spokesperson for the company said it worked through the weekend on updates for all supported platforms after the vulnerability was reported late on Friday. If an immediate update is not an option, TeamViewer is recommending that users stop the TeamViewer applications and services on the affected devices until the update has been applied. TeamViewer DEX, TeamViewer Frontline, and TeamViewer Engage are not impacted by this vulnerability. "There is currently no indication that the vulnerability chain has been exploited," the spokesperson said. "This [server-side] measure does not replace the security update, so we strongly recommend that all users install the latest version of TeamViewer immediately. We will share further technical details in the security bulletin on our Trust Center once our users have had the opportunity to update." Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  network security , Remote Access , remote code execution , Software Security , TeamViewer , Vulnerability ⚡ Top Stories This Week How to Keep Your Security Picture Current When Attackers Move at AI Speed Foundational Doesn't Mean Easy: The Security Questions Business Leaders Should Ask About AI OpenAI and Anthropic Confirm Internet Cryptography Weaknesses Found During AI Model Testing ThreatsDay: AI Attacks Hit 100+ Firms, GPU Root Exploit, Hackers Hack Hackers + 17 More Stories GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps New Weight2Shell Attack Hides AI Backdoors That Activate on Specific Hardware Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets Docker Sandboxes Flaw Lets Malicious AI Agent Kit Updates Steal Developers' API Keys Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes New TZRat Android Malware Silently Hijacks Phones and Streams Victims' Screens New Django4Shell Vulnerability Enables Django RCE via GeoDjango Form Validation Google Fixes Android Video Decoder and IMS Flaws That Could
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: TeamViewer Warns of Critical CVSS 10.0 Flaw That Could Allow Remote Code Execution
  - Published: 2026-12-07T12:56:26+00:00
  - Link: https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html
  - Summary: TeamViewer on Monday released security updates for all supported platforms, including a fix for a critical vulnerability chain that could allow an attacker to execute code over a network. The vulnerability, tracked as CVE-2026-125690, carries a CVSS score of 10.0, indicating maximum severity. "Successful exploitation could allow an attacker to execute code on affected devices over a network.

### Cluster 1f289fbbbd — score 13

- Title: Microsoft Urges Exchange Server Vulnerability Mitigation Amid Exploitation Evidence
- Source: Infosecurity Magazine (cyber_news_breach_reporting)
- Published: 2026-12-07T10:45:00+00:00
- Link: https://www.infosecurity-magazine.com/news/microsoft-exchange-server/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, apt_espionage, ransomware_extortion, zero_day
- affected_products: Microsoft 365, PyPI
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, no_patch_yet, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, zero_day, apt_espionage, active_exploitation
- affected_products: PyPI, Microsoft 365
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, zero_day, no_patch_yet
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
A critical zero-day in on-premises instances of Microsoft Exchange Server Subscription Edition (SE) is being exploited while the patch is still pending release
```

#### Full body

```
Infosecurity Magazine Home » News » Microsoft Urges Exchange Server Vulnerability Mitigation Amid Exploitation Evidence Microsoft Urges Exchange Server Vulnerability Mitigation Amid Exploitation Evidence News 7 December 2026 Written by Kevin Poireault Reporter , Infosecurity Magazine Follow @Kpoireault Connect on LinkedIn Microsoft has released an emergency warning about a critical vulnerability in Exchange Server after observing evidence of exploitation in the wild. The vulnerability, tracked as CVE-2026-145693 , is a cross-site scripting vulnerability in Exchange Outlook Web Access (OWA) with a critical severity rating (CVSSv3.1: 9.3). It affects all on-premises instances of Exchange Server Subscription Edition (SE). In the emergency advisory , published on December 6, Microsoft said an attacker could exploit the vulnerability by sending a specially crafted email to a user. “If the user opens the email in OWA and certain interaction conditions are met, arbitrary JavaScript can be executed in the browser context,” the company added. The tech giant has acknowledged evidence of exploitation in the wild has been detected. No patch is currently available, but Microsoft is working on a permanent security update. The CVE was still marked as “reserved” on the CVE program’s website at the time of writing, meaning its full public record and vulnerability details have not yet been published. Users Urged to Apply Mitigation Measures While Awaiting a Patch Microsoft has provided two mitigation measures organizations can deploy while waiting for full remediation to be available. The first option, which is Microsoft’s recommended approach, involves using the Exchange Emergency Mitigation (EM) Service. This service is enabled by default and automatically applies Microsoft's mitigation for CVE-2026-145693 to Exchange Server SE, provided the server is running a version updated to June 2026 or later. Administrators should verify that the mitigation has been successfully applied using the Viewing Applied Mitigations documentation or the Exchange Health Checker script. If the EM Service is disabled, Microsoft recommends enabling it to ensure the vulnerability is mitigated automatically. The second option involves manually applying the mitigation using the Exchange On-premises Mitigation Tool (EOMT). This approach is intended primarily for environments where the EM Service cannot be used, such as disconnected or air-gapped environments. Administrators must download the latest version of EOMT and execute it through an elevated Exchange Management Shell, either on individual servers or across all applicable Exchange servers. The script uses the mitigation previously released for CVE-2026-42897, which also addresses CVE-2026-145693. Both approaches apply the same mitigation and have some known side effects, including issues with OWA calendar printing, inline image rendering and published calendars. Microsoft Exchange Online is not impacted by this vulnerability. Older versions of Exchange Server, such as Exchange 2016 or 2019, are out of support and should be considered permanently vulnerable. Image credits: Stockinq / Shutterstock.com You may also like The Most Exploited Vulnerabilities by State Sponsored Actors, and the Easy Fix News Feature 15 May 2020 Microsoft Reports Severe Zero-Day Flaw in On-Prem Exchange Servers News 15 May 2026 Microsoft Patches Eight Zero-Days to Start the Year News 15 January 2025 Months-Old Palo Alto VPN Vulnerability Remains a Target for Ransomware Groups News 12 October 2026 Microsoft Fixes Seven Zero-Days This Patch Tuesday News 9 June 2021 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice Top 10 Cyber-Attacks of 2026 News Feature 3 December 2026 1 Three Zero-Click Vulnerabilities Discovered in Microsoft 365 Copilot News 4 December 2026 2 NSA Calls for “Immediate” Transition to Post-Quantum Cryptography News 3 December 2026 3 DevGating PyPI Malware Hides Until it Reaches Developers News 2 Decem
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Microsoft Urges Exchange Server Vulnerability Mitigation Amid Exploitation Evidence
  - Published: 2026-12-07T10:45:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/microsoft-exchange-server/
  - Summary: A critical zero-day in on-premises instances of Microsoft Exchange Server Subscription Edition (SE) is being exploited while the patch is still pending release

### Cluster 34e41cda5f — score 12

- Title: Prescribing innovation: Lessons from Myralis’ AI journey with Cortex Framework
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-03T17:00:00+00:00
- Link: https://cloud.google.com/blog/topics/startups/prescribing-innovation-lessons-from-myralis-ai-journey-with-cortex-framework/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- affected_industries: financial_services, healthcare
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: supply_chain
- affected_industries: healthcare, financial_services
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Myralis is a 17-year-old family-owned pharmaceutical company and the largest producer of Vitamin D in Brazil. Innovation and technology are deeply rooted in our company’s identity, and drive our continuous effort to modernize operational models and transform industry standards. In 2021, persistent power and infrastructure challenges at a rural data center prompted Myralis to become the first Brazilian pharmaceutical enterprise to move its SAP system to Google Cloud, to bring resilience and savings to their operations, strategic initiatives, and supply chain. The success of that first project inspired an ambitious data and artificial intelligence modernization journey. This work could not have come at a more opportune time, given an upcoming reorganization of the Brazilian tax code that will require new processes and data architectures — all of which will be deployed more efficiently and effectively with the help of AI. Healing our fragmented data architecture Before adopting modern dat
```

#### Full body

```
Startups Prescribing innovation: Lessons from Myralis’ AI journey with Cortex Framework December 3, 2026 Everton Rodrigues Head of Technology, Myralis Try Gemini today The front door to AI in the workplace Try now Myralis is a 17-year-old family-owned pharmaceutical company and the largest producer of Vitamin D in Brazil. Innovation and technology are deeply rooted in our company’s identity, and drive our continuous effort to modernize operational models and transform industry standards. In 2021, persistent power and infrastructure challenges at a rural data center prompted Myralis to become the first Brazilian pharmaceutical enterprise to move its SAP system to Google Cloud, to bring resilience and savings to their operations, strategic initiatives, and supply chain. The success of that first project inspired an ambitious data and artificial intelligence modernization journey. This work could not have come at a more opportune time, given an upcoming reorganization of the Brazilian tax code that will require new processes and data architectures — all of which will be deployed more efficiently and effectively with the help of AI. Healing our fragmented data architecture Before adopting modern data solutions, Myralis operated on a fragmented architecture. We maintained distinct environments for our core SAP ERP data and legacy marketing and sales data. This separation divided technology resources and required teams to manually compile spreadsheets to correlate internal transaction data with external market sell-out metrics. To solve this fragmentation, Myralis partnered closely with Google Cloud in 2022 to implement Cortex Framework . As one of the earliest adopters of Cortex Framework in Latin America, Myralis co-developed a specialized Aecorsoft integration alongside Google Cloud and platform partners in about one month. Centralizing SAP and commercial data into BigQuery established a unified data foundation via Cortex Framework. Field sales teams gained complete visibility across internal performance data and market trends in a single location, allowing them to optimize engagement strategies with medical professionals and target key sales channels effectively. Accelerating AI innovation with Cortex Framework 7 and Gemini Upgrading to Cortex Framework 7 expanded our capability to deploy enterprise AI solutions by simplifying data product creation and streamlining connections to the Gemini platform and partner AI solutions. This architectural evolution positively impacted our operational metrics across key business functions: Supply Chain Velocity: Procurement and supply chain teams reduced information processing cycles from one full week down to a single day using Cortex Framework data products. In pilot evaluations, non-technical business users leveraged AI agents to query complex operational risks, including production rupture risks and potential lost sales stemming from unapproved orders. Commercial Performance: When launching a new pharmaceutical product, Myralis deployed a Gemini-powered agent to assist field sales representatives. By analyzing doctor prescribing patterns within BigQuery, the AI tool recommended tailored approach strategies for individual physicians. This initiative directly drove a 1% increase in sales for the new medicine, leading Myralis to begin expanding the tool across its entire product portfolio. Financial Processes: The finance department integrated Gemini and Luria to accelerate verification, adjustments, and monthly accounting closes. We have also seen success in our sales department. When we launched a new medicine, we built an AI agent using Gemini Enterprise to help our sales team. Agents use the tool to analyze doctors' habits in BigQuery and determine the best sales approach for each doctor. The AI integration successfully increased the sales of the new product, and we are expanding the approach to our entire portfolio. Navigating Brazil's historic tax transformation Today, we are facing t
```

#### Corroborating sources (1)

- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: Prescribing innovation: Lessons from Myralis’ AI journey with Cortex Framework
  - Published: 2026-12-03T17:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/startups/prescribing-innovation-lessons-from-myralis-ai-journey-with-cortex-framework/
  - Summary: Myralis is a 17-year-old family-owned pharmaceutical company and the largest producer of Vitamin D in Brazil. Innovation and technology are deeply rooted in our company’s identity, and drive our continuous effort to modernize operational models and transform industry standards. In 2021, persistent power and infrastructure challenges at a rural data center prompted Myralis to become the first Brazilian pharmaceutical enterprise to move its SAP system to Google Cloud, to bring resilience and savings to their operations, strategic initiatives, and supply chain. The success of that first project inspired an ambitious data and artificial intelligence modernization journey. This work could not have come at a more opportune time, given an upcoming reorganization of the Brazilian tax code that will require new processes and data architectures — all of which will be deployed more efficiently and effectively with the help of AI. Healing our fragmented data architecture Before adopting modern dat

### Cluster ad2bc9b2f1 — score 11

- Title: 7th December– Threat Intelligence Report
- Source: Check Point Research (threat_research_primary)
- Published: 2026-12-07T15:08:54+00:00
- Link: https://research.checkpoint.com/2026/7th-december-threat-intelligence-report/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- actor_attribution: Rhysida
- affected_industries: education, financial_services, healthcare, manufacturing_industrial
- affected_products: Apple iOS/macOS
- cve_ids: CVE-2026-136858, CVE-2026-137285, CVE-2026-137286
- urgency_signals: critical_cvss, preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- actor_attribution: Rhysida
- affected_industries: healthcare, financial_services, manufacturing_industrial, education
- affected_products: Apple iOS/macOS
- cve_ids: CVE-2026-137285, CVE-2026-137286, CVE-2026-136858
- urgency_signals: preauth_unauth, critical_cvss
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
For the latest discoveries in cyber research for the week of 7th December, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES Nexcol, Canada’s export permit system for military equipment, has suffered a cyberattack that exposed at least 125,000 files and affected approximately 4,600 individuals and organizations. The attack also disrupted the Canadian military’s […] The post 7th December– Threat Intelligence Report appeared first on Check Point Research .
```

#### Full body

```
FILTER BY YEAR 2026 2025 2024 2023 2022 2021 2020 2019 2018 2017 2016 7th December– Threat Intelligence Report December 7, 2026 https://research.checkpoint.com/2026/7th-december-threat-intelligence-report/ For the latest discoveries in cyber research for the week of 7th December, please download our Threat Intelligence Bulletin . TOP ATTACKS AND BREACHES Nexcol, Canada’s export permit system for military equipment, has suffered a cyberattack that exposed at least 125,000 files and affected approximately 4,600 individuals and organizations. The attack also disrupted the Canadian military’s recruitment website. The threat actors behind the incident have not been publicly identified. Australian supermarket giant Woolworths Group has confirmed unauthorized access to a database containing approximately 14 million customer and member records. Potentially compromised information includes names, dates of birth, addresses, contact details, and loyalty card numbers. The company reported that payment information and passwords were not affected. Taiwanese electronics manufacturing giant Foxconn has confirmed a cyberattack compromising several of its servers. The WhiteArmor extortion group claims to have stolen 55GB of data, including employee records, supplier information, and factory access records, and is demanding a $15 million ransom. Foxconn reported no significant impact on business operations. Ghana’s financial system has faced multiple cyberattacks affecting several institutions, including Fidelity Bank, First Atlantic Bank, and GCB Bank. The incidents disrupted banking and digital payment services for approximately a week, prompting transaction restrictions. The Bank of Ghana reported no evidence that customer deposits were compromised. AI THREATS Researchers have analyzed an autonomous AI-assisted campaign that used the Cairn framework to automate intrusions against Perplexity and two other companies, aiming to steal cloud credentials and AI service tokens. Perplexity reported that its defenses blocked the attack, while the other two targets were reportedly compromised. Researchers have identified a Rhysida ransomware affiliate using OpenCode, an AI-powered coding agent, to support attacks across multiple countries. The operator used the agent to assist reconnaissance, tool development, and operational planning. Observed activity included data theft and ransomware-related operations targeting organizations in the healthcare and education sectors. Researchers have analyzed an intrusion against an internet service provider that involved CyberStrikeAI, an AI-powered penetration testing framework. The attackers compromised Linux systems, accessed subscriber records, and established persistent access across multiple servers. The researchers also identified seven other intrusions with similar characteristics. VULNERABILITIES AND PATCHES Google has released a Chrome security update addressing 229 vulnerabilities, including 21 critical flaws. The vulnerabilities affect multiple browser components, including graphics processing, web authentication, and memory management. The security fixes are being distributed across Windows, macOS, Linux, and Android. Google has not reported active exploitation. HPE has released security updates for 21 vulnerabilities, 12 of them critical, in its Networking Central On-Premises platform. The most severe, CVE-2026-137285 and CVE-2026-137286 (CVSS 10.0), allow unauthenticated attackers to gain administrative control or to access and modify sensitive information. The flaws are fixed in version 2.5.8.13. JetBrains has patched CVE-2026-136858, a critical authentication bypass vulnerability rated CVSS 9.1 affecting TeamCity On-Premises. The flaw allows attackers to impersonate legitimate build agents, potentially access sensitive credentials, and modify software builds. Exploitation attempts were observed one day after disclosure. Fixed versions include 2026.1.7, 2026.2.3, and 2026.3. WP Rocket has addressed
```

#### Corroborating sources (1)

- **Check Point Research** (threat_research_primary)
  - Title: 7th December– Threat Intelligence Report
  - Published: 2026-12-07T15:08:54+00:00
  - Link: https://research.checkpoint.com/2026/7th-december-threat-intelligence-report/
  - Summary: For the latest discoveries in cyber research for the week of 7th December, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES Nexcol, Canada’s export permit system for military equipment, has suffered a cyberattack that exposed at least 125,000 files and affected approximately 4,600 individuals and organizations. The attack also disrupted the Canadian military’s […] The post 7th December– Threat Intelligence Report appeared first on Check Point Research .

### Cluster d19e8cbe62 — score 11

- Title: One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-12-07T20:05:35+00:00
- Link: https://isc.sans.edu/diary/rss/33582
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
If you&#;x26;#;39;ve been reading any cybersecurity marketing lately, you will have been told that Agentic Offensive Frameworks (AOFs) are about to rewrite the threat landscape. Every vendor has a story about autonomous AI attackers and the dangers they pose, and every story ends with a product.
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: One Does Not Simply Panic About Agentic AI, (Mon, Dec 7th)
  - Published: 2026-12-07T20:05:35+00:00
  - Link: https://isc.sans.edu/diary/rss/33582
  - Summary: If you&#;x26;#;39;ve been reading any cybersecurity marketing lately, you will have been told that Agentic Offensive Frameworks (AOFs) are about to rewrite the threat landscape. Every vendor has a story about autonomous AI attackers and the dangers they pose, and every story ends with a product.

### Cluster a42a37400d — score 11

- Title: CISA warns of Microsoft Azure vulnerability exploited in attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-07T09:34:17+00:00
- Link: https://www.bleepingcomputer.com/news/security/cisa-warns-of-microsoft-azure-vulnerability-exploited-in-attacks/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: Azure, CVE-2026-139934

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, mfa_bypass, zero_day
- affected_industries: critical_infrastructure, government
- affected_products: Azure, Drupal, SonicWall
- cve_ids: CVE-2026-139934, CVE-2026-145693
- urgency_signals: actively_exploited, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, mfa_bypass, active_exploitation
- affected_industries: government, critical_infrastructure
- affected_products: Azure, Drupal, SonicWall
- cve_ids: CVE-2026-139934, CVE-2026-145693
- urgency_signals: actively_exploited, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies to mitigate a Microsoft Azure API Management (APIM) flaw (tracked as CVE-2026-139934) that has been exploited to steal API credentials. [...]
```

#### Full body

```
CISA warns of Microsoft Azure vulnerability exploited in attacks By Sergiu Gatlan December 7, 2026 04:34 AM 0 The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies to mitigate a Microsoft Azure API Management (APIM) flaw (tracked as CVE-2026-139934) that has been exploited to steal API credentials. Microsoft APIM is a cloud service that lets organizations publish, secure, monitor, and manage Application Programming Interfaces (APIs) that connect applications, services, and data. CISA's warning comes after Microsoft notified customers in late November that it had mitigated an APIM security vulnerability exploited to steal secrets from Developer, Basic, Standard, and Premium tiers of Azure API Management (APIM) Classic instances. "An unauthorized attacker could send specially crafted requests over a network to an affected Azure API Management (APIM) instance. Successful exploitation could allow an actor to perform administrative operations, including secrets management, against Azure API Management services," Microsoft explains . As the company told BleepingComputer at the time, the exposed information includes secrets stored in Named Values, client secrets associated with identity providers, client secrets associated with OpenID Connect providers, subscription keys, and tokens used to call direct management APIs. One day after Microsoft mitigated the issue , Norway's National Security Authority (NSM) said that threat actors exploited CVE-2026-139934 in attacks targeting energy companies, including Equinor and Skagerak Energi . On Friday, CISA also added the vulnerability to its catalog of actively exploited flaws and ordered Federal Civilian Executive Branch (FCEB) agencies to secure their systems by December 7. Although the vulnerability has already been remediated, Azure customers are advised to rotate credentials that may have been exposed in attacks. Microsoft also urged affected customers to review available logs for signs of unauthorized access and investigate suspicious activity in systems accessible through those credentials. "For exposed instances, rotate credentials and secrets stored in APIM, and rotate secrets stored in Azure Key Vault that are referenced by APIM. Investigate any unexpected activity on the systems and services these credentials and secrets grant access to," Microsoft said. "Credentials and secrets rotated after the first or second Azure Service Health notifications (Tracking ID: MZK9-GH0) do not need to be rotated again. Azure API Management v2 and Consumption tiers are not affected." Over the weekend, Microsoft also released a mitigation for an Exchange Server zero-day (CVE-2026-145693) exploited in cross-site scripting (XSS) attacks targeting Outlook Web Access (OWA) users. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Microsoft Azure flaw exploited to steal customers' API credentials Hackers exploit new Acronis Backup vulnerability in the wild Hackers now exploit critical Drupal RCE flaw to hijack sites SonicWall warns of new SSL-VPN MFA bypass flaw exploited in attacks CISA says max severity GitLab flaw now exploited in the wild
```

#### Corroborating sources (3)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: CISA warns of Microsoft Azure vulnerability exploited in attacks
  - Published: 2026-12-07T09:34:17+00:00
  - Link: https://www.bleepingcomputer.com/news/security/cisa-warns-of-microsoft-azure-vulnerability-exploited-in-attacks/
  - Summary: The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies to mitigate a Microsoft Azure API Management (APIM) flaw (tracked as CVE-2026-139934) that has been exploited to steal API credentials. [...]
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: CISA Adds Exploited Azure API Management Vulnerability to KEV
  - Published: 2026-12-07T11:03:36+00:00
  - Link: https://www.securityweek.com/cisa-adds-exploited-azure-api-management-vulnerability-to-kev/
  - Summary: Tracked as CVE-2026-139934, the flaw could allow a remote, unauthorized attacker to perform operations with admin privileges. The post CISA Adds Exploited Azure API Management Vulnerability to KEV appeared first on SecurityWeek .
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: CISA Adds Critical Azure API Flaw to KEV Catalog
  - Published: 2026-12-07T22:53:21+00:00
  - Link: https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - Summary: Microsoft already had issued a platform-side fix for the vulnerability in November, but key details remain unavailable.

### Cluster d2941d4001 — score 11

- Title: Microsoft Warns of Exploited Exchange Zero-Day
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-07T07:48:45+00:00
- Link: https://www.securityweek.com/microsoft-warns-of-exploited-exchange-zero-day/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, apt_espionage, data_breach, zero_day
- affected_products: Azure, GitHub, OpenAI/ChatGPT
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, data_breach, apt_espionage, active_exploitation
- affected_products: OpenAI/ChatGPT, GitHub, Azure
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, zero_day, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The flaw allows an unauthenticated attacker to read a recipient’s emails or send mail on their behalf. The post Microsoft Warns of Exploited Exchange Zero-Day appeared first on SecurityWeek .
```

#### Full body

```
Microsoft on Sunday warned that threat actors have been exploiting a new Exchange Server spoofing vulnerability in the wild. Tracked as CVE-2026-145693 (CVSS score of 9.3), the security defect can be exploited without authentication, via crafted emails containing JavaScript code. “An attacker could exploit this issue by sending a specially crafted email to a user. If the user opens the email in Outlook Web Access and certain interaction conditions are met, arbitrary JavaScript can be executed in the browser context,” Microsoft explains . All on-premises Exchange Server Subscription Edition (SE) deployments are affected, as well as Exchange 2016 and 2019 releases, which are no longer supported and will remain vulnerable. Exchange Online is not impacted. On Sunday, Microsoft warned that CVE-2026-145693 has been exploited in the wild and that no patches are available yet. The company credited Gregory Lesnewich of Proofpoint for reporting the issue. However, the mitigations for CVE-2026-42897 , an Exchange zero-day disclosed in May and patched in June , are good for the new security hole as well. Advertisement. Scroll to continue reading. “Exchange Server mitigation for CVE-2026-145693 (December 2026 vulnerability) is exactly the same as for CVE-2026-42897 (May 2026 vulnerability). We are simply re-enabling the same mitigation again. Servers that still have the CVE-2026-42897 mitigation in place are already mitigated for CVE-2026-145693,” Microsoft says. The tech giant recommends using the Exchange Emergency Mitigation (EM) Service on Exchange Server Subscription Edition servers that run the June 2026 or later patches to check that the mitigation is in place. The Exchange on-premises Mitigation Tool (EOMT) can be used to manually apply the mitigation, per Microsoft’s instructions. Microsoft also warns that the CVE-2026-145693 mitigation causes several operational issues that should be resolved once a permanent fix is released. The mitigation does not protect sessions in Internet Explorer (IE) or Edge running in IE mode. “Microsoft is working on and will release and announce a security update for Exchange Server SE in the future. Other versions of Exchange are unsupported and should be considered permanently vulnerable,” Microsoft notes. Related: In Other News: Exploited Veeam Bugs, AI-Assisted Linux Hacking, PLC2Shell Vulnerabilities Related: JetBrains TeamCity Vulnerability Exploited One Day After Disclosure Related: Another Acronis Backup Plugin Zero-Day Exploited in Attacks Related: Django Patches ‘Django4Shell’ Flaw Leading to RCE Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire DoorDash User Information Compromised in AI-Assisted Attack Acquia Data Breach Puts Customer Credentials at Risk JetBrains TeamCity Vulnerability Exploited One Day After Disclosure Another Acronis Backup Plugin Zero-Day Exploited in Attacks GitHub History Exposes Two Years of Chinese Espionage Orders Django Patches ‘Django4Shell’ Flaw Leading to RCE HPE Patches Critical Flaws in Central On-Premises Platform Android’s December 2026 Updates Patch Vulnerabilities, Improve Protections Latest News Method Security Hits $1.4 Billion Valuation With $140 Million Series B DOJ Outlines How Prosecutors Will Assess Corporate AI Safeguards US Power Giant NRG Reveals Customer Data Theft Mixpanel Resets Credentials in Response to Cyberattack CISA Adds Exploited Azure API Management Vulnerability to KEV Critical PingIDM Vulnerabilities Exploited in Attacks OpenAI, Anthropic Confirm Cryptographic Flaws as Browsers Move Away From P-256 British Spy Chief Warns of AI’s ‘Catastrophic Risks’ and Cyber Disruption Ahead Trending Microsoft Warns of Exploited Exchange Zero-Day In Other News: Exploited Veeam Bugs, AI-Assisted Linux Hacking, PLC2Shell Vulnerabilities SAP Confirms
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Microsoft Warns of Exploited Exchange Zero-Day
  - Published: 2026-12-07T07:48:45+00:00
  - Link: https://www.securityweek.com/microsoft-warns-of-exploited-exchange-zero-day/
  - Summary: The flaw allows an unauthenticated attacker to read a recipient’s emails or send mail on their behalf. The post Microsoft Warns of Exploited Exchange Zero-Day appeared first on SecurityWeek .

### Cluster ab440398cd — score 11

- Title: What’s new with Google Cloud
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-04T17:00:00+00:00
- Link: https://cloud.google.com/blog/topics/inside-google-cloud/whats-new-google-cloud/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 3
- Strong signals: Drupal, Google Cloud, Google/Gemini

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- affected_industries: critical_infrastructure, government
- affected_products: Drupal, Google Cloud, Google/Gemini
- content_type: news_report
- confidence_tier: tier_2_operator, tier_3_analysis, tier_4_news

#### Primary article taxonomy
- affected_industries: government
- affected_products: Drupal, Google/Gemini, Google Cloud
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Want to know the latest from Google Cloud? Find it here in one handy location. Check back regularly for our newest updates, announcements, resources, events, learning opportunities, and more. Tip : Not sure where to find what you’re looking for on the Google Cloud blog? Start here: Google Cloud blog 101: Full list of topics, links, and resources . aside_block <ListValue: []> Nov 30 - Dec 4 Dynamic LLM Routing on Gemini platform: Cut Inference Costs Without Retraining Route prompts dynamically across models on Gemini platform to lower inference costs—without training a classifier or redeploying containers. Sending simpler requests to lighter models and harder tasks to larger models helps reduce spend while preserving output quality. Read the blog post on Google Cloud Community Hardening your external developer portal: Best practices and a deep dive on Drupal security As AI accelerates vulnerability discovery and remediation, external Drupal developer portals face heightened security dem
```

#### Full body

```
Inside Google Cloud What’s new with Google Cloud December 4, 2026 Google Cloud Content & Editorial Try Gemini today The front door to AI in the workplace Try now Want to know the latest from Google Cloud? Find it here in one handy location. Check back regularly for our newest updates, announcements, resources, events, learning opportunities, and more. Tip : Not sure where to find what you’re looking for on the Google Cloud blog? Start here: Google Cloud blog 101: Full list of topics, links, and resources . Nov 30 - Dec 4 Dynamic LLM Routing on Gemini platform: Cut Inference Costs Without Retraining Route prompts dynamically across models on Gemini platform to lower inference costs—without training a classifier or redeploying containers. Sending simpler requests to lighter models and harder tasks to larger models helps reduce spend while preserving output quality. Read the blog post on Google Cloud Community Hardening your external developer portal: Best practices and a deep dive on Drupal security As AI accelerates vulnerability discovery and remediation, external Drupal developer portals face heightened security demands alongside classic CMS risks. Join Dezső Biczó, Ákos Horváth, and Kristof Van Tomme from Pronovix on Wednesday, December 16, 2026, at 5:00 PM CET (11:00 AM EST) for a Community TechTalk covering architectural failure points across Drupal, identity providers, and Apigee, practical hardening steps, and considerations for evolving AI and agentic ecosystems. Register for the December 16 Community TechTalk Deploy Dataflow streaming job updates without manual orchestration Updating a Dataflow streaming job with incompatible changes used to mean stopping and replacing the pipeline by hand, or running two pipelines and managing the cutover yourself. This guide shows how to do both declaratively with Automated Stop and Replace and Automated Parallel Pipeline Updates, with launch options for the SDKs, gcloud, Terraform, and Config Connector. Read the guide Static API keys break per-user permissions and audit trails once Model Context Protocol (MCP) servers move from local stdio to HTTPS. This guide compares five OAuth 2.0 flows, shows why pre-registered 3-legged OAuth with PKCE fits corporate identity providers, and deploys a runnable Python server on Cloud Run wired into Gemini with RFC 9728 discovery and JWKS verification. Read the full guide Nov 23 - Nov 27 Manage AI costs and privacy in Apigee Scaling AI workflows across teams can create surprise costs, privacy gaps, and scattered controls. In a recent post, Luis Cuellar explains how Apigee helps teams manage AI traffic with smart model routing, sensitive data masking, token quotas, and usage tracking. Read the Apigee post on Google Cloud to see how teams can run AI workflows with clearer oversight . Enhance security for Model Context Protocol servers on Cloud Run Help teams connect AI agents to internal tools while reducing credential management overhead and routing friction. By pairing Cloud Run custom OpenID Connect audiences with Apigee payload checks, teams can use short-lived tokens and keep regional routing flexible without static keys. Read the guide to learn how to set it up. Diagnose GKE capacity constraints and automate the pull request that fixes them Learn how to keep Google Kubernetes Engine workloads scheduling when zonal or regional capacity is tight using multi-family custom ComputeClasses, CapacityQuota (Preview), automated disk type selection, and GKE 1.37+ per-ComputeClass metrics. This walkthrough covers diagnosing Pending Pods, drafting CUD-aware manifests, and validating them with kubectl apply --dry-run=server across Compute Advisor (Preview) in the console, Google Agent Skills in your IDE, and experimental GitOps pull requests with open-source kube-agents. Read the technical guide Real-time AI governance, FinOps, and routing with Apigee Discover a practical blueprint for centralizing security, token-aware budget controls, and routing across g
```

#### Corroborating sources (3)

- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: What’s new with Google Cloud
  - Published: 2026-12-04T17:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/inside-google-cloud/whats-new-google-cloud/
  - Summary: Want to know the latest from Google Cloud? Find it here in one handy location. Check back regularly for our newest updates, announcements, resources, events, learning opportunities, and more. Tip : Not sure where to find what you’re looking for on the Google Cloud blog? Start here: Google Cloud blog 101: Full list of topics, links, and resources . aside_block <ListValue: []> Nov 30 - Dec 4 Dynamic LLM Routing on Gemini platform: Cut Inference Costs Without Retraining Route prompts dynamically across models on Gemini platform to lower inference costs—without training a classifier or redeploying containers. Sending simpler requests to lighter models and harder tasks to larger models helps reduce spend while preserving output quality. Read the blog post on Google Cloud Community Hardening your external developer portal: Best practices and a deep dive on Drupal security As AI accelerates vulnerability discovery and remediation, external Drupal developer portals face heightened security dem
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Google previews a tool to catch AI assistants running up your bills
  - Published: 2026-12-07T13:06:01+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/07/google-token-misuse-detector-tool/
  - Summary: Google has added a tool to help businesses spot when AI assistants are generating unnecessary text that could drive up costs. The Token Misuse detector is enabled by default in the private preview of Agent Anomaly Detection on the Gemini Enterprise Agent Platform. It’s available to teams using version 2.1.0 or later of Google’s Agent Development Kit (ADK). How AI usage can go to waste AI providers often charge by the token, a small piece … More → The post Google previews a tool to catch AI assistants running up your bills appeared first on Help Net Security .
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: NSA urges immediate PQC transition
  - Published: 2026-12-04T01:14:49+00:00
  - Link: https://risky.biz/RBNEWS642/
  - Summary: The NSA urges an immediate transition to post quantum algorithms, hackers breach a New Zealand Ministry of Foreign Affairs system, the UK will ban critical infrastructure ransomware payments, and Drupal’s parent company gets hacked.

### Cluster 4163dc1c34 — score 10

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

### Cluster 39790ebf5a — score 10

- Title: The Risk of Consumer-to-Corporate Re-Sent Emails
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-03T23:00:13+00:00
- Link: https://unit42.paloaltonetworks.com/resent-email-phishing-bypass/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Automated rules re-sending personal email to corporate inboxes can allow phishing messages to bypass secure email gateways. The post The Risk of Consumer-to-Corporate Re-Sent Emails appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Threat Research Malware Malware The Risk of Consumer-to-Corporate Re-Sent Emails 10 min read Related Products Cortex Cortex Agentic Endpoint Security Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Roni Yehanov Published: December 3, 2026 Categories: Malware Threat Research Tags: Cryptographic Metadata Share Executive Summary Phishing campaigns are actively entering corporate environments through an unmonitored, employee-configured email routing mechanism. When employees set up automated redirecting or re-sending rules on their personal email accounts to automatically redirect personal messages into their work inboxes, they inadvertently create an unvetted pathway for consumer-targeted phishing lures to bypass enterprise defenses. In an investigation across 37 organizations, we found that 380 of more than 7,000 re-sent emails contained hidden text elements associated with common phishing tactics. 90% of those phishing emails successfully bypassed corporate secure email gateways (SEGs) and reached corporate inboxes directly. Unlike standard forwarding, the underlying design of re-sending configurations makes them far riskier when handling phishing emails. Rather than repackaging the email as a new message, redirecting passes the original email straight through, leaving out any “forwarded” labels and routing victim replies directly back to the attacker. This unmonitored entry vector becomes even more critical as organizations deploy AI-driven workflows and assistants across internal communications. As AI security tools often check an email’s context and language, hidden benign text helps the payload to bypass detections. Furthermore, when external phishing lures enter via re-sent configurations, they can continue accumulating inside dormant corporate inboxes, where malicious content may be automatically ingested, indexed and acted upon without any human interaction. This exposure is the result of personal account settings rather than corporate email policies and configurations, making it a risk regardless of which email service the enterprise uses. Palo Alto Networks customers are better protected from the threats discussed above through the following products and services: Cortex Advanced Email Security Cortex Agentic Endpoint Security Unit 42 Threat Intel Services is designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics Phishing, Email Background The Inbound Consumer Relay While security best practices suggest separating personal and work emails, the use of re-sending rules still persists in practice. To consolidate their inboxes, a minority of employees log in to their personal email account and set up an automated redirecting rule to send their incoming messages straight to their corporate address. People who choose the re-sending configuration are often unaware that their email provider implements this rule as a Resent-* redirect rather than a traditional forward, or of the underlying architectural differences between the two mechanisms. Automatic forwarding and re-sending (redirecting) refer to two distinct transport mechanisms that handle message headers, sender identity and authentication very differently. As a result, automatic forwarding does not present the same risks to corporate environments. From a security standpoint, we assess that re-sending rules pose a greater risk than standard automated forwarding because the message arrives without forwarding artifacts, potentially deceiving the recipient into believing it was sent directly to their work inbox while enabling direct two-way interaction with the attacker. This re-sending configuration can be applied in email settings in many products, such as Microsoft’s Out
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: The Risk of Consumer-to-Corporate Re-Sent Emails
  - Published: 2026-12-03T23:00:13+00:00
  - Link: https://unit42.paloaltonetworks.com/resent-email-phishing-bypass/
  - Summary: Automated rules re-sending personal email to corporate inboxes can allow phishing messages to bypass secure email gateways. The post The Risk of Consumer-to-Corporate Re-Sent Emails appeared first on Unit 42 .

### Cluster a2272e1efe — score 10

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

### Cluster 3ce9301246 — score 10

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

### Cluster c0acd3654f — score 10

- Title: Incident Response at a Tipping Point: Why Agentic Attacks Demand Faster Decisions
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-01T21:45:59+00:00
- Link: https://unit42.paloaltonetworks.com/incident-response-tipping-point/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng
- affected_industries: retail_ecommerce
- affected_products: Anthropic/Claude, Citrix
- cve_ids: CVE-2026-1731, CVE-2026-88771, CVE-2026-88772
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng, active_exploitation
- affected_industries: retail_ecommerce
- affected_products: Citrix, Anthropic/Claude
- cve_ids: CVE-2026-88771, CVE-2026-88772, CVE-2026-1731
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Unit 42 addresses how AI is increasing the speed and volume of cyberattacks, urging organizations to adopt AI-powered defenses and autonomous containment. The post Incident Response at a Tipping Point: Why Agentic Attacks Demand Faster Decisions appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Insights General General Incident Response at a Tipping Point: Why Agentic Attacks Demand Faster Decisions 4 min read Related Products Idira Prisma SASE Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Andy Piazza Published: December 1, 2026 Categories: General Insights Tags: Agentic AI Frontier AI Incident response Share Introduction Organizations around the world are calling on incident responders at a pace we have never seen. Unit 42 is on track to handle more than 30% more incident response (IR) cases in 2026 than in 2025. October and November alone account for most of that growth. Cases are also more complex. Hours spent per case rose 63%, and about two-thirds of those extra hours come from cases where attackers used AI. What has changed? Attackers have reached a tipping point in adopting agentic attack frameworks, and today's open-weight AI models are capable enough to power them. Together, these give attackers of almost any skill level more speed and reach. Unit 42 expects this faster tempo to be the new normal. The good news is that defenders can keep pace. This requires three shifts: stop assessing vulnerabilities in isolation, use AI to remove bottlenecks in IR and predefine containment teams that can take action while the deeper investigation continues. What Changed: Frontier AI Meets Accessible Attack Tools Frontier AI has reshaped the software security model organizations rely on. In April 2026, Anthropic announced Project Glasswing to bring security and software vendors together to secure “critical software for the AI era.” With early access to the project, Unit 42 predicted that AI’s speed and scale would extend beyond vulnerability discovery to the full attack lifecycle. Discovery volume is already striking. Project partners logged just under 38,000 findings in seven months, according to VulnCheck’s Nov. 9, 2026 analysis. However, to date only two are linked to known exploitation in the wild. That is a significant noise-to-signal ratio for defenders to wade through. Despite the low numbers of confirmed exploits in the wild for Project Glasswing-linked vulnerabilities, 2026 has seen a dramatic increase in the response efforts concerning attacks on internet-facing systems. Response work on internet-facing systems rose sharply in 2026, from PHP2Shell and Citrix NetScaler Zero Days CVE-2026-88771 and CVE-2026-88772 to BeyondTrust CVE-2026-1731 and agentic e-commerce fraud . The real challenge is prioritization. Patch volume is surging across commercial and open-source software. Teams struggle to assess, prioritize and mitigate as fast as vulnerabilities are found. Meanwhile, the barrier to entry for attackers has dropped. Commoditized, open-source agentic offensive frameworks such as Cairn, ARTEX and CyberStrike AI give attackers with low-to-moderate skills far more capability. As models advance, attackers get better at using them. Why Cases Have Grown More Complex The 63% increase in hours dedicated to cases stems in part from the time it takes to investigate the volume of data produced by adversaries’ use of AI. Agentic offensive frameworks change what an intrusion looks like. They work by trial and error, iterating through attempts to break in, escalate privileges and move laterally, often across several system types at once. This try-everything approach produces far more events, forensic data and false starts. Investigators must validate and analyze each one. The result is more time across the IR lifecycle, from triage through recovery, with more responders needed per case for longer. More Cases on Every Front, and How AI Helps Responders Keep Up AI-driven attacks are only part of the picture. Unit 42 is seeing growth across every case type. Data theft cases without encryption are up three to five times in 2026. Com-affiliated groups and help desk vishing account for more than half of our data-theft related engagement hours this year. With more cases arriving and each on
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Incident Response at a Tipping Point: Why Agentic Attacks Demand Faster Decisions
  - Published: 2026-12-01T21:45:59+00:00
  - Link: https://unit42.paloaltonetworks.com/incident-response-tipping-point/
  - Summary: Unit 42 addresses how AI is increasing the speed and volume of cyberattacks, urging organizations to adopt AI-powered defenses and autonomous containment. The post Incident Response at a Tipping Point: Why Agentic Attacks Demand Faster Decisions appeared first on Unit 42 .

### Cluster 31af6af96b — score 10

- Title: Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players
- Source: Check Point Research (threat_research_primary)
- Published: 2026-12-04T14:00:48+00:00
- Link: https://research.checkpoint.com/2026/hidden-infostealers-in-browser-extensions-a-youtube-campaign-targeting-roblox-players/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- affected_industries: financial_services
- affected_products: Android, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- affected_industries: financial_services
- affected_products: Android, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Research by: Alexey Bukhteyev Key Takeaways Introduction Roblox is one of the world’s largest online gaming platforms, where users can play games and create their own. It has 123 million daily active users. Among users who completed age checks, 35% are under 13. Like many gamers, Roblox players look for ways to gain an advantage […] The post Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players appeared first on Check Point Research .
```

#### Full body

```
CATEGORIES AI Research 24 Android Malware 23 Artificial Intelligence 6 ChatGPT 3 Check Point Research Publications 486 Cloud Security 1 CPRadio 44 Crypto 3 Data & Threat Intelligence 2 Data Analysis 0 Demos 22 Global Cyber Attack Reports 437 How To Guides 13 Ransomware 7 Russo-Ukrainian War 1 Security Report 1 Threat and data analysis 0 Threat Research 175 Web 3.0 Security 11 Wipers 0 Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players December 4, 2026 https://research.checkpoint.com/2026/hidden-infostealers-in-browser-extensions-a-youtube-campaign-targeting-roblox-players/ Research by: Alexey Bukhteyev Key Takeaways Check Point Research identified more more than a thousand YouTube videos across 334 channels, with 3.57 million views, directing users to malicious Roblox extensions. Some videos appeared on hijacked channels, while links rotated across lure domains. The extensions can steal session cookies and other authentication data from a wide range of online services, including email, messaging, social platforms, and AI services, as well as capture sensitive form data and execute C2-directed operations inside the browser. Additional components extend the attack beyond the browser. One analyzed variant adds a collector for cookies from other browsers and profiles and downloads an additional native payload. An accidentally packaged AGENTS.md file and website code comments suggest AI-assisted development, potentially helping multiple actors reproduce and adapt a common concept. Introduction Roblox is one of the world’s largest online gaming platforms, where users can play games and create their own. It has 123 million daily active users. Among users who completed age checks, 35% are under 13 . Like many gamers, Roblox players look for ways to gain an advantage over others. This creates demand for third-party tools, such as ones that let users play Roblox from several accounts at the same time. Check Point Research uncovered a malicious campaign on YouTube that turns this demand into a large-scale data theft operation targeting Roblox players. The videos advertise supposedly useful Chrome extensions for Roblox players. The largest group we encountered consists of “multi-account” extensions, which claim to let users run Roblox on multiple accounts at once. Other lures promise to enable shaders or let users copy games and character clothing. In reality, every extension we analyzed steals user data, and most of them are full-fledged infostealers. Some limit cookie theft to Roblox; others collect cookies from email services, social media, financial services, AI assistants, and AI developer and API platforms. The most capable samples can also extract Discord authentication tokens, Telegram Web session data, collect browsing history and data from webpage storage, capture login credentials, data entered into payment fields, and clipboard text. Some maintain a persistent command-and-control channel that gives attackers remote control over browser functions. In the videos, installation looks like a couple of simple steps: download an archive from the website, enable Developer mode, and drag the file onto the browser’s extensions page. An extension installed this way bypasses the Chrome Web Store and never goes through the review required for publication in the store. Most of these extensions also go undetected by antivirus products. Hijacked Channels, Millions of Views We identified 1075 videos linking to lure websites. They were published by 334 channels and had gathered 3.57 million views as of November 23, 2026. The first videos appeared in January 2026, but their number began to grow rapidly in May 2026, simultaneously with the emergence of new linked domains: Figure 1 – YouTube videos linking to malicious Roblox-themed websites. Many videos follow the same script: against a backdrop of Roblox gameplay footage, the creator demonstrates the advertised tool and then walks viewers through the process o
```

#### Corroborating sources (1)

- **Check Point Research** (threat_research_primary)
  - Title: Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players
  - Published: 2026-12-04T14:00:48+00:00
  - Link: https://research.checkpoint.com/2026/hidden-infostealers-in-browser-extensions-a-youtube-campaign-targeting-roblox-players/
  - Summary: Research by: Alexey Bukhteyev Key Takeaways Introduction Roblox is one of the world’s largest online gaming platforms, where users can play games and create their own. It has 123 million daily active users. Among users who completed age checks, 35% are under 13. Like many gamers, Roblox players look for ways to gain an advantage […] The post Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players appeared first on Check Point Research .

### Cluster 53edc216c2 — score 10

- Title: Countering AI with AI: Reconstructing UAT-10147’s observed operational attack chain
- Source: Cisco Talos (threat_research_primary)
- Published: 2026-12-03T11:00:00+00:00
- Link: https://blog.talosintelligence.com/countering-ai-with-ai-reconstructing-uat-10147s-observed-operational-attack-chain/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Cisco, WordPress
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: government
- affected_products: WordPress, Cisco
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Talos reconstructed a UAT-10147 operation against a Vietnamese government server, tracing the actor’s reconnaissance, credential attacks, and attempts to exploit web applications and ArcGIS services.
```

#### Full body

```
Countering AI with AI: Reconstructing UAT-10147’s observed operational attack chain By Joey Chen Thursday, December 3, 2026 06:00 Threat Spotlight Cisco Talos analyzed 6,360 files from an exposed UAT-10147 server. The files included target lists, exploit scripts, password dictionaries, execution logs, and web shells. The data included target lists and scanning activity associated with more than 650,000 internet-facing systems worldwide, with much of the activity focused on the Asia-Pacific region. The logs documented extensive scanning, but evidence of successful compromise and persistence was more limited. Talos reconstructed an operation against a Vietnamese government server, tracing the actor’s reconnaissance, credential attacks, and attempts to exploit web applications and ArcGIS services . We used scripts to organize about 15GB of data, then used a forensic workflow in combination with large language models (LLMs) to help correlate the results and allow researchers to check the findings against the original files and logs. We also present a real-world case showing the limits of AI-assisted attacks and how the threat actor used AI to support multi-stage intrusion attempts and large-scale scanning. In August 2026, Cisco Talos reported on UAT-10147 ’s use of AI-assisted tools against web servers. This follow-up examines files from the actor’s exposed server to reconstruct how the group selected targets, tested exploits, and changed its approach. The files document successful actions alongside attempts for which we found no confirmed result. The exposed server stored reconnaissance lists, exploit scripts, public proofs-of-concept, password dictionaries, execution logs, packet captures, web shells, and privilege escalation tools. Figure 1. Open directory command-and-control (C2) infrastructure. The extensive historical logs and files allowed us to reconstruct the UAT-10147’s timeline across each phase of its operations. To analyze this large, open directory C2 infrastructure efficiently, we used LLMs to support the forensic process. We assessed the provenance of 6,360 files and identified more than 200 with strong indications of AI-assisted creation; the remaining files displayed mixed, inconclusive, or potentially AI-assisted characteristics. Category Count/Scope Total files 6,360 AI-assessed created files 209 Total network targets 656,857 UAT-10147 h igh - interest targets 20,427 LLMs helped us summarize scripts, link tools to their output logs, and build timelines. Researchers then checked those links against the original evidence. This post focuses on the clearest examples such as large-scale vulnerability testing, WordPress intrusion attempts, an ArcGIS operation, and an unsuccessful RSA key recovery attempt. Given the large volume of files and exploit code, this blog focuses only on the highest-confidence, highest-value attack chains and their most significant findings. Forensic analysis of artifacts with LLM agent Talos analyzed the exposed directory using a hybrid workflow that combined deterministic forensic extraction with AI-assisted semantic analysis and applied the methodology proposed by researchers at Universidade Federal de Campina Grande to help us automate data analysis. We divided the investigation into descriptive, diagnostic, predictive, and prescriptive tasks of increasing complexity. Before submitting evidence to the LLM, we used deterministic preprocessing to inventory files, calculate hashes, normalize timestamps, deduplicate network indicators, identify proof-of-concept script to output logs relationships, and separate confirmed events from scanner-generated claims. These steps produced a structured summary of about 1MB from roughly 15GB of source data. The summary guided the LLM analysis and the original files remained the reference for validation. The LLM performed particularly well on descriptive and diagnostic tasks, including summarizing attack coverage, correlating scripts with execution logs,
```

#### Corroborating sources (1)

- **Cisco Talos** (threat_research_primary)
  - Title: Countering AI with AI: Reconstructing UAT-10147’s observed operational attack chain
  - Published: 2026-12-03T11:00:00+00:00
  - Link: https://blog.talosintelligence.com/countering-ai-with-ai-reconstructing-uat-10147s-observed-operational-attack-chain/
  - Summary: Talos reconstructed a UAT-10147 operation against a Vietnamese government server, tracing the actor’s reconnaissance, credential attacks, and attempts to exploit web applications and ArcGIS services.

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

### Cluster 830007c903 — score 10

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
Content menu Close Subscribe Threat Response Table of Contents Introduction Phase 1. EAGERBEE activity and a new plugin EAGERBEE HiveMind plugin Plugin interaction process EAGERBEE HiveMind plugin commands Regional differences in EAGERBEE implementations Phase 2. ShadowRelay implant and its plugins ShadowRelay loader ShadowRelay plugins ShadowRelay shell plugin ShadowRelay file plugin Phase 3. New links between backdoors and the overlap with the HelloNet campaign Links between ShadowRelay, EAGERBEE, and the HelloNet campaign Post-exploitation activity through ShadowRelay Reconnaissance Tunneling Lateral movement Credential extraction File theft PhantomNet’s links to EAGERBEE, ShadowRelay, and the HelloNet campaign Post-exploitation activity through HelloBackdoor First incident Second incident Typhoon Loader Timeline of PhantomNet development, names, and attribution Phase 4. New version of PhantomNet backdoor WasmLoader PhantomNet commands Plugin manager commands New PhantomNet features Renamed exported functions in plugins Cascade mode HideNet mode C2 address updates PhantomNet plugins ExplorerManager RemoteShell Victims Attribution Conclusion Indicators of compromise File Network Authors Anton Kargin Konstantin Isakov Introduction Our research began with monitoring the activity of EAGERBEE (also known as Donnect, Thumtais, and HDMan), a modular backdoor that several Chinese-speaking groups, including CoughingDown, Worok, and Obstinate Mogwai, use for cyber-espionage. While analyzing telemetry from dozens of infected hosts in Russia and Belarus, we discovered a previously undocumented EAGERBEE plugin that supports more than 50 commands. Further research showed that in about a third of cases, the attackers deployed the ShadowRelay modular implant alongside EAGERBEE. ShadowRelay, in turn, turned out to be linked to the HelloNet APT campaign , which we documented earlier. In that campaign, the attackers used a previously unknown toolset launched through the ViPNet update system. As we continued to study HelloNet activity, we found that the campaign used a new version of the PhantomNet modular backdoor (also known as SManager, DOWNTOWN, and CoughingDown Core Module). The attackers used it to install EAGERBEE and ShadowRelay. Key findings from our research: Discovery of HiveMind, a new EAGERBEE plugin that supports several dozen commands and has been used in attacks since at least July 2024. Confirmation that EAGERBEE attacks on Russian organizations began before the backdoor was first publicly reported, and that the version used in these attacks evolved in parallel with the versions seen in campaigns that hit other countries. Identification of two previously undocumented ShadowRelay plugins: a shell plugin and a file plugin. Previously unknown links established between EAGERBEE, ShadowRelay, PhantomNet, and the HelloNet campaign. Reconstruction of the attackers’ post-exploitation activity that relied on the ShadowRelay, HelloBackdoor, and PhantomNet backdoors. Discovery of a new loader, Typhoon Loader. Analysis of the history of PhantomNet’s development, naming, and attribution. Examination of the new version of PhantomNet and its components: the WasmLoader and the updated ExplorerManager and RemoteShell plugins. This report follows the timeline of our investigation. We start with EAGERBEE activity and its new plugin (Phase 1), then move on to the accompanying ShadowRelay implant (Phase 2), trace their overlaps with the HelloNet campaign (Phase 3), and finally take a detailed look at the new version of the PhantomNet backdoor (Phase 4). Phase 1. EAGERBEE activity and a new plugin During our daily threat hunting, we found several dozen hosts in Russia and Belarus infected with EAGERBEE. The initial infection vector remains unknown. The attackers placed EAGERBEE in the following paths and registered it as a service: DLL path Service name Service start command С:\Windows\System32\zomnet.dll Ntmssvc C:\Windows\System32\svchost.exe -k
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: From EAGERBEE to PhantomNet 2026: tracing the links between backdoors and the HelloNet campaign in attacks on Russia
  - Published: 2026-12-03T07:00:00+00:00
  - Link: https://securelist.com/eagerbee-phantomnet-2026-backdoors-hellonet/122145/
  - Summary: How the PhantomNet, EAGERBEE, and ShadowRelay modular backdoors are connected to each other and to the HelloNet campaign. We break down the architecture of new plugins, previously undocumented loaders, and attack chains in Russia.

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

### Cluster 7dfe6d0f52 — score 10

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

### Cluster 3ace7aa30d — score 10

- Title: UN Refugee Agency says 660,000 impacted by data breach
- Source: The Record (cyber_news_breach_reporting)
- Published: 2026-12-07T16:22:00+00:00
- Link: https://therecord.media/unhcr-says-660000-impacted-data-breach-refugees
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, ransomware_extortion
- affected_industries: aviation_defense, government, healthcare
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, data_breach
- affected_industries: healthcare, government, aviation_defense
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
A UNHCR spokesperson told Recorded Future News that the data includes “names, email, employment and other personal details and, for some people, information about their health and the care they received.”
```

#### Full body

```
Image: UNHCR UN Refugee Agency says 660,000 impacted by data breach The United Nations High Commissioner for Refugees (UNHCR) said a recent cyberattack exposed the personal information of 660,000 people across at least 11 countries. UNHCR released a statement on Friday explaining that its Integrated Refugee Health Information System (iRHIS) platform was breached through a vulnerability. The platform is used by UNHCR officials to monitor and maintain the health and nutrition data that informs how they respond to public health crises. Of the total 660,000 people affected, 140,000 had sensitive healthcare information exposed. A UNHCR spokesperson told Recorded Future News that the data includes “names, email, employment and other personal details and, for some people, information about their health and the care they received.” Residents of Bangladesh, Burkina Faso, Burundi, Cameroon, the Democratic Republic of the Congo, Ethiopia, Kenya, the Republic of the Congo, Rwanda, South Sudan and Tanzania were affected by the data breach. UNHCR did not say when the cyberattack took place and the statement notes that they do not know who was behind the breach. “Our main priority is the protection of people who may be affected, many of whom are refugees already facing difficult and vulnerable circumstances,” UNHCR said, adding that they plan to inform and support those affected. A website has been created for those whose data may have been stolen. Victims can contact UNHCR officials and get further updates on the investigation into the breach. No hacking group has taken credit for the theft. UNHCR is one of the United Nations’ largest agencies and is dedicated to aiding refugees through its headquarters in Geneva and thousands of staff across 136 countries. Multiple UN agencies have been attacked by hackers over the last three years. The United Nations' food agency said in July that it was investigating a security incident that compromised personal information submitted by Palestinians seeking humanitarian assistance in Gaza. The International Civil Aviation Organization was breached last year while the United Nations Development Programme was hit with ransomware in 2024. Hackers have also repeatedly targeted international healthcare organizations like the Red Cross , Norwegian Refugee Council and more . Cybercrime News Government News Briefs No previous article No new articles Jonathan Greig is a Breaking News Reporter at Recorded Future News. Jonathan has worked across the globe as a journalist since 2014. Before moving back to New York City, he worked for news outlets in South Africa, Jordan and Cambodia. He previously covered cybersecurity at ZDNet and TechRepublic.
```

#### Corroborating sources (1)

- **The Record** (cyber_news_breach_reporting)
  - Title: UN Refugee Agency says 660,000 impacted by data breach
  - Published: 2026-12-07T16:22:00+00:00
  - Link: https://therecord.media/unhcr-says-660000-impacted-data-breach-refugees
  - Summary: A UNHCR spokesperson told Recorded Future News that the data includes “names, email, employment and other personal details and, for some people, information about their health and the care they received.”

### Cluster 0dce9ad871 — score 10

- Title: New Unpatched Zimbra Flaw Lets Hackers Keep Mailbox Access Even After Password Resets
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-04T07:26:58+00:00
- Link: https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-137843, CVE-2026-93627, CVE-2026-93628, CVE-2026-93629, CVE-2026-93648
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- cve_ids: CVE-2026-137843, CVE-2026-93648, CVE-2026-93627, CVE-2026-93628, CVE-2026-93629
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
An attacker who takes over a mailbox in Zimbra Collaboration Suite, a self-hosted email and calendar platform, can quietly retain access after the owner changes their password, cybersecurity company Rapid7 said on Wednesday. The technique is one of nine vulnerabilities detailed in the report, five of which it lists as having no public fix. Zimbra released version 10.1.22 the same day, but the
```

#### Full body

```
New Unpatched Zimbra Flaw Lets Hackers Keep Mailbox Access Even After Password Resets  Swati Khandelwal  Dec 04, 2026 Email Security / Vulnerability An attacker who takes over a mailbox in Zimbra Collaboration Suite , a self-hosted email and calendar platform, can quietly retain access after the owner changes their password, cybersecurity company Rapid7 said on Wednesday. The technique is one of nine vulnerabilities detailed in the report, five of which it lists as having no public fix. Zimbra released version 10.1.22 the same day, but the update covers five flaws in the bundled NGINX proxy and, according to the researchers, none of the outstanding findings. No attacks using them have been reported so far. The persistence trick abuses a mailbox right called loginAs, which allows one account to open another user's mailbox using its own credentials. Rapid7 found that a script running in a victim's webmail session can grant that right to an attacker-controlled local account. Because the grantee signs in with its own credentials, the access does not depend on the victim's session or password. "Password changes and session revocation alone do not end that access," the report says in its remediation guidance. The vendor blocked the main path for such grants in the 10.1.20 release on July 20, which its advisories describe as fixing an authorization issue in mailbox delegation. A second, legacy request path kept accepting the same right. That bypass, tracked as CVE-2026-137843 , has no fix listed in its CVE record . The grant also stays out of sight: Classic's Delegates view did not display it in the researchers' testing. There are limits. Creating the grant takes an account that already has authority over the target mailbox, and the recipient must be a local account on the same server. An unrelated user cannot hand itself access to someone else's mail. The first foothold comes from four other findings: stored cross-site scripting (XSS) flaws in the Classic and Modern web clients, each rated 9.3. A crafted email or calendar message can run script when a signed-in user interacts with it, according to the researchers' technical analysis . That script runs within the victim's webmail origin, so it can read mailbox data and impersonate the user. The researchers demonstrated its use in creating the delegation grant above. Zimbra fixed three of the four in the 10.1.21 release on September 24. The fourth, CVE-2026-93648, affects the Classic Scheduler and has no fix listed. It fires when a recipient with Group Calendar enabled opens an invitation and selects Propose New Time. The three calendar flaws need no interaction at all, and no account. A forged iCalendar message is processed automatically upon delivery, allowing an outside sender to cancel or change a meeting in a recipient's calendar, fake another attendee's RSVP, or insert a meeting that appears to come from someone else. The report rates them medium severity (CVSS 5.3), and they reach calendars, not the mailbox itself. The fake-meeting trick works where automatic invitation insertion is turned on, and a sender needs details of an existing meeting to cancel or alter it. The fix picture is uneven across the last three releases. July's 10.1.20 closed the original delegation flaw, September's 10.1.21 closed three XSS flaws along with OnlyOffice and password-recovery issues, and Wednesday's release notes list only the NGINX fixes. Zimbra's security advisories page does not list the newer CVE identifiers, and it cautions that older unsupported versions often carry the same vulnerabilities. The five findings the researchers list without a public fix: CVE-2026-93627: cancel or alter an existing meeting in a recipient's calendar (CVSS 5.3) CVE-2026-93628: forge another attendee's RSVP on an existing meeting (CVSS 5.3) CVE-2026-93629: insert a fake meeting naming someone else as organizer, where automatic insertion is on (CVSS 5.3) CVE-2026-93648: stored XSS in the Classic Scheduler, with
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New Unpatched Zimbra Flaw Lets Hackers Keep Mailbox Access Even After Password Resets
  - Published: 2026-12-04T07:26:58+00:00
  - Link: https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html
  - Summary: An attacker who takes over a mailbox in Zimbra Collaboration Suite, a self-hosted email and calendar platform, can quietly retain access after the owner changes their password, cybersecurity company Rapid7 said on Wednesday. The technique is one of nine vulnerabilities detailed in the report, five of which it lists as having no public fix. Zimbra released version 10.1.22 the same day, but the

### Cluster 66286b6dfb — score 10

- Title: November sponsors-only newsletter
- Source: Simon Willison (ai_security_agentic_risk)
- Published: 2026-12-04T18:48:52+00:00
- Link: https://simonwillison.net/2026/Dec/4/november/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: Anthropic/Claude

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Anthropic/Claude
- cve_ids: CVE-2026-97631
- content_type: news_report
- confidence_tier: tier_2_operator, tier_3_analysis, tier_4_news

#### Primary article taxonomy
- affected_products: Anthropic/Claude
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
I just sent the November edition of my sponsors-only monthly newsletter . If you are a sponsor (or start a sponsorship now) you can access it here . This month: LLM inflection points at AIE Code Summit Engineering impact of LLMs on Lenny's Podcast My month of Claude Fable 5.2 External sandboxing for coding agents Claude helped solve the Riemann hypothesis Model releases in November My October newsletter can now be seen here , as a preview of what you'll get. Pay $10/month to stay a month ahead of the free copy! Tags: newsletter
```

#### Full body

```
Simon Willison’s Weblog Newsletter Sponsored by: Oracle — Give your AI a second brain every tool can share via MCP. Build yours 4th December 2026 I just sent the November edition of my sponsors-only monthly newsletter . If you are a sponsor (or start a sponsorship now) you can access it here . This month: LLM inflection points at AIE Code Summit Engineering impact of LLMs on Lenny's Podcast My month of Claude Fable 5.2 External sandboxing for coding agents Claude helped solve the Riemann hypothesis Model releases in November My October newsletter can now be seen here , as a preview of what you'll get. Pay $10/month to stay a month ahead of the free copy! Posted 4th December 2026 at 6:48 pm Recent articles A web app for running live transcription through Cohere Transcribe 2 - 7th December 2026 Lenny's Podcast: Coding is solved—now what do we do? - 29th November 2026 Code-driven AI illustrations are more useful than images from dedicated image models - 28th November 2026 Three LLM inflection points in twelve months - 24th November 2026 This is a note by Simon Willison, posted on 4th December 2026 . newsletter 26 Monthly briefing Sponsor me for $10/month and get a curated email digest of the month's most important LLM developments. Pay me to send you less! Sponsor & subscribe Disclosures Colophon © 2002 2003 2004 2005 2006 2007 2008 2009 2010 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020 2021 2022 2023 2024 2025 2026
```

#### Corroborating sources (3)

- **Simon Willison** (ai_security_agentic_risk)
  - Title: November sponsors-only newsletter
  - Published: 2026-12-04T18:48:52+00:00
  - Link: https://simonwillison.net/2026/Dec/4/november/
  - Summary: I just sent the November edition of my sponsors-only monthly newsletter . If you are a sponsor (or start a sponsorship now) you can access it here . This month: LLM inflection points at AIE Code Summit Engineering impact of LLMs on Lenny's Podcast My month of Claude Fable 5.2 External sandboxing for coding agents Claude helped solve the Riemann hypothesis Model releases in November My October newsletter can now be seen here , as a preview of what you'll get. Pay $10/month to stay a month ahead of the free copy! Tags: newsletter
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot
  - Published: 2026-12-01T16:31:45+00:00
  - Link: https://thehackernews.com/2026/12/google-and-anthropic-ai-found-18-year.html
  - Summary: AI models at Google and Anthropic independently found a critical flaw in EDK II's network-boot code months before its October disclosure, the two companies said in accounts published last week and on Monday. The 18-year-old bug, tracked as CVE-2026-97631, allows an attacker who can reach a machine over the network while it boots to run code on it before the operating system loads. In lab
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: AI-powered hacks cripple government services
  - Published: 2026-12-02T02:55:31+00:00
  - Link: https://risky.biz/RBNEWS641/
  - Summary: Governments around the world disable services as AI driven attacks bite, an AI-powered campaign stole 50,000 secrets from 400 organisations, Anthropic’s encryption paper is a massive letdown, and Ghana lowers transaction limits after cyberattacks on banks.

### Cluster 983946d994 — score 9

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

### Cluster d099c49d16 — score 9

- Title: ARTEX Intrusions: Noisy Signs Defenders Can Spot | Huntress
- Source: Huntress (detection_response_operations)
- Published: 2026-12-07T14:00:00+00:00
- Link: https://www.huntress.com/blog/detecting-artex-intrusions
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Anthropic/Claude, GitHub, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_industries: government
- affected_products: GitHub, OpenAI/ChatGPT, Anthropic/Claude
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Huntress breaks down ARTEX-assisted intrusions with 270+ commands in an hour, zz strings, leaked intent IDs, and how defenders can detect and stop them.
```

#### Full body

```
Home Blog Fast (Loud) and Furious: ARTEX Intrusions Leave Behind a Noisy Trail Published: December 7, 2026 Fast (Loud) and Furious: ARTEX Intrusions Leave Behind a Noisy Trail By: Mark O'Halloran Lindsey O'Donnell-Welch Summarize with AI Summarize ChatGPT Claude Perplexity Google AI Acknowledgements : Special thanks to Harlan Carvey, Adam Brown, Michael Tigges, Andrew Brandt, Laura Baginska, Alex Aguilar, Josh Allman, Dray Agha, and Peter Moote for their contributions to this investigation and writeup. Background In July, an LLM-driven open source framework called ARTEX was published by developer "Autumn-27" on GitHub. ARTEX was designed to be a pentesting framework, and it works by building a graph of discovered assets and then exploring multiple potential attack paths in parallel. This helps operators chain techniques and scale activity across targets more quickly. Attackers adopted the framework quickly. The original ARTEX developer removed the GitHub repository in October after public disclosure of its malicious usage, but the framework continues to proliferate, and as of November researchers have identified at least 1,600 publicly exposed ARTEX console instances. On November 13, the FBI released a Flash alert warning (followed by a December 5 Public Service Announcement ) about how several threat actors continue to use the platform to conduct campaigns targeting organizations globally. A December 4 New York Times article also pointed to ARTEX being linked to several recent intrusions on U.S. government agencies, including ones impacting the CIA, FBI's National Crime Information Center and the Agriculture Department. As the U.S. Cybersecurity and Infrastructure Security Agency (CISA) recently highlighted , ARTEX is also one of several agentic offensive frameworks that threat actors have abused. Others have included Cairn, PentAGI, HexStrike, and CyberStrike AI. We can expect to see further use of such AI frameworks in the future. Since November 15, the Huntress SOC has seen activity that we assess is linked to ARTEX in at least four incidents. Below, we are highlighting certain artifacts and characteristics linked to these intrusions so that defenders can better understand incidents that involve this framework. Investigating intrusions likely linked to ARTEX When an intrusion occurs, our SOC sifts through Windows Event Logs, Endpoint Detection and Response (EDR) telemetry, and other evidence trails that give us clues pointing to important information about the incident, including how an attack occurred and what threat actors were able to do after initial access. The investigation process is the same when attackers use ARTEX or other agentic offensive frameworks. Attackers are still relying on the same techniques, and targeting the same weaknesses in businesses. These techniques leave behind the same kinds of artifacts that we're used to seeing in the day-to-day, whether its records of failed login attempts, reconnaissance, or credential hunting commands. So what is different? Across every incident the SOC has handled that we have assessed to be linked to an agentic offensive framework, what sticks out is the sheer breadth of commands and the extremely fast pacing of the incident. In one incident on November 26, for instance, we saw an agent executing more than 270 commands in under an hour, with 82 of those happening in a single 10-minute interval. Figure 1: Breakdown of commands during a one-hour period in one incident These bursts of activity have been well-documented, both by security researchers and by the FBI in its Flash alert, which outlined how ARTEX significantly lowers the "bar to entry" by letting low-skill actors run complex operations against many targets at once, increasing both the speed and volume of attacks beyond what is humanly possible. These incidents moved at breakneck speed from the start, but when we picked apart the logs and sifted through EDR telemetry, we saw behavioral indicators and characteris
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: ARTEX Intrusions: Noisy Signs Defenders Can Spot | Huntress
  - Published: 2026-12-07T14:00:00+00:00
  - Link: https://www.huntress.com/blog/detecting-artex-intrusions
  - Summary: Huntress breaks down ARTEX-assisted intrusions with 270+ commands in an hour, zz strings, leaked intent IDs, and how defenders can detect and stop them.

### Cluster 5a12b42ce2 — score 9

- Title: NRG Energy discloses data breach exposing customer information
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-07T11:18:27+00:00
- Link: https://www.bleepingcomputer.com/news/security/nrg-energy-discloses-data-breach-exposing-customer-information/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, ransomware_extortion
- affected_industries: critical_infrastructure, financial_services
- affected_products: AWS
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, data_breach
- affected_industries: financial_services, critical_infrastructure
- affected_products: AWS
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Fortune 500 company NRG Energy has disclosed a data breach after attackers stole the personal information of an unknown number of customers. [...]
```

#### Full body

```
NRG Energy discloses data breach exposing customer information By Sergiu Gatlan December 7, 2026 06:18 AM 0 Fortune 500 company NRG Energy has disclosed a data breach after attackers stole the personal information of an unknown number of customers. NRG Energy generates wholesale electricity and sells power and natural gas to eight million customers across the United States and Canada. In a Friday filing with the US Securities and Exchange Commission (SEC), the company said that the incident didn't affect its power plants or customer service and that no financial information was compromised. According to NRG, the exposed information includes the names, addresses, and dates of birth of a limited number of current and prospective customers. "NRG Energy, Inc.[..] recently became aware that an unauthorized third party had obtained company data, including certain customer information [..]. In response, the Company promptly activated its cybersecurity incident response protocols, initiated an investigation with the assistance of third-party cybersecurity experts, and took steps to further protect the Company's systems," NRG said . "The Company believes that other highly sensitive personal or financial information remains secure and was not compromised. The Company is continuing to work with third-party experts to assess the scope and impact of the Incident." NRG has reported the incident to law enforcement and regulatory authorities and is still investigating the breach's full scope and impact with the help of external forensic investigators, but has not said when the breach was detected or whether the attackers have made a ransom demand. "While the investigation remains ongoing, as of the date of this filing, the Company does not believe the Incident has had or is reasonably likely to have a material impact on the Company's business operations, financial condition or results of operations," it added. NRG didn't attribute the breach to a specific threat group, and no extortion gang or ransomware operation has claimed the attack before publication. An NRG spokesperson was not immediately available for comment when BleepingComputer reached out earlier for more details regarding the incident. This is the latest security breach disclosed targeting energy companies worldwide since the start of the year, with threat actors also breaching French energy giant ENGIE (one of the world's largest power and natural gas providers) in October and JERA (Japan's largest power generation company) in November to steal sensitive data. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Japan's largest power company JERA hacked, operations unaffected easyDNS data breach exposes customer personal info, AWS keys McDonald's Japan data breach exposes customer location information Uber notifies drivers of data breach affecting nearly 150,000 people Energy giant ENGIE discloses data breach affecting customers
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: NRG Energy discloses data breach exposing customer information
  - Published: 2026-12-07T11:18:27+00:00
  - Link: https://www.bleepingcomputer.com/news/security/nrg-energy-discloses-data-breach-exposing-customer-information/
  - Summary: Fortune 500 company NRG Energy has disclosed a data breach after attackers stole the personal information of an unknown number of customers. [...]

### Cluster 77cbb6eed0 — score 9

- Title: Microsoft warns of Exchange Server zero-day exploited in attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-07T08:30:41+00:00
- Link: https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
On Sunday, Microsoft shared mitigations for a critical-severity Exchange Server zero-day flaw exploited in cross-site scripting (XSS) attacks targeting Outlook Web Access (OWA) users. [...]
```

#### Full body

```
Microsoft warns of Exchange Server zero-day exploited in attacks By Sergiu Gatlan December 7, 2026 03:30 AM 1 On Sunday, Microsoft shared mitigations for a critical-severity Exchange Server zero-day flaw exploited in cross-site scripting (XSS) attacks targeting Outlook Web Access (OWA) users. Described as a spoofing vulnerability and tracked as CVE-2026-145693 , this issue affects systems running Exchange Server Subscription Edition (SE). Previous versions, including Exchange 2016 or 2019, are also vulnerable but are no longer supported and will not receive a security patch. Microsoft says that the mitigation is identical to the one used to block attacks exploiting CVE-2026-42897 , another XSS vulnerability exploited in zero-day attacks and patched in June . "An attacker could exploit this issue by sending a specially crafted email to a user. If the user opens the email in Outlook Web Access and certain interaction conditions are met, arbitrary JavaScript can be executed in the browser context. Exploitation has been detected," it said . "This is an emergency mitigation, not a permanent security update. It does not protect OWA sessions accessed through Internet Explorer or Microsoft Edge in Internet Explorer mode because those browsers do not support the Content Security Policy (CSP) protection used by the mitigation." Internet threat watchdog Shadowserver is now tracking nearly 5,000 Exchange Server instances vulnerable to CVE-2026-42897 attacks and exposed online, most of them in Europe (2,148) and North America (1,553). While Microsoft has not yet released security updates to address CVE-2026-145693, it said the Exchange Emergency Mitigation Service (EEMS) will automatically mitigate the vulnerability on Exchange SE servers. EEMS runs as a Windows service on Exchange Mailbox servers and is automatically enabled on servers with the Mailbox role. Microsoft introduced it in September 2021 to provide automated protection for on-premises Exchange servers by applying interim mitigations for high-risk (and likely actively exploited) vulnerabilities. Microsoft added this security feature after many hacking groups exploited ProxyShell and ProxyLogon zero-days that lacked patches or mitigation information to breach Internet-exposed Exchange servers. Admins who can't use EEMS or have servers in air-gapped environments can also mitigate CVE-2026-145693 by downloading the latest Exchange on-premises Mitigation Tool (EOMT) version and applying the mitigation by running the script via an elevated Exchange Management Shell (EMS) with one of the following commands: Single server: .\EOMT.ps1 -CVE "CVE-2026-42897" All servers: Get-ExchangeServer | Where-Object { $_.ServerRole -ne "Edge" } | .\EOMT.ps1 -CVE "CVE-2026-42897" However, applying the CVE-2026-145693 mitigation measures will cause issues, including: OWA Print Calendar functionality might not work. As a workaround, Microsoft suggested copying the data, taking a screenshot of the calendar you want to print, or using the Outlook Desktop client. Inline images might not display correctly in the recipients' OWA reading pane. As a workaround, users are advised to send images as email attachments or use the Outlook Desktop client. OWACalendar.Proxy healthset might start showing unhealthy once the mitigation is in effect. This can cause alerts if you use various monitoring solutions for your Exchange Server. If you see this problem, we recommend ignoring those alerts within your monitoring platform until the fix is out and mitigation is removed. Published calendars might not work with error 500. In October 2025, shortly after Exchange 2016 and 2019 reached the end of support , the National Security Agency (NSA) and the Cybersecurity and Infrastructure Security Agency (CISA) released guidance to help IT admins harden their Microsoft Exchange servers against attacks. Over the last 5 years, CISA has flagged 20 Exchange Server vulnerabilities as actively exploited, 14 of which were also abused by
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Microsoft warns of Exchange Server zero-day exploited in attacks
  - Published: 2026-12-07T08:30:41+00:00
  - Link: https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/
  - Summary: On Sunday, Microsoft shared mitigations for a critical-severity Exchange Server zero-day flaw exploited in cross-site scripting (XSS) attacks targeting Outlook Web Access (OWA) users. [...]

### Cluster 549f6b0f60 — score 9

- Title: Data breach at Woolworths may be Australia’s biggest ever – up to 14 million customers exposed
- Source: Graham Cluley (practitioner_analysis)
- Published: 2026-12-05T12:11:20+00:00
- Link: https://www.bitdefender.com/en-us/blog/hotforsecurity/data-breach-woolworths-australia-14-million-customers-exposed
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_industries: financial_services, retail_ecommerce
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Primary article taxonomy
- threat_categories: phishing_social_eng, data_breach
- affected_industries: financial_services, retail_ecommerce
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Summary

```
Hackers have stolen names, dates of birth, addresses and more from a Woolworths database holding up to 14 million Everyday Rewards members' details. Read more in my article on the Hot for Security blog.
```

#### Full body

```
Industry News 2 min read Data breach at Woolworths may be Australia's biggest ever - up to 14 million customers exposed Graham CLULEY December 04, 2026 Australian supermarket Woolworths has disclosed that hackers broke into a customer database containing the personal information of up to 14 million members of its Everyday Rewards loyalty scheme. Stolen information includes names, dates of birth, email addresses, home addresses, phone numbers, and Everyday Rewards card numbers. Woolworths has said that its database did not contain sensitive payment card details, banking details, or passwords. Furthermore, customers based in New Zealand are not impacted by the data breach. Woolworths has not yet said precisely how many individuals have had their data stolen (the 14 million figure related to the number of records in the compromised database), only saying that "the number of impacted members and customers is being assessed." While additional security checks are underway, the Everyday Rewards loyalty app and website have been taken offline, but customers can still scan their cards to earn points in store. According to local media reports , chief executive Amanda Bardwell apologised to customers saying that the supermarket chain has "a substantial job to do to earn back the trust". Bardwell also confirmed that the firm has not received a ransom demand from the hackers, and that Woolworths has a policy of not paying extortionists. If it is confirmed that 14 million people have been caught up in the data breach, it would tie for the largest data breach in Australia's history with 2023's Latitude Financial hack , and exceed the breaches at MediSecure (12.9 million) and Optus (around 10 million). Unfortunately for Woolworths, it is not the first time that the retail giant has suffered a data breach. In 2022, for instance, a hacker offered for sale data of 2.2 million customers stolen from its MyDeal subsidiary . Obviously it's good news that payment card details have not been compromised in the latest breach, but that doesn't mean that Everyday Rewards members can rest easy. Scammers can easily craft convincing phishing messages with names, dates of birth, addresses, email addresses, and the other personal information which has been stolen. As such, all Everyday Rewards members should be on high alert for suspicious emails or text messages they receive. Woolworths CEO Amanda Bardwell echoes that advice, urging customers to remain vigilant and reminding them that "Woolworths will never send you a message asking for your password or banking details." tags Industry News Author Graham CLULEY Graham Cluley is an award-winning security blogger, researcher and public speaker. He has been working in the computer security industry since the early 1990s. View all posts You might also like Bookmarks
```

#### Corroborating sources (1)

- **Graham Cluley** (practitioner_analysis)
  - Title: Data breach at Woolworths may be Australia’s biggest ever – up to 14 million customers exposed
  - Published: 2026-12-05T12:11:20+00:00
  - Link: https://www.bitdefender.com/en-us/blog/hotforsecurity/data-breach-woolworths-australia-14-million-customers-exposed
  - Summary: Hackers have stolen names, dates of birth, addresses and more from a Woolworths database holding up to 14 million Everyday Rewards members' details. Read more in my article on the Hot for Security blog.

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

### Cluster 0d7a97d43d — score 8

- Title: Huntress Selected to Help Protect America's Critical Infrastructure
- Source: Huntress (detection_response_operations)
- Published: 2026-12-04T21:00:00+00:00
- Link: https://www.huntress.com/blog/huntress-blue-team-resilient-si
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, ransomware_extortion
- affected_industries: critical_infrastructure, government
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng
- affected_industries: government, critical_infrastructure
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Huntress was named a Blue Team provider for the TSA’s Resilient SI initiative—alongside CrowdStrike, Palo Alto Networks, and Cloudflare—providing 24/7 cybersecurity for US critical infrastructure.
```

#### Full body

```
Home Blog Defending Forward: Huntress Selected to Help Protect America's Critical Infrastructure Published: December 4, 2026 Defending Forward: Huntress Selected to Help Protect America's Critical Infrastructure By: Bryson Byrd Summarize with AI Summarize ChatGPT Claude Perplexity Google AI The Transportation Security Administration (TSA) and the federal Super Intelligence Force have launched Resilient SI, a program that helps operators of critical infrastructure find their security gaps and close them fast. Huntress is one of the Blue Team providers, named alongside industry titans CrowdStrike, Palo Alto Networks, and Cloudflare. Google, OpenAI, and Anthropic are also part of the initiative, supplying the SI models that power the work. By the way, if you're curious, SI stands for "Super Intelligence," which is the new name the White House gave to AI. This is a big deal, even if the TSA doesn't give you the warm and fuzzies. If it makes you think of taking your shoes off at LaGuardia, that's fair, but it's only part of their job. TSA is responsible for security across every mode of transportation , including rail, transit, highways, and pipelines. They've also been setting cybersecurity rules for years. After the Colonial Pipeline ransomware attack in 2021, TSA issued cybersecurity directives for pipeline operators, then extended them to freight rail, passenger rail, and transit, and later to airports and airlines. Huntress is certainly not the largest name on the list, but we're proud of that. We've always been about serving organizations of ALL sizes, and we don't believe security should be a luxury only for the largest corporations. We know that security for orgs of all sizes and the protection of the entire ecosystem of critical infrastructure are the only ways we can bolster the country's resilience. I'm excited that we can bring the lessons learned from years of protecting these organizations to help with this initiative to secure critical infrastructure under the TSA's umbrella. How Resilient SI Organizes the Defense Security teams have long split their work by color. Red teams play the attacker, and blue teams defend. Resilient SI borrows that model and adds a white team for operational technology (OT), the control systems that run things like pipelines and rail signals. In practice, vetted Red Team testers use AI to find exploitable flaws without knocking systems offline. White Team providers start OT work with passive monitoring, because aggressive scans can crash older control systems, and nobody wants to be the one who took a live fuel controller offline. Blue Team providers, like Huntress, handle the daily defense after that, monitoring endpoints and identities around the clock and stepping in the moment an attacker pops up. Resilient SI measures every operator against the same short baseline: patch timelines, phishing-resistant sign-in, network segmentation, safe deployment, and encryption. The program also builds on existing help, starting every operator at enrollment with free, continuous scanning of their internet-facing systems by the Cybersecurity and Infrastructure Security Agency (CISA) . Built for the Teams Outside the Fortune 500 Many of the organizations Resilient SI covers can be small. A regional airport's IT might only be the airport manager and a part-time contractor. A transit agency or water utility may sit on a shared city network with no security assigned at all. That's the reality Huntress was built for. Our founders started this company after working as cyber operators at the NSA because they kept seeing attackers go after the organizations least equipped to fight back. This shared ethos of sticking up for the underdog is part of what led me to Huntress. Today, we protect more than 300,000 organizations of all sizes, and many of them run on lean IT teams or none at all. CrowdStrike, Cloudflare, and Palo Alto Networks protect many of the world's largest companies, and they're damn good at what
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: Huntress Selected to Help Protect America's Critical Infrastructure
  - Published: 2026-12-04T21:00:00+00:00
  - Link: https://www.huntress.com/blog/huntress-blue-team-resilient-si
  - Summary: Huntress was named a Blue Team provider for the TSA’s Resilient SI initiative—alongside CrowdStrike, Palo Alto Networks, and Cloudflare—providing 24/7 cybersecurity for US critical infrastructure.

### Cluster e606492588 — score 8

- Title: ClickFix Incident Response: A No-Shame Playbook | Huntress
- Source: Huntress (detection_response_operations)
- Published: 2026-12-04T14:00:00+00:00
- Link: https://www.huntress.com/blog/clickfix-incident-response
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, web_shell_backdoor
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: web_shell_backdoor, active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
ClickFix incident response starts with one click. See Huntress data on repeat clicks, a real fake-Docker lure, and what users should do next.
```

#### Full body

```
Home Blog You Clicked. Now What? A No-Shame Playbook for ClickFix Incident Response Published: December 4, 2026 You Clicked. Now What? A No-Shame Playbook for ClickFix Incident Response By: Beth Robinson Summarize with AI Summarize ChatGPT Claude Perplexity Google AI You Clicked. Now What? A No-Shame Playbook for ClickFix Incident Response Playbook Modern cybercrime scams are designed to trick anyone, even careful users who practice good security hygiene and stay on top of security awareness training . Attackers are experts at hiding lures inside the tools and workflows you rely on every day. ClickFix is a perfect example of how they hijack our most trusted online habits without needing traditional malware or exploits. This blog looks at how ClickFix shows up in the wild and what to do after someone clicks, without blame or finger-pointing. The bigger ClickFix pattern Imagine a user in the environment you manage just fell for ClickFix. Thankfully, you were prepared and Attack Disruption from Managed Endpoint Detection and Response (EDR) stopped it fast. You start putting out the next fire in the queue until a few minutes later, the same user falls for the same ClickFix scam. Our telemetry data shows that this is a bigger pattern across the organizations we protect. Since launching Attack Disruption in April 2026, we've seen over 25,000 hosts infected by ClickFix, of which 29% saw more than one ClickFix click on the same host. "More than once" means multiple ClickFix clicks on the same host within a 10-minute window. Even more worrying are the users who clicked 11+ times. Those high-click hosts accounted for nearly 25% of all ClickFix clicks we observed in this dataset, despite making up only 337 compromised hosts, about 1.3% of the total. Figure 1: Attack Disruption ClickFix telemetry data Behind those numbers are real people doing ordinary things online. Here's what that looks like in a real-life scenario. A Google search with a ClickFix plot twist Our Security Operations Center (SOC) recently caught a ClickFix scam that began when someone searched Google for "docker" and clicked the top result, a paid ad. It landed on a page at docker[.]com-secure-sandbox-for-ai-agent[.]workers[.]dev. The address might look right at first glance, but the actual domain is workers[.]dev, with "docker.com" as a prefix the attacker added on to spoof the legitimate Docker site. Figure 2: ClickFix fake CAPTCHA page The page then asked the user to verify they were human by pasting and running a PowerShell command. This is a classic ClickFix tell, but for developers and people who self-host tools, this request feels completely routine. They install runtimes by hand and paste commands into terminals all the time, so this user followed the instructions and continued. From there, the attack chain kicked off. The first stage was built from legitimate tooling to evade endpoint defenses. The command used winget, Microsoft's own package manager, to quietly install Deno, a real and widely used JavaScript runtime, and then used Deno to run a backdoor. The attacker then added persistence through ordinary Windows features: a Run key and a scheduled task that checks in every 5 minutes and relaunches the backdoor if it dies. The attacker also set up a blockchain-hosted command-and-control (C2) network to maintain access and evade detection. All of that shady activity hinged on one single paste and a user following basic instructions that felt normal. When the lure fits your exact workflow, it's tough to know what's real and what's not. This also helps explain why the Huntress 2026 Cyber Threat Report linked ClickFix to over half of all malware loader activity. The stakes get clearer when you see what that single 'verification' step can expose. What you're actually "verifying" with ClickFix scams ClickFix opens the door for cybercriminals to sell your access and data on the dark web. They only need you to trust the initial lure page for a few seconds to potential
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: ClickFix Incident Response: A No-Shame Playbook | Huntress
  - Published: 2026-12-04T14:00:00+00:00
  - Link: https://www.huntress.com/blog/clickfix-incident-response
  - Summary: ClickFix incident response starts with one click. See Huntress data on repeat clicks, a real fake-Docker lure, and what users should do next.

### Cluster 67e3481564 — score 8

- Title: Operation Broken Ledger: Scrambaiters Take on Cybercrime
- Source: Huntress (detection_response_operations)
- Published: 2026-12-03T18:00:00+00:00
- Link: https://www.huntress.com/blog/operation-broken-ledger
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, financial_services
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_industries: financial_services, critical_infrastructure
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Operation Broke Ledger put 60+ scrambaiters, hackers, and law enforcement in Tampa for a week. See what Huntress learned fighting cybercrime as a network.
```

#### Full body

```
Home Blog Cybercrime is a business. So is stopping it. Operation Broken Ledger is what collaboration should look like. Published: December 3, 2026 Cybercrime is a business. So is stopping it. Operation Broken Ledger is what collaboration should look like. By: Marc Lean Summarize with AI Summarize ChatGPT Claude Perplexity Google AI In one week in Tampa, scambaiters, hackers and law enforcement saved more than $28 million, shut down 190 scammer systems and arrested five money mules, the people who move stolen money for scammers. They also logged 118 victim saves, cases where someone was stopped from completing the transaction a scammer was asking them to make. Every industry has its hackathons, where people come together to build software and solve problems. Matt Caldwell AnyDesk, Jim Browning, and Scammer Payback asked what would happen if they built an anti-hackathon: a room full of people working together against the criminals who are robbing people blind right under our noses. Their plan was to bring scambaiters together with leading cyber companies to identify threats, trace them back to the attackers, protect people's money, and bring criminals to justice. The community to do it already existed: an underground network of YouTubers and ethical hackers who put their time, energy, and safety on the line to take a bite out of cybercrime one scammer at a time. What is scambaiting? For those wondering, here's how I explained it to my mom and my kids: scambaiters hack scammers' systems, waste scammers' time on camera, collect evidence, and keep money out of bad guys' hands. (FWIW, my mom and kids had the same reaction: "Neat!") Huntress helped make it happen, alongside AnyDesk and Netcraft, and we put our people and our product in the room. More than 60 scambaiters, hackers, and law enforcement spent the week identifying adversary behavior, building new ways to stop attacks, and helping bring criminals to justice, and the first-hand insight we gained goes into what we offer more than 300,000 businesses. Figure 1: Matt Caldwell and Jim Browning presenting on stage at Operation Broken Ledger The business of cybercrime This week, Huntress is declaring cybercrime the business of the year. Cybercrime is projected to cost the world over $10 trillion this year. To put that in perspective, the world's 10 largest companies are only bringing in around $3 trillion in revenue this year. The full numbers are here . We saw that firsthand at Operation Broken Ledger. The people in that room spend their days inside these operations, and what they described looks a lot like a company: an org chart, tiers of staff, and a sales team. John Hammond, Huntress's Senior Principal Security Researcher and the host of _declassified , watched a CCTV feed from one cybercrime call center, an army of people working the phones nonstop, and it was only one of many. When an agent decides a caller isn't going to pay, he said, the call gets passed to another tier: "There's a chain of command. There's an org chart." His summary: "It is an underground economy. It is an enterprise. It is a business." Pierogi, one of the creators in the room, described the big operations he keeps looking for: a real business by day and a scam call center at night, with guards on the gate. Many have dispersed, he said, into what he calls a work-from-home "hub and spoke" model. Jim, the "Godfather of Scambaiting" on YouTube and a featured guest on the inaugural _declassified episode, investigated an operation where different teams handled different stages of the fraud like a sales team: one pushed for the first payment, and another promised to recover the money the victim had lost, which set up a second scam. From the victim's side, he put it this way: "For them, you are a bank account number. You are not a person." But what I saw in Tampa is the other half of that story, which is what it looks like when people fight an industry the way it operates, as a network. Figure 2: John Hammond c
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: Operation Broken Ledger: Scrambaiters Take on Cybercrime
  - Published: 2026-12-03T18:00:00+00:00
  - Link: https://www.huntress.com/blog/operation-broken-ledger
  - Summary: Operation Broke Ledger put 60+ scrambaiters, hackers, and law enforcement in Tampa for a week. See what Huntress learned fighting cybercrime as a network.

### Cluster 9135ff7266 — score 8

- Title: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations
- Source: Huntress (detection_response_operations)
- Published: 2026-12-03T14:00:00+00:00
- Link: https://www.huntress.com/blog/device-code-phishing-m365-registrations
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Microsoft Entra

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_products: Microsoft 365, Microsoft Entra, Microsoft SharePoint
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_products: Microsoft Entra, Microsoft 365, Microsoft SharePoint
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Huntress is tracking an active device code phishing campaign resulting in hundreds of rogue device registrations in M365 environments
```

#### Full body

```
Home Blog M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations Published: December 3, 2026 M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations By: Andrea Hatcher Matt Poto Andrew Schwartz Summarize with AI Summarize ChatGPT Claude Perplexity Google AI Key Takeaways Huntress is tracking an active device code phishing campaign resulting in hundreds of rogue device registrations in Microsoft 365 environments using a recognizable naming pattern: MH- followed by 16 uppercase hex characters. In November 2026, we observed 468 rogue device registrations tied to this campaign, across 326 identities in 305 organizations. After stealing session tokens via device code phishing, the threat actor appears to be leveraging the ROADtools public toolkit to register devices in victims' Entra ID environments. Once inside a compromised environment, the threat actor usually logged into Azure Active Directory and Microsoft Office, often pivoting to access resources such as OneDrive, SharePoint, or Exchange. Password resets alone do not remove the threat actor's access–the rogue device must be deleted from the M365 environment manually. We are simultaneously tracking two other clusters of rogue device registrations that may or may not be attributed to the same threat actor. Background Huntress is tracking an active device code phishing campaign wherein the threat actor registers their own Windows devices to compromise victims' Microsoft 365 environments. Throughout November 2026, we observed 468 registrations across 326 identities in 305 organizations. The threat actor appears to work weekdays; very few registrations occurred during the weekends. Most devices follow the same naming pattern beginning with MH- , and report the same Windows build, which makes the campaign easy to hunt for. Figure 1: The number of rogue device registrations, identities compromised, and organizations affected in the first two weeks of the campaign we tracked. How we discovered the campaign Huntress Managed ITDR collects Microsoft 365 and Entra ID audit logs for our partners' tenants, including every device registration and the device details that come with it: name, reported Windows build, join type, and hardware identifiers. Huntress Managed EDR also ingests Microsoft Defender XDR incidents through its Microsoft Defender integration. The campaign surfaced where those two sources meet; Defender flagged accounts for device code phishing and suspicious device registration, and on the same accounts the Entra audit logs showed a new device that reported a tool's default Windows build and carried no hardware identifiers. Pivoting on those device details across every tenant we monitor turned single alerts into a pattern: the same MH- naming scheme, the same build, and in some cases the exact same device name, across hundreds of organizations. What the devices look like Most device names begin with MH- followed by 16 uppercase hex characters, such as MH-51FB898341CEA47A . Every registration we found was joined to Entra ID and reported Windows build 10.0.19041.928. That build is the default hardcoded in ROADtools , a public toolkit for Entra ID that can register devices. 10.0.19041.928 corresponds to Windows 10 version 2004, which left Microsoft servicing in 2021. A legitimate, patched Windows machine would not report this build. MH- registrations The same device names show up in unrelated organizations. 46 names beginning with MH- were registered in more than one organization. Some names stay in use for more than a week, while others hit several organizations within two hours. We don't know how the names are generated or why some get reused. Below is a list of MH- device names registered in more than one organization. Device name Organizations Days in use MH-51FB898341CEA47A 24 10 MH-AD72DAD766A59028 18 3 MH-4AE06D5094ABCAD7 17 7 MH-F80EA97CA5FB3E90 14 2 MH-0355F2C9C8243D00 6 1 MH-0A25978CCAE9BF67 6 9 MH-88FC3793D7
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations
  - Published: 2026-12-03T14:00:00+00:00
  - Link: https://www.huntress.com/blog/device-code-phishing-m365-registrations
  - Summary: Huntress is tracking an active device code phishing campaign resulting in hundreds of rogue device registrations in M365 environments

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

### Cluster 5cf19e9913 — score 8

- Title: Liberty Mutual investigates data breach after hackers email customers
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-06T21:01:30+00:00
- Link: https://www.bleepingcomputer.com/news/security/liberty-mutual-investigates-data-breach-after-hackers-email-customers/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, ransomware_extortion
- affected_industries: education, financial_services, healthcare
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, data_breach
- affected_industries: healthcare, financial_services, education
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Liberty Mutual is investigating a data breach involving a third-party vendor after a new data extortion group known as Redwire began emailing customers, claiming to have stolen and leaked their personal information. [...]
```

#### Full body

```
Liberty Mutual investigates data breach after hackers email customers By Lawrence Abrams December 6, 2026 04:01 PM 3 Liberty Mutual is investigating a data breach involving a third-party vendor after a new data extortion group known as Redwire began emailing customers, claiming to have stolen and leaked their personal information. The company is one of the largest property and casualty insurers in the United States, offering homeowners, auto, and commercial insurance. In emails sent to Liberty Mutual customers on Friday and seen by BleepingComputer, the threat actors claim to have stolen insurance records containing customers' names, home addresses, property details, conditions, and claim information. The hackers also claim to have stolen photographs of customers' homes, including interiors, exteriors, and roofs, taken during the insurer's home-scan process. "We contacted Liberty Mutual privately to contain this but they decided that your sensitive details are not worth some money," the email reads. "So now your records, among 165,000 other customer records and 257,000 home photos, are published on the dark web." Redwire email sent to Liberty Mutual customers Source: BleepingComputer The emails do not demand payment but instead direct recipients to Redwire's dark web extortion site, where the threat actors claim to have published 47 GB of data stolen from the insurer. The listing claims the leaked data consists of 165,014 insurance project records and 257,063 photographs of customers' homes. Liberty Mutual listed on Redwire's data leak site Source: BleepingComputer When contacted by BleepingComputer, Liberty Mutual confirmed it is investigating a security incident involving a third-party vendor customers use to submit photographs for homeowners insurance claims. "Safeguarding our company data is a critical priority we take seriously. We are aware of a situation affecting a third-party vendor used for photo submission in our mobile app's homeowners claims experience, and we are actively investigating," Liberty Mutual told BleepingComputer. "This is limited to customers who submitted photos for homeowners claims through that third-party service in the app. Photos shared through other channels, such as text message or email, are not affected." Liberty Mutual says the incident had no operational impact on its systems and that it suspended access to the third-party vendor in its mobile claims application after learning of the incident. BleepingComputer asked Liberty Mutual to identify the third-party vendor but received no response. The company has not confirmed how many customers were affected or the extent of the allegedly stolen data. Redwire is a new data-theft extortion gang that threatens to publicly release stolen data unless organizations pay a ransom. According to an FAQ on the group's dark web site, the threat actors claim that companies that pay will receive deletion logs containing SHA256 hashes and timestamps, a vulnerability report detailing how the hackers gained access, and, if needed, a copy of the stolen data. Redwire has also listed several healthcare organizations on its extortion site, claiming it stole millions of records. BleepingComputer has seen similar emails from the threat actors about an alleged breach at the University of Rochester Medical Center (URMC), in which the group claims to have leaked 3.4 million medical research and survey records. According to the emails, the stolen records relate to research into cancer, HIV and sexual health, mental health and depression, suicide, pregnancy and women's health, tobacco and alcohol use, and genetics. It is unclear whether the alleged healthcare breaches are linked to the compromise of a common third-party service provider. BleepingComputer contacted the healthcare organizations regarding Redwire's claims but has not received responses at the time of publication. The disclosure comes as another insurance giant, Principal Financial Group, confirmed it suffere
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Liberty Mutual investigates data breach after hackers email customers
  - Published: 2026-12-06T21:01:30+00:00
  - Link: https://www.bleepingcomputer.com/news/security/liberty-mutual-investigates-data-breach-after-hackers-email-customers/
  - Summary: Liberty Mutual is investigating a data breach involving a third-party vendor after a new data extortion group known as Redwire began emailing customers, claiming to have stolen and leaked their personal information. [...]

### Cluster 9c460436e6 — score 8

- Title: Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-03T06:44:42+00:00
- Link: https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-136858

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-136858, CVE-2026-63077
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: supply_chain
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-136858, CVE-2026-63077
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
JetBrains on Wednesday disclosed a critical security flaw impacting on-premises versions of TeamCity that could be exploited to bypass authentication and take over authorized build agents. The vulnerability, tracked as CVE-2026-136858, carries a CVSS score of 9.1 out of a maximum of 10.0. "If exploited, this vulnerability may allow an unauthenticated attacker who can reach a TeamCity server
```

#### Full body

```
Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication  Ravie Lakshmanan  Dec 03, 2026 DevOps / Vulnerability JetBrains on Wednesday disclosed a critical security flaw impacting on-premises versions of TeamCity that could be exploited to bypass authentication and take over authorized build agents. The vulnerability, tracked as CVE-2026-136858 , carries a CVSS score of 9.1 out of a maximum of 10.0. "If exploited, this vulnerability may allow an unauthenticated attacker who can reach a TeamCity server over HTTP(S) to impersonate an existing authorized build agent," JetBrains said in an alert. "An attacker could intercept builds, access build secrets, and tamper with build results and artifacts." "A successful exploitation could displace a legitimate build agent and intercept builds assigned to it. This can expose credentials and other secrets passed to the agent. An attacker could also falsify build results or publish tampered artifacts. Downstream builds that consume those artifacts could execute attacker-supplied code." The attacker does not require authentication or a TeamCity user account, the company said. All TeamCity On-Premises versions are vulnerable to the flaw. It has been patched in versions 2026.1.7, 2026.2.3, and 2026.3. Customers are recommended to update their servers to one of the patched versions. JetBrains has also made a security patch plugin available for those who are unable to apply the update without restarting the TeamCity server. The plugin is available for TeamCity 2021.2 or later. No action is required for TeamCity Cloud users. As additional mitigation, the company is advising that users configure their reverse proxy to allow requests to /app/agents and its subpaths only from IP addresses where they expect legitimate build agents to originate. "Include the outbound addresses used by cloud agents and any NAT gateways they connect through," it noted. JetBrains also noted that there is no evidence of active exploitation of the flaw. It credited security researcher Jiawei Guo for responsibly disclosing the issue on November 24, 2026. The disclosure comes nearly four months after another critical vulnerability in the same product ( CVE-2026-63077 , CVSS score: 9.8), was weaponized in real-world attacks, according to the U.S. Cybersecurity and Infrastructure Security Agency (CISA). Update In a post shared on X, watchTowr said it's "already observing attempted exploitation of the latest JetBrains TeamCity Authentication Bypass, tracked as CVE-2026-136858," adding "exploitation requires the successful guess of an active build agent ID, but it's not a material barrier, as agents start at '1.'" "Successful exploitation allows an attacker to impersonate and take control over a build agent in as little as two HTTP requests, allowing them to intercept and see its builds, and secrets," watchTowr head of threat intelligence, Jake Knott, said in a statement. "The attackers we've captured so far trying their luck are trying to guess the ID numbers of long-running and commonly numbered build agents, which is the only real prerequisite for exploitation, and it’s not particularly hard, as they start at '1' and go upwards." The same attacker has been previously linked to successful exploitation of the PHP2Shell vulnerabilities against a Palo Alto Networks PAN-OS device in watchTowr's honeypot network, indicating that the attacker is going after high-impact vulnerabilities. "We recommend organizations update to the latest version where possible, or apply the security patch plugin released by JetBrains," Knott added. "If patching is not possible, restricting access to the '/app/agents/' endpoints is an effective mitigation." Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Authentication bypass , CI/CD Security , DevOps , JetBrains , Supply Chain Security , Vulner
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication
  - Published: 2026-12-03T06:44:42+00:00
  - Link: https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html
  - Summary: JetBrains on Wednesday disclosed a critical security flaw impacting on-premises versions of TeamCity that could be exploited to bypass authentication and take over authorized build agents. The vulnerability, tracked as CVE-2026-136858, carries a CVSS score of 9.1 out of a maximum of 10.0. "If exploited, this vulnerability may allow an unauthenticated attacker who can reach a TeamCity server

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

### Cluster 0029fe165a — score 8

- Title: DoorDash Hit by AI Attack, Customer Data Breached
- Source: Infosecurity Magazine (cyber_news_breach_reporting)
- Published: 2026-12-04T15:00:00+00:00
- Link: https://www.infosecurity-magazine.com/news/doordash-ai-attack-data-breached/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng, ransomware_extortion
- actor_attribution: Black Basta
- affected_industries: financial_services, telecommunications
- affected_products: Anthropic/Claude, Microsoft 365, PyPI
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, data_breach
- actor_attribution: Black Basta
- affected_industries: financial_services, telecommunications
- affected_products: PyPI, Microsoft 365, Anthropic/Claude
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Food delivery giant DoorDash said customer contact details and some delivery information was accessed after attackers use AI tools to gain initial access
```

#### Full body

```
Infosecurity Magazine Home » News » DoorDash Hit by AI Attack, Customer Data Breached DoorDash Hit by AI Attack, Customer Data Breached News 4 December 2026 Written by James Coker Deputy Editor , Infosecurity Magazine Follow @ReporterCoker Food delivery giant DoorDash has been hit by an AI-enabled cyber-attack, resulting in customer data being compromised. The company revealed in an update on December 3 that the vast majority of impacted data was customer contact information, such as names, email addresses, phone numbers and delivery addresses or drop-off locations. “For a relatively small subset of Dashers, the number of deliveries made or assigned, date of first delivery, and information regarding certain referral bonus amounts may have been accessed,” DoorDash wrote. No “full” bank account information, payment card information or passwords were accessed by the attackers, the firm confirmed. No details have been provided on the number of customers whose data has been affected by the incident. Customers have been advised to be alert to phishing and other scam activity involving their data. Law enforcement has been informed of the data breach and DoorDash has engaged a cybersecurity company to assist with its response. The incident took place in November, although an exact timeframe was not provided AI Used to Compromise DoorDash Systems DoorDash said it found signs that attackers used automated tools to gain access to its systems. The online delivery service added that it has contained the incident and patched the affected systems – suggesting initial access was achieved via a compromised vulnerability. “AI is changing how attacks happen and how companies defend against them. We were already using AI to find and fix vulnerabilities, and we’re expanding that work and applying lessons from this incident to help make our systems more secure,” the company wrote. DoorDash added that it has no evidence to indicate the identity or motive of the unauthorized actors. DoorDash services are available in over 40 countries worldwide, including the US, Canada, Australia, and New Zealand. It expanded its reach to the UK in 2026 after acquiring food delivery firm Deliveroo in 2025. The firm reportedly holds a 56-65% share of the US food delivery market. You may also like DoorDash Confirms Data Breach Exposing Customer Personal Information News 18 November 2025 A Big Problem for Small Business: Why Companies of All Sizes must be Cybercrime Savvy Opinion 7 February 2017 Barts Health Seeks High Court Ban After Oracle EBS Breach News 8 December 2025 Southern Water Confirms Data Breach Following Black Basta Claims News 25 January 2024 Outbound Email Errors Cause 93% Increase in Breaches News 16 September 2020 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice Top 10 Cyber-Attacks of 2026 News Feature 3 December 2026 1 Three Zero-Click Vulnerabilities Discovered in Microsoft 365 Copilot News 4 December 2026 2 NSA Calls for “Immediate” Transition to Post-Quantum Cryptography News 3 December 2026 3 DevGating PyPI Malware Hides Until it Reaches Developers News 2 December 2026 4 CyberStrikeAI Used to Compromise ISP and Access Customer Data in Minutes News 2 December 2026 5 FBI Launches Countershift to Combat AI Cyber-Attacks Using ARTEX-Like Tools News 1 December 2026 6 Chinese, North Korean Hackers Adopt ARTEX AI Offensive Framework News 26 November 2026 1 Experts Urge Firms to Continue PQC Transition Amid Anthropic Rumors News 1 December 2026 2 UK Plans Ransomware Payment Ban and Mandatory Reporting For Firms News 3 December 2026 3 NSA Calls for “Immediate” Transition to Post-Quantum Cryptography News 3 December 2026 4 The AI Exploit Race: Preparing for Faster Threats and Tougher Regulation Webinar 15:00 — 16:00, 2 December 2026 5 New Balance Japan Discloses Cyber Incident Affecting Online Store Customers News 30 November 2026 6 How to Use Context to Make Better Security Decisions, Whatever the Tools Webinar 15:00 — 16:00, 3 De
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: DoorDash Hit by AI Attack, Customer Data Breached
  - Published: 2026-12-04T15:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/doordash-ai-attack-data-breached/
  - Summary: Food delivery giant DoorDash said customer contact details and some delivery information was accessed after attackers use AI tools to gain initial access

### Cluster b590bf85ec — score 8

- Title: Ransomware Attacks Hit Record Monthly High in November
- Source: Infosecurity Magazine (cyber_news_breach_reporting)
- Published: 2026-12-03T14:00:00+00:00
- Link: https://www.infosecurity-magazine.com/news/ransomware-attacks-record-november/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, ransomware_extortion
- actor_attribution: Medusa
- affected_industries: critical_infrastructure, healthcare, manufacturing_industrial, retail_ecommerce
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng
- actor_attribution: Medusa
- affected_industries: healthcare, critical_infrastructure, manufacturing_industrial, retail_ecommerce
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Comparitech recorded 1122 claimed ransomware attacks in November, a 7.4% increase from October, with N0n emerging as the most active group
```

#### Full body

```
Infosecurity Magazine Home » News » Ransomware Attacks Hit Record Monthly High in November Ransomware Attacks Hit Record Monthly High in November News 3 December 2026 Written by James Coker Deputy Editor , Infosecurity Magazine Follow @ReporterCoker Ransomware attacks hit their highest ever monthly volume in November, overtaking the previous record set in October 2026, a new analysis by Comparitech has found. The researchers recorded 1122 claimed attacks in November, which represents a 7.4% rise on the 1040 attacks listed by ransomware groups in October. Of the 1122 claimed attacks, 74 have so far been confirmed by the victim organizations. Commenting on the findings, Rebecca Moody, head of data research at Comparitech, warned that there are no signs that the growth in ransomware attacks is abating. “As we head into the final month of the year, we already know that 2026 is going to be a record-breaking year for ransomware, but by just how big a margin remains to be seen. In just over a day, December has already seen over 120 claims from ransomware groups, including 31 named victims from N0n and 34 from The Gentlemen," she said. Read now: Q3 2026 Sets New Record for Ransomware Attacks Number of confirmed and unconfirmed ransomware attacks from January 2024 to November 2026. Source: Comparitech There was a significant jump in attacks affecting healthcare organizations during the month. This was comprised of an 8% month-on-month rise on attacks on healthcare providers and a 41% growth in attacks on healthcare businesses – companies operating in the health sector but not offering direct care. N0n Emerges as Most Active Ransomware Group The report , published on December 2, found that ransomware group N0n claimed the most ransomware attacks in November, at 124, overtaking Qilin and The Gentlemen who had dominated the preceding months . N0n is a relatively new ransomware group, which was first observed in September. The Comparitech researchers revealed that N0n actually made a total of 180 claims in the month, but have only named victims in 124 of those at the time of writing. “N0n tends to tease the release of a victim with a post that includes the victim’s industry and country location a week before it publishes the company’s full name. This is likely to put pressure on the victim to pay up before the full name and data is released. For example, on November 11 it posted an unnamed victim as “fashion and home retail · United Kingdom” before releasing the full name (Next plc) a week later,” they explained. The Gentlemen claimed the second highest number of attacks in November, at 116, which is an 18% drop compared with October. The actor also had the highest number of confirmed attacks, with victims including German manufacturer Sielke, Danish technology company MailMak A/S and Japanese technology company Eicoh Co., Ltd. In third place was INC with 82 attacks, up by 183% from October. Inc was followed by Qilin with 78 claimed attacks, which was a significant 40% decline compared to the previous month. A number of new ransomware groups also claimed attacks in November. These included PixelLeaks (43), Soul (29), Aoqin (20), Inception (14) and Curious Worm (13). Moody commented: “N0n's rapid entry into the threat landscape demonstrates how AI is enabling groups (new and old) to escalate their operations to an entirely different level. Groups are able to exploit vulnerabilities, find leaked credentials, and send phishing emails in next to no time.” You may also like Over 500 Critical Infrastructure Organizations Hit by Medusa Ransomware News 19 August 2026 Ransomware Surges in July After Q2 Lull News 7 August 2026 Medusa Ransomware Claims 40+ Victims in 2025, Confirmed Healthcare Attacks News 7 March 2025 14 Million Patients Impacted by US Healthcare Data Breaches in 2024 News 24 September 2024 Healthcare Hit by a Fifth of Ransomware Incidents News 21 August 2024 What’s Hot on Infosecurity Magazine? Read Shared Watched Editor's Choice T
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Ransomware Attacks Hit Record Monthly High in November
  - Published: 2026-12-03T14:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/ransomware-attacks-record-november/
  - Summary: Comparitech recorded 1122 claimed ransomware attacks in November, a 7.4% increase from October, with N0n emerging as the most active group

### Cluster b6e786106d — score 8

- Title: Four AWS containment workflows that run on one analyst approval
- Source: Elastic Security Labs (detection_response_operations)
- Published: 2026-12-04T15:30:00+00:00
- Link: https://www.elastic.co/security-labs/blog/aws-remediation-workflows-analyst-approval
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: AWS

#### Cluster taxonomy (union across members)
- affected_products: AWS
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_products: AWS
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
AWS remediation runs from the alert, with no Lambda in between. Elastic Workflows signs its own AWS API calls, deactivates IAM keys, quarantines EC2 interfaces, restarts CloudTrail or blocks public S3, then checks AWS to confirm the change.
```

#### Full body

```
Blog Four AWS containment workflows that run on one analyst approval AWS remediation runs from the alert, with no Lambda in between. Elastic Workflows signs its own AWS API calls, deactivates IAM keys, quarantines EC2 interfaces, restarts CloudTrail or blocks public S3, then checks AWS to confirm the change. December 04, 2026 Bryan Porras Blanch Tal Borenstein Cloud Security AI & Automation Integrations & Tools Jump to Share Elastic Workflows now signs its own AWS API requests. One step, aws.request , reaches AWS Identity and Access Management (IAM), Amazon Elastic Compute Cloud (EC2), Amazon Simple Storage Service (S3), AWS CloudTrail, Amazon CloudWatch Logs , Amazon GuardDuty, and AWS Security Hub in Elastic 9.7, with no AWS Lambda function to deploy or maintain. We used it to publish four AWS remediation workflows in the Elastic Workflows Template Library: Deactivate a compromised IAM access key. Quarantine an EC2 network interface. Restart a stopped CloudTrail. Apply all four S3 Block Public Access controls. Each one pulls its target from the alert and shows an analyst the exact action against current AWS state. Nothing changes until that analyst approves the action. The workflow then reads the target back from AWS, and the execution fails if the state is wrong. Key takeaways Elastic Security alerts can supply AWS resource context directly to a remediation workflow. A human-in-the-loop (HITL) gate keeps an analyst in control before a consequential cloud change. A dedicated, least-privilege connector limits what each workflow can modify. Approved mutations are followed by AWS read-back and explicit verification. Across IAM, EC2, CloudTrail, and S3, invalid targets and unsuccessful verification fail visibly instead of appearing as successful remediation. The AWS connector signs any AWS API call Until now, getting a workflow in Elastic Workflows to act in AWS meant one of two things: We had a connector for that specific service, like Lambda or CloudWatch. Or you deployed a Lambda function in your own account to make the call for you. The second option works, but it’s one more piece of code to deploy and secure, as well as maintain, before the workflow can do anything. The reason is request authentication; that is, AWS API requests made with IAM credentials must be signed with AWS Signature Version 4 (SigV4), using the credentials, request contents, and current time. An unauthenticated HTTP session cannot do that for you. The new AWS connector works by letting you store a valid AWS access key ID and secret access key once, and every request a workflow sends through the connector is signed for you. It isn't tied to one service; IAM, EC2, S3, CloudTrail, CloudWatch Logs, Security Hub, GuardDuty, or other AWS service APIs can be called through the same connector. To set it up, create an AWS connector in Kibana and paste in the keys. The Test button sends an AWS Security Token Service (STS) API call for GetCallerIdentity ( basically, AWS Who am I? ), so you know that the keys work before any workflow runs: Successful test execution of the AWS connector in Kibana showing STS GetCallerIdentity verification. In Workflows, the connector is a single step , aws.request , and it’s available starting with Elastic 9.7. The step is built in, so there’s nothing else to install or deploy. How do I call an AWS API from Workflows? You describe the AWS call in YAML, as an aws.request step in your workflow. If you’re new to Workflows, you can start with Building automation with Elastic Workflows . The step builds the URL and signs the request, and then it sends it. You can set the following fields: service : The AWS service, as it appears in its hostname; for example, iam , ec2 , s3 , or logs . region : For example, us-east-1 . Leave it out for global services, like IAM. method : GET (the default), POST , PUT , PATCH , DELETE , or HEAD . path : The request path. It defaults to / . query : Query string parameters. headers : Extra headers, such as
```

#### Corroborating sources (1)

- **Elastic Security Labs** (detection_response_operations)
  - Title: Four AWS containment workflows that run on one analyst approval
  - Published: 2026-12-04T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/aws-remediation-workflows-analyst-approval
  - Summary: AWS remediation runs from the alert, with no Lambda in between. Elastic Workflows signs its own AWS API calls, deactivates IAM keys, quarantines EC2 interfaces, restarts CloudTrail or blocks public S3, then checks AWS to confirm the change.

### Cluster d72e8c9c7d — score 8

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
