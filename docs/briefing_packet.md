# PHANTOMSignal Briefing Packet

- Generated: 2026-12-05T16:58:01.349775+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 80
- Feeds OK: 75
- Total items in window: 324
- Total clusters raw: 153
- Total clusters in packet: 65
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
  - In window count: 6
- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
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
- **Trend Micro Research** (threat_research_primary)
  - URL: https://newsroom.trendmicro.com/news-releases?pagetemplate=rss&category=787
  - Status: ok
  - Item count: 25
  - In window count: 0
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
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
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 5
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 3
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
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Red Canary** (detection_response_operations)
  - URL: https://redcanary.com/feed/
  - Status: ok
  - Item count: 10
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
  - In window count: 2
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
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
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 5
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 3
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 8
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://feeds.feedburner.com/threatintelligence/pvexyqv7v0v
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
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
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 20
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 19
- **SecurityWeek** (cyber_news_breach_reporting)
  - URL: https://www.securityweek.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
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
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 8
- **Reddit r/netsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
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
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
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
- **Reddit r/msp** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/msp/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Reddit r/netsecstudents** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsecstudents/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Reddit r/AskNetsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/AskNetsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 29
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
  - In window count: 3

## Affinity groups (themes)

### Palo Alto Networks active exploitation
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 4
- Article count: 6
- Cohesion: 0.403
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: apt_espionage, ransomware_extortion, credential_theft, active_exploitation
  - affected_industries: government, manufacturing_industrial
  - affected_products: Palo Alto Networks
  - urgency_signals: actively_exploited
- Cluster IDs: 7a024422f6, 3ce9301246, e75b6ec45c, c56c120b69
- Links:
  - https://unit42.paloaltonetworks.com/cyberav3ngers-ics-attacks/
  - https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/
  - https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/
  - https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/
  - https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html
  - https://www.bleepingcomputer.com/news/security/critical-jetbrains-teamcity-flaw-exploited-to-hijack-build-agents/

### zero day targeting Drupal
- Anchor signal: Drupal
- Theme key: drupal
- Cluster count: 4
- Article count: 10
- Cohesion: 0.21
- Shared strong signals: Drupal
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day, web_shell_backdoor
  - affected_industries: government
  - affected_products: Drupal, Anthropic/Claude
  - tools_used: OpenAI/ChatGPT
  - urgency_signals: zero_day, preauth_unauth
- Cluster IDs: b69e8a8a83, ab440398cd, a63067e9b1, b3841cd041
- Links:
  - https://www.bleepingcomputer.com/news/security/acronis-warns-of-new-backup-plugin-flaw-exploited-in-attacks/
  - https://www.helpnetsecurity.com/2026/12/04/acronis-backup-plugin-vulnerability-exploited-cve-2026-87887/
  - https://thehackernews.com/2026/12/hackers-target-acronis-backup-plugin.html
  - https://cloud.google.com/blog/topics/inside-google-cloud/whats-new-google-cloud/
  - https://thehackernews.com/2026/11/weekly-recap-1password-breach-iphone.html
  - https://risky.biz/RBNEWS642/
  - https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html
  - https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html

### cPanel active exploitation
- Anchor signal: cPanel
- Theme key: cpanel
- Cluster count: 3
- Article count: 5
- Cohesion: 0.353
- Shared strong signals: cPanel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, ransomware_extortion
  - affected_industries: government
  - affected_products: cPanel
  - cve_ids: CVE-2026-87886, CVE-2026-87887
  - urgency_signals: actively_exploited
- Cluster IDs: b69e8a8a83, 3534c0681e, 0e128722f8
- Links:
  - https://www.bleepingcomputer.com/news/security/acronis-warns-of-new-backup-plugin-flaw-exploited-in-attacks/
  - https://www.helpnetsecurity.com/2026/12/04/acronis-backup-plugin-vulnerability-exploited-cve-2026-87887/
  - https://thehackernews.com/2026/12/hackers-target-acronis-backup-plugin.html
  - https://www.bleepingcomputer.com/news/security/hackers-now-exploiting-critical-veeam-flaws-patched-in-august/
  - https://www.securityweek.com/another-acronis-backup-plugin-zero-day-exploited-in-attacks/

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

### CVE-2026-58072 exploitation activity
- Anchor signal: CVE-2026-58072
- Theme key: cve-2026-58072
- Cluster count: 2
- Article count: 2
- Cohesion: 0.327
- Shared strong signals: CVE-2026-58072
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: credential_theft, active_exploitation
  - affected_industries: healthcare
  - cve_ids: CVE-2026-58072, CVE-2026-58073
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: c5b960fae9, 3534c0681e
- Links:
  - https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html
  - https://www.bleepingcomputer.com/news/security/hackers-now-exploiting-critical-veeam-flaws-patched-in-august/

### CVE-2026-58073 exploitation activity
- Anchor signal: CVE-2026-58073
- Theme key: cve-2026-58073
- Cluster count: 2
- Article count: 2
- Cohesion: 0.327
- Shared strong signals: CVE-2026-58073
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: credential_theft, active_exploitation
  - affected_industries: healthcare
  - cve_ids: CVE-2026-58072, CVE-2026-58073
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: c5b960fae9, 3534c0681e
- Links:
  - https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html
  - https://www.bleepingcomputer.com/news/security/hackers-now-exploiting-critical-veeam-flaws-patched-in-august/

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

### CVE-2026-114938 exploitation activity
- Anchor signal: CVE-2026-114938
- Theme key: cve-2026-114938
- Cluster count: 2
- Article count: 2
- Cohesion: 0.2
- Shared strong signals: CVE-2026-114938
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-114938
- Cluster IDs: b16cd9201b, b7ff9fd761
- Links:
  - https://isc.sans.edu/diary/rss/33576
  - https://orca.security/resources/blog/weathering-the-zero-day-storm-with-orcas-risk-radar/

### WordPress vulnerability activity
- Anchor signal: WordPress
- Theme key: wordpress
- Cluster count: 2
- Article count: 2
- Cohesion: 0.2
- Shared strong signals: WordPress
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: WordPress
- Cluster IDs: a63067e9b1, 53edc216c2
- Links:
  - https://thehackernews.com/2026/12/hackers-target-critical-wp-rocket-flaw.html
  - https://blog.talosintelligence.com/countering-ai-with-ai-reconstructing-uat-10147s-observed-operational-attack-chain/

## Forward signals

### Novelty
- Novel cves: 5
  - CVE-2026-126443 (first seen via The Hacker News at 2026-12-05T11:04:59+00:00, cluster c5b960fae9)
  - CVE-2026-24849 (first seen via The Hacker News at 2026-12-05T11:04:59+00:00, cluster c5b960fae9)
  - CVE-2026-32238 (first seen via The Hacker News at 2026-12-05T11:04:59+00:00, cluster c5b960fae9)
  - CVE-2026-139934 (first seen via The Hacker News at 2026-12-05T05:51:09+00:00, cluster b3841cd041)
  - CVE-2026-80326 (first seen via The Hacker News at 2026-12-05T05:51:09+00:00, cluster b3841cd041)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (0)

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-139281 + Kubernetes (cluster cbe04a33b0, first observation: True)
- Pair: CVE-2026-139281 + Linux kernel (cluster cbe04a33b0, first observation: True)
- Pair: CVE-2026-99362 + Kubernetes (cluster cbe04a33b0, first observation: True)
- Pair: CVE-2026-99362 + Linux kernel (cluster cbe04a33b0, first observation: True)
- Pair: CVE-2026-87886 + Drupal (cluster b69e8a8a83, first observation: True)
- Pair: CVE-2026-87886 + SonicWall (cluster b69e8a8a83, first observation: True)
- Pair: CVE-2026-87887 + Drupal (cluster b69e8a8a83, first observation: True)
- Pair: CVE-2026-87887 + SonicWall (cluster b69e8a8a83, first observation: True)
- Pair: CVE-2026-87887 + cPanel (cluster b69e8a8a83, first observation: True)
- Pair: CVE-2026-126443 + Anthropic/Claude (cluster c5b960fae9, first observation: True)
- Pair: CVE-2026-126443 + VMware (cluster c5b960fae9, first observation: True)
- Pair: CVE-2026-24849 + Anthropic/Claude (cluster c5b960fae9, first observation: True)
- Pair: CVE-2026-24849 + VMware (cluster c5b960fae9, first observation: True)
- Pair: CVE-2026-32238 + Anthropic/Claude (cluster c5b960fae9, first observation: True)
- Pair: CVE-2026-32238 + VMware (cluster c5b960fae9, first observation: True)

### Drift (0)

### Persistence (11)
- cve_ids: CVE-2026-88771 (weeks observed: 6, cluster c0acd3654f)
- cve_ids: CVE-2026-88772 (weeks observed: 5, cluster c0acd3654f)
- cve_ids: CVE-2026-86206 (weeks observed: 4, cluster 847dea981b)
- cve_ids: CVE-2026-86207 (weeks observed: 4, cluster 847dea981b)
- cve_ids: CVE-2026-115560 (weeks observed: 4, cluster b7ff9fd761)
- cve_ids: CVE-2026-76466 (weeks observed: 4, cluster 075047dc49)
- cve_ids: CVE-2026-114938 (weeks observed: 3, cluster b16cd9201b)
- cve_ids: CVE-2026-123007 (weeks observed: 3, cluster b7ff9fd761)
- cve_ids: CVE-2026-123633 (weeks observed: 3, cluster b7ff9fd761)
- cve_ids: CVE-2026-1731 (weeks observed: 3, cluster c0acd3654f)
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
- Member count: 4
- Corroborating source count: 3
- Strong signals: CVE-2026-99362, Linux kernel

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Kubernetes, Linux kernel
- cve_ids: CVE-2026-139281, CVE-2026-99362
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
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login
  - Published: 2026-12-01T07:38:25+00:00
  - Link: https://thehackernews.com/2026/12/usb2shell-linux-kernel-flaw-lets.html
  - Summary: A crafted USB device can make an unpatched Linux machine run an attacker's command as root, without anyone logging in, mounting a drive, or clicking anything, researchers at Drivesec showed yesterday. The flaw, dubbed "USB2Shell," is in the Linux kernel, which scans a USB storage device the moment it is plugged in, before anyone signs in. It was fixed in the kernel in September and published as
- **SANS Internet Storm Center** (government_authoritative)
  - Title: When a "significant" cryptographic weakness is not a critical cyber security issue, (Tue, Dec 1st)
  - Published: 2026-12-02T19:03:55+00:00
  - Link: https://isc.sans.edu/diary/rss/33562
  - Summary: Over the past couple of months, we've seen quite a few examples of AI-assisted research yielding results, which had previously eluded human researchers â€“ whether in the form of identification of vulnerabilities in the Linux kernel[ 1 ], discovery of new exploitation vectors for vulnerabilities in PHP[ 2 ], or â€“ somewhat outside of the realm of cyber security, though not entirely unrelated to it â€“ the recent proof of the Riemann hypothesis[ 3 , 4 ] and the reported proof of the VP â‰ VNP conjecture[ 5 ].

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

### Cluster b69e8a8a83 — score 23

