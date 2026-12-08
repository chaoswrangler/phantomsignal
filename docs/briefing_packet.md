# PHANTOMSignal Briefing Packet

- Generated: 2026-12-08T22:29:17.012738+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 86
- Feeds OK: 81
- Total items in window: 481
- Total clusters raw: 221
- Total clusters in packet: 80
- Dropped low score: 87
- Dropped overflow: 54

## Cohort metadata

### threat_research_primary
- Description: Primary vendor and research-team intelligence with strong technical depth.
- Source count: 15
- Weight: 10

### government_authoritative
- Description: Authoritative English-language public-sector sources for advisories, vulnerabilities, standards, and public guidance.
- Source count: 4
- Weight: 9

### vendor_security_advisories
- Description: First-party product security advisories: affected versions, fixes, and vendor-confirmed exploitation.
- Source count: 5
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
  - In window count: 5
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Sekoia** (threat_research_primary)
  - URL: https://blog.sekoia.io/feed/
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **Trend Micro Research** (threat_research_primary)
  - URL: https://newsroom.trendmicro.com/news-releases?pagetemplate=rss&category=787
  - Status: ok
  - Item count: 25
  - In window count: 0
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 1
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 28
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 5
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 2
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **Assetnote** (offensive_vulnerability_research)
  - URL: https://www.assetnote.io/resources/research/rss.xml
  - Status: ok
  - Item count: 78
  - In window count: 0
- **watchTowr Labs** (offensive_vulnerability_research)
  - URL: https://labs.watchtowr.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 27
  - In window count: 5
- **Red Canary** (detection_response_operations)
  - URL: https://redcanary.com/feed/
  - Status: ok
  - Item count: 10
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
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 13
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Black Hills Information Security** (detection_response_operations)
  - URL: https://www.blackhillsinfosec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
  - In window count: 6
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 2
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
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 7
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 6
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://cloudblog.withgoogle.com/topics/threat-intelligence/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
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
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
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
- **The Record** (cyber_news_breach_reporting)
  - URL: https://therecord.media/feed
  - Status: ok
  - Item count: 5
  - In window count: 5
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **BleepingComputer** (cyber_news_breach_reporting)
  - URL: https://www.bleepingcomputer.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 15
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 20
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 0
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
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 24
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
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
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
  - In window count: 5
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 27
- **tl;dr sec** (practitioner_analysis)
  - URL: https://tldrsec.com/feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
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
  - In window count: 5

## Affinity groups (themes)

### CVE-2026-42897 exploitation activity
- Anchor signal: CVE-2026-42897
- Theme key: cve-2026-42897
- Cluster count: 2
- Article count: 5
- Cohesion: 0.553
- Shared strong signals: CVE-2026-42897
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day, active_exploitation
  - cve_ids: CVE-2026-145693, CVE-2026-42897
  - urgency_signals: actively_exploited, zero_day
- Cluster IDs: 1d936f2400, 35d4dfcbba
- Links:
  - https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
  - https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-mitigate-exploited-exchange-flaw-by-thursday/

### CVE-2026-145693 exploitation activity
- Anchor signal: CVE-2026-145693
- Theme key: cve-2026-145693
- Cluster count: 2
- Article count: 5
- Cohesion: 0.553
- Shared strong signals: CVE-2026-145693
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day, active_exploitation
  - cve_ids: CVE-2026-145693, CVE-2026-42897
  - urgency_signals: actively_exploited, zero_day
- Cluster IDs: 1d936f2400, 35d4dfcbba
- Links:
  - https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
  - https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-mitigate-exploited-exchange-flaw-by-thursday/

### Linux kernel vulnerability activity
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 3
- Article count: 5
- Cohesion: 0.207
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Linux kernel, OpenAI/ChatGPT
  - urgency_signals: poc_available, preauth_unauth
- Cluster IDs: 7e947a0503, 25779ecf76, 62bc433269
- Links:
  - https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
  - https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html
  - https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html
  - https://www.helpnetsecurity.com/2026/12/08/microsoft-ai-finds-windows-vulnerabilities/

### CVE-2026-58072 exploitation activity
- Anchor signal: CVE-2026-58072
- Theme key: cve-2026-58072
- Cluster count: 2
- Article count: 2
- Cohesion: 0.208
- Shared strong signals: CVE-2026-58072
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - cve_ids: CVE-2026-58072
  - urgency_signals: actively_exploited
- Cluster IDs: 2c5b2b4c99, c5b960fae9
- Links:
  - https://orca.security/resources/blog/10-veeam-and-openemr-vulnerabilities-under-active-exploitation-in-multi-stage-attacks/
  - https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html

### Microsoft Defender vulnerability activity
- Anchor signal: Microsoft Defender
- Theme key: microsoft-defender
- Cluster count: 2
- Article count: 2
- Cohesion: 0.2
- Shared strong signals: Microsoft Defender
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft Defender
- Cluster IDs: 1cb891a4c3, 4e68b06608
- Links:
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125568
  - https://www.bleepingcomputer.com/news/security/when-there-is-no-patch-five-layers-an-msp-needs-against-zero-day-attacks/

### Microsoft SharePoint vulnerability activity
- Anchor signal: Microsoft SharePoint
- Theme key: microsoft-sharepoint
- Cluster count: 2
- Article count: 2
- Cohesion: 0.2
- Shared strong signals: Microsoft SharePoint
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft SharePoint
- Cluster IDs: 73aaefb3ea, 4e68b06608
- Links:
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333
  - https://www.bleepingcomputer.com/news/security/when-there-is-no-patch-five-layers-an-msp-needs-against-zero-day-attacks/

## Forward signals

### Novelty
- Novel cves: 20
  - CVE-2026-141517 (first seen via AWS Security Bulletins at 2026-12-08T20:27:26+00:00, cluster be0916b3f6)
  - CVE-2026-142134 (first seen via AWS Security Bulletins at 2026-12-08T20:27:26+00:00, cluster be0916b3f6)
  - CVE-2026-144226 (first seen via AWS Security Bulletins at 2026-12-08T20:27:26+00:00, cluster be0916b3f6)
  - CVE-2026-146623 (first seen via AWS Security Bulletins at 2026-12-08T20:27:26+00:00, cluster be0916b3f6)
  - CVE-2026-122613 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster b517bffdd8)
  - CVE-2026-128173 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster b517bffdd8)
  - CVE-2026-139923 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster b517bffdd8)
  - CVE-2026-139925 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster b517bffdd8)
  - CVE-2026-144362 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster b517bffdd8)
  - CVE-2026-144363 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster b517bffdd8)
  - CVE-2026-145709 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster b517bffdd8)
  - CVE-2026-135314 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster 92677cdf4e)
  - CVE-2026-70061 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster 92677cdf4e)
  - CVE-2026-135312 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster 75f6461fc4)
  - CVE-2026-136567 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster dfae7ec6d8)
  - CVE-2026-136576 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster 53e1cebe45)
  - CVE-2026-122599 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster 5e3d83d072)
  - CVE-2026-139922 (first seen via Microsoft Security Update Guide at 2026-12-08T16:00:00+00:00, cluster 5e3d83d072)
  - CVE-2026-124981 (first seen via CISA Advisories at 2026-12-08T12:00:00+00:00, cluster eb3eadc8bc)
  - CVE-2026-117672 (first seen via CISA Advisories at 2026-12-08T12:00:00+00:00, cluster 69385e250b)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (0)

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-145693 + Microsoft 365 (cluster 1d936f2400, first observation: True)
- Pair: CVE-2026-42897 + Microsoft 365 (cluster 1d936f2400, first observation: True)
- Pair: CVE-2026-139934 + Azure (cluster 89190a1d23, first observation: True)
- Pair: CVE-2026-80325 + Azure (cluster 89190a1d23, first observation: True)
- Pair: CVE-2026-80326 + Azure (cluster 89190a1d23, first observation: True)
- Pair: CVE-2026-87887 + cPanel (cluster 9af7e5894f, first observation: True)
- Pair: CVE-2026-114938 + Palo Alto Networks (cluster c59b1aff7a, first observation: True)
- Pair: CVE-2026-141517 + AWS (cluster be0916b3f6, first observation: True)
- Pair: CVE-2026-141517 + Apple iOS/macOS (cluster be0916b3f6, first observation: True)
- Pair: CVE-2026-142134 + AWS (cluster be0916b3f6, first observation: True)
- Pair: CVE-2026-142134 + Apple iOS/macOS (cluster be0916b3f6, first observation: True)
- Pair: CVE-2026-144226 + AWS (cluster be0916b3f6, first observation: True)
- Pair: CVE-2026-144226 + Apple iOS/macOS (cluster be0916b3f6, first observation: True)
- Pair: CVE-2026-146623 + AWS (cluster be0916b3f6, first observation: True)
- Pair: CVE-2026-146623 + Apple iOS/macOS (cluster be0916b3f6, first observation: True)

### Drift (0)

### Persistence (7)
- cve_ids: CVE-2026-119618 (weeks observed: 4, cluster 25779ecf76)
- cve_ids: CVE-2026-114938 (weeks observed: 3, cluster c59b1aff7a)
- cve_ids: CVE-2026-123007 (weeks observed: 3, cluster ec2d838b3e)
- cve_ids: CVE-2026-123633 (weeks observed: 3, cluster ec2d838b3e)
- cve_ids: CVE-2026-129448 (weeks observed: 3, cluster 25779ecf76)
- cve_ids: CVE-2026-90436 (weeks observed: 3, cluster 25779ecf76)
- cve_ids: CVE-2026-20362 (weeks observed: 3, cluster efaeb0549c)

### Tier inversion (10)
- **CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package**
  - Cluster: be0916b3f6
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-141517, CVE-2026-142134, CVE-2026-144226, CVE-2026-146623
- **CVE-2026-128173 Microsoft Exchange Online Remote Code Execution Vulnerability**
  - Cluster: b517bffdd8
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-122613, CVE-2026-128173, CVE-2026-139923, CVE-2026-139925, CVE-2026-144362, CVE-2026-144363, CVE-2026-145709
- **CVE-2026-70061 Windows iSCSI Remote Code Execution Vulnerability**
  - Cluster: 92677cdf4e
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-135314, CVE-2026-70061
- **CVE-2026-135312 Windows Narrator Elevation of Privilege Vulnerability**
  - Cluster: 75f6461fc4
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-135312
- **CVE-2026-136567 NuGet Client Remote Code Execution Vulnerability**
  - Cluster: dfae7ec6d8
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-136567
- **CVE-2026-136576 Visual Studio Remote Code Execution Vulnerability**
  - Cluster: 53e1cebe45
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-136576
- **CVE-2026-139922 Microsoft QUIC Remote Code Execution Vulnerability**
  - Cluster: 5e3d83d072
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-122599, CVE-2026-139922
- **CVE-2026-145696 Windows Host Guardian Service Tampering Vulnerability**
  - Cluster: 6c12967f88
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-145696
- **CVE-2026-145697 Windows Storage Information Disclosure Vulnerability**
  - Cluster: 4447789bf9
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-128305, CVE-2026-134155, CVE-2026-135307, CVE-2026-135323, CVE-2026-139913, CVE-2026-145697
- **CVE-2026-145698 Windows Update Stack Elevation of Privilege Vulnerability**
  - Cluster: 2f20231c43
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-134149, CVE-2026-134158, CVE-2026-135303, CVE-2026-135305, CVE-2026-135322, CVE-2026-135326, CVE-2026-135327, CVE-2026-136563, CVE-2026-136564, CVE-2026-136565, CVE-2026-136569, CVE-2026-136571, CVE-2026-136573, CVE-2026-137222, CVE-2026-137225, CVE-2026-145698, CVE-2026-85937, CVE-2026-85944, CVE-2026-87703

## Clusters

### Cluster 1d936f2400 — score 54

- Title: Microsoft Exchange Server Zero-Day Actively Exploited in the Wild
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-07T19:52:07+00:00
- Link: https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: CVE-2026-145693

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, zero_day
- affected_industries: government
- affected_products: Microsoft 365
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news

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
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New Microsoft Exchange Zero-Day CVE-2026-145693 Under Active Attack with No Patch Available
  - Published: 2026-12-07T06:16:21+00:00
  - Link: https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - Summary: Attackers are exploiting a previously unknown vulnerability in Outlook Web Access, the webmail interface of on-premises Microsoft Exchange Server, Microsoft said on Sunday. A specially crafted email can run malicious JavaScript in the reader's webmail session when it is opened and certain other interaction conditions are met. The flaw, tracked as CVE-2026-145693 (CVSS score: 9.3), affects
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds One Known Exploited Vulnerability to Catalog
  - Published: 2026-12-07T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog
  - Summary: CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-145693 Microsoft Exchange Server Improper Neutralization of Input During Web Page Generation (Cross-site Scripting) Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26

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

### Cluster 89190a1d23 — score 48

- Title: Critical PingIDM Vulnerabilities Actively Exploited in the Wild
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-07T19:50:36+00:00
- Link: https://orca.security/resources/blog/critical-pingidm-vulnerabilities-actively-exploited-in-the-wild/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-80325, CVE-2026-80326

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_industries: government
- affected_products: Azure
- cve_ids: CVE-2026-139934, CVE-2026-80325, CVE-2026-80326
- urgency_signals: actively_exploited, critical_cvss, poc_available
- content_type: news_report
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news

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