- Title: Hackers exploit new Acronis Backup vulnerability in the wild
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-04T07:37:14+00:00
- Link: https://www.bleepingcomputer.com/news/security/acronis-warns-of-new-backup-plugin-flaw-exploited-in-attacks/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: cPanel

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, mfa_bypass
- affected_industries: government
- affected_products: Drupal, SonicWall, cPanel
- cve_ids: CVE-2026-87886, CVE-2026-87887
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: mfa_bypass, active_exploitation
- affected_industries: government
- affected_products: Drupal, SonicWall, cPanel
- cve_ids: CVE-2026-87887, CVE-2026-87886
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Acronis has released hotfixes for an actively exploited vulnerability in its cPanel, WebHost Manager (WHM), and Plesk backup extension. [...]
```

#### Full body

```
Hackers exploit new Acronis Backup vulnerability in the wild By Sergiu Gatlan December 4, 2026 02:37 AM 0 Acronis has released hotfixes for an actively exploited vulnerability in its cPanel, WebHost Manager (WHM), and Plesk backup extension. The Acronis Backup plugin connects cPanel, WHM , and Plesk web-hosting control panels to Acronis Cyber Protect Cloud for easy disaster recovery of websites, databases, mailboxes, and hosting accounts. Tracked as CVE-2026-87887 , this high-severity flaw stems from an incorrect authorization weakness that lets unprivileged remote attackers access sensitive information. According to an advisory issued by Acronis on Thursday, threat actors are now abusing the security issue in attacks targeting the cPanel and WHM backup plugin. "Exploitation of this vulnerability has been detected in the wild in limited, targeted attacks against Acronis Backup plugin for cPanel & WHM deployments," Acronis warned . The company urged users of the Acronis Backup extension for Plesk to upgrade their plugin to build 1.8.12-659 as soon as possible. However, while a hotfix is already available for Acronis Backup 1.9.3 for cPanel & WHM, users of version 1.9.4 are advised to downgrade to the previous version and upgrade to Acronis Backup 1.9.3.1031 using the following command: rpm -Uvh --oldpackage 'https://dl.acronis.com/u/ci/cpanel/stable/rpm/acronis-backup-cpanel-1.9.3-1031.el7.x86_64.rpm' Acronis also advised customers to check for unexpected changes to protection plans and unknown pre/post commands configured in Backup Options as signs of potential compromise. The US Cybersecurity and Infrastructure Security Agency (CISA) has also added CVE-2026-87887 to its Known Exploited Vulnerabilities (KEV) Catalog and ordered Federal Civilian Executive Branch (FCEB) agencies to secure their systems within two weeks as mandated by Binding Operational Directive (BOD) 26-04. Although BOD 26-04 targets only federal agencies, CISA urged all security teams (including those in the private sector) to patch this vulnerability to defend their networks against ongoing attacks. "This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise," the cybersecurity agency said. Acronis patched another actively exploited Acronis Backup security flaw (CVE-2026-87886) in September, warning customers that the vulnerability was also being abused in "in limited, targeted attacks." 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Acronis warns of actively exploited flaw in its cPanel backup plugin Hackers now exploit critical Drupal RCE flaw to hijack sites SonicWall warns of new SSL-VPN MFA bypass flaw exploited in attacks CISA says max severity GitLab flaw now exploited in the wild CISA: Hackers chain Plex flaws in Plex2Shell attacks to breach servers
```

#### Corroborating sources (3)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Hackers exploit new Acronis Backup vulnerability in the wild
  - Published: 2026-12-04T07:37:14+00:00
  - Link: https://www.bleepingcomputer.com/news/security/acronis-warns-of-new-backup-plugin-flaw-exploited-in-attacks/
  - Summary: Acronis has released hotfixes for an actively exploited vulnerability in its cPanel, WebHost Manager (WHM), and Plesk backup extension. [...]
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Attackers exploit new Acronis backup plugin vulnerability (CVE-2026-87887)
  - Published: 2026-12-04T10:56:23+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/04/acronis-backup-plugin-vulnerability-exploited-cve-2026-87887/
  - Summary: Attackers have exploited an incorrect authorization vulnerability (CVE-2026-87887) in Acronis’ backup add-ons for cPanel, WebHost Manager (WHM) and Plesk, the company warns. “Exploitation of this vulnerability has been detected in the wild in limited, targeted attacks against Acronis Backup plugin for cPanel & WHM deployments,” Acronis wrote in its security advisory. CVE-2026-87887, with a CVSS score of 7.5, stems from improper authorization and allows unauthenticated attackers to remotely access sensitive information without any user interaction. … More → The post Attackers exploit new Acronis backup plugin vulnerability (CVE-2026-87887) appeared first on Help Net Security .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Target Acronis Backup Plugin for cPanel and WHM in Active Exploitation Campaign
  - Published: 2026-12-04T04:19:14+00:00
  - Link: https://thehackernews.com/2026/12/hackers-target-acronis-backup-plugin.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Thursday added a high-severity security flaw impacting the Acronis Backup plugin for cPanel and WebHost Manager (WHM) and the Acronis Backup extension for Plesk for Linux to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerability, CVE-2026-87887 (CVSS score: 7.5), has been

### Cluster 2cfadd86f5 — score 20

- Title: Private vulnerability reporting is reshaping open source security on GitHub
- Source: GitHub Security Lab (offensive_vulnerability_research)
- Published: 2026-11-30T16:00:00+00:00
- Link: https://blog.github.com/security/vulnerability-research/private-vulnerability-reporting-is-reshaping-open-source-security-on-github/
- Fetch status: ok
- Member count: 9
- Corroborating source count: 4
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, supply_chain
- affected_industries: financial_services, government
- affected_products: Anthropic/Claude, GitHub, OpenAI/ChatGPT
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_offensive_research, tier_4_news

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
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: GitHub History Exposes Two Years of Chinese Espionage Orders
  - Published: 2026-12-03T16:04:12+00:00
  - Link: https://www.securityweek.com/github-history-exposes-two-years-of-chinese-espionage-orders/
  - Summary: The threat actor managed implants from public repositories, targeting victims in 23 countries with the GitDoor and GraphDoor backdoors. The post GitHub History Exposes Two Years of Chinese Espionage Orders appeared first on SecurityWeek .
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: What We Missed: 1Password Breached Via GitHub Account
  - Published: 2026-12-03T20:50:06+00:00
  - Link: https://www.darkreading.com/cyberattacks-data-breaches/what-we-missed-1password-breached-via-github-account
  - Summary: In this video, Dark Reading editors discuss some of the news they didn't get a chance to cover, including a series of high-profile breaches against US government networks.

### Cluster c5b960fae9 — score 17

- Title: Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-05T11:04:59+00:00
- Link: https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-58072

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft, web_shell_backdoor, zero_day
- affected_industries: healthcare
- affected_products: Anthropic/Claude, VMware
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-126443, CVE-2026-24849, CVE-2026-32238, CVE-2026-58072, CVE-2026-58073
- urgency_signals: actively_exploited, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: credential_theft, zero_day, web_shell_backdoor, active_exploitation
- affected_industries: healthcare
- affected_products: Anthropic/Claude, VMware
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-58072, CVE-2026-58073, CVE-2026-24849, CVE-2026-32238, CVE-2026-126443
- urgency_signals: actively_exploited, zero_day, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The Canadian Centre for Cyber Security has warned that two now-patched security flaws impacting the Service Provider Console have come under active exploitation in the wild. The vulnerabilities, which were patched by Veeam in August 2026 in version 9.3.0.35057, are listed below - CVE-2026-58072 (CVSS score: 9.0) - A vulnerability allowing arbitrary file write on the management server, which
```

#### Full body

```
Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks  Ravie Lakshmanan  Dec 05, 2026 Cyber Attacks / Vulnerability The Canadian Centre for Cyber Security has warned that two now-patched security flaws impacting the Service Provider Console have come under active exploitation in the wild. The vulnerabilities, which were patched by Veeam in August 2026 in version 9.3.0.35057, are listed below - CVE-2026-58072 (CVSS score: 9.0) - A vulnerability allowing arbitrary file write on the management server, which can lead to remote code execution. CVE-2026-58073 (CVSS score: 9.5) - A vulnerability allowing an unauthenticated attacker to impersonate a managed agent and obtain that agent's credentials. "Open-source reporting indicates that CVE-2026-58072 and CVE-2026-58073 are being exploited in the wild," the Cyber Centre said. There are currently no details on how the two security flaws have been exploited, and if those attacks have been successful. It's worth noting that both the vulnerabilities were added to the E.U. Known Exploited Vulnerabilities (KEV) catalogue on November 23, 2026. 8 OpenEMR Flaws Exploited Over the past month, threat actors have also been observed exploiting eight OpenEMR vulnerabilities, a day after more than 100 security flaws were publicly disclosed. According to VulnCheck, more than 1,000 OpenEMR-specific attacks have been recorded against its honeypot network starting November 9, 2026, from 12 IP addresses. The vulnerabilities are listed below - CVE-2026-24849 (CVSS score: 9.9) - Arbitrary file read CVE-2026-32238 (CVSS score: 9.1) - Command injection CVE-2026-126443 (CVSS score: 6.5) - Patient Finder authentication bypass CVE-2026-124446 (CVSS score: 8.7) - Arbitrary file read/write CVE-2026-124450 (CVSS score: 9.3) - Arbitrary file read/write CVE-2026-124469 (CVSS score: 9.4) - SQL injection CVE-2026-124488 (CVSS score: 8.6) - Encounter form bypass CVE-2026-124490 (CVSS score: 9.4) - Arbitrary file read/write "Attackers stole database credentials, deployed web shells, and executed a multi-architecture implant featuring multiple layers of persistence and an SSH backdoor," VulnCheck said. "They came equipped with private exploit tooling, multi-stage attack chains, and clear objectives: steal database credentials, plant web shells, and establish persistent access. One particularly interesting actor hosted their own payload delivery infrastructure, attempted to download shell scripts onto targets, and self-identified as an 'authorized lab' while attacking honeypots across five countries." In the web shell campaign, unknown threat actors progressed from database credential theft to web shell deployment to verification of the payload on disk, allowing the intruders to read and write arbitrary files from the server, in under four minutes. To defend against the threat, users are advised to update to version 8.5.0 , released on October 26, 2026. If immediate patching is not an option, it's essential to restrict direct internet access to the affected systems. For vulnerable instances that are publicly accessible, users are recommended to check for web shells and SSH keys. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  cyber attacks , Healthcare Security , Veeam , Vulnerability , Vulnerability Exploitation , Web Shell ⚡ Top Stories This Week OpenAI and Cisco Unveil AI-Assisted Linux Security Tool to Block Exploits Before Patching Google Researcher Shows How a Single Bit Change in .NET Files Bypassed Windows Code Integrity VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login Claude AI F
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit 10 Veeam and OpenEMR Vulnerabilities in Active Cyberattacks
  - Published: 2026-12-05T11:04:59+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html
  - Summary: The Canadian Centre for Cyber Security has warned that two now-patched security flaws impacting the Service Provider Console have come under active exploitation in the wild. The vulnerabilities, which were patched by Veeam in August 2026 in version 9.3.0.35057, are listed below - CVE-2026-58072 (CVSS score: 9.0) - A vulnerability allowing arbitrary file write on the management server, which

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

### Cluster b16cd9201b — score 15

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

### Cluster 3534c0681e — score 15

- Title: Hackers now exploiting critical Veeam flaws patched in August
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-04T10:50:25+00:00
- Link: https://www.bleepingcomputer.com/news/security/hackers-now-exploiting-critical-veeam-flaws-patched-in-august/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft, ransomware_extortion
- affected_industries: healthcare
- affected_products: cPanel
- cve_ids: CVE-2024-40711, CVE-2026-58072, CVE-2026-58073
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, credential_theft, active_exploitation
- affected_industries: healthcare
- affected_products: cPanel
- cve_ids: CVE-2026-58072, CVE-2026-58073, CVE-2024-40711
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Two critical-severity Veeam vulnerabilities patched in August are now being actively exploited in attacks, according to the Canadian Centre for Cyber Security. [...]
```

#### Full body

```
Hackers now exploiting critical Veeam flaws patched in August By Sergiu Gatlan December 4, 2026 05:50 AM 0 Two critical-severity Veeam vulnerabilities patched in August are now being actively exploited in attacks, according to the Canadian Centre for Cyber Security. The flaws, tracked as CVE-2026-58072 and CVE-2026-58073 and reported through HackerOne, were found in the Veeam Service Provider Console, a Windows-based centralized management and monitoring platform that Managed Service Providers (MSPs) use to manage Veeam backup and disaster recovery operations. Threat actors with low privileges can exploit the first security issue to write arbitrary files on the management server to gain remote code execution, while the second allows unauthenticated attackers to impersonate a managed agent and obtain that agent's credentials. Veeam released security updates in August and said they affect Veeam Service Provider Console 9.2.1.33875 and all earlier version 9 builds. The company advised customers to upgrade their Veeam Service Provider Console deployments to version 9.3.0.35057 , which addresses the two flaws. While Veeam's August advisory has not yet tagged the two vulnerabilities as exploited in the wild, the Canadian Centre for Cyber Security warned earlier this week that attackers have started actively exploiting them. "Open-source reporting indicates that CVE-2026-58072 and CVE-2026-58073 are being exploited in the wild," the Cyber Center said , urging administrators to secure their systems. Often targeted by ransomware gangs Veeam security flaws are often exploited in attacks, with ransomware groups having told BleepingComputer in the past that they target Veeam backup servers because it lets them steal sensitive data and block restoration efforts by deleting backups. Multiple ransomware operations (including the Akira, Fog , and Frag gangs) weaponized a critical Veeam Backup & Replication (VBR) RCE flaw (CVE-2024-40711) two years ago. The Cuba ransomware gang and the financially motivated FIN7 threat group (which has often collaborated with the Maze, Egregor, Conti, REvil, and BlackBasta ransomware groups) have also been linked to attacks targeting VBR security flaws. In total, the Cybersecurity and Infrastructure Security Agency (CISA) has flagged four Veeam Backup & Replication flaws as actively exploited in ransomware attacks since December 2022. Veeam says that more than 550,000 customers worldwide use its products, including 74% of Global 2,000 firms and 82% of Fortune 500 companies. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Critical JetBrains TeamCity flaw exploited to hijack build agents OpenEMR healthcare software bugs exploited for credential theft Hackers exploit new Acronis Backup vulnerability in the wild Acronis warns of actively exploited flaw in its cPanel backup plugin Microsoft: November Windows updates break Autodesk cloud sync
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Hackers now exploiting critical Veeam flaws patched in August
  - Published: 2026-12-04T10:50:25+00:00
  - Link: https://www.bleepingcomputer.com/news/security/hackers-now-exploiting-critical-veeam-flaws-patched-in-august/
  - Summary: Two critical-severity Veeam vulnerabilities patched in August are now being actively exploited in attacks, according to the Canadian Centre for Cyber Security. [...]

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
Is a zero-day storm brewing? For most of the last decade, security teams measured the time between “drop everything” vulnerabilities in years. They tended to arrive in small clusters and then disappear. Heartbleed and Shellshock hit in 2014, and then the industry went more than seven years before Log4Shell arrived in December 2021, with Spring4Shell close behind. Each one kicked off a war room, a long weekend of patching, and a postmortem. Then things went quiet for a while, and teams got time to recover. The last few weeks however, have brought a storm of breaking, high-impact zero-day vulnerabilities. In a span of just three days in November 2026, four separate critical vulnerabilities were disclosed in some of the most widely deployed software on the planet, and the Orca Research Pod published rapid response guidance to help teams check their exposure to each one. On November 17, Java4Shell (CVE-2026-114938) surfaced in the OpenJDK Base64 decoder, with details leaking before a patch was available. On November 18, F5 disclosed two critical NGINX HTTP/2 flaws (CVE-2026-123633 and CVE-2026-123007) that could allow unauthenticated remote code execution. The same day, the Ruby core team shipped fixes for ruby2ßhell (CVE-2026-132825) , a critical heap overflow with known proof-of-concept exploits. On November 19, PHP patched seven critical flaws (including CVE-2026-115560 and CVE-2026-129289) , among them session and PHP-FPM remote code execution. Less than a month earlier, on October 21, PHP2Shell (CVE-2026-109618 and CVE-2026-109619) and a Node.js Brotli decoder flaw (CVE-2026-111497) dropped on the same day, and CISA later confirmed the Node.js flaw was being actively exploited. These are not niche products. Java, NGINX, Ruby, PHP, and Node.js are the foundation layers that thousands of applications are built on, which means a single disclosure can touch every corner of a cloud estate at once. And as AI keeps evolving, new CVEs are being discovered, disclosed, and weaponized at a pace that would have been hard to imagine in the Log4Shell era. Details now leak before patches ship, and attackers move within days or even hours. Why are high-impact vulnerabilities coming faster? There is no single cause. Several forces are compounding at once, and while this list doesn’t capture all of them, a few stand out: AI is making vulnerability research faster and deeper. AI models can now read and reason across larger codebases, generate test inputs at scale, and connect subtle bugs in ways that used to take a skilled researcher weeks. As a result, long-hidden flaws in mature, heavily used software like language runtimes and web servers are surfacing at a much higher rate. Attackers have AI tools too. The capabilities that help researchers find bugs also help attackers turn a patch or a leaked advisory into a working exploit in a fraction of the time it used to take. The window between disclosure and exploitation keeps shrinking, and with PHP2Shell, attacks were spotted before patches were even available. The barrier to entry has dropped. Finding and exploiting a vulnerability used to require deep expertise in systems programming and exploit development. Today, AI tools can walk a far less experienced attacker through much of that work, which means many more people are now capable of launching serious attacks. The attack surface is expanding faster, on top of existing tech debt. Traditional attack surfaces are exploding in size and complexity, as pressure to ship quickly, now amplified by AI coding assistants, layers new applications on top of decades-old dependencies and accumulated technical debt. At the same time, AI has introduced entirely new attack surfaces, including models, agents, MCP servers, and the pipelines that connect them to sensitive data. A single flaw deep in a shared runtime or library can ripple through thousands of applications at once. Introducing Orca Risk Radar When multiple high-impact vulnerabilities land in a we
```

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Weathering the Zero-Day Storm with Orca’s Risk Radar
  - Published: 2026-12-01T18:18:48+00:00
  - Link: https://orca.security/resources/blog/weathering-the-zero-day-storm-with-orcas-risk-radar/
  - Summary: Is a zero-day storm brewing? For most of the last decade, security teams measured the time between “drop everything” vulnerabilities in years. They tended to arrive in small clusters and then disappear. Heartbleed and Shellshock hit in 2014, and then the industry went more than seven years before Log4Shell arrived in December 2021, with Spring4Shell […]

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

### Cluster ab440398cd — score 12

- Title: What’s new with Google Cloud
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-04T17:00:00+00:00
- Link: https://cloud.google.com/blog/topics/inside-google-cloud/whats-new-google-cloud/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 3
- Strong signals: Drupal, Google Cloud, Google/Gemini

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion, web_shell_backdoor
- affected_industries: critical_infrastructure, government
- affected_products: Drupal, Google Cloud, Google/Gemini
- content_type: intel_roundup, news_report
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
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: ⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle
  - Published: 2026-11-30T15:16:38+00:00
  - Link: https://thehackernews.com/2026/11/weekly-recap-1password-breach-iphone.html
  - Summary: A job interview, a payment email, a software update. It's getting harder to tell which parts of a normal workday need a second look. Even a real login page can be part of a scam, and a trusted developer account can become a way into production systems. Some of this week's security holes have been around for years. Others survived previous fixes. Criminals are selling access to corporate
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: NSA urges immediate PQC transition
  - Published: 2026-12-04T01:14:49+00:00
  - Link: https://risky.biz/RBNEWS642/
  - Summary: The NSA urges an immediate transition to post quantum algorithms, hackers breach a New Zealand Ministry of Foreign Affairs system, the UK will ban critical infrastructure ransomware payments, and Drupal’s parent company gets hacked.

### Cluster a74ba8405e — score 12

- Title: Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-01T02:29:47+00:00
- Link: https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html
- Fetch status: ok
- Member count: 6
- Corroborating source count: 4
- Strong signals: Anthropic/Claude

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Anthropic/Claude, Apple iOS/macOS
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

#### Corroborating sources (4)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical
  - Published: 2026-12-01T02:29:47+00:00
  - Link: https://thehackernews.com/2026/12/anthropics-ai-discovers-new-attack-on.html
  - Summary: A quantum algorithm found by Anthropic's unreleased Claude models can, in theory, solve some of the math problems behind ML-KEM and ML-DSA faster than any previously known method as key sizes grow, the company said yesterday. The two schemes are the standards meant to keep data safe from future quantum computers. An independent group of 21 cryptographers who assessed the results found no
- **Simon Willison** (ai_security_agentic_risk)
  - Title: November sponsors-only newsletter
  - Published: 2026-12-04T18:48:52+00:00
  - Link: https://simonwillison.net/2026/Dec/4/november/
  - Summary: I just sent the November edition of my sponsors-only monthly newsletter . If you are a sponsor (or start a sponsorship now) you can access it here . This month: LLM inflection points at AIE Code Summit Engineering impact of LLMs on Lenny's Podcast My month of Claude Fable 5.2 External sandboxing for coding agents Claude helped solve the Riemann hypothesis Model releases in November My October newsletter can now be seen here , as a preview of what you'll get. Pay $10/month to stay a month ahead of the free copy! Tags: newsletter
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: AI-powered hacks cripple government services
  - Published: 2026-12-02T02:55:31+00:00
  - Link: https://risky.biz/RBNEWS641/
  - Summary: Governments around the world disable services as AI driven attacks bite, an AI-powered campaign stole 50,000 secrets from 400 organisations, Anthropic’s encryption paper is a massive letdown, and Ghana lowers transaction limits after cyberattacks on banks.
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Anthropic’s AI bug tests uncover previously undisclosed flaws in macOS, Linux and Rust
  - Published: 2026-12-04T09:17:04+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/04/anthropic-software-logic-bug-detection/
  - Summary: Anthropic tested four methods that use LLMs to find logic bugs in software. Agentic code review found the most bugs when the model received only the source code. In a separate round of testing, researchers found previously undisclosed bugs in Caliptra, macOS, the Linux eBPF verifier and the Rust compiler. Logic bugs occur when software violates a rule it is expected to follow. These rules, known as invariants, are often implicit in the code and … More → The post Anthropic’s AI bug tests uncover previously undisclosed flaws in macOS, Linux and Rust appeared first on Help Net Security .