#### Corroborating sources (3)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Critical PingIDM Vulnerabilities Actively Exploited in the Wild
  - Published: 2026-12-07T19:50:36+00:00
  - Link: https://orca.security/resources/blog/critical-pingidm-vulnerabilities-actively-exploited-in-the-wild/
  - Summary: Two critical vulnerabilities (CVE-2026-80325, CVSS 9.9 and CVE-2026-80326, CVSS 8.8) were disclosed affecting Ping Identity’s PingIDM (formerly ForgeRock Identity Management), allowing attackers to execute arbitrary scripts and escalate privileges via policy object validation and managed object copying flaws. Due to the confirmed active exploitation and CISA KEV listing, immediate patching is required. CVE-2026-80325 and CVE-2026-80326 […]
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Three Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-04T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-80325 Ping Identity PingIDM Incorrect Permission Assignment for Critical Resource Vulnerability CVE-2026-80326 Ping Identity PingIDM Improper Preservation of Permissions Vulnerability CVE-2026-139934 Microsoft Azure API Management Incorrect Authorization Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalo
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Warns of 3 Critical PingIDM and Azure API Management Flaws Under Active Exploitation
  - Published: 2026-12-05T05:51:09+00:00
  - Link: https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Friday added three flaws impacting Ping Identity PingIDM (formerly ForgeRock Identity Management) and Microsoft Azure API Management to its Known Exploited Vulnerabilities (KEV) catalog, giving federal agencies time till December 7, 2026, to patch them. The vulnerabilities are listed below - CVE-2026-80325 (CVSS score: 9.3)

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

### Cluster 2c5b2b4c99 — score 31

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

### Cluster f77b0b7558 — score 25

- Title: A patching playbook built from 500+ merged fixes
- Source: Trail of Bits (offensive_vulnerability_research)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://blog.trailofbits.com/2026/12/08/a-patching-playbook-built-from-500-merged-fixes/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- affected_products: OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Agents can rapidly exploit unpatched vulnerabilities to compromise the systems you depend on. Today we’re sharing a patching playbook that helps you build, test, and review fixes more quickly, leading to faster merges that narrow the window for exploitation. We created the playbook using lessons we’ve learned from our work on Patch the Planet, which has produced over 500 merged fixes for critical open-source software like PHP, Node.js, SQLite, and OpenSSL. At its core are plugins that streamline the essential workflows involved in patching: reproducing bugs, proving repairs, checking for regressions, and packaging evidence for reviewers. Before you start, do the following: Apply for Daybreak access . Choose one confirmed or suspected bug from your backlog to use with this workflow as a starting point. Install the skills. Add patching-bugs , regression-hunt , and review-walkthrough from the Trail of Bits skills marketplace as well as $threat-model from OpenAI. Prepare the repository. St
```

#### Full body

```
Page content Agents can rapidly exploit unpatched vulnerabilities to compromise the systems you depend on. Today we’re sharing a patching playbook that helps you build, test, and review fixes more quickly, leading to faster merges that narrow the window for exploitation. We created the playbook using lessons we’ve learned from our work on Patch the Planet, which has produced over 500 merged fixes for critical open-source software like PHP, Node.js, SQLite, and OpenSSL. At its core are plugins that streamline the essential workflows involved in patching: reproducing bugs, proving repairs, checking for regressions, and packaging evidence for reviewers. Before you start, do the following: Apply for Daybreak access . Choose one confirmed or suspected bug from your backlog to use with this workflow as a starting point. Install the skills. Add patching-bugs , regression-hunt , and review-walkthrough from the Trail of Bits skills marketplace as well as $threat-model from OpenAI. Prepare the repository. Start from a clean checkout with a working build. Put build, test, and contribution instructions in AGENTS.md . Put project-specific reproduction requirements, information on how to verify fixes, and behavior that patches must preserve in PATCHING_GUIDELINES.md . For an example of what to write, see the patching skill we wrote for GPAC , which documents how to reproduce and test fixes within GPAC’s own architecture, following its coding conventions and maintainers’ evidence requirements. The playbook for shipping fixes faster We created this playbook by analyzing our engineers’ experiences with maintainers who reviewed their patches. It’s the result of about 33,500 upstream commits we checked for breakage, thousands of our engineers’ Codex sessions, and the threat models, guides, and skills that maintainers improved or adopted from our work. 1. Give your agent a threat model With a threat model, agents can check a bug report’s assumptions about how the software is used and what an attacker can control. It allows agents to rank findings accurately by risk, so an engineer can close weak findings and prioritize the most urgent patches. For liboqs, Scott Arciszewski built a threat model and used it to remove seven of 22 candidate findings and downgrade five more. It maps the library’s security goals, attacker-controlled inputs, and trust boundaries to concrete vulnerability classes, and then sets scope and evidence requirements: supported platforms and APIs, a reproducible path to impact, and checks that distinguish security findings from known limitations or caller misuse. The maintainers found it useful enough to adapt it for oqs-provider . For validator.js, Sam Moelius recommended closing 25 of 32 advisory proposals because they had no security effect, and the project’s threat model now treats a wrong validation result as a security bug only when it has a security effect. See GPAC’s and Envoy’s threat models for more examples, as well as our threat model guide . Here’s how to write and use threat models for patching: Draft the threat model (if you don’t have one). Run $threat-model in Codex from the repository root. Review its assumptions. Confirm the supported deployments, attacker-controlled inputs, trust boundaries, evidence requirements, severity rules, and exclusions with a maintainer or codebase owner. Commit and use it. Save the reviewed model as THREAT_MODEL.md at the repository root. Triage findings against it and update it when the project’s entry points, trust boundaries, or supported deployments change. Make sure to update your threat model as your project evolves. As part of Patch the Planet, we reviewed Keycloak, an open-source identity and access management platform, and worked with its maintainers to validate our findings. Since that review, the maintainers have written a threat model for each new feature. One Keycloak maintainer, Bruno Oliveira da Silva, reported that this approach helped his team catch security weaknes
```

#### Corroborating sources (1)

- **Trail of Bits** (offensive_vulnerability_research)
  - Title: A patching playbook built from 500+ merged fixes
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://blog.trailofbits.com/2026/12/08/a-patching-playbook-built-from-500-merged-fixes/
  - Summary: Agents can rapidly exploit unpatched vulnerabilities to compromise the systems you depend on. Today we’re sharing a patching playbook that helps you build, test, and review fixes more quickly, leading to faster merges that narrow the window for exploitation. We created the playbook using lessons we’ve learned from our work on Patch the Planet, which has produced over 500 merged fixes for critical open-source software like PHP, Node.js, SQLite, and OpenSSL. At its core are plugins that streamline the essential workflows involved in patching: reproducing bugs, proving repairs, checking for regressions, and packaging evidence for reviewers. Before you start, do the following: Apply for Daybreak access . Choose one confirmed or suspected bug from your backlog to use with this workflow as a starting point. Install the skills. Add patching-bugs , regression-hunt , and review-walkthrough from the Trail of Bits skills marketplace as well as $threat-model from OpenAI. Prepare the repository. St

### Cluster 9af7e5894f — score 24

- Title: CISA Adds One Known Exploited Vulnerability to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-03T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/03/cisa-adds-one-known-exploited-vulnerability-catalog
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-87887

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: cPanel
- cve_ids: CVE-2026-87887
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_industries: government
- cve_ids: CVE-2026-87887
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-87887 Acronis Backup Incorrect Authorization Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check
```

#### Full body

```
Alert CISA Adds One Known Exploited Vulnerability to Catalog Release Date December 03, 2026 CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-87887 Acronis Backup Incorrect Authorization Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds One Known Exploited Vulnerability to Catalog
  - Published: 2026-12-03T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/03/cisa-adds-one-known-exploited-vulnerability-catalog
  - Summary: CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-87887 Acronis Backup Incorrect Authorization Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign
  - Published: 2026-12-04T04:19:14+00:00
  - Link: https://thehackernews.com/2026/12/hackers-target-acronis-backup-plugin.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Thursday added a high-severity security flaw impacting the Acronis Backup plugin for cPanel and WebHost Manager (WHM) and the Acronis Backup extension for Plesk for Linux to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerability, CVE-2026-87887 (CVSS score: 7.5), has been

### Cluster c59b1aff7a — score 22

- Title: Siemens Desigo CC, Siveillance Control
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-05
- Fetch status: ok
- Member count: 6
- Corroborating source count: 4
- Strong signals: CVE-2026-114938

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-114938
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_5_chatter

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-114938
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary On November 17, 2026, the OpenJDK project released security updates addressing a critical vulnerability in the hardware-accelerated Base64 decoder in the OpenJDK HotSpot JVM, commonly referred to as "Java4Shell" (tracked as CVE-2026-114938). The vulnerability is a heap-based out-of-bounds write that could allow a remote, unauthenticated attacker to cause memory corruption and potentially execute arbitrary code. For your system to be exposed to this vulnerability, all of the following conditions must be met: - An affected JVM. Including Java runtimes bundled inside products. - Intel and AMD chips are affected in case they support a x86-64 CPU architecture with AVX-512 VBMI - Untrusted Base64 reaching Base64.getDecoded() or getUrlDecoded() - A JIT-compiled decoder Siemens is preparing fixes and recommends specific mitigations for products where fixes are not or not yet available. This advisory covers the status of impact of various Siemens products. The following versio
```

#### Full body

```
ICS Advisory Siemens Desigo CC, Siveillance Control Release Date December 08, 2026 Alert Code ICSA-26-342-05 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary On November 17, 2026, the OpenJDK project released security updates addressing a critical vulnerability in the hardware-accelerated Base64 decoder in the OpenJDK HotSpot JVM, commonly referred to as "Java4Shell" (tracked as CVE-2026-114938). The vulnerability is a heap-based out-of-bounds write that could allow a remote, unauthenticated attacker to cause memory corruption and potentially execute arbitrary code. For your system to be exposed to this vulnerability, all of the following conditions must be met: - An affected JVM. Including Java runtimes bundled inside products. - Intel and AMD chips are affected in case they support a x86-64 CPU architecture with AVX-512 VBMI - Untrusted Base64 reaching Base64.getDecoded() or getUrlDecoded() - A JIT-compiled decoder Siemens is preparing fixes and recommends specific mitigations for products where fixes are not or not yet available. This advisory covers the status of impact of various Siemens products. The following versions of Siemens Desigo CC, Siveillance Control are affected: Desigo CC Advanced Reporting V8 vers:all/* (CVE-2026-114938) Desigo CC Advanced Reporting V9 vers:all/* (CVE-2026-114938) Siveillance Control vers:all/* (CVE-2026-114938) Siveillance Control Pro vers:all/* (CVE-2026-114938) CVSS Vendor Equipment v3 8.1 Siemens Desigo CC Advanced Reporting V8 1 Vulnerability Heap-based Buffer Overflow Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-114938 Vulnerability in the Oracle Java SE, Oracle GraalVM for JDK, Oracle GraalVM Enterprise Edition product of Oracle Java SE (component: Compiler). Supported versions that are affected are Oracle Java SE: 8u511b33-perf, 17.0.21.0.3, 21.0.13.0.3, 25.0.5.0.3, 27.0.1.0.3; Oracle GraalVM for JDK: 17.0.21.0.3 and 21.0.13.0.3; Oracle GraalVM Enterprise Edition: 21.3.20.0.3. Difficult to exploit vulnerability allows unauthenticated attacker with network access via multiple protocols to compromise Oracle Java SE, Oracle GraalVM for JDK, Oracle GraalVM Enterprise Edition. Successful attacks of this vulnerability can result in takeover of Oracle Java SE, Oracle GraalVM for JDK, Oracle GraalVM Enterprise Edition. Note: This vulnerability can only be exploited by supplying data to APIs in the specified Component without using Untrusted Java Web Start applications or Untrusted Java applets, such as through a web service. CVSS 3.1 Base Score 8.1 (Confidentiality, Integrity and Availability impacts). CVSS Vector: (CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H). Read More 4 Affected Products Desigo CC Advanced Reporting V8 Product Status: known_affected Remediations Mitigation Update Java to a version that addresses the vulnerability once available. Until the update can be applied, add the following parameter to the client's JVM startup arguments: -XX:-UseBASE64Intrinsics None available Currently no fix is available Desigo CC Advanced Reporting V9 Product Status: known_affected Remediations Mitigation Update Java to a version that addresses the vulnerability once available. Until the update can be applied, add the following parameter to the client's JVM startup arguments: -XX:-UseBASE64Intrinsics None available Currently no fix is available Siveillance Control Product Status: known_affected Remediations Mitigation Update Java to a version that addresses the vulnerability once available. Until the update can be applied, add the following parameter to the client's JVM startup arguments: -XX:-UseBASE64Intrinsics None available Currently no fix is available Siveillance Control Pro Product Status: known_affected Remediations Mitigation Update Java to a version that addresses the vulnerability once available. Until the upd
```