### Cluster 549f6b0f60 — score 11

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
CATEGORIES AI Research 24 Android Malware 23 Artificial Intelligence 6 ChatGPT 3 Check Point Research Publications 486 Cloud Security 1 CPRadio 44 Crypto 3 Data & Threat Intelligence 2 Data Analysis 0 Demos 22 Global Cyber Attack Reports 436 How To Guides 13 Ransomware 7 Russo-Ukrainian War 1 Security Report 1 Threat and data analysis 0 Threat Research 175 Web 3.0 Security 11 Wipers 0 Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players December 4, 2026 https://research.checkpoint.com/2026/hidden-infostealers-in-browser-extensions-a-youtube-campaign-targeting-roblox-players/ Research by: Alexey Bukhteyev Key Takeaways Check Point Research identified more more than a thousand YouTube videos across 334 channels, with 3.57 million views, directing users to malicious Roblox extensions. Some videos appeared on hijacked channels, while links rotated across lure domains. The extensions can steal session cookies and other authentication data from a wide range of online services, including email, messaging, social platforms, and AI services, as well as capture sensitive form data and execute C2-directed operations inside the browser. Additional components extend the attack beyond the browser. One analyzed variant adds a collector for cookies from other browsers and profiles and downloads an additional native payload. An accidentally packaged AGENTS.md file and website code comments suggest AI-assisted development, potentially helping multiple actors reproduce and adapt a common concept. Introduction Roblox is one of the world’s largest online gaming platforms, where users can play games and create their own. It has 123 million daily active users. Among users who completed age checks, 35% are under 13 . Like many gamers, Roblox players look for ways to gain an advantage over others. This creates demand for third-party tools, such as ones that let users play Roblox from several accounts at the same time. Check Point Research uncovered a malicious campaign on YouTube that turns this demand into a large-scale data theft operation targeting Roblox players. The videos advertise supposedly useful Chrome extensions for Roblox players. The largest group we encountered consists of “multi-account” extensions, which claim to let users run Roblox on multiple accounts at once. Other lures promise to enable shaders or let users copy games and character clothing. In reality, every extension we analyzed steals user data, and most of them are full-fledged infostealers. Some limit cookie theft to Roblox; others collect cookies from email services, social media, financial services, AI assistants, and AI developer and API platforms. The most capable samples can also extract Discord authentication tokens, Telegram Web session data, collect browsing history and data from webpage storage, capture login credentials, data entered into payment fields, and clipboard text. Some maintain a persistent command-and-control channel that gives attackers remote control over browser functions. In the videos, installation looks like a couple of simple steps: download an archive from the website, enable Developer mode, and drag the file onto the browser’s extensions page. An extension installed this way bypasses the Chrome Web Store and never goes through the review required for publication in the store. Most of these extensions also go undetected by antivirus products. Hijacked Channels, Millions of Views We identified 1075 videos linking to lure websites. They were published by 334 channels and had gathered 3.57 million views as of November 23, 2026. The first videos appeared in January 2026, but their number began to grow rapidly in May 2026, simultaneously with the emergence of new linked domains: Figure 1 – YouTube videos linking to malicious Roblox-themed websites. Many videos follow the same script: against a backdrop of Roblox gameplay footage, the creator demonstrates the advertised tool and then walks viewers through the process o
```

#### Corroborating sources (1)

- **Check Point Research** (threat_research_primary)
  - Title: Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players
  - Published: 2026-12-04T14:00:48+00:00
  - Link: https://research.checkpoint.com/2026/hidden-infostealers-in-browser-extensions-a-youtube-campaign-targeting-roblox-players/
  - Summary: Research by: Alexey Bukhteyev Key Takeaways Introduction Roblox is one of the world’s largest online gaming platforms, where users can play games and create their own. It has 123 million daily active users. Among users who completed age checks, 35% are under 13. Like many gamers, Roblox players look for ways to gain an advantage […] The post Hidden Infostealers in Browser Extensions: A YouTube Campaign Targeting Roblox Players appeared first on Check Point Research .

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

### Cluster c56c120b69 — score 10

- Title: JetBrains TeamCity Vulnerability Exploited One Day After Disclosure
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-04T10:51:24+00:00
- Link: https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-136858

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, apt_espionage, data_breach, ransomware_extortion, zero_day
- affected_industries: government
- affected_products: GitHub, Palo Alto Networks
- cve_ids: CVE-2026-136858
- urgency_signals: actively_exploited, preauth_unauth, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, zero_day, data_breach, apt_espionage, active_exploitation
- affected_industries: government
- affected_products: Palo Alto Networks, GitHub
- cve_ids: CVE-2026-136858
- urgency_signals: actively_exploited, zero_day, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Tracked as CVE-2026-136858, the flaw allows attackers to impersonate a build agent and intercept builds assigned to it. The post JetBrains TeamCity Vulnerability Exploited One Day After Disclosure appeared first on SecurityWeek .
```

#### Full body

```
Threat actors started exploiting a new vulnerability in JetBrains TeamCity On-Premises, a widely used CI/CD server, one day after disclosure, preemptive security firm WatchTowr warns. Tracked as CVE-2026-136858 (CVSS score of 9.1), the bug is described as an authentication bypass that could allow an attacker to impersonate an existing build agent. This allows the attacker to intercept builds and access their secrets, and modify build results and artifacts. JetBrains disclosed the security defect on December 2, warning that all TeamCity On-Premises versions are affected and urging users to update their servers to versions 2026.1.7, 2026.2.3, and 2026.3. TeamCity Cloud instances have been automatically updated. The company also released a security patch plugin for customers running TeamCity 2021.2 and later who are unable to update. The plugin fixes this vulnerability and does not require a server restart. An unauthenticated attacker, JetBrains warned, could exploit the flaw over HTTP(S) to expose credentials and other secrets passed to a build agent. By modifying build artifacts, the attacker could achieve code execution on downstream builds that consume those artifacts. On December 2, the company said it was not aware of CVE-2026-136858 being exploited in the wild, but shared indicators of compromise (IOCs) to identify potential exploitation attempts. It also recommended restricting requests to /app/agents and its subpaths to trusted IP addresses. Advertisement. Scroll to continue reading. One day later, WatchTowr warned that threat actors had started exploiting the security defect in the wild. “The latest authentication bypass vulnerability in JetBrains TeamCity, tracked as CVE-2026-136858, was reverse engineered, reproduced, and exploited in the wild against the WatchTowr Attacker Eye honeypot network around a day after disclosure,” WatchTowr head of threat intelligence Jake Knott told SecurityWeek . As part of the observed attacks, the threat actors attempted to guess the ID numbers of established build agents, a prerequisite for exploitation. If the build agents are commonly numbered, the exploitation is rather easy, Knott points out. According to Knott, the same attacker previously successfully exploited PHP2Shell against a Palo Alto PAN-OS device in WatchTowr’s honeypot network, suggesting they are targeting high-impact vulnerabilities. WatchTowr recommends that organizations update their TeamCity On-Premises deployments as soon as possible, prioritizing servers accessible from the web and then those with builds that handle credentials. Related: Another Acronis Backup Plugin Zero-Day Exploited in Attacks Related: Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography Related: Django Patches ‘Django4Shell’ Flaw Leading to RCE Related: Telegram, WhatsApp Urge Users to Immediately Update Older iPhones Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire GitHub History Exposes Two Years of Chinese Espionage Orders Django Patches ‘Django4Shell’ Flaw Leading to RCE HPE Patches Critical Flaws in Central On-Premises Platform Android’s December 2026 Updates Patch Vulnerabilities, Improve Protections Mint Security Emerges From Stealth With $35 Million in Funding Chrome 158 Update Patches 229 Vulnerabilities Telegram, WhatsApp Urge Users to Immediately Update Older iPhones Federal Agencies Targeted in AI-Assisted Attacks as CISA, FBI Release Guidance Latest News In Other News: Exploited Veeam Bugs, AI-Assisted Linux Hacking, PLC2Shell Vulnerabilities Industry Reactions to AI-Driven Encryption Warnings: Feedback Friday DoorDash User Information Compromised in AI-Assisted Attack Acquia Data Breach Puts Customer Credentials at Risk UK Advances Targeted Ransomware Payment Ban F5 Bets $700 Million on AI Agent Security
```

#### Corroborating sources (3)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: JetBrains TeamCity Vulnerability Exploited One Day After Disclosure
  - Published: 2026-12-04T10:51:24+00:00
  - Link: https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/
  - Summary: Tracked as CVE-2026-136858, the flaw allows attackers to impersonate a build agent and intercept builds assigned to it. The post JetBrains TeamCity Vulnerability Exploited One Day After Disclosure appeared first on SecurityWeek .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical JetBrains TeamCity Flaw Lets Attackers Hijack Build Agents Without Authentication
  - Published: 2026-12-03T06:44:42+00:00
  - Link: https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html
  - Summary: JetBrains on Wednesday disclosed a critical security flaw impacting on-premises versions of TeamCity that could be exploited to bypass authentication and take over authorized build agents. The vulnerability, tracked as CVE-2026-136858, carries a CVSS score of 9.1 out of a maximum of 10.0. "If exploited, this vulnerability may allow an unauthenticated attacker who can reach a TeamCity server
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Critical JetBrains TeamCity flaw exploited to hijack build agents
  - Published: 2026-12-04T19:18:19+00:00
  - Link: https://www.bleepingcomputer.com/news/security/critical-jetbrains-teamcity-flaw-exploited-to-hijack-build-agents/
  - Summary: Hackers are targeting JetBrains TeamCity On-Premises in attacks that exploit a critical vulnerability tracked as CVE-2026-136858 to hijack build agents. [...]

### Cluster 98ec3d6a3e — score 10

- Title: DoorDash breached by attackers using AI, user data accessed
- Source: Help Net Security (cyber_news_breach_reporting)
- Published: 2026-12-04T09:35:54+00:00
- Link: https://www.helpnetsecurity.com/2026/12/04/doordash-data-breach-ai-tools/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_industries: critical_infrastructure, financial_services, government
- content_type: threat_research
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng, data_breach
- affected_industries: financial_services, government, critical_infrastructure
- content_type: threat_research
- confidence_tier: tier_4_news

#### Summary

```
Attackers using automated AI tools broke into DoorDash systems and accessed users’ information, the company disclosed. DoorDash is the largest food delivery service in the United States, with an app that connects customers with local restaurants and stores and uses independent couriers, which it calls Dashers, to bring them their orders. The company also owns Wolt and Deliveroo and operates in more than 40 countries. “In November, we discovered that unauthorized actors used AI tools … More → The post DoorDash breached by attackers using AI, user data accessed appeared first on Help Net Security .
```

#### Full body

```
Sinisa Markovic , Managing Editor, Help Net Security December 4, 2026 Share DoorDash breached by attackers using AI, user data accessed Attackers using automated AI tools broke into DoorDash systems and accessed users’ information, the company disclosed. DoorDash is the largest food delivery service in the United States, with an app that connects customers with local restaurants and stores and uses independent couriers, which it calls Dashers, to bring them their orders. The company also owns Wolt and Deliveroo and operates in more than 40 countries. “In November, we discovered that unauthorized actors used AI tools to gain access to information about our users,” DoorDash wrote in a notice on its help center. “We shut down the unauthorized access, launched an investigation, and quickly patched the affected systems.” Contact details and courier data The majority of the exposed data consisted of contact information such as names, email addresses, phone numbers and delivery addresses or drop-off locations. Some couriers lost more than that. “For a relatively small subset of Dashers, the number of deliveries made or assigned, date of first delivery, and information regarding certain referral bonus amounts may have been accessed,” DoorDash noted. The company stresses that “no full bank account information, payment card information or passwords were accessed during this incident.” Its Q&A adds that no government-issued ID numbers or driver’s license information belonging to Dashers was accessed. Attackers unknown DoorDash has no indication at this point of who might be behind the attack or what their motive was, and it hasn’t shared how many users were affected. The company has contacted law enforcement, hired an independent cybersecurity firm and plans to lean more on AI for defense. “We were already using AI to find and fix vulnerabilities, and we’re expanding that work and applying lessons from this incident to help make our systems more secure,” the company explained. DoorDash gives users the usual advice after a breach like this and tells them to be on alert for phishing. “Be careful with emails, texts, and calls you weren’t expecting, especially any asking you to click on a link or share your password or sign-in code,” it warned . Similar incidents elsewhere DoorDash is the latest in a string of organizations to report AI-driven attacks in recent weeks. The European Commission acknowledged on November 19 that it had to take several applications offline for a time after being hit by what it described as “an AI generated cyber campaign.” Days later, Italy’s national computer security incident response team ( CSIRT Italia ) and Switzerland’s National Cyber Security Centre ( NCSC ) issued warnings about autonomous AI agents being used to break into organizations, including critical infrastructure operators. This week, the Canadian government said it had detected unauthorized activity on its networks that it believes involved AI-enabled tools , including a breach of NEXCOL, its online export controls system. Subscribe to our breaking news e-mail alert to never miss out on the latest breaches, vulnerabilities and cybersecurity threats. Subscribe here! More about AI breach cyberattack data breach Share
```

#### Corroborating sources (1)

- **Help Net Security** (cyber_news_breach_reporting)
  - Title: DoorDash breached by attackers using AI, user data accessed
  - Published: 2026-12-04T09:35:54+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/04/doordash-data-breach-ai-tools/
  - Summary: Attackers using automated AI tools broke into DoorDash systems and accessed users’ information, the company disclosed. DoorDash is the largest food delivery service in the United States, with an app that connects customers with local restaurants and stores and uses independent couriers, which it calls Dashers, to bring them their orders. The company also owns Wolt and Deliveroo and operates in more than 40 countries. “In November, we discovered that unauthorized actors used AI tools … More → The post DoorDash breached by attackers using AI, user data accessed appeared first on Help Net Security .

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

### Cluster 9135ff7266 — score 10

- Title: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations
- Source: Huntress (detection_response_operations)
- Published: 2026-12-03T14:00:00+00:00
- Link: https://www.huntress.com/blog/device-code-phishing-m365-registrations
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Microsoft Entra

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_products: Microsoft 365, Microsoft Entra, Microsoft SharePoint
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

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

#### Corroborating sources (2)

- **Huntress** (detection_response_operations)
  - Title: M365 Device Code Phishing Campaign Leads to Hundreds of Rogue Entra ID Registrations
  - Published: 2026-12-03T14:00:00+00:00
  - Link: https://www.huntress.com/blog/device-code-phishing-m365-registrations
  - Summary: Huntress is tracking an active device code phishing campaign resulting in hundreds of rogue device registrations in M365 environments
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Hackers plant rogue devices in Microsoft Entra ID across 305 organizations
  - Published: 2026-12-04T12:41:06+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/
  - Summary: A device code phishing campaign registered 468 attacker-controlled Windows devices in the Microsoft Entra ID tenants of 305 organizations, according to Huntress. The devices, registered in November, were tied to 326 user identities, and each carried a name made of the “MH-” prefix followed by 16 uppercase hexadecimal characters. Source: Huntress Device code phishing abuses a Microsoft sign-in method meant for devices that can’t easily handle a password prompt, such as smart TVs and printers. … More → The post Hackers plant rogue devices in Microsoft Entra ID across 305 organizations appeared first on Help Net Security .

### Cluster b6e786106d — score 10

- Title: Four AWS containment workflows that run on one analyst approval
- Source: Elastic Security Labs (detection_response_operations)
- Published: 2026-12-04T15:30:00+00:00
- Link: https://www.elastic.co/security-labs/blog/aws-remediation-workflows-analyst-approval
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: AWS

#### Cluster taxonomy (union across members)
- affected_products: AWS
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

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

#### Corroborating sources (2)

- **Elastic Security Labs** (detection_response_operations)
  - Title: Four AWS containment workflows that run on one analyst approval
  - Published: 2026-12-04T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/aws-remediation-workflows-analyst-approval
  - Summary: AWS remediation runs from the alert, with no Lambda in between. Elastic Workflows signs its own AWS API calls, deactivates IAM keys, quarantines EC2 interfaces, restarts CloudTrail or blocks public S3, then checks AWS to confirm the change.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: easyDNS Breach Exposes Customer AWS Keys and Mail Password Hashes, with Key Misuse Reported
  - Published: 2026-11-30T16:02:56+00:00
  - Link: https://thehackernews.com/2026/11/easydns-breach-exposes-customer-aws.html
  - Summary: A breach at easyDNS has exposed the AWS keys customers stored with the Canadian domain registrar and DNS provider, along with customer contact data and password hashes from its easyMail service. The company said it found an unauthorized login to its own AWS account last Wednesday morning, the same morning customers reported unauthorized use of their stored keys. Anyone who keeps an AWS key in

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

### Cluster 0d7a97d43d — score 9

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

### Cluster d9cf8b9e1c — score 8

- Title: Woolworths discloses data breach affecting up to 14 million Australians
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-04T08:38:40+00:00
- Link: https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach
- affected_industries: financial_services, retail_ecommerce
- affected_products: GitHub
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach
- affected_industries: financial_services, retail_ecommerce
- affected_products: GitHub
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Woolworths Group, the largest supermarket chain in Australia and New Zealand, said today that attackers accessed a customer database containing the personal information of up to 14 million Australians. [...]
```

#### Full body

```
Woolworths discloses data breach affecting up to 14 million Australians By Sergiu Gatlan December 4, 2026 03:38 AM 0 Woolworths Group, the largest supermarket chain in Australia and New Zealand, said today that attackers accessed a customer database containing the personal information of up to 14 million Australians. Founded in 1924, Woolworths has over 190,000 employees and manages a network of nearly 1,900 stores that 24 million customers visit every week. In a statement published on Friday, the retail giant said the breach exposed customers' first name and surname, date of birth, address, email, phone number, and Everyday Rewards card number. "The relevant database contains approximately 14 million Australian member and customer records. The number of impacted members and customers is being assessed. We understand this event will be concerning for customers," Woolworths said . The company added that the breach has not impacted Woolworths' operations and that its stores and online shop are open to customers. "Credit card information, bank details and passwords are not affected. New Zealand customers are not affected. [..] Customers can continue to shop across stores and online as usual, and can continue to scan their card and earn points," it noted. It also said that customer credentials and financial information were not affected and that it has temporarily restricted access to its website and Everyday Rewards app to protect customers' data and rewards point balances. Woolworths Everyday Rewards app issues ( iambenslater ) ​Woolworths has notified the Australian Cyber Security Centre and the Office of the Australian Information Commissioner of the incident and is now working with them and cybersecurity experts to investigate the breach's full impact and scope. "We've now contained the system and it remains offline until we've fully resolved the issue," the company added. "As always, we encourage customers to remain vigilant of any unusual messages Woolworths and Everyday Rewards will never ask you to share data such as your password or to click on links and share your data." However, Woolworths has not said when it discovered the breach or whether the attackers have made a ransom demand. A Woolworths spokesperson was not immediately available for comment when BleepingComputer reached out for more details. While Woolworths has had no other major publicly disclosed incidents before this, its MyDeal subsidiary (an Australian retail marketplace that connects online shoppers with local retailers) was hit by a data breach affecting 2.2 million customers four years ago. The Woolworths data breach comes after another cybersecurity incident at Coles , Australia's second-largest retailer. Coles is currently working to secure its network, but it is not yet known if these incidents are connected. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Australian retail giant Coles investigates cybersecurity incident Ahold Delhaize: Cyberattack affects services across US and Europe pCloud confirms hackers accessed encrypted password vaults 1Password customer data stolen after employee GitHub account breach Rackspace shuts down Spot cloud platform after security breach
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Woolworths discloses data breach affecting up to 14 million Australians
  - Published: 2026-12-04T08:38:40+00:00
  - Link: https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/
  - Summary: Woolworths Group, the largest supermarket chain in Australia and New Zealand, said today that attackers accessed a customer database containing the personal information of up to 14 million Australians. [...]

### Cluster a03cd26d14 — score 8

- Title: DoorDash discloses data breach caused by AI-powered cyberattack
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-04T01:08:48+00:00
- Link: https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_industries: education, financial_services, government
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng, data_breach
- affected_industries: financial_services, government, education
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
DoorDash is notifying users of a data breach after threat actors used automated AI tools to breach the company's systems and steal customer information. [...]
```

#### Full body

```
DoorDash discloses data breach caused by AI-powered cyberattack By Lawrence Abrams December 3, 2026 08:08 PM 0 DoorDash is notifying users of a data breach after threat actors used automated AI tools to breach the company's systems and steal users' information. In a data breach notification shared with BleepingComputer, DoorDash says it discovered the unauthorized activity in November and immediately launched an investigation, shut down the attackers' access, and patched the affected systems. The investigation determined that the threat actors probed DoorDash's systems for vulnerabilities between October 22 and November 25, 2026. However, DoorDash has not disclosed when the attackers first gained access to the company's systems or how long they maintained that access. In a security incident FAQ published on its website, DoorDash confirmed that the attackers used automated AI tools to exploit a vulnerability that let them access the company's systems. The majority of the exposed data consists of contact information, including names, email addresses, phone numbers, delivery addresses, and drop-off locations. For a small subset of DoorDash delivery drivers, known as Dashers, the exposed information may also include the number of deliveries completed or assigned, the date of their first delivery, and certain referral bonus amounts. DoorDash says the breach did not expose passwords, full bank account information, or payment card information. For Dashers, the company says government-issued identification numbers and driver's license information were also not accessed. The company has notified affected users, contacted law enforcement, and hired an independent cybersecurity firm to assist with its response. "AI is changing how attacks happen and how companies defend against them," a DoorDash spokesperson told BleepingComputer. "We're taking steps to prevent this from happening again, including working with outside experts, coordinating with law enforcement, and strengthening our defenses, including how we use AI to find and fix vulnerabilities." While the company says it has no evidence that the stolen information has been used to harm affected users, it is warning users to watch for targeted phishing attacks or other unusual communication. DoorDash says it does not know the attackers' identities or motives and has not disclosed how many users were impacted or provided technical details about the vulnerability. While DoorDash confirmed that the breach impacted its delivery drivers, the company has not specified whether customers and merchants were also affected. Update 12/3/26: Added a statement from DoorDash and clarified the timeline of the attacks. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: Port of Rotterdam Authority discloses data breach after cyberattack College Board confirms data breach after unauthorized password changes Woolworths discloses data breach affecting up to 14 million Australians American Bar Association battles AI-powered cyberattack Osaic Wealth data breach impacts personal info of 3.3 million people
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: DoorDash discloses data breach caused by AI-powered cyberattack
  - Published: 2026-12-04T01:08:48+00:00
  - Link: https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/
  - Summary: DoorDash is notifying users of a data breach after threat actors used automated AI tools to breach the company's systems and steal customer information. [...]

### Cluster 5063260271 — score 8