#### Corroborating sources (4)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Desigo CC, Siveillance Control
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-05
  - Summary: View CSAF Summary On November 17, 2026, the OpenJDK project released security updates addressing a critical vulnerability in the hardware-accelerated Base64 decoder in the OpenJDK HotSpot JVM, commonly referred to as "Java4Shell" (tracked as CVE-2026-114938). The vulnerability is a heap-based out-of-bounds write that could allow a remote, unauthenticated attacker to cause memory corruption and potentially execute arbitrary code. For your system to be exposed to this vulnerability, all of the following conditions must be met: - An affected JVM. Including Java runtimes bundled inside products. - Intel and AMD chips are affected in case they support a x86-64 CPU architecture with AVX-512 VBMI - Untrusted Base64 reaching Base64.getDecoded() or getUrlDecoded() - A JIT-compiled decoder Siemens is preparing fixes and recommends specific mitigations for products where fixes are not or not yet available. This advisory covers the status of impact of various Siemens products. The following versio
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Vulnerability in Oracle OpenJDK (Java4Shell) Affecting Cisco Products: November 2026
  - Published: 2026-12-02T19:47:23+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerability%20in%20Oracle%20OpenJDK%20(Java4Shell)%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
  - Summary: On November 17, 2026, Oracle announced the availability of fixes for a vulnerability in OpenJDK that could lead to remote code execution identified by CVE-2026-114938. The vulnerability affects OpenJDK Java 17.0.6 and later on x86-64 platforms when processing Base64 encoded content. For more information, see the Oracle Critical Security Patch Update Advisory - November 2026 and the OpenJDK Vulnerability Advisory: 2026/11/17 . For additional information, see the Talos blog post: Talos Threat Advisory CVE-2026-114938: Critical vulnerability in OpenJDK JAVA Important : If a product is not listed within this advisory, Cisco's review indicates that the product is not affected by this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z <br/>Security Impact Rating: High <br/>CVE: CVE-2026-114938
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-114938 Portfolio Status: Impact of Java Vulnerability (CVE-2026-114938) on Palo Alto Networks Products (Severity: CRITICAL)
  - Published: 2026-12-01T22:30:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-114938
- **SANS Internet Storm Center** (government_authoritative)
  - Title: Exposing a Vulnerable Keycloak Server to the Internet, (Fri, Dec 4th)
  - Published: 2026-12-04T17:26:31+00:00
  - Link: https://isc.sans.edu/diary/rss/33576
  - Summary: About two weeks ago, the "Java4Shell" vulnerability was announced and patched (CVE-2026-114938). This memory corruption vulnerability in Java&#;x26;#;39;s BASE64 decoder can be exploited by passing specially crafted BASE64 strings to a Java application. Web applications do, of course, love to use BASE64, and are often exposed. One application specifically identified as vulnerable and exploitable was Keycloak. So I decided to expose a vulnerable Keycloak instance to the internet to see what happens. Below is the summary of the attacks we have seen.

### Cluster be0916b3f6 — score 19

- Title: CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-08T20:27:26+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-210-aws/
- Fetch status: ok
- Member count: 6
- Corroborating source count: 2
- Strong signals: AWS, CVE-2026-146623

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: AWS, Apple iOS/macOS
- cve_ids: CVE-2026-141517, CVE-2026-142134, CVE-2026-144226, CVE-2026-146623
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-146623
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-210-AWS Publication Date: 12/08/2026 11:30 AM PST Description: We identified CVE-2026-146623, an issue in the AWS CDK stack provisioning of Aspire.Hosting.AWS. Unverified ownership of the AWS CDK bootstrap asset Amazon S3 bucket in the provisioning component in the AWS Aspire.Hosting.AWS .NET package from 13.3.0 before 13.7.4 might allow a remote unauthenticated actor to read CDK file assets, including AWS Lambda deployment packages and nested AWS CloudFormation templates, and to replace the Lambda code and nested templates that AWS CloudFormation deploys in the customer's account. Impacted versions: >= 13.3.0 AND < 13.7.4 Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package Bulletin ID: 2026-210-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/08/2026 11:30 AM PST Description: Aspire.Hosting.AWS is the AWS integration package for .NET Aspire, used to provision AWS resources from an Aspire application. We identified CVE-2026-146623 , an issue in the AWS CDK stack provisioning of Aspire.Hosting.AWS. Unverified ownership of the AWS CDK bootstrap asset Amazon S3 bucket in the provisioning component in the AWS Aspire.Hosting.AWS .NET package from 13.3.0 before 13.7.4 might allow a remote unauthenticated actor to read CDK file assets, including AWS Lambda deployment packages and nested AWS CloudFormation templates, and to replace the Lambda code and nested templates that AWS CloudFormation deploys in the customer's account. Impacted versions: >= 13.3.0 AND < 13.7.4 Resolution: This issue has been addressed in Aspire.Hosting.AWS version 13.7.4 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. Workarounds: If you cannot upgrade immediately, confirm that the default CDK bootstrap asset S3 bucket in each account and region you provision to exists and is owned by your own account. For example, run the following AWS CLI command with your own account ID and region: aws s3api head-bucket --bucket cdk-hnb659fds-assets-- --expected-bucket-owner --region A successful response confirms that the bucket exists and is owned by your account. References: CVE-2026-146623 GHSA-rg93-cx6x-p7p6 Acknowledgement We would like to thank Daniel Grzelak from Plerion for collaborating on this issue through the coordinated vulnerability disclosure process. Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (2)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package
  - Published: 2026-12-08T20:27:26+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-210-aws/
  - Summary: Bulletin ID: 2026-210-AWS Publication Date: 12/08/2026 11:30 AM PST Description: We identified CVE-2026-146623, an issue in the AWS CDK stack provisioning of Aspire.Hosting.AWS. Unverified ownership of the AWS CDK bootstrap asset Amazon S3 bucket in the provisioning component in the AWS Aspire.Hosting.AWS .NET package from 13.3.0 before 13.7.4 might allow a remote unauthenticated actor to read CDK file assets, including AWS Lambda deployment packages and nested AWS CloudFormation templates, and to replace the Lambda code and nested templates that AWS CloudFormation deploys in the customer's account. Impacted versions: >= 13.3.0 AND < 13.7.4 Refer to the article for the most up-to-date and complete information.
- **Elastic Security Labs** (detection_response_operations)
  - Title: Four AWS containment workflows that run on one analyst approval
  - Published: 2026-12-04T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/aws-remediation-workflows-analyst-approval
  - Summary: AWS remediation runs from the alert, with no Lambda in between. Elastic Workflows signs its own AWS API calls, deactivates IAM keys, quarantines EC2 interfaces, restarts CloudTrail or blocks public S3, then checks AWS to confirm the change.

### Cluster b517bffdd8 — score 18

- Title: CVE-2026-128173 Microsoft Exchange Online Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-128173
- Fetch status: ok
- Member count: 7
- Corroborating source count: 1
- Strong signals: CVE-2026-128173

#### Cluster taxonomy (union across members)
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-122613, CVE-2026-128173, CVE-2026-139923, CVE-2026-139925, CVE-2026-144362, CVE-2026-144363, CVE-2026-145709
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-128173
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Heap-based buffer overflow in Microsoft Exchange Online allows an unauthorized attacker to execute code over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-128173 Microsoft Exchange Online Remote Code Execution Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-128173
  - Summary: Heap-based buffer overflow in Microsoft Exchange Online allows an unauthorized attacker to execute code over a network.

### Cluster 92677cdf4e — score 18

- Title: CVE-2026-70061 Windows iSCSI Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70061
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-70061

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-135314, CVE-2026-70061
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-70061
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Untrusted pointer dereference in Windows iSCSI allows an unauthorized attacker to execute code over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-70061 Windows iSCSI Remote Code Execution Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70061
  - Summary: Untrusted pointer dereference in Windows iSCSI allows an unauthorized attacker to execute code over a network.

### Cluster 75f6461fc4 — score 18

- Title: CVE-2026-135312 Windows Narrator Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135312
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-135312

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-135312
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-135312
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Authentication bypass using an alternate path or channel in Windows Narrator allows an unauthorized attacker to elevate privileges with a physical attack.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135312 Windows Narrator Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135312
  - Summary: Authentication bypass using an alternate path or channel in Windows Narrator allows an unauthorized attacker to elevate privileges with a physical attack.

### Cluster dfae7ec6d8 — score 18

- Title: CVE-2026-136567 NuGet Client Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136567
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-136567

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-136567
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-136567
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
External control of file name or path in NuGet Client allows an unauthorized attacker to execute code over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-136567 NuGet Client Remote Code Execution Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136567
  - Summary: External control of file name or path in NuGet Client allows an unauthorized attacker to execute code over a network.

### Cluster 53e1cebe45 — score 18

- Title: CVE-2026-136576 Visual Studio Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136576
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-136576

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-136576
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-136576
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Absolute path traversal in Visual Studio allows an unauthorized attacker to execute code over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-136576 Visual Studio Remote Code Execution Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136576
  - Summary: Absolute path traversal in Visual Studio allows an unauthorized attacker to execute code over a network.

### Cluster 5e3d83d072 — score 18

- Title: CVE-2026-139922 Microsoft QUIC Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139922
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-139922

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-122599, CVE-2026-139922
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-139922
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Use after free in Microsoft QUIC allows an unauthorized attacker to execute code over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-139922 Microsoft QUIC Remote Code Execution Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139922
  - Summary: Use after free in Microsoft QUIC allows an unauthorized attacker to execute code over a network.

### Cluster ec2d838b3e — score 18