- Title: A guide to improve your brand safety
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-04T17:00:00+00:00
- Link: https://cloud.google.com/blog/topics/consulting/catch-ai-brand-safety-risks/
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
As part of Google Cloud's forward deployed engineering (FDE) team, we build and launch consumer-facing AI agents with our enterprise customers. Across these deployments, we consistently see customers face hurdles across industries. That’s why we’ve compiled this guide to help you identify ways to get ahead of potential issues. Ultimately, it comes down to: Defining brand guidelines early: Agree on priority risks early, not at the end of the project. Acknowledging system limits: Deterministic controls enforce explicit rules while instruction-based controls reduce failure probability. Pair guardrails with an incident response plan. Accounting for latency: Every safety layer sits on the request path, so size your classifiers and filters for traffic spikes. Outline what you can predict, versus what you can’t Effective brand safety depends on multiple layers working together to address predictable threats. To be thorough, make sure you have all the right layers working together, for example
```

#### Full body

```
Google Cloud Consulting A guide to improve your brand safety December 4, 2026 Casey Justus Forward Deployed AI Engineer Defne Yazicioglu Forward Deployed AI Engineer Try Gemini today The front door to AI in the workplace Try now As part of Google Cloud's forward deployed engineering (FDE) team, we build and launch consumer-facing AI agents with our enterprise customers. Across these deployments, we consistently see customers face hurdles across industries. That’s why we’ve compiled this guide to help you identify ways to get ahead of potential issues. Ultimately, it comes down to: Defining brand guidelines early: Agree on priority risks early, not at the end of the project. Acknowledging system limits: Deterministic controls enforce explicit rules while instruction-based controls reduce failure probability. Pair guardrails with an incident response plan. Accounting for latency: Every safety layer sits on the request path, so size your classifiers and filters for traffic spikes. Outline what you can predict, versus what you can’t Effective brand safety depends on multiple layers working together to address predictable threats. To be thorough, make sure you have all the right layers working together, for example: Programmatic protection : Fast, deterministic checks that catch known attacks and obvious policy violations. Generative logic : Custom checks for each application that handle nuance, domain-specific limits, and structured output. Customizable controls : Fine-tuned classifiers and human review configured for specific operational risks. For everything you can’t predict, continuous production monitoring is essential. Implement multi-tier stratified sampling At enterprise scale, reviewing every interaction isn't practical. Simple random sampling also falls short because it treats all traffic equally, leaving reviewers sorting through routine conversations while rare, damaging failures slip through. Multi-tier stratified sampling moves production traffic into distinct tiers (strata) based on automated risk signals, and then assigns a different sampling rate to each tier. Stratified sampling routes flagged inputs to high-priority review while maintaining a baseline sample rate to catch unpredictable edge cases. Here’s a helpful table to visualize: Tier Detection method Review rate Purpose Tier 1 (Critical) Model Armor flags, jailbreak attempts 100% Review high-risk security events Tier 2 (Nuanced) "Sensitive" flags from a small classifier, low sentiment scores 50% Evaluate gray areas (safe but off-brand) Tier 3 (Baseline) No triggers, high-quality scores 1–5% Safety net for unknown weaknesses and drift Tier 3 is where unexpected edge cases surface. Find the outliers with embeddings Random sampling alone can miss rare edge cases. To get ahead of this, map user queries into an embedding space and group them with unsupervised clustering (such as K-Means). This helps organize traffic around validated use cases, establishing baseline behavior patterns. For each new interaction, calculate its cosine distance and local outlier factor against these baselines. Interactions exceeding three standard deviations (3σ) route directly to Tier 1 for full review. Establish a measurable risk threshold Determining the required sample size for Tier 3 human review depends on target confidence levels. If p represents the minimum failure rate you want to detect and n is your sample size, the probability of catching at least one issue is: P(finding ≥ 1) = 1 − (1 − p)ⁿ Solving for n aligns risk appetite with a predictable operational review workload: Risk appetite (p) Reviews needed (95% confidence) Best for 0.1% ~3,000 High-stakes, public-facing agents 0.5% ~600 A standard operational posture 1.0% ~300 Moderated content environments 5.0% ~60 Internal or low-impact chatbots Calculating a 95% confidence interval for the observed failure rate allows automated drift alerts to trigger if the upper bound exceeds defined thresholds. Finally, close the feedb
```

#### Corroborating sources (1)

- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: A guide to improve your brand safety
  - Published: 2026-12-04T17:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/consulting/catch-ai-brand-safety-risks/
  - Summary: As part of Google Cloud's forward deployed engineering (FDE) team, we build and launch consumer-facing AI agents with our enterprise customers. Across these deployments, we consistently see customers face hurdles across industries. That’s why we’ve compiled this guide to help you identify ways to get ahead of potential issues. Ultimately, it comes down to: Defining brand guidelines early: Agree on priority risks early, not at the end of the project. Acknowledging system limits: Deterministic controls enforce explicit rules while instruction-based controls reduce failure probability. Pair guardrails with an incident response plan. Accounting for latency: Every safety layer sits on the request path, so size your classifiers and filters for traffic spikes. Outline what you can predict, versus what you can’t Effective brand safety depends on multiple layers working together to address predictable threats. To be thorough, make sure you have all the right layers working together, for example

### Cluster fbbc90b577 — score 8

- Title: Add a knowledge and context layer to Gemini with the Neo4j Agent
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-04T17:00:00+00:00
- Link: https://cloud.google.com/blog/products/ai-machine-learning/add-knowledge-graphs-to-your-context-layer-in-gemini-with-the-neo4j-agent/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Salesforce

#### Cluster taxonomy (union across members)
- affected_industries: financial_services
- affected_products: Google/Gemini, Salesforce
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_industries: financial_services
- affected_products: Salesforce, Google/Gemini
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
With Gemini , you can bring third-party agents from leading enterprise applications into one place and use them together to answer complex questions. But those agents don't know how the entities in one system relate to the entities in another. In this post, we show how adding the Neo4j Agent gives Gemini a knowledge and context layer: a graph of your accounts, people and systems that helps multi-agent workflows resolve cross-system questions accurately. The Google Cloud Marketplace lists many AI Agents as a Service . A number of these agents interface with packaged applications, including: Salesforce Sales Cloud Sana from Workday Adobe Marketing Agent ServiceNow Now Assist for IT Operations Management Manhattan Associates Warehouse Labor These applications specialize in their own domains. For instance, Salesforce Sales Cloud is excellent at bringing deep CRM expertise and managing sales cycles while Sana Workday is great for managing HR and finance. Many business functions cross domain
```

#### Full body

```
AI & Machine Learning Add a knowledge and context layer to Gemini with the Neo4j Agent December 4, 2026 Dr. Ali Arsanjani Sr. Director, Applied AI Engineering Ben Lackey Sr. Director, Partner Architecture, Neo4j Try Gemini today The front door to AI in the workplace Try now With Gemini , you can bring third-party agents from leading enterprise applications into one place and use them together to answer complex questions. But those agents don't know how the entities in one system relate to the entities in another. In this post, we show how adding the Neo4j Agent gives Gemini a knowledge and context layer: a graph of your accounts, people and systems that helps multi-agent workflows resolve cross-system questions accurately. The Google Cloud Marketplace lists many AI Agents as a Service . A number of these agents interface with packaged applications, including: Salesforce Sales Cloud Sana from Workday Adobe Marketing Agent ServiceNow Now Assist for IT Operations Management Manhattan Associates Warehouse Labor These applications specialize in their own domains. For instance, Salesforce Sales Cloud is excellent at bringing deep CRM expertise and managing sales cycles while Sana Workday is great for managing HR and finance. Many business functions cross domains. A new salesperson might need to be provisioned from within Workday. That would then flow to Salesforce, where the accounts managed by that salesperson would be assigned. Gemini can orchestrate multiple agents interacting across platforms. Gemini is great at converting natural language into agent requests. However, it lacks the knowledge and context to understand the relationships between systems and the entities within them. Knowledge graphs and context graphs are approaches to representing that information. An agent containing knowledge and context can be used in conjunction with other platform agents to create agentic flows that reason intelligently across systems. Knowledge and context Adding a knowledge graph and context layer such as the one provided by the Neo4j Agent is necessary for the following reasons: Understanding relationships: It enables the AI to grasp the connections and context between disparate systems and their entities. Intelligent reasoning: It facilitates agentic flows where an agent can reason intelligently across multiple systems. Orchestration: It lets Gemini coordinate multiple third-party agents, allowing them to interact across platforms to solve complex, cross-domain problems. Neo4j is a graph database well-suited to representing knowledge and context graphs. This pattern has emerged in the broader industry and led to the adoption of a context and knowledge layer in AI systems. The Neo4j Agent available in Google Cloud Marketplace integrates tightly with Gemini. By installing that agent in a Gemini instance alongside other agents, requests can be made to the system that work across agents. Historically, a primary barrier to graph adoption was the manual overhead of designing ontologies and executing complex data migrations. Today, the combination of Gemini's natural language understanding and the Neo4j Agent makes it easier to extract entities across enterprise systems and automatically populate a living knowledge graph. However, creation is only the first step of the lifecycle. Once established, this graph becomes a shared context layer. At runtime, Gemini can query this pre-grounded relationship topology first resolving cross-domain dependencies across customer accounts, organizational structures and IT entitlements to orchestrate multi-agent execution with high fidelity and minimal context bloat. The resulting architecture is shown below. Neo4j as a Knowledge and Context Layer in Gemini Once subscribed to the Neo4j Agent, it is available within Gemini. The same process can be followed to subscribe to other agents. That then results in a Gemini instance with multiple agents available. Gemini with Multiple Agents An example using multiple agen
```

#### Corroborating sources (1)

- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: Add a knowledge and context layer to Gemini with the Neo4j Agent
  - Published: 2026-12-04T17:00:00+00:00
  - Link: https://cloud.google.com/blog/products/ai-machine-learning/add-knowledge-graphs-to-your-context-layer-in-gemini-with-the-neo4j-agent/
  - Summary: With Gemini , you can bring third-party agents from leading enterprise applications into one place and use them together to answer complex questions. But those agents don't know how the entities in one system relate to the entities in another. In this post, we show how adding the Neo4j Agent gives Gemini a knowledge and context layer: a graph of your accounts, people and systems that helps multi-agent workflows resolve cross-system questions accurately. The Google Cloud Marketplace lists many AI Agents as a Service . A number of these agents interface with packaged applications, including: Salesforce Sales Cloud Sana from Workday Adobe Marketing Agent ServiceNow Now Assist for IT Operations Management Manhattan Associates Warehouse Labor These applications specialize in their own domains. For instance, Salesforce Sales Cloud is excellent at bringing deep CRM expertise and managing sales cycles while Sana Workday is great for managing HR and finance. Many business functions cross domain

### Cluster 651ac3b23a — score 8

- Title: DoorDash User Information Compromised in AI-Assisted Attack
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-04T11:50:11+00:00
- Link: https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, data_breach, phishing_social_eng, ransomware_extortion, zero_day
- affected_industries: financial_services, government
- affected_products: GitHub
- urgency_signals: zero_day
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, zero_day, data_breach, apt_espionage
- affected_industries: financial_services, government
- affected_products: GitHub
- urgency_signals: zero_day
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
The attackers accessed names, email addresses, phone numbers, and delivery locations. The post DoorDash User Information Compromised in AI-Assisted Attack appeared first on SecurityWeek .
```

#### Full body

```
DoorDash has disclosed a data breach impacting user information and stemming from an AI-assisted intrusion. The hack was discovered in November, but the attackers had access to DoorDash’s systems between October 22 and November 25. The incident impacted contact information such as names, email addresses, phone numbers, and delivery addresses. For Dashers, the affected information also includes the number of deliveries, the date of first delivery, and information on referral bonus amounts. The company underlines that the attackers did not access full bank account information, payment card details, government ID numbers, driver’s license numbers, or passwords. “Our investigation indicates unauthorized actors used automated AI tools to gain access. After identifying the incident, we responded immediately to contain it and quickly patched the affected systems. We’re continuing to monitor our systems,” DoorDash says in an incident notice . Advertisement. Scroll to continue reading. The breach affected users in the US, Australia, Canada, and New Zealand, but did not impact Deliveroo and Wolt. DoorDash notified law enforcement, engaged a cybersecurity firm to help with remediation, and is hardening its defenses against AI-powered attacks. “While we have no evidence the information has been used to cause harm to affected individuals, we always recommend people stay alert to phishing and suspicious activity. Be careful with emails, texts, and calls you weren’t expecting,” the company notes. DoorDash has notified the impacted users directly, but did not say how many people might have been affected. The company says it has no evidence to identify the threat actor behind it. SecurityWeek has emailed DoorDash for additional information on the data breach and will update this article if the company responds. Related: Acquia Data Breach Puts Customer Credentials at Risk Related: UK Advances Targeted Ransomware Payment Ban Related: Accenture Responds to INC Ransomware Group’s Data Theft Claims Related: Proliance Surgeons, Omni Insurance Data Breaches Each Affect Over 1 Million Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire GitHub History Exposes Two Years of Chinese Espionage Orders Django Patches ‘Django4Shell’ Flaw Leading to RCE HPE Patches Critical Flaws in Central On-Premises Platform Android’s December 2026 Updates Patch Vulnerabilities, Improve Protections Mint Security Emerges From Stealth With $35 Million in Funding Chrome 158 Update Patches 229 Vulnerabilities Telegram, WhatsApp Urge Users to Immediately Update Older iPhones Federal Agencies Targeted in AI-Assisted Attacks as CISA, FBI Release Guidance Latest News In Other News: Exploited Veeam Bugs, AI-Assisted Linux Hacking, PLC2Shell Vulnerabilities Industry Reactions to AI-Driven Encryption Warnings: Feedback Friday Acquia Data Breach Puts Customer Credentials at Risk JetBrains TeamCity Vulnerability Exploited One Day After Disclosure UK Advances Targeted Ransomware Payment Ban F5 Bets $700 Million on AI Agent Security With Zenity Deal Another Acronis Backup Plugin Zero-Day Exploited in Attacks Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt Trending Accenture Responds to INC Ransomware Group’s Data Theft Claims GitHub History Exposes Two Years of Chinese Espionage Orders Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography SAP Confirms Cyberattack, Source Code Reportedly Compromised Telegram, WhatsApp Urge Users to Immediately Update Older iPhones DoorDash User Information Compromised in AI-Assisted Attack Amplifier Security Emerges From Stealth With AI Copilot, Human-in-the-Loop Automation Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing to stay infor
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: DoorDash User Information Compromised in AI-Assisted Attack
  - Published: 2026-12-04T11:50:11+00:00
  - Link: https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/
  - Summary: The attackers accessed names, email addresses, phone numbers, and delivery locations. The post DoorDash User Information Compromised in AI-Assisted Attack appeared first on SecurityWeek .

### Cluster ae9345d6fe — score 8

- Title: Acquia Data Breach Puts Customer Credentials at Risk
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-04T11:34:01+00:00
- Link: https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, data_breach, ransomware_extortion
- affected_industries: government
- affected_products: GitHub
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, data_breach, apt_espionage
- affected_industries: government
- affected_products: GitHub
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
The company is urging customers to revoke and reissue any credentials stored in their Acquia environments and pipelines. The post Acquia Data Breach Puts Customer Credentials at Risk appeared first on SecurityWeek .
```

#### Full body

```
Acquia, which provides enterprises with a cloud platform for building and running Drupal websites, is urging customers to rotate their credentials after hackers may have stolen configuration data from their environments. The breach was discovered on November 21, but the malicious activity on the affected platforms and systems likely began on November 19, Acquia revealed in a series of incident updates . The company co-founded by Drupal creator Dries Buytaert immediately initiated incident response and, on November 22, it started temporarily taking services offline to remediate the attack. Live customer websites remained operational. The action impacted Cloud UI, Acquia AI, Acquia Source, Code Studio, Content Hub, and Web Governance, which were gradually brought online starting November 23. On November 27, the company identified renewed suspicious activity and suspended its restoration efforts for containment. The remediation resumed on November 28. Acquia warned that the attackers might have copied configuration data from its customers’ environments, including environment variables. Advertisement. Scroll to continue reading. As login information may have been included in the stolen configuration data, Acquia updated credentials across its services and revoked user-owned secret keys and API keys in Code Studio. It also prompted users to revoke and reissue credentials stored in their customer environments, reactivate pipelines, recreate Cloud IDEs and Cloud CD environments, and upgrade the Acquia DAM Drupal Module to version 1.1.21. By November 30, Acquia had restored major services and was working with its partners to update integrations. Some functions, however, were still unavailable as of December 2. The company says it traced the malicious activity to multiple IP addresses and urges users to block them and to reset credentials for third-party services connected to Acquia at the provider. It also urges customers to review provider access logs from November 19 and network traffic logs from November 16, implement least-access policies, and report any suspicious activity. The attack, Acquia says, was focused on credential harvesting from files (including secrets.settings.php and the nobackup directory), configurations, and databases. SAML private keys and certificates might have been affected as well. “Generate a new private key and certificate (do not reuse the old key). Register the new certificate with your certificate authority, confirm sign-in works, then delete the old key and certificate from your environment and from your certificate authority,” Acquia says. The company has published a comprehensive list of actions that customers should take in response to the incident. Related: Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt Related: GitHub History Exposes Two Years of Chinese Espionage Orders Related: Federal Agencies Targeted in AI-Assisted Attacks as CISA, FBI Release Guidance Related: easyDNS Data Breach Impacts Customer Information Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire GitHub History Exposes Two Years of Chinese Espionage Orders Django Patches ‘Django4Shell’ Flaw Leading to RCE HPE Patches Critical Flaws in Central On-Premises Platform Android’s December 2026 Updates Patch Vulnerabilities, Improve Protections Mint Security Emerges From Stealth With $35 Million in Funding Chrome 158 Update Patches 229 Vulnerabilities Telegram, WhatsApp Urge Users to Immediately Update Older iPhones Federal Agencies Targeted in AI-Assisted Attacks as CISA, FBI Release Guidance Latest News In Other News: Exploited Veeam Bugs, AI-Assisted Linux Hacking, PLC2Shell Vulnerabilities Industry Reactions to AI-Driven Encryption Warnings: Feedback Friday DoorDash User Information Compromised in AI-Assisted Attack Je
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Acquia Data Breach Puts Customer Credentials at Risk
  - Published: 2026-12-04T11:34:01+00:00
  - Link: https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/
  - Summary: The company is urging customers to revoke and reissue any credentials stored in their Acquia environments and pipelines. The post Acquia Data Breach Puts Customer Credentials at Risk appeared first on SecurityWeek .

### Cluster 0e128722f8 — score 8

- Title: Another Acronis Backup Plugin Zero-Day Exploited in Attacks
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-04T08:02:45+00:00
- Link: https://www.securityweek.com/another-acronis-backup-plugin-zero-day-exploited-in-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, apt_espionage, data_breach, ransomware_extortion, zero_day
- affected_industries: government
- affected_products: GitHub, cPanel
- cve_ids: CVE-2026-87886, CVE-2026-87887
- urgency_signals: actively_exploited, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, zero_day, data_breach, apt_espionage, active_exploitation
- affected_industries: government
- affected_products: cPanel, GitHub
- cve_ids: CVE-2026-87887, CVE-2026-87886
- urgency_signals: actively_exploited, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A high-severity improper authorization flaw in the plugin could lead to sensitive information disclosure. The post Another Acronis Backup Plugin Zero-Day Exploited in Attacks appeared first on SecurityWeek .
```

#### Full body

```
Acronis on Thursday rolled out emergency patches for a high-severity vulnerability in the Backup plugin for cPanel & WHM that has been exploited in the wild as a zero-day. Tracked as CVE-2026-87887 (CVSS score of 7.5), the security defect is described as an improper authorization issue that could lead to sensitive information disclosure. Acronis has not shared technical details on the flaw. “Exploitation of this vulnerability has been detected in the wild in limited, targeted attacks against Acronis Backup plugin for cPanel & WHM deployments,” Acronis warned . Per the advisory, the zero-day can be exploited by remote, unprivileged attackers. No user interaction is required, and attack complexity is low, but there is no impact on integrity or availability. Patches for the bug were included in Backup plugin version 1.9.3.1031 and Backup extension for Plesk version 1.8.12.659 for Linux. Plesk users should install the update manually if it does not show in the Plesk Extension Catalog yet. Backup plugin 1.9.4 releases through build 1.9.4.1022 are also affected, but Acronis is still working on patches for them. Until they are released, users are advised to downgrade to 1.9.3 to apply the available fixes as soon as possible. Advertisement. Scroll to continue reading. According to the company, users should also check for unexpected changes to protection plans and for unknown commands configured in Backup Options. On Thursday, the US cybersecurity agency CISA added CVE-2026-87887 to its Known Exploited Vulnerabilities ( KEV ) catalog, urging federal agencies to patch it by December 17, in line with BOD 26-04 requirements. This is the second zero-day Acronis has patched in the Backup plugin over the past three months. In September, it resolved CVE-2026-87886 , an insecure file permissions vulnerability leading to local privilege escalation, warning it had been exploited in the wild. Related: Django Patches ‘Django4Shell’ Flaw Leading to RCE Related: HPE Patches Critical Flaws in Central On-Premises Platform Related: Android’s December 2026 Updates Patch Vulnerabilities, Improve Protections Related: Chrome 158 Update Patches 229 Vulnerabilities Written By Ionut Arghire Ionut Arghire is an international correspondent for SecurityWeek. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Ionut Arghire GitHub History Exposes Two Years of Chinese Espionage Orders Django Patches ‘Django4Shell’ Flaw Leading to RCE HPE Patches Critical Flaws in Central On-Premises Platform Android’s December 2026 Updates Patch Vulnerabilities, Improve Protections Mint Security Emerges From Stealth With $35 Million in Funding Chrome 158 Update Patches 229 Vulnerabilities Telegram, WhatsApp Urge Users to Immediately Update Older iPhones Federal Agencies Targeted in AI-Assisted Attacks as CISA, FBI Release Guidance Latest News In Other News: Exploited Veeam Bugs, AI-Assisted Linux Hacking, PLC2Shell Vulnerabilities Industry Reactions to AI-Driven Encryption Warnings: Feedback Friday DoorDash User Information Compromised in AI-Assisted Attack Acquia Data Breach Puts Customer Credentials at Risk JetBrains TeamCity Vulnerability Exploited One Day After Disclosure UK Advances Targeted Ransomware Payment Ban F5 Bets $700 Million on AI Agent Security With Zenity Deal Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt Trending Accenture Responds to INC Ransomware Group’s Data Theft Claims GitHub History Exposes Two Years of Chinese Espionage Orders Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography SAP Confirms Cyberattack, Source Code Reportedly Compromised Telegram, WhatsApp Urge Users to Immediately Update Older iPhones DoorDash User Information Compromised in AI-Assisted Attack Amplifier Security Emerges From Stealth With AI Copilot, Human-in-the-Loop Automation Daily Brie
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Another Acronis Backup Plugin Zero-Day Exploited in Attacks
  - Published: 2026-12-04T08:02:45+00:00
  - Link: https://www.securityweek.com/another-acronis-backup-plugin-zero-day-exploited-in-attacks/
  - Summary: A high-severity improper authorization flaw in the plugin could lead to sensitive information disclosure. The post Another Acronis Backup Plugin Zero-Day Exploited in Attacks appeared first on SecurityWeek .