- Title: Siemens Industrial Edge
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-06
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government, tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-121810, CVE-2026-113425
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Siemens is currently assessing the impact of NGINX2Root (CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-121810, CVE-2026-113425) on Industrial Edge. Siemens is preparing fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens Industrial Edge are affected: Industrial Edge Cloud Device (IECD) vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Device Kit - arm64 vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Device Kit - x86-64 vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Hub vers:all/* () Industrial Edge Management Cloud vers:all/* () Industrial Edge Management Pro V1 vers:all/* () Industrial Edge Management Pro V2 vers:all/* () Industrial Edge Management Virtual vers:all/* () Industrial Edg
```

#### Full body

```
ICS Advisory Siemens Industrial Edge Release Date December 08, 2026 Alert Code ICSA-26-342-06 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Siemens is currently assessing the impact of NGINX2Root (CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-121810, CVE-2026-113425) on Industrial Edge. Siemens is preparing fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens Industrial Edge are affected: Industrial Edge Cloud Device (IECD) vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Device Kit - arm64 vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Device Kit - x86-64 vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Hub vers:all/* () Industrial Edge Management Cloud vers:all/* () Industrial Edge Management Pro V1 vers:all/* () Industrial Edge Management Pro V2 vers:all/* () Industrial Edge Management Virtual vers:all/* () Industrial Edge Own Device (IEOD) vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Virtual Device (IEVD) vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) CVSS Vendor Equipment v3 8.1 Siemens Industrial Edge Cloud Device (IECD) 2 Vulnerabilities Use After Free, Integer Underflow (Wrap or Wraparound) Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-113425 When NGINX Plus or NGINX Open Source is configured as a mail proxy, undisclosed traffic can cause a use-after-free in an nginx worker process. Additionally, attackers can execute code on systems with Address Space Layout Randomization (ASLR) disabled or when the attacker can bypass ASLR. Impact: A remote unauthenticated attacker may crash an nginx worker process or corrupt its memory, disrupting service. Remote code execution is a potential impact. There is no control plane exposure; this is a data plane issue only. Note: Software versions which have reached End of Technical Support (EoTS) are not evaluated. Read More 5 Affected Products Industrial Edge Cloud Device (IECD) Product Status: known_affected, known_not_affected Remediations None available Currently no fix is available Industrial Edge Virtual Device (IEVD) Product Status: known_affected, known_not_affected Remediations None available Currently no fix is available Industrial Edge Device Kit - arm64 Product Status: known_affected, known_not_affected Remediations None available Currently no fix is available Industrial Edge Device Kit - x86-64 Product Status: known_affected, known_not_affected Remediations None available Currently no fix is available Industrial Edge Own Device (IEOD) Product Status: known_affected, known_not_affected Remediations None available Currently no fix is available Additional Metrics Relevant CWE: CWE-416 Use After Free CVSS Version Base Score Base Severity Vector String 3.1 8.1 HIGH CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H View CVE Details CVE-2026-121810 Description: This issue affects NGINX Plus and NGINX Open Source configurations that use HTTP/3. A remote, unauthenticated attacker can cause a use-after-free condition in the NGINX worker process, leading to a restart. Exploitation also depends on conditions beyond the attacker’s control. Additionally, attackers can execute code on systems with Address Space Layout Randomization (ASLR) disabled or when the attacker can bypass ASLR. Impact: This vulnerability may allow remote attackers to cause a denial-of-service (DoS) on the NGINX system or to possibly trigger a code execution. There is no control plane exposure; this is a data plane issue only. Note: Sof
```

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Industrial Edge
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-06
  - Summary: View CSAF Summary Siemens is currently assessing the impact of NGINX2Root (CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-121810, CVE-2026-113425) on Industrial Edge. Siemens is preparing fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens Industrial Edge are affected: Industrial Edge Cloud Device (IECD) vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Device Kit - arm64 vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Device Kit - x86-64 vers:all/* (CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634) Industrial Edge Hub vers:all/* () Industrial Edge Management Cloud vers:all/* () Industrial Edge Management Pro V1 vers:all/* () Industrial Edge Management Pro V2 vers:all/* () Industrial Edge Management Virtual vers:all/* () Industrial Edg
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Vulnerabilities in nginx Affecting Cisco Products: November 2026
  - Published: 2026-12-08T19:25:19+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20nginx%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
  - Summary: On November 18, 2026, nginx announced the availability of a fix for multiple critical vulnerabilities in nginx that could lead to remote code execution. These vulnerabilities affect nginx releases 1.9.5 through 1.31.8 and is fixed in releases 1.31.9 (mainline) and 1.30.7 (stable). These vulnerabilities were identified by the following CVEs: CVE-2026-113425: NGINX ngx_mail_proxy_module vulnerability CVE-2026-121810: NGINX ngx_http_v3_module vulnerability CVE-2026-123007: NGINX ngx_http_v2_module vulnerability CVE-2026-123633: NGINX ngx_http_v2_module vulnerability CVE-2026-123634: NGINX resolver vulnerability For more information, see the nginx Security Advisories . This advisory will be updated as additional information becomes available. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s <br/>Security Impact Rating: High <br/>CVE: CVE-2026-113425,CVE-2026-121810,CVE-2026-12300

### Cluster 7e947a0503 — score 18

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
- cve_ids: CVE-2026-139281, CVE-2026-143532
- urgency_signals: critical_cvss, poc_available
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
  - Title: Linux Issues 2,300+ CVE Notices in 2 Weeks, Including 9-Year-Old TCP Port Hijacking Flaw
  - Published: 2026-12-08T11:20:18+00:00
  - Link: https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html
  - Summary: A nine-year-old flaw in the Linux kernel allows an unprivileged local user to take over a TCP port that another user's service is listening on, so new connections intended for that service reach the attacker instead. The bug, tracked as CVE-2026-143532, was announced on the kernel's CVE list at the close of a two-week stretch, November 24 to December 7, in which the project issued more than

### Cluster 35d4dfcbba — score 17

- Title: CISA orders feds to mitigate exploited Exchange flaw by Thursday
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-08T11:35:20+00:00
- Link: https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-mitigate-exploited-exchange-flaw-by-thursday/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ransomware_extortion, zero_day
- affected_industries: government
- affected_products: Azure, Microsoft Windows
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, zero_day, active_exploitation
- affected_industries: government
- affected_products: Azure, Microsoft Windows
- cve_ids: CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies on Monday to mitigate an actively exploited Exchange Server flaw. [...]
```

#### Full body

```
CISA orders feds to mitigate exploited Exchange flaw by Thursday By Sergiu Gatlan December 8, 2026 06:35 AM 0 The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies on Monday to mitigate an actively exploited Exchange Server flaw. Tracked as CVE-2026-145693 and described by Microsoft as a spoofing vulnerability abused in attacks , the issue affects systems running Exchange Server Subscription Edition (SE) and earlier versions, including Exchange 2016 or 2019 (which are also vulnerable but are out of support and will not receive patches). While Microsoft has not released security updates to address this flaw, it said in a security advisory published over the weekend that the Exchange Emergency Mitigation Service (EEMS) will automatically mitigate the vulnerability on Exchange SE servers. According to Microsoft, this emergency mitigation is identical to the one used for CVE-2026-42897 , another XSS vulnerability exploited in zero-day attacks and patched in June . "An attacker could exploit this issue by sending a specially crafted email to a user. If the user opens the email in Outlook Web Access and certain interaction conditions are met, arbitrary JavaScript can be executed in the browser context. Exploitation has been detected," the company said . "This is an emergency mitigation, not a permanent security update. It does not protect OWA sessions accessed through Internet Explorer or Microsoft Edge in Internet Explorer mode because those browsers do not support the Content Security Policy (CSP) protection used by the mitigation." Admins with servers in air-gapped environments or who can't use EEMS can mitigate CVE-2026-145693 by downloading the latest Exchange on-premises Mitigation Tool (EOMT) version and applying the mitigation via an elevated Exchange Management Shell (EMS) with one of the following commands: Single server: .\EOMT.ps1 -CVE "CVE-2026-42897" All servers: Get-ExchangeServer | Where-Object { $_.ServerRole -ne "Edge" } | .\EOMT.ps1 -CVE "CVE-2026-42897" CISA also tagged the flaw as actively exploited on Monday and added it to its Known Exploited Vulnerabilities (KEV) Catalog , ordering Federal Civilian Executive Branch (FCEB) agencies to secure their servers by Thursday, December 10, as mandated by Binding Operational Directive (BOD) 26-04. Although BOD 26-04 targets only federal agencies, CISA has urged all security teams, including those in the private sector, to defend their networks against ongoing attacks by applying Microsoft's mitigation for CVE-2026-145693. "These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise," it warned. "While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities." CISA has flagged 21 Exchange Server vulnerabilities as exploited in the wild over the last 5 years, 14 of which ransomware gangs also abused. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Microsoft warns of Exchange Server zero-day exploited in attacks Microsoft fixes Exchange sign-ins broken by Windows Server updates Microsoft: October Windows Server updates break Exchange sign-in, mail flow CISA warns of Microsoft Azure vulnerability exploited in attacks Hackers exploit new Acronis Backup vulnerability in the wild
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: CISA orders feds to mitigate exploited Exchange flaw by Thursday
  - Published: 2026-12-08T11:35:20+00:00
  - Link: https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-mitigate-exploited-exchange-flaw-by-thursday/
  - Summary: The US Cybersecurity and Infrastructure Security Agency (CISA) ordered government agencies on Monday to mitigate an actively exploited Exchange Server flaw. [...]

### Cluster 25779ecf76 — score 17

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

### Cluster eb3eadc8bc — score 16

- Title: Siemens Mendix OIDC Provider
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-08
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-124981

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-124981
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-124981
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Mendix OIDC Provider contains a token verification vulnerability that could allow an remote attack to hijack an Account. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Mendix OIDC Provider are affected: Mendix OIDC Provider (Mendix 10 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 11 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 9 compatible) vers:intdot/<4.3.0 (CVE-2026-124981) CVSS Vendor Equipment v3 8.7 Siemens Mendix OIDC Provider (Mendix 10 compatible) 1 Vulnerability Improper Verification of Cryptographic Signature Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-124981 Affected versions of the module do not properly validate the integrity of JWTs submitted to the OIDC Provider Tok
```

#### Full body

```
ICS Advisory Siemens Mendix OIDC Provider Release Date December 08, 2026 Alert Code ICSA-26-342-08 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Mendix OIDC Provider contains a token verification vulnerability that could allow an remote attack to hijack an Account. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Mendix OIDC Provider are affected: Mendix OIDC Provider (Mendix 10 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 11 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 9 compatible) vers:intdot/<4.3.0 (CVE-2026-124981) CVSS Vendor Equipment v3 8.7 Siemens Mendix OIDC Provider (Mendix 10 compatible) 1 Vulnerability Improper Verification of Cryptographic Signature Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-124981 Affected versions of the module do not properly validate the integrity of JWTs submitted to the OIDC Provider Token Introspection endpoint, allowing tokens to be associated with legitimate token records based solely on their jti value. This could allow unauthenticated remote attackers to hijack an account (session) when gaining access to an jti of an active token. Read More 3 Affected Products Mendix OIDC Provider (Mendix 10 compatible) < V6.0.0 Product Status: known_affected Remediations Mitigation Ensure that Resource Servers independently validate the cryptographic signature of incoming JWTs before accepting them, rather than relying solely on the OIDC Provider's Token Introspection endpoint to verify token validity. Vendor fix Update to V6.0.0 or later version Mendix OIDC Provider (Mendix 11 compatible) < V6.0.0 Product Status: known_affected Remediations Mitigation Ensure that Resource Servers independently validate the cryptographic signature of incoming JWTs before accepting them, rather than relying solely on the OIDC Provider's Token Introspection endpoint to verify token validity. Vendor fix Update to V6.0.0 or later version Mendix OIDC Provider (Mendix 9 compatible) < V4.3.0 Product Status: known_affected Remediations Mitigation Ensure that Resource Servers independently validate the cryptographic signature of incoming JWTs before accepting them, rather than relying solely on the OIDC Provider's Token Introspection endpoint to verify token validity. Vendor fix Update to V4.3.0 or later version Additional Metrics Relevant CWE: CWE-347 Improper Verification of Cryptographic Signature CVSS Version Base Score Base Severity Vector String 3.1 8.7 HIGH CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:C/C:H/I:H/A:N View CVE Details Acknowledgments Siemens ProductCERT reported this vulnerability to CISA. General Recommendations As a general security measure, Siemens strongly recommends to protect network access to devices with appropriate mechanisms. In order to operate the devices in a protected IT environment, Siemens recommends to configure the environment according to Siemens' operational guidelines for Industrial Security (Download: https://www.siemens.com/cert/operational-guidelines-industrial-security), and to follow the recommendations in the product manuals. Additional information on Industrial Security by Siemens can be found at: https://www.siemens.com/industrialsecurity Additional Resources For further inquiries on security vulnerabilities in Siemens products and solutions, please contact the Siemens ProductCERT: https://www.siemens.com/cert/advisories Terms of Use The use of Siemens Security Advisories is subject to the terms and conditions listed on: https://www.siemens.com/productcert/terms-of-use. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Mendix OIDC Provider
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-08
  - Summary: View CSAF Summary Mendix OIDC Provider contains a token verification vulnerability that could allow an remote attack to hijack an Account. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Mendix OIDC Provider are affected: Mendix OIDC Provider (Mendix 10 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 11 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 9 compatible) vers:intdot/<4.3.0 (CVE-2026-124981) CVSS Vendor Equipment v3 8.7 Siemens Mendix OIDC Provider (Mendix 10 compatible) 1 Vulnerability Improper Verification of Cryptographic Signature Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-124981 Affected versions of the module do not properly validate the integrity of JWTs submitted to the OIDC Provider Tok

### Cluster 69385e250b — score 16

- Title: CISA Malcolm
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-02
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to read and write data, bypass login requirements, inject fabricated indicators, leak exception detail, or execute scripts. The following versions of CISA Malcolm are affected: Malcolm <=v26.10.0 (CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559, CVE-2026-133567, CVE-2026-134586, CVE-2026-134901, CVE-2026-140180, CVE-2026-140264) CVSS Vendor Equipment v3 9.3 CISA Malcolm 7 Vulnerabilities Generation of Error Message Containing Sensitive Information, Unintended Proxy or Intermediary ('Confused Deputy'), Improper Certificate Validation, Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting'), Missing Authentication for Critical Function, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Incorrect Authorization Background Critical Infrastructure Sectors: Energy, Information Technology, Water and Wastewater Sys
```

#### Full body

```
ICS Advisory CISA Malcolm Release Date December 08, 2026 Alert Code ICSA-26-342-02 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to read and write data, bypass login requirements, inject fabricated indicators, leak exception detail, or execute scripts. The following versions of CISA Malcolm are affected: Malcolm <=v26.10.0 (CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559, CVE-2026-133567, CVE-2026-134586, CVE-2026-134901, CVE-2026-140180, CVE-2026-140264) CVSS Vendor Equipment v3 9.3 CISA Malcolm 7 Vulnerabilities Generation of Error Message Containing Sensitive Information, Unintended Proxy or Intermediary ('Confused Deputy'), Improper Certificate Validation, Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting'), Missing Authentication for Critical Function, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Incorrect Authorization Background Critical Infrastructure Sectors: Energy, Information Technology, Water and Wastewater Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-117672 Malcolm contains an information exposure vulnerability in the dashboard export API. When an error occurs during OpenSearch Dashboard export, the endpoint returns the raw exception type and message directly to authenticated users, potentially disclosing implementation details such as operator-configured hostnames, service URLs, certificate information, or other internal configuration data. The affected functionality is accessible to users with dashboard read-access permissions. Malcolm v26.11.0 removes detailed exception information from client responses and restricts it to server-side debugging output. Read More 1 Affected Product CISA Malcolm <=v26.10.0 Product Status: known_affected Remediations Vendor fix These vulnerabilities have been addressed in Malcolm v26.11.0. Additional Metrics Relevant CWE: CWE-209 Generation of Error Message Containing Sensitive Information CVSS Version Base Score Base Severity Vector String 3.1 4.3 MEDIUM CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N 4.0 5.3 MEDIUM CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:L/VI:N/VA:N/SC:N/SI:N/SA:N View CVE Details CVE-2026-129519 An authenticated attacker with access to the /extracted-files endpoint and the required role can exploit an improper NGINX regex match to redirect proxied requests to an attacker-controlled host and port. The vulnerable location configuration incorrectly treats dotted suffixes appended to /extracted-files as part of the proxied upstream hostname, enabling server-side request forgery (SSRF). Because authentication headers, cookies, and user identity headers are forwarded without being stripped, the attacker can cause sensitive credentials and user context information to be transmitted to the attacker-controlled destination. The issue stems from improper regex anchoring in the NGINX configuration and could allow credential exposure and unauthorized access to downstream services. Fixed in Malcolm v26.11.0. Read More 2 Affected Products CISA Malcolm <=v26.10.0 Product Status: known_affected Remediations Vendor fix These vulnerabilities have been addressed in Malcolm v26.11.0. CISA Malcolm <=v26.10.0 Product Status: known_affected Remediations Vendor fix These vulnerabilities have been addressed in Malcolm v26.11.0. Additional Metrics Relevant CWE: CWE-441 Unintended Proxy or Intermediary ('Confused Deputy') CVSS Version Base Score Base Severity Vector String 3.1 9.3 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:C/C:H/I:H/A:N 4.0 9.3 CRITICAL CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:N/SC:H/SI:H/SA:N View CVE Details CVE-2026-130431 Malcolm ships with TLS certificate verification disabled by default for Zeek threat-intelligence feed retrieval. When threat feeds are config
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Malcolm
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-02
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to read and write data, bypass login requirements, inject fabricated indicators, leak exception detail, or execute scripts. The following versions of CISA Malcolm are affected: Malcolm <=v26.10.0 (CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559, CVE-2026-133567, CVE-2026-134586, CVE-2026-134901, CVE-2026-140180, CVE-2026-140264) CVSS Vendor Equipment v3 9.3 CISA Malcolm 7 Vulnerabilities Generation of Error Message Containing Sensitive Information, Unintended Proxy or Intermediary ('Confused Deputy'), Improper Certificate Validation, Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting'), Missing Authentication for Critical Function, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Incorrect Authorization Background Critical Infrastructure Sectors: Energy, Information Technology, Water and Wastewater Sys

### Cluster 6f1681434b — score 16

- Title: Hitachi Energy RTU500 series CMU
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-03
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-118370, CVE-2026-13137, CVE-2026-14569, CVE-2026-77214, CVE-2026-86143

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-118370, CVE-2026-13137, CVE-2026-14569, CVE-2026-77214, CVE-2026-86143
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-118370, CVE-2026-77214, CVE-2026-14569, CVE-2026-13137, CVE-2026-86143
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Hitachi Energy is aware of vulnerabilities that affect RTU500 product versions listed in this document. These vulnerabilities if exploited can have impact on confidentiality, integrity and availability of the product. Please refer to the Recommended Immediate Actions for information about the mitigation/remediation. The following versions of Hitachi Energy RTU500 series CMU are affected: RTU500 series CMU Firmware vers:RTU500_series_CMU_Firmware/>=13.5.1|<=13.5.4, vers:RTU500_series_CMU_Firmware/>=13.6.1|<=13.6.3, vers:RTU500_series_CMU_Firmware/>=13.7.1|<=13.7.8, 13.8.1, vers:RTU500_series_CMU_Firmware/>=13.8.1|<=13.8.2, 13.9.1, vers:RTU500_series_CMU_Firmware/>=12.7.1|<=12.7.8, 13.8.2, 12.7.9, 13.9.2, 13.8.3 (CVE-2026-118370, CVE-2026-77214, CVE-2026-14569, CVE-2026-13137, CVE-2026-86143, CVE-2026-86139, CVE-2026-102633, CVE-2026-41080, CVE-2026-72522, CVE-2026-45186, CVE-2026-117610, CVE-2026-115506, CVE-2026-86138, CVE-2026-66046, CVE-2026-113351, CVE-2026-10765,
```

#### Full body

```
ICS Advisory Hitachi Energy RTU500 series CMU Release Date December 08, 2026 Alert Code ICSA-26-342-03 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Hitachi Energy is aware of vulnerabilities that affect RTU500 product versions listed in this document. These vulnerabilities if exploited can have impact on confidentiality, integrity and availability of the product. Please refer to the Recommended Immediate Actions for information about the mitigation/remediation. The following versions of Hitachi Energy RTU500 series CMU are affected: RTU500 series CMU Firmware vers:RTU500_series_CMU_Firmware/>=13.5.1|<=13.5.4, vers:RTU500_series_CMU_Firmware/>=13.6.1|<=13.6.3, vers:RTU500_series_CMU_Firmware/>=13.7.1|<=13.7.8, 13.8.1, vers:RTU500_series_CMU_Firmware/>=13.8.1|<=13.8.2, 13.9.1, vers:RTU500_series_CMU_Firmware/>=12.7.1|<=12.7.8, 13.8.2, 12.7.9, 13.9.2, 13.8.3 (CVE-2026-118370, CVE-2026-77214, CVE-2026-14569, CVE-2026-13137, CVE-2026-86143, CVE-2026-86139, CVE-2026-102633, CVE-2026-41080, CVE-2026-72522, CVE-2026-45186, CVE-2026-117610, CVE-2026-115506, CVE-2026-86138, CVE-2026-66046, CVE-2026-113351, CVE-2026-10765, CVE-2026-124754) CVSS Vendor Equipment v3 8.2 Hitachi Energy RTU500 series CMU Firmware 11 Vulnerabilities Use After Free, Buffer Access with Incorrect Length Value, Use of Externally-Controlled Format String, NULL Pointer Dereference, Integer Overflow or Wraparound, Integer Coercion Error, Insufficient Entropy, Inefficient Algorithmic Complexity, Out-of-bounds Read, Missing Initialization of Resource, Improper Restriction of Recursive Entity References in DTDs ('XML Entity Expansion') Background Critical Infrastructure Sectors: Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Switzerland Vulnerabilities Expand All + CVE-2026-10765 RTU500 contains a denial-of-service vulnerability in its IEC 61850 MMS server implementation. A malicious user with access to the IEC 61850 interface can trigger improper handling of asynchronous control operations involving special response and timing criteria. This may result in access to invalid memory structures, leading to a software exception, loss of IEC 61850 communications, or device reboot. Read More 4 Affected Products RTU500 series CMU Firmware versions 13.5.1 – 13.5.4 Product Status: fixed, known_affected, recommended Remediations Vendor fix Fixed in version 13.9.1. Update to version 13.9.2 Mitigation Follow general mitigation factors/workarounds RTU500 series CMU Firmware versions 13.6.1 – 13.6.3 Product Status: fixed, known_affected, recommended Remediations Vendor fix Fixed in version 13.9.1. Update to version 13.9.2 Mitigation Follow general mitigation factors/workarounds RTU500 series CMU Firmware versions 13.7.1 – 13.7.8 Product Status: fixed, known_affected, recommended Remediations Vendor fix Fixed in version 13.9.1. Update to version 13.9.2 Mitigation Follow general mitigation factors/workarounds RTU500 series CMU Firmware version 13.8.1 Product Status: fixed, known_affected, recommended Remediations Vendor fix Update to CMU Firmware version 13.8.2 Additional Metrics Relevant CWE: CWE-416 Use After Free CVSS Version Base Score Base Severity Vector String 3.1 5.9 MEDIUM CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:N/A:H 4.0 8.2 HIGH CVSS:4.0/AV:N/AC:H/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N View CVE Details CVE-2026-13137 A stack-based buffer overflow vulnerability exists in multiple parsers of RTU500 components of User-management, REST resolver and SPA-Bus. Attacker-controlled input can influence the length of data copied into fixed-size stack buffers without proper bounds checking, which may result in memory corruption leading to denial-of-service condition. Read More 10 Affected Products RTU500 series CMU Firmware versions 13.5.1 – 13.5.4 Product Status: known_affected, recommended Remediations Mitigation Follow general mitigation factors/workarounds Vendor fix Update to CMU Firmware v
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Hitachi Energy RTU500 series CMU
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-03
  - Summary: View CSAF Summary Hitachi Energy is aware of vulnerabilities that affect RTU500 product versions listed in this document. These vulnerabilities if exploited can have impact on confidentiality, integrity and availability of the product. Please refer to the Recommended Immediate Actions for information about the mitigation/remediation. The following versions of Hitachi Energy RTU500 series CMU are affected: RTU500 series CMU Firmware vers:RTU500_series_CMU_Firmware/>=13.5.1|<=13.5.4, vers:RTU500_series_CMU_Firmware/>=13.6.1|<=13.6.3, vers:RTU500_series_CMU_Firmware/>=13.7.1|<=13.7.8, 13.8.1, vers:RTU500_series_CMU_Firmware/>=13.8.1|<=13.8.2, 13.9.1, vers:RTU500_series_CMU_Firmware/>=12.7.1|<=12.7.8, 13.8.2, 12.7.9, 13.9.2, 13.8.3 (CVE-2026-118370, CVE-2026-77214, CVE-2026-14569, CVE-2026-13137, CVE-2026-86143, CVE-2026-86139, CVE-2026-102633, CVE-2026-41080, CVE-2026-72522, CVE-2026-45186, CVE-2026-117610, CVE-2026-115506, CVE-2026-86138, CVE-2026-66046, CVE-2026-113351, CVE-2026-10765,

### Cluster e79d60da46 — score 16

- Title: CEFALY Connected
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-01
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-3414

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, healthcare, manufacturing_industrial
- cve_ids: CVE-2026-3414
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: healthcare, critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-3414
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to either take control of the active connection or impersonate a legitimate device. The following versions of CEFALY Connected are affected: Connected vers:all/* (CVE-2026-3414) CVSS Vendor Equipment v3 8.1 CEFALY Connected 1 Vulnerability Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: North America, Europe, Australia Company Headquarters Location: Belgium Vulnerabilities CVE-2026-3414 CEFALY Connected uses a 6-digit Bluetooth pairing PIN that is unique to each device but does not change between pairing sessions. Under certain conditions, this could allow an unauthorized person nearby to interfere with communication between the device and the companion app. Read More 1 Affected Product CEFALY Connected vers:all/* Product Status: known_affected Remediations Vendor fix CEFALY has initiated a field action and distributed
```

#### Full body

```
ICS Advisory CEFALY Connected Release Date December 08, 2026 Alert Code ICSA-26-342-01 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to either take control of the active connection or impersonate a legitimate device. The following versions of CEFALY Connected are affected: Connected vers:all/* (CVE-2026-3414) CVSS Vendor Equipment v3 8.1 CEFALY Connected 1 Vulnerability Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: North America, Europe, Australia Company Headquarters Location: Belgium Vulnerabilities CVE-2026-3414 CEFALY Connected uses a 6-digit Bluetooth pairing PIN that is unique to each device but does not change between pairing sessions. Under certain conditions, this could allow an unauthorized person nearby to interfere with communication between the device and the companion app. Read More 1 Affected Product CEFALY Connected vers:all/* Product Status: known_affected Remediations Vendor fix CEFALY has initiated a field action and distributed a notification letter to direct-to-consumer (DTC) patients via email on November 2, 2026. Patients are instructed to request a replacement device through the online portal at www.cefaly.com/fieldaction or by calling 1-844-475-7100. Phone support is available Monday through Friday from 9:00 a.m. to 10:00 p.m. ET, and Saturday through Sunday from 10:00 a.m. to 4:00 p.m. ET. CEFALY requests that patients submit replacement requests through the portal rather than by email. Patients may select either the "Request Replacement Online" or "Request Replacement By Mail" option, as appropriate. CEFALY will track acknowledgments and replacement requests received through the portal, phone, email, and mail channels. Additional Metrics Relevant CWE: CWE-798 Use of Hard-coded Credentials CVSS Version Base Score Base Severity Vector String 3.1 8.1 HIGH CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:H 4.0 7.2 HIGH CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details Acknowledgments A.C. Buglione reported this vulnerability to CISA. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CEFALY Connected
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-01
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to either take control of the active connection or impersonate a legitimate device. The following versions of CEFALY Connected are affected: Connected vers:all/* (CVE-2026-3414) CVSS Vendor Equipment v3 8.1 CEFALY Connected 1 Vulnerability Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: North America, Europe, Australia Company Headquarters Location: Belgium Vulnerabilities CVE-2026-3414 CEFALY Connected uses a 6-digit Bluetooth pairing PIN that is unique to each device but does not change between pairing sessions. Under certain conditions, this could allow an unauthorized person nearby to interfere with communication between the device and the companion app. Read More 1 Affected Product CEFALY Connected vers:all/* Product Status: known_affected Remediations Vendor fix CEFALY has initiated a field action and distributed

### Cluster b890778327 — score 16

- Title: Siemens Mendix Runtime
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-09
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-135278

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-135278
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-135278
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary The products listed below contain a session management vulnerability that could allow a deactivated user to continue using an existing session to access and modify data within their previously granted permissions. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens Mendix Runtime are affected: Mendix Runtime V10 vers:all/* (CVE-2026-135278) Mendix Runtime V11 vers:intdot/<11.17.0 (CVE-2026-135278) Mendix Runtime V11.12 vers:intdot/<11.12.9 (CVE-2026-135278) Mendix Runtime V11.6 vers:all/* (CVE-2026-135278) Mendix Runtime V9 vers:intdot/<9.24.45 (CVE-2026-135278) CVSS Vendor Equipment v3 5.4 Siemens Mendix Runtime V10 1 Vulnerability Insufficient Session Expiration Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deploy
```

#### Full body

```
ICS Advisory Siemens Mendix Runtime Release Date December 08, 2026 Alert Code ICSA-26-342-09 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary The products listed below contain a session management vulnerability that could allow a deactivated user to continue using an existing session to access and modify data within their previously granted permissions. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens Mendix Runtime are affected: Mendix Runtime V10 vers:all/* (CVE-2026-135278) Mendix Runtime V11 vers:intdot/<11.17.0 (CVE-2026-135278) Mendix Runtime V11.12 vers:intdot/<11.12.9 (CVE-2026-135278) Mendix Runtime V11.6 vers:all/* (CVE-2026-135278) Mendix Runtime V9 vers:intdot/<9.24.45 (CVE-2026-135278) CVSS Vendor Equipment v3 5.4 Siemens Mendix Runtime V10 1 Vulnerability Insufficient Session Expiration Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-135278 Affected versions of Mendix Runtime do not end existing sessions when a user account is set to inactive. The account state is checked at sign-in, but not on later requests made with a session that already exists. A user who is deactivated while signed in can keep using that session for as long as the client keeps it alive. This could allow an authenticated remote attacker to read and change data within previous permissions for a persistent session. Read More 5 Affected Products Mendix Runtime V10 Product Status: known_affected Remediations None available Currently no fix is available Mendix Runtime V11 < V11.17.0 Product Status: known_affected Remediations Vendor fix Update to V11.17.0 or later version Mendix Runtime V11.12 < V11.12.9 Product Status: known_affected Remediations Vendor fix Update to V11.12.9 or later version Mendix Runtime V11.6 Product Status: known_affected Remediations None available Currently no fix is available Mendix Runtime V9 < V9.24.45 Product Status: known_affected Remediations Vendor fix Update to V9.24.45 or later version Additional Metrics Relevant CWE: CWE-613 Insufficient Session Expiration CVSS Version Base Score Base Severity Vector String 3.1 5.4 MEDIUM CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:L/A:N View CVE Details Acknowledgments Siemens ProductCERT reported this vulnerability to CISA. General Recommendations As a general security measure, Siemens strongly recommends to protect network access to devices with appropriate mechanisms. In order to operate the devices in a protected IT environment, Siemens recommends to configure the environment according to Siemens' operational guidelines for Industrial Security (Download: https://www.siemens.com/cert/operational-guidelines-industrial-security), and to follow the recommendations in the product manuals. Additional information on Industrial Security by Siemens can be found at: https://www.siemens.com/industrialsecurity Additional Resources For further inquiries on security vulnerabilities in Siemens products and solutions, please contact the Siemens ProductCERT: https://www.siemens.com/cert/advisories Terms of Use The use of Siemens Security Advisories is subject to the terms and conditions listed on: https://www.siemens.com/productcert/terms-of-use. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), re
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Mendix Runtime
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-09
  - Summary: View CSAF Summary The products listed below contain a session management vulnerability that could allow a deactivated user to continue using an existing session to access and modify data within their previously granted permissions. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens Mendix Runtime are affected: Mendix Runtime V10 vers:all/* (CVE-2026-135278) Mendix Runtime V11 vers:intdot/<11.17.0 (CVE-2026-135278) Mendix Runtime V11.12 vers:intdot/<11.12.9 (CVE-2026-135278) Mendix Runtime V11.6 vers:all/* (CVE-2026-135278) Mendix Runtime V9 vers:intdot/<9.24.45 (CVE-2026-135278) CVSS Vendor Equipment v3 5.4 Siemens Mendix Runtime V10 1 Vulnerability Insufficient Session Expiration Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deploy

### Cluster 6c12967f88 — score 16

- Title: CVE-2026-145696 Windows Host Guardian Service Tampering Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145696
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-145696

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-145696
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-145696
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Execution with unnecessary privileges in Windows Host Guardian Service allows an authorized attacker to perform tampering locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145696 Windows Host Guardian Service Tampering Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145696
  - Summary: Execution with unnecessary privileges in Windows Host Guardian Service allows an authorized attacker to perform tampering locally.

### Cluster 4447789bf9 — score 16

- Title: CVE-2026-145697 Windows Storage Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145697
- Fetch status: ok
- Member count: 6
- Corroborating source count: 1
- Strong signals: CVE-2026-145697

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-128305, CVE-2026-134155, CVE-2026-135307, CVE-2026-135323, CVE-2026-139913, CVE-2026-145697
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-145697
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Out-of-bounds read in Windows Storage allows an authorized attacker to disclose information locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145697 Windows Storage Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145697
  - Summary: Out-of-bounds read in Windows Storage allows an authorized attacker to disclose information locally.

### Cluster 2f20231c43 — score 16

- Title: CVE-2026-145698 Windows Update Stack Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145698
- Fetch status: ok
- Member count: 19
- Corroborating source count: 1
- Strong signals: CVE-2026-145698

#### Cluster taxonomy (union across members)
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-134149, CVE-2026-134158, CVE-2026-135303, CVE-2026-135305, CVE-2026-135322, CVE-2026-135326, CVE-2026-135327, CVE-2026-136563, CVE-2026-136564, CVE-2026-136565, CVE-2026-136569, CVE-2026-136571, CVE-2026-136573, CVE-2026-137222, CVE-2026-137225, CVE-2026-145698, CVE-2026-85937, CVE-2026-85944, CVE-2026-87703
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-145698
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Use after free in Windows Update Stack allows an authorized attacker to elevate privileges locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145698 Windows Update Stack Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145698
  - Summary: Use after free in Windows Update Stack allows an authorized attacker to elevate privileges locally.

### Cluster a45d130cf3 — score 16

- Title: CVE-2026-109458 Windows Parental Controls Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109458
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-109458

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-109458, CVE-2026-135315
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-109458
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Out-of-bounds read in Windows Parental Controls allows an authorized attacker to elevate privileges locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-109458 Windows Parental Controls Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109458
  - Summary: Out-of-bounds read in Windows Parental Controls allows an authorized attacker to elevate privileges locally.

### Cluster ac30c0b4ae — score 16

- Title: CVE-2026-58648 Microsoft SQL Server Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-58648
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-58648

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-58648
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-58648
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Uncontrolled resource consumption in SQL Server allows an authorized attacker to deny service over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-58648 Microsoft SQL Server Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-58648
  - Summary: Uncontrolled resource consumption in SQL Server allows an authorized attacker to deny service over a network.

### Cluster 1cb891a4c3 — score 16

- Title: CVE-2026-125568 Microsoft Defender for Identity Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125568
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125568, Microsoft Defender

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_products: Microsoft Defender
- cve_ids: CVE-2026-125568
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- affected_products: Microsoft Defender
- cve_ids: CVE-2026-125568
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Uncontrolled recursion in Microsoft Defender for Identity allows an unauthorized attacker to deny service over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-125568 Microsoft Defender for Identity Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125568
  - Summary: Uncontrolled recursion in Microsoft Defender for Identity allows an unauthorized attacker to deny service over a network.

### Cluster 73aaefb3ea — score 16

- Title: CVE-2026-135333 Microsoft Office SharePoint Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-135333, Microsoft SharePoint

#### Cluster taxonomy (union across members)
- affected_products: Microsoft SharePoint
- cve_ids: CVE-2026-135333
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Microsoft SharePoint
- cve_ids: CVE-2026-135333
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper neutralization of input during web page generation (cross-site scripting) in Microsoft Office SharePoint allows an authorized attacker to elevate privileges over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135333 Microsoft Office SharePoint Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333
  - Summary: Improper neutralization of input during web page generation (cross-site scripting) in Microsoft Office SharePoint allows an authorized attacker to elevate privileges over a network.

### Cluster 1a386af9e0 — score 16

- Title: CVE-2026-134145 PowerShellGet Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134145
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-134145

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134145
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134145
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper control of generation of code ('code injection') in PowerShellGet allows an authorized attacker to elevate privileges locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134145 PowerShellGet Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134145
  - Summary: Improper control of generation of code ('code injection') in PowerShellGet allows an authorized attacker to elevate privileges locally.

### Cluster 8f98bfe156 — score 16

- Title: CVE-2026-134146 Windows Remote Access Connection Manager Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134146
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-134146

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134146
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134146
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Exposure of sensitive system information to an unauthorized control sphere in Windows Remote Access Connection Manager allows an authorized attacker to disclose information locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134146 Windows Remote Access Connection Manager Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134146
  - Summary: Exposure of sensitive system information to an unauthorized control sphere in Windows Remote Access Connection Manager allows an authorized attacker to disclose information locally.

### Cluster 3c21b3ff3b — score 16

- Title: CVE-2026-134147 Windows Smart Card Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134147
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-134147

#### Cluster taxonomy (union across members)
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-134147, CVE-2026-135304, CVE-2026-135308, CVE-2026-144367
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134147
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Heap-based buffer overflow in Windows Smart Card allows an authorized attacker to elevate privileges with a physical attack.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134147 Windows Smart Card Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134147
  - Summary: Heap-based buffer overflow in Windows Smart Card allows an authorized attacker to elevate privileges with a physical attack.

### Cluster eb64e0b1ce — score 16

- Title: CVE-2026-134150 Microsoft Local Security Authority (LSA) Server Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134150
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-134150

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134150
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134150
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper access control in Microsoft Local Security Authority Server (lsasrv) allows an authorized attacker to elevate privileges over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134150 Microsoft Local Security Authority (LSA) Server Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134150
  - Summary: Improper access control in Microsoft Local Security Authority Server (lsasrv) allows an authorized attacker to elevate privileges over a network.

### Cluster 837ce02b22 — score 16

- Title: CVE-2026-134151 Windows Secure Socket Tunneling Protocol (SSTP) Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134151
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-134151

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-134151, CVE-2026-134153
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-134151
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Missing release of resource after effective lifetime in Windows Secure Socket Tunneling Protocol (SSTP) allows an unauthorized attacker to deny service over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134151 Windows Secure Socket Tunneling Protocol (SSTP) Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134151
  - Summary: Missing release of resource after effective lifetime in Windows Secure Socket Tunneling Protocol (SSTP) allows an unauthorized attacker to deny service over a network.

### Cluster 91a3f4e7a0 — score 16

- Title: CVE-2026-134152 Windows Active Directory Lightweight Directory Services Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134152
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-134152

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134152
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134152
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper restriction of communication channel to intended endpoints in Windows Active Directory Lightweight Directory Services allows an authorized attacker to elevate privileges locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134152 Windows Active Directory Lightweight Directory Services Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134152
  - Summary: Improper restriction of communication channel to intended endpoints in Windows Active Directory Lightweight Directory Services allows an authorized attacker to elevate privileges locally.

### Cluster 3d7222d066 — score 16

- Title: CVE-2026-134156 Windows App Client for Windows Desktop Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134156
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-134156

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-134156
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-134156
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Concurrent execution using shared resource with improper synchronization ('race condition') in Windows Remote Desktop Services allows an authorized attacker to deny service over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134156 Windows App Client for Windows Desktop Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134156
  - Summary: Concurrent execution using shared resource with improper synchronization ('race condition') in Windows Remote Desktop Services allows an authorized attacker to deny service over a network.

### Cluster 9f2616088c — score 16

- Title: CVE-2026-134157 Windows Image Acquisition Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134157
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-134157

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134157, CVE-2026-136577, CVE-2026-137223
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134157
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Concurrent execution using shared resource with improper synchronization ('race condition') in Windows Image Acquisition allows an authorized attacker to elevate privileges with a physical attack.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134157 Windows Image Acquisition Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134157
  - Summary: Concurrent execution using shared resource with improper synchronization ('race condition') in Windows Image Acquisition allows an authorized attacker to elevate privileges with a physical attack.

### Cluster 1a71e85e79 — score 16

- Title: CVE-2026-134160 Windows Storage Spaces Controller Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134160
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-134160

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134160, CVE-2026-144368, CVE-2026-144369, CVE-2026-144371
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134160
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Use after free in Windows Storage Spaces Controller allows an unauthorized attacker to elevate privileges over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134160 Windows Storage Spaces Controller Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134160
  - Summary: Use after free in Windows Storage Spaces Controller allows an unauthorized attacker to elevate privileges over a network.

### Cluster d627e31f2e — score 16

- Title: CVE-2026-134161 Windows Hyper-V Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134161
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-134161

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-134161
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-134161
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Null pointer dereference in Windows Hyper-V allows an authorized attacker to deny service locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134161 Windows Hyper-V Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134161
  - Summary: Null pointer dereference in Windows Hyper-V allows an authorized attacker to deny service locally.

### Cluster 9d2221217f — score 16

- Title: CVE-2026-134162 Windows IP Routing Management Snapin Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134162
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-134162

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134162, CVE-2026-136566
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134162
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper access control in Windows IP Routing Management Snapin allows an authorized attacker to disclose information locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134162 Windows IP Routing Management Snapin Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134162
  - Summary: Improper access control in Windows IP Routing Management Snapin allows an authorized attacker to disclose information locally.

### Cluster ee04a76bbe — score 16

- Title: CVE-2026-135302 Microsoft Windows Search Component Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135302
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-135302

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-135302
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-135302
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Access of resource using incompatible type ('type confusion') in Microsoft Windows Search Component allows an authorized attacker to disclose information locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135302 Microsoft Windows Search Component Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135302
  - Summary: Access of resource using incompatible type ('type confusion') in Microsoft Windows Search Component allows an authorized attacker to disclose information locally.

### Cluster 159dbf9beb — score 16

- Title: CVE-2026-135306 Windows iSCSI Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135306
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-135306

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-135306
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-135306
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Access of resource using incompatible type ('type confusion') in Windows iSCSI allows an authorized attacker to elevate privileges locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135306 Windows iSCSI Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135306
  - Summary: Access of resource using incompatible type ('type confusion') in Windows iSCSI allows an authorized attacker to elevate privileges locally.

### Cluster 0565f1a03b — score 16

- Title: CVE-2026-135309 Windows Fax and Scan Service Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135309
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-135309

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-135309, CVE-2026-135313
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-135309
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Out-of-bounds read in Windows Fax and Scan Service allows an unauthorized attacker to deny service over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135309 Windows Fax and Scan Service Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135309
  - Summary: Out-of-bounds read in Windows Fax and Scan Service allows an unauthorized attacker to deny service over a network.

### Cluster e9038e3b1d — score 16

- Title: CVE-2026-135317 Windows App Client for Windows Desktop Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135317
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-135317

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-135317, CVE-2026-135319, CVE-2026-135325, CVE-2026-144364
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-135317
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Use of uninitialized resource in Remote Desktop Client allows an unauthorized attacker to disclose information over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135317 Windows App Client for Windows Desktop Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135317
  - Summary: Use of uninitialized resource in Remote Desktop Client allows an unauthorized attacker to disclose information over a network.

### Cluster 02ebc2464e — score 16

- Title: CVE-2026-135318 Windows SMB Client Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135318
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-135318

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-135318
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-135318
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Deserialization of untrusted data in Windows SMB Client allows an unauthorized attacker to disclose information over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135318 Windows SMB Client Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135318
  - Summary: Deserialization of untrusted data in Windows SMB Client allows an unauthorized attacker to disclose information over a network.

### Cluster f81f83bee7 — score 16

- Title: CVE-2026-135321 Windows File Server Resource Management Service Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135321
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-135321

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-135321
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-135321
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper neutralization of special elements used in a command ('command injection') in Windows File Server Resource Management Service allows an authorized attacker to elevate privileges locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135321 Windows File Server Resource Management Service Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135321
  - Summary: Improper neutralization of special elements used in a command ('command injection') in Windows File Server Resource Management Service allows an authorized attacker to elevate privileges locally.

### Cluster 30496b77d2 — score 16

- Title: CVE-2026-135324 Windows SMB Client Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135324
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-135324

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-135324
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-135324
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Untrusted pointer dereference in Windows SMB Client allows an authorized attacker to disclose information locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135324 Windows SMB Client Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135324
  - Summary: Untrusted pointer dereference in Windows SMB Client allows an authorized attacker to disclose information locally.

### Cluster bcf69edaa6 — score 16

- Title: CVE-2026-136568 ASP.NET Core Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136568
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-136568

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-128145, CVE-2026-136568, CVE-2026-136580
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-136568
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Inefficient algorithmic complexity in ASP.NET Core allows an unauthorized attacker to deny service over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-136568 ASP.NET Core Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136568
  - Summary: Inefficient algorithmic complexity in ASP.NET Core allows an unauthorized attacker to deny service over a network.

### Cluster 982100260f — score 16

- Title: CVE-2026-136570 .NET Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136570
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-136570

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-136570, CVE-2026-136572, CVE-2026-136581
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-136570
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Allocation of resources without limits or throttling in .NET allows an unauthorized attacker to deny service over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-136570 .NET Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136570
  - Summary: Allocation of resources without limits or throttling in .NET allows an unauthorized attacker to deny service over a network.

### Cluster 37edae96e6 — score 16

- Title: CVE-2026-136574 Visual Studio Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136574
- Fetch status: ok
- Member count: 13
- Corroborating source count: 1
- Strong signals: CVE-2026-136574

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-136574, CVE-2026-136575, CVE-2026-136578, CVE-2026-136579, CVE-2026-139924, CVE-2026-139926, CVE-2026-139927, CVE-2026-141565, CVE-2026-141566, CVE-2026-141567, CVE-2026-141568, CVE-2026-141569, CVE-2026-144359
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-136574
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Double free in Visual Studio allows an authorized attacker to elevate privileges locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-136574 Visual Studio Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136574
  - Summary: Double free in Visual Studio allows an authorized attacker to elevate privileges locally.

### Cluster e1b08c49d1 — score 16

- Title: CVE-2026-137220 Windows Routing and Remote Access Service (RRAS) Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-137220
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-137220

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-137220
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-137220
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Use after free in Windows Routing and Remote Access Service (RRAS) allows an unauthorized attacker to deny service over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-137220 Windows Routing and Remote Access Service (RRAS) Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-137220
  - Summary: Use after free in Windows Routing and Remote Access Service (RRAS) allows an unauthorized attacker to deny service over a network.

### Cluster 8e991888f5 — score 16

- Title: CVE-2026-137226 Windows Storage Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-137226
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-137226

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-137226
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-137226
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Incorrect check of function return value in Windows Storage allows an authorized attacker to elevate privileges locally.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-137226 Windows Storage Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-137226
  - Summary: Incorrect check of function return value in Windows Storage allows an authorized attacker to elevate privileges locally.

### Cluster 6f7e67e30d — score 16

- Title: CVE-2026-139920 Microsoft Teams SDK Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139920
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-139920

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-139920
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-139920
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Server-side request forgery (ssrf) in Microsoft Teams SDK allows an authorized attacker to disclose information over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-139920 Microsoft Teams SDK Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139920
  - Summary: Server-side request forgery (ssrf) in Microsoft Teams SDK allows an authorized attacker to disclose information over a network.

### Cluster 1bf19fe775 — score 16

- Title: CVE-2026-122637 Microsoft Office Excel Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122637
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-122637

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-122637
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-122637
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Out-of-bounds read in Microsoft Office Excel allows an unauthorized attacker to disclose information over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-122637 Microsoft Office Excel Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122637
  - Summary: Out-of-bounds read in Microsoft Office Excel allows an unauthorized attacker to disclose information over a network.

### Cluster 4e68b06608 — score 16

- Title: When There Is No Patch: Five Layers an MSP Needs Against Zero-Day Attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-08T15:01:11+00:00
- Link: https://www.bleepingcomputer.com/news/security/when-there-is-no-patch-five-layers-an-msp-needs-against-zero-day-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion, zero_day
- affected_products: Microsoft Defender, Microsoft SharePoint
- urgency_signals: no_patch_yet, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, zero_day
- affected_products: Microsoft SharePoint, Microsoft Defender
- urgency_signals: zero_day, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Zero-day attacks leave managed service providers scrambling to protect client environments when no vendor patch is available. Acronis examines five layers of defense MSPs can implement to detect exploitation, contain attacks, limit their impact, and safely recover affected systems. [...]
```

#### Full body

```
When There Is No Patch: Five Layers an MSP Needs Against Zero-Day Attacks Sponsored by Acronis December 8, 2026 10:01 AM 0 A zero-day attack with no patch available leaves MSPs with no time to wait for a vendor fix. The controls that matter during the patch gap must already be deployed, configured and tested before exploitation begins. Five layers help limit the impact: behavioral detection, rapid response, vulnerability assessment and patch management, hardened administration, and clean recovery. Acronis Cyber Platform brings these capabilities together by unifying cybersecurity, data protection and IT operations, helping MSPs detect suspicious activity, respond to incidents, reduce exposure and recover affected workloads through one coordinated operating model. What the SharePoint zero-day vulnerabilities showed MSPs In July 2025, attackers exploited two critical zero-day vulnerabilities in on-premises Microsoft SharePoint Server, bypassing protections released earlier that month. SharePoint Online was not affected. As BleepingComputer covered at the time , exploitation was already underway before emergency updates became available. Security researchers identified at least 85 compromised servers worldwide. Microsoft advised customers to enable Antimalware Scan Interface (AMSI) integration, deploy Microsoft Defender Antivirus or an equivalent threat protection solution, and rotate ASP.NET machine keys. If the mitigations could not be applied, Microsoft advised disconnecting affected servers from the internet until security updates were available. Emergency updates followed shortly afterward. The operational lesson is straightforward. During a patch gap, defenders need controls that can recognize suspicious behavior, isolate affected systems and preserve a clean recovery path. A signature or a vendor patch alone cannot cover the period before a fix exists. Protect client environments before a patch is available Acronis Cyber Platform brings behavioral threat detection, endpoint isolation, patch management, and backup and recovery into one multi-tenant console built for MSPs. See how your team can spot suspicious activity, contain affected workloads, and restore from tested backups while a vendor fix is still pending. Button Text What protects MSP clients before a patch exists? No control can guarantee prevention when attackers are exploiting an unknown or unpatched vulnerability. An MSP can, however, reduce exposure, shorten the time to containment and improve recovery. The following five layers work best as one operating model: 1. Behavioral detection. Signature-based antivirus may not recognize a new exploit or its payload. Behavioral anti-malware and EDR/XDR can identify suspicious process activity, unusual parent-child process relationships and other indicators that warrant investigation. Acronis supports this layer with AI- and ML-based behavioral detection, anti-malware, anti-ransomware and EDR/XDR capabilities, subject to the services enabled for the protected workload. 2. Rapid response. A high-confidence alert should lead to a defined containment workflow. Depending on the licensed service, endpoint isolation, process termination, quarantine, attack rollback and ticketing can reduce the time between detection and action. Critical systems may still require explicit approval before isolation or recovery actions. Acronis EDR, XDR and MDR can connect investigation and containment with rollback, remote remediation and recovery actions when the relevant services are licensed and configured. 3. Threat hunting. Zero-day exploitation may first appear as weak behavioral signals, such as an unusual process chain, an unexpected logon or an outbound connection that no existing signature recognizes. Threat hunting proactively searches telemetry for these behaviors instead of relying solely on automated alerts. Acronis EDR provides searchable endpoint telemetry, while Acronis XDR extends visibility through supported data sources and
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: When There Is No Patch: Five Layers an MSP Needs Against Zero-Day Attacks
  - Published: 2026-12-08T15:01:11+00:00
  - Link: https://www.bleepingcomputer.com/news/security/when-there-is-no-patch-five-layers-an-msp-needs-against-zero-day-attacks/
  - Summary: Zero-day attacks leave managed service providers scrambling to protect client environments when no vendor patch is available. Acronis examines five layers of defense MSPs can implement to detect exploitation, contain attacks, limit their impact, and safely recover affected systems. [...]

### Cluster 62bc433269 — score 16

- Title: AI vulnerability discovery runs inside the Windows build pipeline
- Source: Help Net Security (cyber_news_breach_reporting)
- Published: 2026-12-08T07:30:59+00:00
- Link: https://www.helpnetsecurity.com/2026/12/08/microsoft-ai-finds-windows-vulnerabilities/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-33827

#### Cluster taxonomy (union across members)
- affected_industries: education
- affected_products: Linux kernel, OpenAI/ChatGPT
- cve_ids: CVE-2026-33824, CVE-2026-33827
- urgency_signals: poc_available, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_industries: education
- affected_products: OpenAI/ChatGPT, Linux kernel
- cve_ids: CVE-2026-33827, CVE-2026-33824
- urgency_signals: preauth_unauth, poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Microsoft researchers wired a team of AI agents into the pipeline that builds and tests Windows, and the agents found 225 previously unknown Windows vulnerabilities that now carry CVE numbers. One of them, CVE-2026-33827, is a use-after-free in tcpip.sys, in the kernel’s handling of IPv4 source routes, that could allow unauthenticated remote code execution. A use-after-free happens when code keeps using memory after releasing it, and an attacker can sometimes turn that into control of … More → The post AI vulnerability discovery runs inside the Windows build pipeline appeared first on Help Net Security .
```

#### Full body

```
Mirko Zorz , Director of Content, Help Net Security December 8, 2026 Share AI vulnerability discovery runs inside the Windows build pipeline Microsoft researchers wired a team of AI agents into the pipeline that builds and tests Windows, and the agents found 225 previously unknown Windows vulnerabilities that now carry CVE numbers. One of them, CVE-2026-33827, is a use-after-free in tcpip.sys, in the kernel’s handling of IPv4 source routes, that could allow unauthenticated remote code execution. A use-after-free happens when code keeps using memory after releasing it, and an attacker can sometimes turn that into control of the machine. The system is called Hyenas. Researchers at Microsoft built it with collaborators at Arizona State University and UC San Diego, and it has produced 266 CVEs across Windows, the Linux kernel and a handful of open-source projects. Of those, 196, or 73.7%, are rated critical or high on CVSS. Architecture of Hyenas. Green boxes denote AI agents (Source: Research paper) A second Windows find, CVE-2026-33824, is a double-free in IKEv2 fragment reassembly in ikeext.dll that could allow unauthenticated remote code execution as LocalSystem. All 266 have been patched, which leaves the exposure with machines that have not installed the fixes. How the agents split the work Hyenas hands each job to a different agent. The first set maps the code, pulls its bug history and writes a threat model : where an attacker gets in and what they would go after. Every function in scope then goes to a general auditor, plus an auditor that hunts for variants of past bugs and up to five specialists drawn from a library of 151, each built for one class of flaw such as command injection or locking races. A validator agent checks whether each candidate is reachable under that threat model and drops the ones that look like false positives. For the candidates that remain, a prover agent writes a proof of concept, a small program that triggers the bug, and reruns it on a fresh machine. On Windows, that clean replay runs under a standard-user account without debugger access. Windows reports went out with the proof of concept and the evidence collected during replay. 33 Linux CVEs from 5% of the kernel The team pointed Hyenas at a single Linux kernel commit and covered about 5% of the codebase, including networking, file systems and security modules. The agents reproduced 621 cases with working proof-of-concept code. Merging duplicates by root cause left 355. The researchers set aside 163 with limited security impact and 133 that had already been reported or fixed upstream, then sent the remaining 59 to maintainers with patches. That produced 33 CVEs so far, 24 of them critical or high. For eight of the 33, the team built working local privilege-escalation exploits and has not released them. If you take one number from the Linux run, take the 5%. Most reports still miss Here’s the catch: most of what Hyenas flags doesn’t line up with a known bug. The team tried it on six open-source projects , including curl , OpenSSL and Jenkins, and graded it against 294 vulnerabilities that went public after GPT-5.4, the model running its agents, finished training. Hyenas caught 60.7% of them. But only 22.9% of its reports matched one of those bugs, which is fewer than one in four. If Hyenas found a real bug that hadn’t gone public yet, it still counted as a miss. The authors say that pulls the hit rate down, but they can’t say by how much. To keep costs down, the team also scanned only the 225 files they knew had bugs, about 193,000 lines of code, and it still cost an average of $4,718 per run in LLM fees. Hyenas can’t promise it found everything, and a bug it couldn’t prove might still be real, since the prover can run out of time or hit the limits of the model. One more wrinkle: the agents run on commercial GPT-5.4 and Claude 4.6 models, and general-purpose models can refuse to write proof-of-concept code because of safety rules. Sweet Securi
```

#### Corroborating sources (1)

- **Help Net Security** (cyber_news_breach_reporting)
  - Title: AI vulnerability discovery runs inside the Windows build pipeline
  - Published: 2026-12-08T07:30:59+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/08/microsoft-ai-finds-windows-vulnerabilities/
  - Summary: Microsoft researchers wired a team of AI agents into the pipeline that builds and tests Windows, and the agents found 225 previously unknown Windows vulnerabilities that now carry CVE numbers. One of them, CVE-2026-33827, is a use-after-free in tcpip.sys, in the kernel’s handling of IPv4 source routes, that could allow unauthenticated remote code execution. A use-after-free happens when code keeps using memory after releasing it, and an attacker can sometimes turn that into control of … More → The post AI vulnerability discovery runs inside the Windows build pipeline appeared first on Help Net Security .

### Cluster c5e9bb9057 — score 16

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

### Cluster e5852545e6 — score 16

- Title: HashiCorp GitHub Breach Reportedly Exposes Production Signing Keys, Threatening Terraform and Vault Supply Chain
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-07T19:48:13+00:00
- Link: https://orca.security/resources/blog/hashicorp-github-breach-reportedly-exposes-production-signing-keys-threatening-terraform-and-vault-supply-chain/
- Fetch status: not_attempted
- Member count: 8
- Corroborating source count: 5
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, credential_theft, supply_chain
- affected_industries: financial_services, government
- affected_products: Anthropic/Claude, GitHub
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
- **CyberScoop** (cyber_news_breach_reporting)
  - Title: HashiCorp restricts new software releases after credential theft in its build systems
  - Published: 2026-12-08T15:30:19+00:00
  - Link: https://cyberscoop.com/hashicorp-restricts-software-releases-ci-cd-credential-theft/
  - Summary: The company says no published releases were compromised, but the researcher behind the analysis says the intrusion likely continued beyond GitHub. The post HashiCorp restricts new software releases after credential theft in its build systems appeared first on CyberScoop .
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Massive GitHub Infostealer Campaign Faked Legitimacy for Months
  - Published: 2026-12-08T21:19:05+00:00
  - Link: https://www.darkreading.com/application-security/github-infostealer-campaign-faked-legitimacy-months
  - Summary: A sprawling Mops Stealer campaign spent months building up fake GitHub activity before unleashing more than 3,500 malicious repositories in less than a day.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: GitHub Commit History Exposes 80,409 Espionage Commands From Chinese-Speaking Hackers
  - Published: 2026-12-04T12:02:04+00:00
  - Link: https://thehackernews.com/2026/12/github-commit-history-exposes-80409.html
  - Summary: A recently disclosed intrusion set that was disclosed as using GitHub for command-and-control (C2) has exposed a broader cyber espionage campaign that has been active for a little over two years, an analysis of the GitHub commit history has revealed. Operation ShadowCloud is the moniker assigned to a cyber attack cluster that has targeted government sectors in Asia and Africa using backdoors

### Cluster a3500ca19c — score 15

- Title: Microsoft security advisory – December 2026 monthly rollup (AV26-1243)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-08T19:58:54+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-december-2026-monthly-rollup-av26-1243
- Fetch status: not_attempted
- Member count: 3
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Microsoft security advisory – December 2026 monthly rollup (AV26-1243)
  - Published: 2026-12-08T19:58:54+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-december-2026-monthly-rollup-av26-1243

### Cluster d0d3f3bf3c — score 15

- Title: Ivanti security advisory (AV26-1242)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-08T19:06:37+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: Ivanti

#### Cluster taxonomy (union across members)
- affected_products: Ivanti
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: Ivanti
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Ivanti security advisory (AV26-1242)
  - Published: 2026-12-08T19:06:37+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242

### Cluster 9931693046 — score 15

- Title: Qualcomm security advisory (AV26-1241)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-08T18:52:22+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/qualcomm-security-advisory-av26-1241
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Qualcomm security advisory (AV26-1241)
  - Published: 2026-12-08T18:52:22+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/qualcomm-security-advisory-av26-1241

### Cluster 257c28dd38 — score 15

- Title: [Control systems] Hitachi security advisory (AV26-1238)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-08T14:41:24+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/control-systems-hitachi-security-advisory-av26-1238
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: [Control systems] Hitachi security advisory (AV26-1238)
  - Published: 2026-12-08T14:41:24+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/control-systems-hitachi-security-advisory-av26-1238

### Cluster 4e7c8c0cd0 — score 15

- Title: TeamViewer security advisory (AV26-1237)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-08T14:21:41+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/teamviewer-security-advisory-av26-1237
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: TeamViewer security advisory (AV26-1237)
  - Published: 2026-12-08T14:21:41+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/teamviewer-security-advisory-av26-1237

### Cluster efaeb0549c — score 15

- Title: Cisco Finesse Server-Side Request Forgery Vulnerability
- Source: Cisco PSIRT (vendor_security_advisories)
- Published: 2026-12-03T13:30:20+00:00
- Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Finesse%20Server-Side%20Request%20Forgery%20Vulnerability%26vs_k=1
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-20362

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-20362
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-20362
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
A vulnerability in the web-based management interface of Cisco Finesse could allow an unauthenticated, remote attacker to conduct server-side request forgery (SSRF) attacks through an affected device. This vulnerability is due to improper input validation for specific HTTP requests. An attacker could exploit this vulnerability by sending a crafted HTTP request to an affected device. A successful exploit could allow the attacker to obtain limited sensitive information for services that are associated with the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS <br/>Security Impact Rating: High <br/>CVE: CVE-2026-20362
```

#### Corroborating sources (1)

- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco Finesse Server-Side Request Forgery Vulnerability
  - Published: 2026-12-03T13:30:20+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Finesse%20Server-Side%20Request%20Forgery%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the web-based management interface of Cisco Finesse could allow an unauthenticated, remote attacker to conduct server-side request forgery (SSRF) attacks through an affected device. This vulnerability is due to improper input validation for specific HTTP requests. An attacker could exploit this vulnerability by sending a crafted HTTP request to an affected device. A successful exploit could allow the attacker to obtain limited sensitive information for services that are associated with the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS <br/>Security Impact Rating: High <br/>CVE: CVE-2026-20362

### Cluster c39db0246e — score 15

- Title: Untrusted Email to Browser Authority: Calendar Forgery and Stored XSS in Zimbra (Part 2)
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-02T10:18:44+00:00
- Link: https://www.rapid7.com/blog/post/ve-calendar-forgery-and-stored-xss-in-zimbra-part-2
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-137843, CVE-2026-50054

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-137843, CVE-2026-50054
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- cve_ids: CVE-2026-50054, CVE-2026-137843
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Overview Rapid7 reported more than 80 vulnerabilities during its assessment of Zimbra Collaboration Suite (ZCS). We are publishing the research as a four-part blog series because the findings have different patch and disclosure timelines. Part 1 , published in October, examined account compromise, email impersonation and unauthorized mailbox access. This second blog post covers nine vulnerabilities: three involving calendar forgery, four stored cross-site scripting (XSS) flaws and two affecting mailbox delegation. An attacker does not need a Zimbra account to alter another user's calendar or deliver stored XSS to the Classic and Modern web clients. The calendar manipulations happen during email delivery, before the recipient reads the message, while the XSS payloads execute when the recipient selects a message or uses its calendar or sharing controls. The delegation flaws, CVE-2026-50054 and CVE-2026-137843 , can then preserve access to that mailbox after the session ends or its owner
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
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-58072

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-58072
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-58072
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The Canadian Centre for Cyber Security has warned that two now-patched security flaws impacting the Service Provider Console have come under active exploitation in the wild. The vulnerabilities, which were patched by Veeam in August 2026 in version 9.3.0.35057, are listed below - CVE-2026-58072 (CVSS score: 9.0) - A vulnerability allowing arbitrary file write on the management server, which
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
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-137330

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-137330
- urgency_signals: poc_available, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- cve_ids: CVE-2026-137330
- urgency_signals: preauth_unauth, poc_available
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A proof-of-concept exploit is now public for a critical flaw in vBulletin that allows anyone without an account to run operating system commands on a self-hosted forum server. The flaw, tracked as CVE-2026-137330 and named vBulletin2Shell, was fixed in a November 19 update, and security researcher Duarte Santos published his full analysis on Tuesday. No confirmed attacks using the flaw have
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical vBulletin Flaw Gets Public Exploit for Unauthenticated Remote Code Execution
  - Published: 2026-12-03T09:33:45+00:00
  - Link: https://thehackernews.com/2026/12/critical-vbulletin-flaw-gets-public.html
  - Summary: A proof-of-concept exploit is now public for a critical flaw in vBulletin that allows anyone without an account to run operating system commands on a self-hosted forum server. The flaw, tracked as CVE-2026-137330 and named vBulletin2Shell, was fixed in a November 19 update, and security researcher Duarte Santos published his full analysis on Tuesday. No confirmed attacks using the flaw have

### Cluster 6d15ac3667 — score 13

- Title: Microsoft security advisory (AV26-1236)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-07T19:12:19+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1236
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Microsoft security advisory (AV26-1236)
  - Published: 2026-12-07T19:12:19+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1236

### Cluster 57f5f86939 — score 13

- Title: Red Hat security advisory (AV26-1235)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-07T17:01:46+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1235
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Red Hat security advisory (AV26-1235)
  - Published: 2026-12-07T17:01:46+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1235

### Cluster c66ee2c1b5 — score 13

- Title: Apache security advisory (AV26-1234)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-07T16:52:56+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/apache-security-advisory-av26-1234
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Apache security advisory (AV26-1234)
  - Published: 2026-12-07T16:52:56+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/apache-security-advisory-av26-1234

### Cluster de2fba2a07 — score 13

- Title: Dell security advisory (AV26-1233)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-07T16:45:48+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/dell-security-advisory-av26-1233
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Dell security advisory (AV26-1233)
  - Published: 2026-12-07T16:45:48+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/dell-security-advisory-av26-1233

### Cluster c56fd4194a — score 13

- Title: Atlassian security advisory (AV26-1166) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-07T16:28:37+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/atlassian-security-advisory-av26-1166
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Atlassian security advisory (AV26-1166) – Update 1
  - Published: 2026-12-07T16:28:37+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/atlassian-security-advisory-av26-1166

### Cluster 4223066c39 — score 13

- Title: JetBrains security advisory (AV26-1224) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-04T19:00:46+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1224
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: JetBrains security advisory (AV26-1224) – Update 1
  - Published: 2026-12-04T19:00:46+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1224

### Cluster 21f1779cb1 — score 13

- Title: Google security advisory (AV26-1231)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-04T15:18:38+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1231
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Google security advisory (AV26-1231)
  - Published: 2026-12-04T15:18:38+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1231

### Cluster bda4c4013b — score 13

- Title: Acronis security advisory (AV26-1230)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-04T14:59:35+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1230
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Acronis security advisory (AV26-1230)
  - Published: 2026-12-04T14:59:35+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1230

### Cluster 26427255ec — score 13

- Title: Fortra security advisory (AV26-1228)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-03T20:09:41+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/fortra-security-advisory-av26-1228
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Fortra security advisory (AV26-1228)
  - Published: 2026-12-03T20:09:41+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/fortra-security-advisory-av26-1228

### Cluster d15437e5f6 — score 13

- Title: Mitel security advisory (AV26-1227)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-03T18:43:38+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Mitel security advisory (AV26-1227)
  - Published: 2026-12-03T18:43:38+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227