### Cluster 08824799e1 — score 8

- Title: Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-03T16:51:28+00:00
- Link: https://www.securityweek.com/foxconn-confirms-server-hack-amid-15-million-extortion-attempt/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, data_breach, ransomware_extortion, zero_day
- affected_industries: government, manufacturing_industrial
- affected_products: Anthropic/Claude, GitHub
- urgency_signals: zero_day
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, zero_day, data_breach, apt_espionage
- affected_industries: government, manufacturing_industrial
- affected_products: Anthropic/Claude, GitHub
- urgency_signals: zero_day
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
The WhiteArmor ransomware group claims to have stolen recruitment and employee records from Foxconn and is demanding a ransom. The post Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt appeared first on SecurityWeek .
```

#### Full body

```
Foxconn has confirmed a cyberattack affecting some of its systems after a cybercrime group claimed it stole gigabytes of data. Hon Hai Precision Industry, the Taiwanese electronics giant known internationally as Foxconn, disclosed the incident in a December 2 regulatory filing . “[Our security team] secured the compromised servers and patched the relevant security vulnerabilities. The team will continue to conduct thorough inspections and strengthen security protection measures,” the company said. “The company’s operations remain normal, with no material impact on its finances or business,” Foxconn stated. The filing does not say whether any information was stolen, but it does reference claims by a cybercrime group named WhiteArmor that it took 55GB of sensitive data. WhiteArmor listed Foxconn on its Tor-based leak website on November 29, claiming to hold over 30,000 files. According to the hackers, the stolen information includes over 200,000 job candidate records. Advertisement. Scroll to continue reading. The extortion group also claims to have nearly 20,000 supplier records, over 236,000 factory station-pass records, along with details on bidding sessions and employee vehicle records. An earlier version of the WhiteArmor listing put the data size at 12GB, but it has since been updated to 55GB. The hackers are asking for $15 million in Bitcoin, and a countdown timer on the site shows December 19 as the release date for the files. Sample files offered by the group appear to contain legitimate employee and recruitment records, though SecurityWeek could not independently confirm that the data was stolen from Foxconn. SecurityWeek has reached out to Foxconn for more details and will update this article if the company responds. In May, Foxconn said a cyberattack had affected several of its North American facilities. The Nitrogen ransomware group claimed responsibility for the attack, saying it stole 8TB of data. Related : Accenture Responds to INC Ransomware Group’s Data Theft Claims Related : Proliance Surgeons, Omni Insurance Data Breaches Each Affect Over 1 Million Related : Osaic Wealth Data Breach Affects 3.3 Million Individuals Written By Eduard Kovacs Eduard Kovacs (@EduardKovacs) is senior managing editor at SecurityWeek. He worked as a high school IT teacher before starting a career in journalism in 2011. Eduard holds a bachelor’s degree in industrial informatics and a master’s degree in computer techniques applied in electrical engineering. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Eduard Kovacs Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography Accenture Responds to INC Ransomware Group’s Data Theft Claims Proliance Surgeons, Omni Insurance Data Breaches Each Affect Over 1 Million UK’s Hardest AI Hacking Test Doesn’t Survive Its First Round Osaic Wealth Data Breach Affects 3.3 Million Individuals Amid Encryption Rumors, Anthropic Reveals AI-Found Attack on PQC Hackers Exfiltrate Data From Japanese Power Giant JERA SAP Confirms Cyberattack, Source Code Reportedly Compromised Latest News In Other News: Exploited Veeam Bugs, AI-Assisted Linux Hacking, PLC2Shell Vulnerabilities Industry Reactions to AI-Driven Encryption Warnings: Feedback Friday DoorDash User Information Compromised in AI-Assisted Attack Acquia Data Breach Puts Customer Credentials at Risk JetBrains TeamCity Vulnerability Exploited One Day After Disclosure UK Advances Targeted Ransomware Payment Ban F5 Bets $700 Million on AI Agent Security With Zenity Deal Another Acronis Backup Plugin Zero-Day Exploited in Attacks Trending Accenture Responds to INC Ransomware Group’s Data Theft Claims GitHub History Exposes Two Years of Chinese Espionage Orders Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt Governments, Tech Giants Urge Faster Transition to Post-Quantum Cryptography SAP Confirms Cyberattack, Source Code Rep
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt
  - Published: 2026-12-03T16:51:28+00:00
  - Link: https://www.securityweek.com/foxconn-confirms-server-hack-amid-15-million-extortion-attempt/
  - Summary: The WhiteArmor ransomware group claims to have stolen recruitment and employee records from Foxconn and is demanding a ransom. The post Foxconn Confirms Server Hack Amid $15 Million Extortion Attempt appeared first on SecurityWeek .

### Cluster b3841cd041 — score 8

- Title: CISA Warns of 3 Critical PingIDM and Azure API Management Flaws Under Active Exploitation
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-05T05:51:09+00:00
- Link: https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Azure, CVE-2026-80325

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure, web_shell_backdoor, zero_day
- affected_industries: critical_infrastructure, government
- affected_products: Anthropic/Claude, Azure, Drupal
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-139934, CVE-2026-80325, CVE-2026-80326
- urgency_signals: preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, web_shell_backdoor, vulnerability_disclosure
- affected_industries: government, critical_infrastructure
- affected_products: Azure, Drupal, Anthropic/Claude
- tools_used: OpenAI/ChatGPT
- cve_ids: CVE-2026-80325, CVE-2026-80326, CVE-2026-139934
- urgency_signals: zero_day, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Friday added three flaws impacting Ping Identity PingIDM (formerly ForgeRock Identity Management) and Microsoft Azure API Management to its Known Exploited Vulnerabilities (KEV) catalog, giving federal agencies time till December 7, 2026, to patch them. The vulnerabilities are listed below - CVE-2026-80325 (CVSS score: 9.3)
```

#### Full body

```
CISA Warns of 3 Critical PingIDM and Azure API Management Flaws Under Active Exploitation  Ravie Lakshmanan  Dec 05, 2026 Vulnerability / API Security The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Friday added three flaws impacting Ping Identity PingIDM (formerly ForgeRock Identity Management) and Microsoft Azure API Management to its Known Exploited Vulnerabilities ( KEV ) catalog, giving federal agencies time till December 7, 2026, to patch them. The vulnerabilities are listed below - CVE-2026-80325 (CVSS score: 9.3) - An incorrect permission assignment for a critical resource vulnerability in PingIDM that could allow an authenticated user to use policy object validation to execute arbitrary scripts on the IDM server and gain unauthorized control over the application. CVE-2026-80326 (CVSS score: 9.3) - An improper preservation of permissions vulnerability that could allow a lower privileged user to bypass field-level access controls through managed object copying and allow the user to obtain elevated privileges or gain unauthorized control over the application. CVE-2026-139934 (CVSS score: 9.8) - An incorrect authorization vulnerability in Microsoft Azure API Management that could allow an unauthenticated remote attacker to send specially crafted requests to affected APIM Classic instances and perform unauthorized administrative operations, including secrets-management operations Neither CISA nor Ping Identity has publicly released indicators of compromise (IoCs) associated with the exploitation activity, victim details, or threat actor attribution. Ethiack security researcher Bruno Mendes has been credited with discovering and reporting the flaws. As for CVE-2026-139934, its addition to KEV catalog comes a little over a week after Norway's National Security Authority (NSM) disclosed that the security flaw was being used to target energy companies in the country. The issue impacts only the APIM classic tier. APIM v2 and Consumption tiers are not affected. "An unauthorized attacker could send specially crafted requests over a network to an affected Azure API Management (APIM) instance," Microsoft said in an advisory released this week. "Successful exploitation could allow an actor to perform administrative operations, including secrets management, against Azure API Management services." The tech giant also confirmed that the platform issue was addressed on November 19, 2026, and noted that there is no downloadable security update available. However, it cautioned the remediation does not invalidate previously exposed credentials. "For exposed instances, rotate credentials and secrets stored in APIM, and rotate secrets stored in Azure Key Vault that are referenced by APIM," it added. "Investigate any unexpected activity on the systems and services these credentials and secrets grant access to." Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  API Security , Cloud security , Identity and Access Management , Vulnerability ⚡ Top Stories This Week OpenAI and Cisco Unveil AI-Assisted Linux Security Tool to Block Exploits Before Patching Google Researcher Shows How a Single Bit Change in .NET Files Bypassed Windows Code Integrity VMware vCenter Hit by Another Critical 9.8-Rated Auth Bypass Flaw After Zero-Day Exploitation Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps ⚡ Weekly Recap: 1Password Breach, iPhone Attacks, Drupal Exploits, and the Encryption Backdoor Battle ThreatBook Kills Open-Source Version of Cyb
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Warns of 3 Critical PingIDM and Azure API Management Flaws Under Active Exploitation
  - Published: 2026-12-05T05:51:09+00:00
  - Link: https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Friday added three flaws impacting Ping Identity PingIDM (formerly ForgeRock Identity Management) and Microsoft Azure API Management to its Known Exploited Vulnerabilities (KEV) catalog, giving federal agencies time till December 7, 2026, to patch them. The vulnerabilities are listed below - CVE-2026-80325 (CVSS score: 9.3)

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
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Food delivery giant DoorDash said customer contact details and some delivery information was accessed after attackers use AI tools to gain initial access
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
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Comparitech recorded 1122 claimed ransomware attacks in November, a 7.4% increase from October, with N0n emerging as the most active group
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Ransomware Attacks Hit Record Monthly High in November
  - Published: 2026-12-03T14:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/ransomware-attacks-record-november/
  - Summary: Comparitech recorded 1122 claimed ransomware attacks in November, a 7.4% increase from October, with N0n emerging as the most active group

### Cluster 778454467f — score 8

- Title: AI-Linked Attack on College Board Disrupts Financial Aid Applications
- Source: Infosecurity Magazine (cyber_news_breach_reporting)
- Published: 2026-11-30T11:00:00+00:00
- Link: https://www.infosecurity-magazine.com/news/ai-attack-college-board-financial/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: education, financial_services
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_industries: financial_services, education
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
College Board warned that unauthorized access was gained to systems used by high school students to create accounts and apply for financial aid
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
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_industries: healthcare
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng, data_breach
- affected_industries: healthcare
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Medical device giant Boston Scientific disclosed a customer data breach after a six-month probe linked unauthorized access to a vishing-based attack
```

#### Corroborating sources (1)

- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Boston Scientific Notifies Customers About Personal Data Breach
  - Published: 2026-11-30T10:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/boston-scientific-customers/
  - Summary: Medical device giant Boston Scientific disclosed a customer data breach after a six-month probe linked unauthorized access to a vishing-based attack

### Cluster d72e8c9c7d — score 8

- Title: How Elastic’s SOC decided to let AI close 12% of cases on its own
- Source: Elastic Security Labs (detection_response_operations)
- Published: 2026-12-03T10:17:36+00:00
- Link: https://www.elastic.co/security-labs/blog/ai-alert-triage-auto-close-soc-cases
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Elastic Security Labs** (detection_response_operations)
  - Title: How Elastic’s SOC decided to let AI close 12% of cases on its own
  - Published: 2026-12-03T10:17:36+00:00
  - Link: https://www.elastic.co/security-labs/blog/ai-alert-triage-auto-close-soc-cases
  - Summary: The post breaks down our AI alert triage accuracy at every confidence level and includes the ES|QL query that produced it, ready to run against your own cases.
