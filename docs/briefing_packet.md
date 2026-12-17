# PHANTOMSignal Briefing Packet

- Generated: 2026-12-17T07:22:48.195782+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 161
- Total items in window: 754
- Total clusters raw: 325
- Total clusters in packet: 80
- Dropped low score: 115
- Dropped overflow: 130

## Cohort metadata

### threat_research_primary
- Description: Primary vendor and research-team intelligence with strong technical depth.
- Source count: 43
- Weight: 10

### government_authoritative
- Description: Authoritative English-language public-sector sources for advisories, vulnerabilities, standards, and public guidance.
- Source count: 9
- Weight: 9

### vendor_security_advisories
- Description: First-party product security advisories: affected versions, fixes, and vendor-confirmed exploitation.
- Source count: 6
- Weight: 9

### offensive_vulnerability_research
- Description: High-signal vulnerability research, offensive security analysis, and exploitability-focused sources.
- Source count: 10
- Weight: 10

### detection_response_operations
- Description: Practitioner-oriented sources focused on detection, response, hunting, MDR, and security operations.
- Source count: 18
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
- Source count: 8
- Weight: 7

### cyber_news_breach_reporting
- Description: Cybersecurity news, breach reporting, and industry trend coverage. Useful for awareness, not sufficient alone for technical claims.
- Source count: 15
- Weight: 4

### policy_strategy_geopolitics
- Description: Policy, strategy, cyber norms, geopolitics, national security, and regulatory interpretation.
- Source count: 15
- Weight: 5

### practitioner_analysis
- Description: Independent practitioner, researcher, and analyst voices. Best used for framing, interpretation, and reality checks.
- Source count: 8
- Weight: 5

### reddit_practitioner_osint
- Description: Reddit-based practitioner chatter and operational OSINT. Useful for weak signals, field texture, and reality checks, but never sufficient alone for technical claims.
- Source count: 7
- Weight: 2

### software_supply_chain
- Description: Open-source package, CI/CD and API supply-chain attacks: malicious packages, compromised build pipelines, dependency abuse.
- Source count: 6
- Weight: 8

### vendor_research_secondary
- Description: Product-adjacent vendor blogs with occasional original research. Weighted below primary research; marketing posts are filtered out.
- Source count: 14
- Weight: 6

## Feed status

- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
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
- **Sekoia** (threat_research_primary)
  - URL: https://blog.sekoia.io/feed/
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Trend Micro Research** (threat_research_primary)
  - URL: https://newsroom.trendmicro.com/news-releases?pagetemplate=rss&category=787
  - Status: ok
  - Item count: 25
  - In window count: 0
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
- **Forcepoint X-Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/forcepoint/YTuM
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 3
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **ClearSky CyberSecurity** (threat_research_primary)
  - URL: https://www.clearskysec.com/feed/
  - Status: ok
  - Item count: 9
  - In window count: 0
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 4
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 4
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 17
- **Epic Turla - The Lost Reports** (threat_research_primary)
  - URL: https://feeds.feedburner.com/EpicTurla-TheLostReports?format=xml
  - Status: ok
  - Item count: 4
  - In window count: 0
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 2
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 3
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 3
- **F5 Labs Threats** (threat_research_primary)
  - URL: https://www.f5.com/labs/rss-feeds/threats.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Lab52** (threat_research_primary)
  - URL: https://feeds.feedburner.com/Lab52?format=xml
  - Status: ok
  - Item count: 6
  - In window count: 0
- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - URL: https://sed-cms.broadcom.com/rss/v1/blogs/rss.xml/221
  - Status: ok
  - Item count: 10
  - In window count: 1
- **G Data SecurityBlog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/GDataSecurityblogEnglish?format=xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Akamai Security Intelligence and Threat Research** (threat_research_primary)
  - URL: https://feeds.feedburner.com/akamai/sitr
  - Status: ok
  - Item count: 21
  - In window count: 0
- **Objective-See** (threat_research_primary)
  - URL: https://objective-see.com/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Bitdefender Labs** (threat_research_primary)
  - URL: https://www.bitdefender.com/nuxt/api/en-us/rss/labs/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **EclecticIQ** (threat_research_primary)
  - URL: https://blog.eclecticiq.com/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Infoblox** (threat_research_primary)
  - URL: https://blogs.infoblox.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Silent Push** (threat_research_primary)
  - URL: https://www.silentpush.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 1
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 6
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 27
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 0
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **BAE Systems Threat Research** (threat_research_primary)
  - URL: http://baesystemsai.blogspot.com/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 15
  - In window count: 0
- **CERT-UA** (government_authoritative)
  - URL: https://cert.gov.ua/api/articles/rss
  - Status: ok
  - Item count: 9
  - In window count: 0
- **FBI IC3 Industry Alerts** (government_authoritative)
  - URL: https://www.ic3.gov/rssIndustry.xml
  - Status: ok
  - Item count: 5
  - In window count: 1
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 3
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Group-IB Blog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/group-ib/gZDC?format=xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Dr.Web** (threat_research_primary)
  - URL: https://news.drweb.com/rss/get/?c=23
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Rockwell Security Advisories** (vendor_security_advisories)
  - URL: https://www.rockwellautomation.com/bin/rss/security-advisories.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **CERT Poland** (government_authoritative)
  - URL: https://www.cert.pl/en/feed/
  - Status: ok
  - Item count: 100
  - In window count: 5
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 2
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 1
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 28
  - In window count: 12
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Assetnote** (offensive_vulnerability_research)
  - URL: https://www.assetnote.io/resources/research/rss.xml
  - Status: ok
  - Item count: 78
  - In window count: 0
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
- **watchTowr Labs** (offensive_vulnerability_research)
  - URL: https://labs.watchtowr.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://cloudblog.withgoogle.com/topics/threat-intelligence/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **The DFIR Report** (detection_response_operations)
  - URL: https://thedfirreport.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
  - In window count: 6
- **Calif Blog** (offensive_vulnerability_research)
  - URL: https://blog.calif.io/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Black Hills Information Security** (detection_response_operations)
  - URL: https://www.blackhillsinfosec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 9
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 3
- **German BfV (Verfassungsschutz)** (government_authoritative)
  - URL: https://www.verfassungsschutz.de/SiteGlobals/Functions/RSSNewsFeed/AlleMeldungen.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 30
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 9
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 2
- **JUMPSEC** (detection_response_operations)
  - URL: https://www.jumpsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 5
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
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
  - In window count: 5
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 8
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 9
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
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
  - In window count: 24
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 3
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
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 1
- **BankInfoSecurity** (ransomware_ecrime_financial_crime)
  - URL: https://www.bankinfosecurity.com/rss-feeds
  - Status: ok
  - Item count: 20
  - In window count: 0
- **SecurityWeek** (cyber_news_breach_reporting)
  - URL: https://www.securityweek.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **AI Snake Oil** (ai_security_agentic_risk)
  - URL: https://www.aisnakeoil.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 12
- **CyberScoop** (cyber_news_breach_reporting)
  - URL: https://cyberscoop.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 22
- **Cyble** (ransomware_ecrime_financial_crime)
  - URL: https://cyble.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 4
- **Cyber Security News** (cyber_news_breach_reporting)
  - URL: https://cybersecuritynews.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **WIRED - Security** (cyber_news_breach_reporting)
  - URL: https://www.wired.com/feed/category/security/latest/rss
  - Status: ok
  - Item count: 20
  - In window count: 6
- **RealClearWorld** (policy_strategy_geopolitics)
  - URL: https://www.realclearworld.com/index.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Security Affairs** (cyber_news_breach_reporting)
  - URL: https://securityaffairs.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Crisis Group** (policy_strategy_geopolitics)
  - URL: https://www.crisisgroup.org/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
- **United Nations News** (policy_strategy_geopolitics)
  - URL: https://news.un.org/feed/subscribe/en/news/all/rss.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Foreign Affairs - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.foreignaffairs.com/feeds/topic/Geopolitics/rss.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Financial Times - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.ft.com/geopolitics?format=rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 28
- **Al Jazeera English** (policy_strategy_geopolitics)
  - URL: https://www.aljazeera.com/xml/rss/all.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 2
  - In window count: 1
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 0
  - In window count: 0
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 2
  - In window count: 1
- **Russia Decoded - Podcast** (policy_strategy_geopolitics)
  - URL: https://media.rss.com/russian-news-decoded/feed.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 2
  - In window count: 2
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 4
  - In window count: 4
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
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 7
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
- **Reddit r/netsecstudents** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsecstudents/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/AskNetsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/AskNetsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **SupplyChainAttack** (software_supply_chain)
  - URL: https://supplychainattack.org/feed.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Virus Bulletin** (practitioner_analysis)
  - URL: https://www.virusbulletin.com/rss
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Aryaka** (vendor_research_secondary)
  - URL: https://www.aryaka.com/blog/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **JFrog** (software_supply_chain)
  - URL: https://research.jfrog.com/rss.xml
  - Status: ok
  - Item count: 9
  - In window count: 3
- **Cyren** (vendor_research_secondary)
  - URL: https://www.cyren.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Barracuda** (vendor_research_secondary)
  - URL: https://blog.barracuda.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Socket** (software_supply_chain)
  - URL: https://socket.dev/api/blog/feed.atom
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Brandefense** (vendor_research_secondary)
  - URL: https://brandefense.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **tl;dr sec** (practitioner_analysis)
  - URL: https://tldrsec.com/feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 1
- **BforeAI** (vendor_research_secondary)
  - URL: https://bfore.ai/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Aikido Security** (software_supply_chain)
  - URL: https://www.aikido.dev/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **SecurityScorecard** (vendor_research_secondary)
  - URL: https://securityscorecard.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 0
- **Mimecast** (vendor_research_secondary)
  - URL: https://www.mimecast.com/blog/rss/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 5
- **BushidoToken** (practitioner_analysis)
  - URL: https://blog.bushidotoken.net/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 25
  - In window count: 1
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 1
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 8
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 9
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 3
- **IRONSCALES** (vendor_research_secondary)
  - URL: https://ironscales.com/threat-intelligence/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - URL: https://www.watchguard.com/wgrd-security-hub/secplicity-blog/feed
  - Status: ok
  - Item count: 100
  - In window count: 2
- **API Security News** (software_supply_chain)
  - URL: https://apisecurity.io/feed/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0

## Affinity groups (themes)

### Cisco active exploitation
- Anchor signal: Cisco
- Theme key: cisco
- Cluster count: 5
- Article count: 22
- Cohesion: 0.269
- Shared strong signals: Cisco
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, ddos
  - affected_industries: government, financial_services
  - affected_products: Cisco
  - cve_ids: CVE-2026-131524
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: ef6a02f9ae, 0d49069292, 9e6d9834d8, 0cd7673498, dec650c79c
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd
  - https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html
  - https://threatmon.io/cisco-secure-email-gateway-rce-cve-2026-131530/
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - https://gbhackers.com/hackers-exploit-critical-cisco-firewall-vpn-vulnerability/
  - https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/
  - https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273
  - https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog

### Palo Alto Networks active exploitation
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 5
- Article count: 13
- Cohesion: 0.204
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Palo Alto Networks
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: c459dfc4fb, 1872886e9a, 9e6d9834d8, 420199320c, f8f0cc832f
- Links:
  - https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - https://www.helpnetsecurity.com/2026/12/16/attackers-use-fortiweb-flaw-cve-2026-142383/
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/
  - https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity
  - https://security.paloaltonetworks.com/CVE-2026-0343
  - https://thehackernews.com/2026/12/palo-alto-networks-warns-of-exploited.html
  - https://cyber.gc.ca/en/alerts-advisories/palo-alto-networks-security-advisory-av26-1253
  - https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/
  - https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/
  - https://security.paloaltonetworks.com/CVE-2026-0337

### AWS vulnerability activity
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 4
- Article count: 26
- Cohesion: 0.217
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS, PyPI
- Cluster IDs: ef6a02f9ae, e80826e95d, 9c9ed65ad0, dfd99af741
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-222-aws/
  - https://aws.amazon.com/blogs/security/what-to-do-when-you-suspect-a-security-event-in-your-aws-account/
  - https://thehackernews.com/2026/12/hackers-breach-julia-programming.html
  - https://cyberscoop.com/tracebit-research-retro-video-games-distract-ai-hacking-agents/
  - https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games
  - https://portswigger.net/research/pwned-as-intended
  - https://discourse.julialang.org/t/security-advisory-no-user-action-required-wide-scale-compromise-of-ci-secrets/143871#new_tab

### Kubernetes vulnerability activity
- Anchor signal: Kubernetes
- Theme key: kubernetes
- Cluster count: 4
- Article count: 22
- Cohesion: 0.2
- Shared strong signals: Kubernetes
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Kubernetes
- Cluster IDs: bdd37a6d2a, 0be16c52b4, 9b7ce634dc, 01376e49cd
- Links:
  - https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
  - https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
  - https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html
  - https://socket.dev/blog/bex-compromise#new_tab
  - https://www.aikido.dev/blog/redis-github-accounts-compromised
  - https://www.stepsecurity.io/blog/bex-co-bex-compromise
  - https://socket.dev/blog/bex-compromise?utm_medium=feed
  - https://www.huntress.com/blog/gta-vi-malware
  - https://thehackernews.com/2026/12/bex-supply-chain-attack-dumps.html
  - https://gbhackers.com/redis-github-accounts-hacked/
  - https://www.darkreading.com/perimeter/softseal-flaw-hackers-spoof-100-brands-microsoft-365
  - https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
  - https://research.jfrog.com/post/garbage-in-tokens-out/
  - https://cloud.google.com/blog/products/networking/gke-granular-nat/
  - https://cyber.gc.ca/en/alerts-advisories/solarwinds-security-advisory-av26-1269

### Microsoft Defender exploitation (CVE-2026-142748)
- Anchor signal: Microsoft Defender
- Theme key: microsoft-defender
- Cluster count: 4
- Article count: 15
- Cohesion: 0.286
- Shared strong signals: Microsoft Defender
- Member CVEs: CVE-2026-142748
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft Defender
  - cve_ids: CVE-2026-105519, CVE-2026-142748
- Cluster IDs: ef6a02f9ae, 4940e1bfb3, 310c2fc1e7, 5ad5de58e4
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - https://www.recordedfuture.com/blog/nemesiis-vulnerability-fix
  - https://securityaffairs.com/205607/hacking/eset-identified-a-self-spreading-worm-that-exploits-the-nemesiis-vulnerability.html#new_tab
  - https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - https://www.silentpush.com/blog/inside-nemesiis-cve-2026-142748-exploitation-attempt/
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - https://arcticwolf.com/resources/blog-de/matching-machine-speed-the-arctic-wolf-agentic-soc-response-nemesiis/
  - https://securitylabs.datadoghq.com/articles/nemesiis-exploitation-and-detection/
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html
  - https://securityaffairs.com/205607/hacking/eset-identified-a-self-spreading-worm-that-exploits-the-nemesiis-vulnerability.html
  - https://www.zscaler.com/blogs/product-insights/how-zscaler-mdr-responded-nemesiis-real-time
  - https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
  - https://www.aikido.dev/blog/microsoft-defender-alternatives
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/

### web shell backdoor targeting Microsoft SharePoint
- Anchor signal: Microsoft SharePoint
- Theme key: microsoft-sharepoint
- Cluster count: 2
- Article count: 24
- Cohesion: 0.2
- Shared strong signals: Microsoft SharePoint
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: web_shell_backdoor
  - affected_products: Microsoft SharePoint
- Cluster IDs: 4940e1bfb3, 30f04b27c2
- Links:
  - https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - https://www.recordedfuture.com/blog/nemesiis-vulnerability-fix
  - https://securityaffairs.com/205607/hacking/eset-identified-a-self-spreading-worm-that-exploits-the-nemesiis-vulnerability.html#new_tab
  - https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - https://www.silentpush.com/blog/inside-nemesiis-cve-2026-142748-exploitation-attempt/
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - https://arcticwolf.com/resources/blog-de/matching-machine-speed-the-arctic-wolf-agentic-soc-response-nemesiis/
  - https://securitylabs.datadoghq.com/articles/nemesiis-exploitation-and-detection/
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html
  - https://securityaffairs.com/205607/hacking/eset-identified-a-self-spreading-worm-that-exploits-the-nemesiis-vulnerability.html
  - https://www.zscaler.com/blogs/product-insights/how-zscaler-mdr-responded-nemesiis-real-time
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html

### Citrix vulnerability activity
- Anchor signal: Citrix
- Theme key: citrix
- Cluster count: 2
- Article count: 4
- Cohesion: 0.2
- Shared strong signals: Citrix
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Citrix
- Cluster IDs: 1444e5534c, 30f04b27c2
- Links:
  - https://orca.security/resources/blog/six-critical-citrix-netscaler-vulnerabilities-enable-unauthenticated-rce-and-authentication-bypass/
  - https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html

### CVE-2026-120017 exploitation activity
- Anchor signal: CVE-2026-120017
- Theme key: cve-2026-120017
- Cluster count: 2
- Article count: 5
- Cohesion: 0.714
- Shared strong signals: CVE-2026-120017
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-120017
- Cluster IDs: 2c82dec431, ab7db75263
- Links:
  - https://www.helpnetsecurity.com/2026/12/16/exploiting-cve-2026-120017-sap-netweaver-saml-vulnerability/
  - https://www.securityweek.com/max-severity-sap-netweaver-vulnerability-exploited-in-attacks/
  - https://thehackernews.com/2026/12/hackers-exploit-cvss-100-sap-netweaver.html
  - https://securityaffairs.com/205717/uncategorized/attackers-exploit-max-severity-sap-netweaver-flaw-to-forge-administrator-logins.html
  - https://cyber.gc.ca/en/alerts-advisories/sap-security-advisory-november-2026-monthly-rollup-av26-1137

### VMware exploitation (CVE-2026-123903)
- Anchor signal: VMware
- Theme key: vmware
- Cluster count: 2
- Article count: 5
- Cohesion: 0.424
- Shared strong signals: VMware
- Member CVEs: CVE-2026-123903
- Also targets: (none)
- Dominant features:
  - affected_products: VMware
  - cve_ids: CVE-2026-123903
- Cluster IDs: ba434d289b, 9308499445
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - https://www.bleepingcomputer.com/news/security/cisa-warns-of-critical-vmware-vcenter-server-flaw-exploited-in-attacks/
  - https://securityaffairs.com/205662/hacking/u-s-cisa-adds-onlyoffice-workspace-and-vmware-vcenter-server-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html
  - https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1203

### Fortinet vulnerability activity
- Anchor signal: Fortinet
- Theme key: fortinet
- Cluster count: 2
- Article count: 7
- Cohesion: 0.2
- Shared strong signals: Fortinet
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_industries: government
  - affected_products: Fortinet
- Cluster IDs: c459dfc4fb, dec650c79c
- Links:
  - https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - https://www.helpnetsecurity.com/2026/12/16/attackers-use-fortiweb-flaw-cve-2026-142383/
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/
  - https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity
  - https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog

## Forward signals

### Novelty
- Novel cves: 2
  - CVE-2026-154269 (first seen via The Hacker News at 2026-12-17T07:14:15+00:00, cluster 8e5893b566)
  - CVE-2026-154272 (first seen via The Hacker News at 2026-12-17T07:14:15+00:00, cluster 8e5893b566)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (7)
- **CVE-2026-105519: Critical Microsoft IIS authentication bypass actively exploited**
  - Cluster: ef6a02f9ae
  - Sources in window: 3
  - Window hours: 4.6
  - Cohort count: 6
- **Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero**
  - Cluster: 4940e1bfb3
  - Sources in window: 3
  - Window hours: 6.0
  - Cohort count: 6
- **CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD**
  - Cluster: 0d49069292
  - Sources in window: 3
  - Window hours: 2.8
  - Cohort count: 4
- **Ransom & Dark Web Issues Week 3, December 2026**
  - Cluster: 51f039f81f
  - Sources in window: 3
  - Window hours: 1.3
  - Cohort count: 3
- **🚩 Socket Details Bex Supply Chain Compromise: Attacker Exfiltrated Credentials Through Public GitHub Actions Logs After Bypassing the Log Redactor**
  - Cluster: 0be16c52b4
  - Sources in window: 3
  - Window hours: 3.2
  - Cohort count: 3
- **Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation**
  - Cluster: c459dfc4fb
  - Sources in window: 3
  - Window hours: 4.1
  - Cohort count: 3
- **Exploited SAP NetWeaver SAML vulnerability hands attackers super user access (CVE-2026-120017)**
  - Cluster: 2c82dec431
  - Sources in window: 3
  - Window hours: 4.5
  - Cohort count: 1

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-105519 + AWS (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-105519 + Cisco (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-105519 + Microsoft Defender (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-105519 + Microsoft Windows (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + AWS (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Cisco (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Defender (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Windows (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-145705 + AWS (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-145705 + Cisco (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-145705 + Microsoft Defender (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-145705 + Microsoft Windows (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Microsoft SharePoint (cluster 4940e1bfb3, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Windows (cluster 4940e1bfb3, first observation: True)
- Pair: CVE-2026-145705 + Microsoft SharePoint (cluster 4940e1bfb3, first observation: True)

### Drift (0)

### Persistence (5)
- cve_ids: CVE-2026-111497 (weeks observed: 6, cluster 70dd5213bc)
- cve_ids: CVE-2026-114938 (weeks observed: 5, cluster 42c0f513dc)
- cve_ids: CVE-2026-123903 (weeks observed: 4, cluster ba434d289b)
- cve_ids: CVE-2026-123158 (weeks observed: 4, cluster 74052280d7)
- cve_ids: CVE-2026-98432 (weeks observed: 3, cluster d1b54deba8)

### Tier inversion (10)
- **CVE-2026-151802 - Field-Level Security Bypass via terms_lookup Document-Level Security in OpenSearch Security Plugin**
  - Cluster: e80826e95d
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-149916, CVE-2026-149930, CVE-2026-150126, CVE-2026-150127, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291, CVE-2026-151562, CVE-2026-151629, CVE-2026-151630, CVE-2026-151802, CVE-2026-152803, CVE-2026-152804, CVE-2026-152905
- **How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat**
  - Cluster: 9b7ce634dc
  - Primary source: Elastic Security Labs
  - Strong signals: CVE-2026-126533
- **SSHole password authentication bypass (CVE-2026-123158)**
  - Cluster: 74052280d7
  - Primary source: Fortinet PSIRT
  - Strong signals: CVE-2026-123158
- **Chromium CVE-2026-134401: Improper input validation**
  - Cluster: 255011d865
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-126882, CVE-2026-134401, CVE-2026-147852, CVE-2026-147853, CVE-2026-147854, CVE-2026-147855, CVE-2026-147856, CVE-2026-147857, CVE-2026-147858, CVE-2026-147859, CVE-2026-147861, CVE-2026-147862, CVE-2026-147863, CVE-2026-147864, CVE-2026-147865, CVE-2026-147866, CVE-2026-147867, CVE-2026-147868, CVE-2026-147869, CVE-2026-147870, CVE-2026-147871, CVE-2026-147872, CVE-2026-147873, CVE-2026-147874, CVE-2026-147876, CVE-2026-147877, CVE-2026-147878, CVE-2026-147879, CVE-2026-147880, CVE-2026-147881, CVE-2026-147882, CVE-2026-147883, CVE-2026-147884, CVE-2026-147885, CVE-2026-147886, CVE-2026-147887, CVE-2026-147888, CVE-2026-147889, CVE-2026-147892, CVE-2026-147893, CVE-2026-147894, CVE-2026-147895, CVE-2026-147896, CVE-2026-147897, CVE-2026-147899, CVE-2026-147900, CVE-2026-147901, CVE-2026-147902, CVE-2026-147904, CVE-2026-147905, CVE-2026-147906, CVE-2026-147907, CVE-2026-147917, CVE-2026-147918, CVE-2026-147919, CVE-2026-147921, CVE-2026-147922, CVE-2026-147923, CVE-2026-147924, CVE-2026-147925, CVE-2026-147926, CVE-2026-147927, CVE-2026-147928, CVE-2026-147965, CVE-2026-147988, CVE-2026-147990, CVE-2026-147991, CVE-2026-147993, CVE-2026-147994, CVE-2026-147995, CVE-2026-147997, CVE-2026-147999, CVE-2026-148000, CVE-2026-148001, CVE-2026-148002, CVE-2026-148003, CVE-2026-148004, CVE-2026-148060, CVE-2026-148061, CVE-2026-148063, CVE-2026-148065, CVE-2026-148067, CVE-2026-148068, CVE-2026-148069, CVE-2026-148070, CVE-2026-148071
- **CVE-2026-118740 Aspire Security Feature Bypass Vulnerability**
  - Cluster: a632129530
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-118740
- **CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)**
  - Cluster: f8f0cc832f
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0337
- **CVE-2026-142720 Windows Workstation Service Security Feature Bypass Vulnerability**
  - Cluster: b57e8adb73
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-142720
- **Chromium CVE-2026-141685: Use after free**
  - Cluster: 8701cfe867
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-141683, CVE-2026-141685, CVE-2026-141717, CVE-2026-141724, CVE-2026-141752, CVE-2026-141765, CVE-2026-141830, CVE-2026-141875, CVE-2026-147890
- **Chromium CVE-2026-141770: Concurrent execution using shared resource with improper synchronization**
  - Cluster: bb5d8e825c
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-141770
- **Chromium CVE-2026-148062: Missing authorization**
  - Cluster: 866c0a6dd7
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-148062

## Clusters

### Cluster ef6a02f9ae — score 51

- Title: CVE-2026-105519: Critical Microsoft IIS authentication bypass actively exploited
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-11T17:15:40+00:00
- Link: https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
- Fetch status: ok
- Member count: 10
- Corroborating source count: 10
- Strong signals: CVE-2026-105519

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_industries: government
- affected_products: AWS, Cisco, Microsoft Defender, Microsoft Windows
- cve_ids: CVE-2026-105519, CVE-2026-142748, CVE-2026-145705
- urgency_signals: actively_exploited, critical_cvss, emergency_patch, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_1_primary_research, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- affected_industries: government
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-105519, CVE-2026-142748
- urgency_signals: actively_exploited, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability (CVE-2026-105519, CVSS 8.1) was disclosed affecting Microsoft Internet Information Services (IIS), allowing attackers to bypass application access restrictions via path equivalence manipulation. Due to the potential for unauthorized access, data exposure, and remote code execution on internet-facing servers, immediate patching is required. CVE-2026-105519 at a glance What is CVE-2026-105519? The issue originates […]
```

#### Full body

```
A critical vulnerability (CVE-2026-105519, CVSS 8.1) was disclosed affecting Microsoft Internet Information Services (IIS), allowing attackers to bypass application access restrictions via path equivalence manipulation. Due to the potential for unauthorized access, data exposure, and remote code execution on internet-facing servers, immediate patching is required. CVE-2026-105519 at a glance CVE: CVE-2026-105519 CVSS score: 8.1 Weakness: Improper resolution of path equivalence (CWE-41) Affected product: Microsoft IIS on supported Windows Server and Windows client versions Exploitable configuration: ASP.NET Forms authentication with configuration-based access restrictions on protected endpoints Authentication required: None Exploitation status: Confirmed exploited in the wild; listed in CISA’s Known Exploited Vulnerabilities (KEV) catalog Federal remediation deadline: December 13, 2026 Fix: Microsoft out-of-band updates for each affected Windows version What is CVE-2026-105519? The issue originates from improper resolution of path equivalence (CWE-41) in IIS when processing requests to endpoints protected by ASP.NET Forms authentication with configuration-based access restrictions. By sending specially crafted requests that exploit path equivalence, attackers can bypass authentication controls and access restricted application endpoints, potentially achieving remote code execution depending on the application’s configuration. No authentication is required to exploit this issue. Which IIS versions and configurations are affected? Microsoft IIS is affected on all supported Windows Server and client versions, including: Windows Server 2016, 2019, 2022, and 2025 Windows 10 (1607, 1809, 21H2, 22H2) Windows 11 (24H2, 25H2, 26H1, 26H2) Specifically, only deployments using ASP.NET Forms authentication with configuration-based access restrictions on protected endpoints are exploitable. Internet scanning data shows approximately 2 million hosts running IIS with roughly 17.8 million IIS-backed web properties. About 72,000 hosts and 520,000 web properties show login behavior consistent with the exploitable configuration. How is CVE-2026-105519 related to NemesIIS (CVE-2026-142748)? This vulnerability was discovered during the investigation of CVE-2026-142748 (dubbed “NemesIIS”), a separate CVSS 9.8 pre-authentication remote code execution vulnerability in ASP.NET on .NET Framework that was patched on December 8, 2026. Both flaws are confirmed exploited in the wild and have been added to CISA’s Known Exploited Vulnerabilities (KEV) catalog, with a federal remediation deadline of December 13, 2026. Is CVE-2026-105519 being exploited in the wild? Yes. At the time of writing, Microsoft rates exploit maturity as “functional,” and both CISA and Microsoft confirm active exploitation in the wild. The severity and ease of exploitation make this vulnerability high risk, especially in internet-facing deployments. Successful exploitation could allow attackers to bypass authentication on protected endpoints, access sensitive application functionality and data, and potentially achieve full remote code execution, leading to service disruption, data exposure, or full infrastructure compromise. How to patch CVE-2026-105519 Users should install the out-of-band update immediately for each affected Windows version: Windows Server 2025: KB5143580 Windows Server 2022: KB5143584 Windows Server 2019 and Windows 10 1809: KB5143582 Windows Server 2016 and Windows 10 1607: KB5143581 Windows 10 21H2/22H2: KB5143583 Windows 11 24H2/25H2/26H2: KB5143579 Windows 11 26H1: KB5143578 Hotpatch versions are available for Server 2025 and Windows 11 that do not require a restart. The latest .NET Framework security updates should also be installed to address the related NemesIIS vulnerability. Remediation priorities after patching Prioritize internet-facing IIS servers and those hosting sensitive or business-critical applications. Rotate ASP.NET machine keys. Microsoft warns th
```

#### Corroborating sources (10)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: CVE-2026-105519: Critical Microsoft IIS authentication bypass actively exploited
  - Published: 2026-12-11T17:15:40+00:00
  - Link: https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - Summary: A critical vulnerability (CVE-2026-105519, CVSS 8.1) was disclosed affecting Microsoft Internet Information Services (IIS), allowing attackers to bypass application access restrictions via path equivalence manipulation. Due to the potential for unauthorized access, data exposure, and remote code execution on internet-facing servers, immediate patching is required. CVE-2026-105519 at a glance What is CVE-2026-105519? The issue originates […]
- **Unit 42** (threat_research_primary)
  - Title: NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited (Updated Dec 12)
  - Published: 2026-12-11T18:38:29+00:00
  - Link: https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - Summary: Analysis of Microsoft IIS flaws CVE-2026-142748 (NemesIIS), CVE-2026-145705 (IIS2Bleed) and CVE-2026-105519. Read the analysis and patching guidance. The post NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited (Updated Dec 12) appeared first on Unit 42 .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Microsoft Issues Emergency Patch for Another Actively Exploited IIS RCE Vulnerability
  - Published: 2026-12-11T05:03:54+00:00
  - Link: https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - Summary: Microsoft has released an out-of-band security update for a critical vulnerability affecting Internet Information Services (IIS) that has been exploited in the wild. The vulnerability, CVE-2026-105519 (CVSS score: 8.1), is a case of remote code execution arising from improper resolution of path equivalence. "Successful exploitation requires an affected application to use ASP.NET Forms
- **Cisco Talos** (threat_research_primary)
  - Title: Microsoft Releases Update to Address CVE-2026-105519
  - Published: 2026-12-11T01:30:30+00:00
  - Link: https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - Summary: Cisco Talos is tracking the out-of-band (OOB) disclosure of CVE-2026-105519, affecting Microsoft IIS.
- **CISA Advisories** (government_authoritative)
  - Title: Critical Vulnerabilities Impacting ASP.NET and .NET Framework Require Immediate Patching
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - Summary: Update December 14, 2026: CISA has updated this Alert to include new guidance from Microsoft on the exploitation of these vulnerabilities and steps to take if compromised. Update December 11, 2026 : CISA has updated this Alert to include CVE-2026-105519 and reflect its addition to the Known Exploited Vulnerabilities (KEV) Catalog on Dec. 10, 2026. Purpose CISA strongly urges organizations to patch critical vulnerabilities affecting ASP.NET on Microsoft .NET Framework hosted on Internet Information Services (IIS). CVE-2026-142748 , known as “NemesIIS,” is a code-injection vulnerability that can allow unauthenticated remote code execution by sending a specially crafted HTTP request to an affected IIS/ASP.NET server, including default applications. CVE-2026-105519 is an improper resolution of path equivalence in IIS that can allow for unauthenticated threat actors to bypass certain application restrictions, allowing for remote code execution. Successful exploitation of either vulnerabilit
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - Title: Red Cell Alert Part 2: NemesIIS (CVE-2026-142748) What We're Seeing and How WatchGuard Is Protecting Customers
  - Published: 2026-12-14T13:46:46+00:00
  - Link: https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - Summary: Follow-up to our December 10 Red Cell Alert Attackers are still going after NemesIIS. Since our first alert, the activity has changed, and Microsoft has fixed a related IIS flaw that is also under attack. Here's what has changed, what WatchGuard is doing about it, and what you should do now. What's changed since our alert A third IIS flaw is being exploited. On December 10, Microsoft shipped an out-of-band update for CVE-2026-105519. Microsoft found that IIS vulnerability while investigating NemesIIS and confirmed it was being actively exploited. That means there are two updates to install
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: AL26-031 - Vulnerability impacting Microsoft Internet Information Services (IIS) - CVE-2026-105519
  - Published: 2026-12-11T00:26:44+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: Microsoft Issues: CVE-2026-142748, CVE-2026-145705, and CVE-2026-105519
  - Published: 2026-12-11T17:53:38+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - Summary: Bulletin ID: 2026-212-AWS Publication Date: 12/11/2026 09:00 AM PST Description: Microsoft .NET Framework is a software development platform included in Windows Server that provides runtime services for web applications, including Internet Information Services (IIS) and ASP.NET. Microsoft identified (i) CVE-2026-142748, a remote code execution issue in Microsoft .NET Framework affecting IIS/ASP.NET hosts on Windows Server, (ii) CVE-2026-145705 an information disclosure issue in Windows HTTP.sys affecting IIS hosts on Windows Server and Windows client versions, and (iii) CVE-2026-105519 a remote code execution issue in Microsoft IIS affecting IIS/ASP.NET hosts on Windows Server. Refer to the article for the most up-to-date and complete information.
- **Microsoft Security Blog** (threat_research_primary)
  - Title: Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance
  - Published: 2026-12-11T21:40:18+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - Summary: Microsoft is tracking active exploitation of CVE-2026-142748 (ASP.NET on .NET Framework) and CVE-2026-105519 (IIS). Learn how the attacks work and how to patch, investigate, and detect them with Microsoft Defender. The post Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance
  - Published: 2026-12-11T21:40:18+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - Summary: Microsoft is tracking active exploitation of CVE-2026-142748 (ASP.NET on .NET Framework) and CVE-2026-105519 (IIS). Learn how the attacks work and how to patch, investigate, and detect them with Microsoft Defender. The post Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance appeared first on Microsoft Security Blog .

### Cluster 4940e1bfb3 — score 45

- Title: Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-11T16:27:18+00:00
- Link: https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
- Fetch status: ok
- Member count: 22
- Corroborating source count: 15
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ransomware_extortion, vulnerability_disclosure, web_shell_backdoor
- affected_industries: critical_infrastructure
- affected_products: Microsoft SharePoint, Microsoft Windows
- cve_ids: CVE-2026-142748, CVE-2026-145705
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_offensive_research, tier_1_primary_research, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: web_shell_backdoor, vulnerability_disclosure, active_exploitation
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-142748
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Summary

```
Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748 (NemesIIS), a critical unauthenticated remote code execution vulnerability affecting ASP.NET on Microsoft .NET Framework (CVSSv3.1 9.8, CWE-94). Following reports of in-the-wild exploitation on December 9 and its addition to the CISA Known Exploited Vulnerabilities (KEV) catalog, Rapid7 observed active exploitation across customer environments. Rapid7’s existing behavioral detections identified and escalated this activity from day zero without requiring CVE-specific rule updates. Across more than 80 customer incidents, detections including Webshell - Discovery and User Enumeration , Webshell - IIS Spawns CMD For Reconnaissance , and Webshell - Commands Launched by Webserver surfaced post-exploitation activity immediately following initial payload execution. (For full vulnerability details, affected product matrices, mitigation guidance, and indicators of compromise, refer to Rapid7’s Emergent Thre
```

#### Full body

```
Rapid7 Intelligence Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero Seth Kraft Dec 11, 2026 | Last updated on Dec 13, 2026 | 6 min read Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero Table of contents Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero Table of contents Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748 (NemesIIS), a critical unauthenticated remote code execution vulnerability affecting ASP.NET on Microsoft .NET Framework (CVSSv3.1 9.8, CWE-94). Following reports of in-the-wild exploitation on December 9 and its addition to the CISA Known Exploited Vulnerabilities (KEV) catalog, Rapid7 observed active exploitation across customer environments. Rapid7’s existing behavioral detections identified and escalated this activity from day zero without requiring CVE-specific rule updates. Across more than 80 customer incidents, detections including Webshell - Discovery and User Enumeration , Webshell - IIS Spawns CMD For Reconnaissance , and Webshell - Commands Launched by Webserver surfaced post-exploitation activity immediately following initial payload execution. (For full vulnerability details, affected product matrices, mitigation guidance, and indicators of compromise, refer to Rapid7’s Emergent Threat Response advisory on CVE-2026-142748.) Detection strategy Vulnerability disclosures and exploit chains evolve rapidly, yet post-exploitation tradecraft on compromised web servers remains consistent. Rather than relying solely on exploit-specific signatures or dynamic indicators of compromise (IOCs), Rapid7’s Threat Intelligence and Detection Engineering (TIDE) team anchors detection logic on web server processes spawning unexpected child shells and executing follow-on reconnaissance, staging, or external callback actions. Because these rules evaluate attacker behavior after code execution is achieved, detection coverage is already active when newly disclosed remote code execution vulnerabilities emerge. Across both Windows and Linux environments, TIDE also focuses on modeling scripted and AI-assisted attacker tradecraft. Threat actors increasingly leverage large language models (LLMs) and automated tooling to execute rapid, structured post-exploitation commands immediately after gaining a foothold. To detect these workflows without relying on static command strings, TIDE engineers multi-stage composite rules that correlate initial access with behavioral indicators such as automated command output delimiters, temporary-directory staging, host and SSH enumeration, credential harvesting, and out-of-band webhook or DNS callbacks. Technical analysis During the initial wave of NemesIIS exploitation, Rapid7 observed threat actors executing immediate command-line reconnaissance from compromised IIS worker processes ( w3wp.exe ) to verify code execution, inspect privilege context, and map network reachability. Three behavioral detections accounted for the majority of high-confidence escalations. Anchoring on the web server process boundary Under normal operation, web server processes such as w3wp.exe , httpd.exe , nginx.exe , apache , tomcat , and coldfusion.exe serve HTTP requests within their application runtime and rarely spawn interactive command interpreters ( cmd.exe , powershell.exe , pwsh.exe ) or standalone system discovery utilities. Scoping detection logic to child processes originating from web server parents filters out routine administrative activity while maintaining coverage across common web stacks. Webshell - Discovery and User Enumeration Immediately after achieving remote code execution, automated exploitation frameworks and human operators run local discovery commands to confirm execution and evaluate user privileges. During NemesIIS intrusions, Rapid7 observed threat actors executing whoami commands wrapped in custom output delim
```

#### Corroborating sources (15)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero
  - Published: 2026-12-11T16:27:18+00:00
  - Link: https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - Summary: Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748 (NemesIIS), a critical unauthenticated remote code execution vulnerability affecting ASP.NET on Microsoft .NET Framework (CVSSv3.1 9.8, CWE-94). Following reports of in-the-wild exploitation on December 9 and its addition to the CISA Known Exploited Vulnerabilities (KEV) catalog, Rapid7 observed active exploitation across customer environments. Rapid7’s existing behavioral detections identified and escalated this activity from day zero without requiring CVE-specific rule updates. Across more than 80 customer incidents, detections including Webshell - Discovery and User Enumeration , Webshell - IIS Spawns CMD For Reconnaissance , and Webshell - Commands Launched by Webserver surfaced post-exploitation activity immediately following initial payload execution. (For full vulnerability details, affected product matrices, mitigation guidance, and indicators of compromise, refer to Rapid7’s Emergent Thre
- **Kaspersky Securelist** (threat_research_primary)
  - Title: Critical RCE vulnerability in Microsoft IIS ASP.NET (CVE-2026-142748)
  - Published: 2026-12-10T14:00:31+00:00
  - Link: https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - Summary: Analysis of the critical NemesIIS RCE vulnerability (CVE-2026-142748, CVSS 9.8) in .NET Framework-based ASP.NET: affected IIS and Windows Server versions, attack mechanics, and detection methods.
- **Recorded Future** (threat_research_primary)
  - Title: Meet Your NemesIIS (CVE-2026-142748): Resolving the Microsoft IIS Vulnerability
  - Published: 2026-12-16T00:00:00+00:00
  - Link: https://www.recordedfuture.com/blog/nemesiis-vulnerability-fix
  - Summary: Two exploited Microsoft IIS flaws (including NemesIIS) were patched days apart. Attack Surface Intelligence has signatures for both, so you can find unpatched servers without running the exploit.
- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 ESET Identifies NemesIIS Autohunt, a Self-Spreading Worm Exploiting CVE-2026-142748 to Propagate Across Internet-Facing IIS Servers
  - Published: 2026-12-15T23:02:54+00:00
  - Link: https://securityaffairs.com/205607/hacking/eset-identified-a-self-spreading-worm-that-exploits-the-nemesiis-vulnerability.html#new_tab
  - Summary: ESET found NemesIIS Autohunt, a worm that exploits CVE-2026-142748 to spread between IIS servers on its own — pulling country IP ranges from ipdeny, scanning random /16s at 512 threads. Unpatched and obscure is no longer safe. #ThreatIntel #IIS The post 🚩 ESET Identifies NemesIIS Autohunt, a Self-Spreading Worm Exploiting CVE-2026-142748 to Propagate Across Internet-Facing IIS Servers appeared first on Security Risk Advisors .
- **Elastic Security Labs** (detection_response_operations)
  - Title: Beyond the exploit: Hunting NemesIIS post-exploitation in the wild
  - Published: 2026-12-10T20:00:00+00:00
  - Link: https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - Summary: Following widespread NemesIIS (CVE-2026-142748) exploitation attempts, Elastic Security Labs examines observed post-exploitation activity and shares practical hunting queries, indicators of compromise, and guidance for ASP.NET machine-key recovery.
- **Silent Push** (threat_research_primary)
  - Title: Inside a NemesIIS (CVE-2026-142748) Exploitation Attempt
  - Published: 2026-12-16T11:58:18+00:00
  - Link: https://www.silentpush.com/blog/inside-nemesiis-cve-2026-142748-exploitation-attempt/
  - Summary: Key takeaways What NemesIIS (CVE-2026-142748) is CVE-2026-142748, known as NemesIIS, is an unauthenticated remote code … The post Inside a NemesIIS (CVE-2026-142748) Exploitation Attempt appeared first on Silent Push .
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - Title: Red Cell Alert: NemesIIS (CVE-2026-142748)
  - Published: 2026-12-10T16:49:13+00:00
  - Link: https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - Summary: Summary Severity: Critical (CVSS 9.8). Actively exploited. Patch internet-facing IIS servers now and check them for compromise. NemesIIS (CVE-2026-142748) is a pre-authentication remote code execution flaw in Microsoft IIS with ASP.NET on .NET Framework. One crafted HTTP request lets an unauthenticated attacker run commands on the server as the IIS application pool account. A default IIS install with ASP.NET enabled is vulnerable; no custom application is needed. Microsoft released fixes on 8 December 2026. Mass exploitation began on 9 December, and CISA has added the flaw to its Known
- **Arctic Wolf** (detection_response_operations)
  - Title: Matching Machine Speed: The Arctic Wolf Agentic SOC Response to NemesIIS
  - Published: 2026-12-15T21:56:41+00:00
  - Link: https://arcticwolf.com/resources/blog-de/matching-machine-speed-the-arctic-wolf-agentic-soc-response-nemesiis/
  - Summary: On Tuesday, 8 December 2026, shortly after Microsoft released its patch, Arctic Wolf started to see the first wave of exploitation of NemesIIS (CVE-2026-142748) and our SOC began responding. NemesIIS is a critical, unauthenticated remote code execution (RCE) vulnerability affecting ASP.NET applications running on Microsoft .NET Framework. We’ve continued to monitor, respond to exploitation attempts, ... Matching Machine Speed: The Arctic Wolf Agentic SOC Response to NemesIIS
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - Title: NemesIIS (CVE-2026-142748): Remote code execution in IIS
  - Published: 2026-12-11T00:00:00+00:00
  - Link: https://securitylabs.datadoghq.com/articles/nemesiis-exploitation-and-detection/
  - Summary: We investigated CVE-2026-142748, a RCE vulnerability affecting systems running IIS and ASP.NET, and explain how to detect and remediate it.
- **Huntress** (detection_response_operations)
  - Title: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET
  - Published: 2026-12-15T22:00:00+00:00
  - Link: https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- **Wiz Research** (cloud_identity_infrastructure)
  - Title: Preventing Active NemesIIS (CVE-2026-142748) Exploitation with the Wiz Runtime Sensor
  - Published: 2026-12-11T16:13:38+00:00
  - Link: https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - Summary: Stop active NemesIIS exploitation attempts in real time and keep your IIS workloads online while your team patches and reboots.
- **ThreatMon** (vendor_research_secondary)
  - Title: NemesIIS CVE-2026-142748 Technical Analysis Report
  - Published: 2026-12-12T14:03:24+00:00
  - Link: https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - Summary: A technical analysis of NemesIIS (CVE-2026-142748), examining pre-authentication remote code execution risks in Microsoft IIS and ASP.NET environments. The post NemesIIS CVE-2026-142748 Technical Analysis Report appeared first on ThreatMon .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Self-Spreading Worm Exploits Critical ASP.NET RCE Flaw to Infect Microsoft IIS Servers
  - Published: 2026-12-15T09:27:30+00:00
  - Link: https://thehackernews.com/2026/12/self-spreading-worm-exploits-critical.html
  - Summary: Cybersecurity researchers have disclosed details of a self-spreading worm that exploits the newly patched critical Microsoft ASP.NET flaw to breach vulnerable servers. The worm, according to ESET, exploits CVE-2026-142748 (CVSS score: 9.8), also known as NemesIIS, which allows unauthenticated remote code execution. "Named NemesIIS Autohunt by its authors, the worm is designed to discover,
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: ESET identified a self-spreading worm that exploits the NemesIIS vulnerability
  - Published: 2026-12-15T10:03:39+00:00
  - Link: https://securityaffairs.com/205607/hacking/eset-identified-a-self-spreading-worm-that-exploits-the-nemesiis-vulnerability.html
  - Summary: ESET found a worm that scans the internet for IIS servers and exploits NemesIIS (CVE-2026-142748). Ransomware, miners and AI agents are already using the flaw. Researchers have disclosed a self-spreading worm that exploits the newly patched critical Microsoft ASP.NET flaw NemesIIS (CVE-2026-142748, CVSS score of 9.8) to break into vulnerable servers. ESET found it. The […]
- **Zscaler Blog** (vendor_research_secondary)
  - Title: How Zscaler MDR Responded to NemesIIS in Real Time
  - Published: 2026-12-15T21:57:07+00:00
  - Link: https://www.zscaler.com/blogs/product-insights/how-zscaler-mdr-responded-nemesiis-real-time
  - Summary: On December 8, Microsoft released a patch for CVE-2026-142748, a critical pre-authentication remote code execution vulnerability in IIS and ASP.NET Framework that researchers are calling "NemesIIS." It's about as bad as it gets. A single unauthenticated HTTP request can run code on a Windows server, and that includes Exchange, SharePoint, WSUS, and other platforms built on the same stack. Microsoft rated it a 9.8 CVSS, and attackers were exploiting it within hours of the patch being released.Our ThreatLabz team published a detailed threat advisory on December 9 covering the technical details, affected platforms, and immediate steps organizations should take. We also included early indicators of compromise (IOCs) we observed while responding to Zscaler MDR incidents. If you haven't read it yet, start there.This post is about what happened next. Specifically, what our MDR team did for customers while the attack was still unfolding. What we saw across our MDR customersWithin hours of the

### Cluster 0d49069292 — score 37

- Title: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-16T17:31:30+00:00
- Link: https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd
- Fetch status: ok
- Member count: 8
- Corroborating source count: 5
- Strong signals: CVE-2026-131524, Cisco

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, vulnerability_disclosure
- affected_industries: financial_services
- affected_products: Cisco
- cve_ids: CVE-2026-131524, CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, CVE-2026-131529, CVE-2026-131530
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_offensive_research, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: financial_services
- affected_products: Cisco
- cve_ids: CVE-2026-131524, CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, CVE-2026-131529
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Summary

```
Overview On December 16, 2026, Cisco confirmed active exploitation of CVE-2026-131524 , a critical remote code execution (RCE) vulnerability in the VPN web server shared by Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software. Cisco’s Product Security Incident Response Team (PSIRT) learned of the exploitation in November 2026. CVE-2026-131524 is a heap-based buffer overflow (CWE-122) with a CVSS v3.1 base score of 10.0. By sending crafted HTTP requests to the VPN web server, an unauthenticated remote attacker could execute arbitrary code as root or crash the device, causing a denial of service (DoS). Cisco has released patches for CVE-2026-131524 and states that no workarounds are available. Rapid7 strongly recommends that organizations upgrade affected devices on an emergency basis and investigate them for signs of prior compromise. Mitigation guidance Affected configurations ASA and FTD devices are vulnerable if they
```

#### Full body

```
Rapid7 Intelligence CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD Rapid7 Dec 16, 2026 | Last updated on Dec 16, 2026 | 3 min read CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD Table of contents CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD Table of contents Overview On December 16, 2026, Cisco confirmed active exploitation of CVE-2026-131524 , a critical remote code execution (RCE) vulnerability in the VPN web server shared by Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software. Cisco’s Product Security Incident Response Team (PSIRT) learned of the exploitation in November 2026. CVE-2026-131524 is a heap-based buffer overflow (CWE-122) with a CVSS v3.1 base score of 10.0. By sending crafted HTTP requests to the VPN web server, an unauthenticated remote attacker could execute arbitrary code as root or crash the device, causing a denial of service (DoS). Cisco has released patches for CVE-2026-131524 and states that no workarounds are available. Rapid7 strongly recommends that organizations upgrade affected devices on an emergency basis and investigate them for signs of prior compromise. Mitigation guidance Affected configurations ASA and FTD devices are vulnerable if they run an affected software release and have at least one of the following VPN features enabled . Administrators can use show running-config to check for either configuration. VPN feature What to look for in the running configuration SSL VPN An enable <interface_name> line under webvpn IKEv2 Remote Access VPN with client services crypto ikev2 enable <interface name> client-services port <port_numbers> Cisco confirmed that Secure Firewall Management Center (FMC) Software is unaffected. Affected and fixed versions Administrators can enter their platform and installed release in the Cisco Software Checker to determine whether CVE-2026-131524 affects their devices. Cisco’s September 2026 hardening releases fixed CVE-2026-131524. Those releases do not address four additional SSL VPN vulnerabilities Cisco disclosed on December 16, tracked as CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, and CVE-2026-131529. To address all five vulnerabilities, Cisco recommends following the fixed software guidance in its December SSL VPN advisory . Software branch September fix for CVE-2026-131524 Upgrade guidance for all five vulnerabilities ASA 9.16 9.16.4.103 Migrate to a fixed release ASA 9.18 9.18.4.94 Migrate to a fixed release ASA 9.20 9.20.4.49 9.20.4.54 ASA 9.22 9.22.3.26 9.22.3.50 ASA 9.23 9.23.1.47 Migrate to a fixed release ASA 9.24 9.24.1.26 9.24.10.3 FTD 7.0 7.0.10 Migrate to a fixed release FTD 7.2 7.2.12 Migrate to a fixed release FTD 7.4 7.4.8 Apply hot fix 7.4.12-HZ-3 FTD 7.6 7.6.6 Apply hot fix 7.6.10-ES-1 FTD 7.7 7.7.13 Migrate to a fixed release FTD 10.0 10.0.2 Migrate to a fixed release Cisco also identifies vulnerable builds of ASA 9.19 and FTD 7.3 but does not list a fixed release for either branch in the September or December tables. Organizations running those versions should consult Cisco Software Checker for upgrade guidance. Rapid7 customers Exposure Command, Vulnerability Management, and Nexpose customers Exposure Command, Vulnerability Management, and Nexpose customers can assess exposure to CVE-2026-131524 using an authenticated vulnerability check available in a future content release. Updates December 16, 2026: Initial publication. Article tags Rapid7 Intelligence Emergent Threat Response Emerging Threats Explore more from Rapid7 Vulnerability & Exploit Database Rapid7s curated database of vulnerabilities, featuring exploit modules and check methods integrated into the Metasploit Framework. Search the database Rapid7 Intelligence The threat research behind the alerts: adversary tracking, curated intelligence, and flagship threat reports. Explore the research Rapid7 MDR Gain 24x7 XDR monitoring, remediation, and DFIR from ex
```

#### Corroborating sources (5)

- **Rapid7** (offensive_vulnerability_research)
  - Title: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD
  - Published: 2026-12-16T17:31:30+00:00
  - Link: https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd
  - Summary: Overview On December 16, 2026, Cisco confirmed active exploitation of CVE-2026-131524 , a critical remote code execution (RCE) vulnerability in the VPN web server shared by Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software. Cisco’s Product Security Incident Response Team (PSIRT) learned of the exploitation in November 2026. CVE-2026-131524 is a heap-based buffer overflow (CWE-122) with a CVSS v3.1 base score of 10.0. By sending crafted HTTP requests to the VPN web server, an unauthenticated remote attacker could execute arbitrary code as root or crash the device, causing a denial of service (DoS). Cisco has released patches for CVE-2026-131524 and states that no workarounds are available. Rapid7 strongly recommends that organizations upgrade affected devices on an emergency basis and investigate them for signs of prior compromise. Mitigation guidance Affected configurations ASA and FTD devices are vulnerable if they
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls
  - Published: 2026-12-16T18:49:03+00:00
  - Link: https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html
  - Summary: A critical flaw in Cisco Secure Firewall ASA and FTD software has been exploited in the wild, Cisco warned yesterday. Tracked as CVE-2026-131524 (CVSS score: 10.0), the bug could allow a remote attacker with no login access to run code as root or crash the device. It sits in the VPN web server, which runs when remote-access VPN is turned on. The company said it learned of the attacks in
- **ThreatMon** (vendor_research_secondary)
  - Title: Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530
  - Published: 2026-12-14T09:18:26+00:00
  - Link: https://threatmon.io/cisco-secure-email-gateway-rce-cve-2026-131530/
  - Summary: A specially crafted email can lead to root-level command execution in Cisco Secure Email Gateway. ThreatMon examines CVE-2026-131530, its exploitation mechanism and associated security risks. The post Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530 appeared first on ThreatMon .
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco Secure Firewall Adaptive Security Appliance and Secure Firewall Threat Defense Software VPN Web Server Remote Code Execution Vulnerability
  - Published: 2026-12-16T16:00:00+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the VPN web server of Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software could allow an unauthenticated, remote attacker to execute arbitrary code on an affected device. This vulnerability is due to improper handling of an internal buffer. An attacker could exploit this vulnerability by sending crafted HTTP requests to an affected device. A successful exploit could allow the attacker to trigger a crash, resulting in a denial of service (DoS) condition, or to execute arbitrary code as root , possibly resulting in the complete compromise of the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV This advisory is part of a group of advisories. For a com
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Critical Cisco Firewall VPN Vulnerability to Gain Root Access
  - Published: 2026-12-17T06:15:49+00:00
  - Link: https://gbhackers.com/hackers-exploit-critical-cisco-firewall-vpn-vulnerability/
  - Summary: Cisco has confirmed active exploitation of CVE-2026-131524, a critical vulnerability in the VPN web server of Cisco Secure Firewall Adaptive Security Appliance (ASA) and Secure Firewall Threat Defense (FTD) software. The flaw carries a maximum CVSS score of 10.0 and can let a remote attacker run arbitrary code with root privileges without signing in. Cisco […] The post Hackers Exploit Critical Cisco Firewall VPN Vulnerability to Gain Root Access appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

### Cluster 1444e5534c — score 34

- Title: Six critical Citrix NetScaler vulnerabilities enable unauthenticated RCE and authentication bypass
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-11T17:10:03+00:00
- Link: https://orca.security/resources/blog/six-critical-citrix-netscaler-vulnerabilities-enable-unauthenticated-rce-and-authentication-bypass/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Citrix

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- affected_products: Citrix
- cve_ids: CVE-2026-141110, CVE-2026-141111, CVE-2026-141112, CVE-2026-141113, CVE-2026-141122
- urgency_signals: critical_cvss, poc_available, preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: ddos, active_exploitation
- affected_products: Citrix
- cve_ids: CVE-2026-141110, CVE-2026-141111, CVE-2026-141112, CVE-2026-141113, CVE-2026-141122
- urgency_signals: preauth_unauth, poc_available, critical_cvss
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Six critical vulnerabilities (CVSS v4.0 9.3 to 9.4) were disclosed on December 10, 2026 affecting Citrix NetScaler ADC, Gateway, SVM, Console, and Console Agent, allowing attackers to bypass authentication, execute arbitrary code remotely, and escalate privileges to root. Due to the potential for full infrastructure compromise across internet-facing deployments, immediate patching is required. Citrix (Cloud […]
```

#### Full body

```
Six critical vulnerabilities (CVSS v4.0 9.3 to 9.4) were disclosed on December 10, 2026 affecting Citrix NetScaler ADC, Gateway, SVM, Console, and Console Agent, allowing attackers to bypass authentication, execute arbitrary code remotely, and escalate privileges to root. Due to the potential for full infrastructure compromise across internet-facing deployments, immediate patching is required. Citrix (Cloud Software Group) released two security bulletins (CTX697390 and CTX697402) addressing a total of 14 vulnerabilities, six of which are rated Critical and eight rated High. The company credited AI-assisted code analysis for discovering several of these issues. Citrix NetScaler vulnerabilities at a glance Disclosed: December 10, 2026 Security bulletins: CTX697390 and CTX697402 Total vulnerabilities: 14 (6 Critical, 8 High) Critical CVSS v4.0 range: 9.3 to 9.4 Affected products: NetScaler ADC, Gateway, SVM, Console, and Console Agent Impact: Authentication bypass, remote code execution, and privilege escalation to root Exploitation status: No public proof-of-concept, no confirmed in-the-wild exploitation, and not listed in CISA KEV at the time of writing Workarounds: None published. Patching is the only remediation. What are the six critical NetScaler CVEs? The critical vulnerabilities span multiple attack surfaces. CVE-2026-141110: NetScaler SVM authentication bypass (CVSS 9.4) CVE-2026-141110 is an authentication bypass in NetScaler SVM that allows an unauthenticated attacker to reach restricted resources via the SVM Management IP. SDX appliance operators must upgrade the SVM separately, as upgrading ADC instances alone does not address this flaw. CVE-2026-141111 and CVE-2026-141112: Gateway and virtual server memory overflows (CVSS 9.3) CVE-2026-141111 and CVE-2026-141112 are memory overflow vulnerabilities affecting Gateway, AAA virtual servers, Load Balancing, and Content Switching virtual servers. These can lead to denial of service or potential remote code execution without authentication. CVE-2026-141113: Out-of-bounds write in feature datapaths (CVSS 9.3) CVE-2026-141113 is an out-of-bounds write affecting multiple feature datapaths including CGNAT, NAT64, GRE/VXLAN/Geneve tunnels, DHCP, HA, and cluster netprofile configurations. CVE-2026-141122: NetScaler Console memory overflows (CVSS 9.4) CVE-2026-141122 consists of memory overflows in NetScaler Console and Console Agent that can result in denial of service or potential RCE. No authentication is required to exploit this issue. CVE-2026-141123: NetScaler Console privilege escalation to root (CVSS 9.4) CVE-2026-141123 involves injection flaws in NetScaler Console and Console Agent that allow a low-privileged user to escalate privileges to root. What about the eight High-severity vulnerabilities? Eight High-severity vulnerabilities (CVSS 7.7 to 8.8) were patched in the same advisory, covering SSL/TLS processing, routing daemons, HTTP request smuggling, and core packet processing. CISA SSVC analysis marks at least 8 of the 14 CVEs as automatable, meaning exploitation could be weaponized at scale. Which NetScaler versions are affected? NetScaler ADC and Gateway 14.1 (before 14.1-73.64) and 13.1 (before 13.1-64.43) NetScaler ADC FIPS 14.1 (before 14.1-73.64 FIPS) and 13.1-FIPS/NDcPP (before 13.1-37.296) NetScaler SVM 14.1 (before 14.1-73.64) and 13.1 (before 13.1-64.43) NetScaler Console and Console Agent (before 14.1-74.36) These components are widely deployed in enterprise environments as application delivery controllers, VPN gateways, and load balancers, particularly in organizations with hybrid cloud architectures. Devices running version 13.0 or earlier are end-of-life and will not receive patches; those organizations must migrate to 13.1 or 14.1 immediately. Citrix-managed cloud services are not affected, as Citrix updates those directly. Are the Citrix NetScaler vulnerabilities being exploited? At the time of writing, no public proof-of-concept code is available, an
```

#### Corroborating sources (2)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Six critical Citrix NetScaler vulnerabilities enable unauthenticated RCE and authentication bypass
  - Published: 2026-12-11T17:10:03+00:00
  - Link: https://orca.security/resources/blog/six-critical-citrix-netscaler-vulnerabilities-enable-unauthenticated-rce-and-authentication-bypass/
  - Summary: Six critical vulnerabilities (CVSS v4.0 9.3 to 9.4) were disclosed on December 10, 2026 affecting Citrix NetScaler ADC, Gateway, SVM, Console, and Console Agent, allowing attackers to bypass authentication, execute arbitrary code remotely, and escalate privileges to root. Due to the potential for full infrastructure compromise across internet-facing deployments, immediate patching is required. Citrix (Cloud […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Suspected AI Agent Exploits Critical Citrix NetScaler Flaw, Steals Configs in Six-Hour Attack
  - Published: 2026-12-15T12:35:00+00:00
  - Link: https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html
  - Summary: An agentic threat actor is exploiting a newly patched critical security flaw impacting Citrix NetScaler Service Virtual Machine (SVM), according to Defused Cyber. The vulnerability in question is CVE-2026-141110 (CVSS score: 9.4), which allows an unauthenticated attacker to bypass authentication controls and access restricted resources on the appliance. Successful exploitation of the flaw

### Cluster bdd37a6d2a — score 32

- Title: Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-14T19:16:38+00:00
- Link: https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 4
- Strong signals: CVE-2026-140097

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, web_shell_backdoor
- affected_industries: critical_infrastructure, government
- affected_products: Anthropic/Claude, Google/Gemini, Kubernetes, OpenAI/ChatGPT
- cve_ids: CVE-2026-140097
- urgency_signals: actively_exploited, critical_cvss
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- affected_industries: government, critical_infrastructure
- affected_products: Kubernetes
- cve_ids: CVE-2026-140097
- urgency_signals: actively_exploited, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability (CVE-2026-140097, CVSS 9.1) was disclosed affecting the Vite JavaScript build tool’s development server, allowing attackers to read arbitrary files and achieve remote code execution via crafted HTTP requests to network-exposed dev servers. Attackers began exploiting it on December 10, 2026, and it is now in CISA’s Known Exploited Vulnerabilities catalog. Due to […]
```

#### Full body

```
A critical vulnerability (CVE-2026-140097, CVSS 9.1) was disclosed affecting the Vite JavaScript build tool’s development server, allowing attackers to read arbitrary files and achieve remote code execution via crafted HTTP requests to network-exposed dev servers. Attackers began exploiting it on December 10, 2026, and it is now in CISA’s Known Exploited Vulnerabilities catalog. Due to the potential for full system compromise, immediate patching is required. CVE-2026-140097 at a glance Affected software: Vite dev server (versions 4.0.0 through 8.3.6) and vite-plus before 1.5.1 Severity: CVSS 9.1 (critical) Impact: arbitrary file read and remote code execution Authentication required: none, when the dev server is exposed to the network Exploitation status: exploited in the wild since December 10, 2026; public proof of concept available CISA KEV: added December 11, 2026, with a December 14 federal deadline Fixed versions: 6.4.6, 7.3.8, 8.1.7, 8.2.5, 8.3.7, and vite-plus 1.5.1 What is CVE-2026-140097? The issue originates from Vite’s resolver plugin, where request-derived module identifiers are inserted into generated JavaScript without proper escaping, leading to code injection. By sending specially crafted HTTP requests targeting two virtual module types (__vite-browser-external: and __vite-optional-peer-dep:), attackers can inject malicious code that extends the server filesystem allow list and reaches eval paths via import.meta.glob and new Worker evaluation. No authentication is required to exploit this issue when the dev server is exposed to the network. How attackers are exploiting the Vite vulnerability Security researchers observed active exploitation on December 10, 2026. The attack chain observed so far follows these stages: Initial access: threat actors gain code execution on a vulnerable, network-exposed Vite dev server. Reconnaissance: they perform system reconnaissance and test outbound connectivity. Loader delivery: they download and execute a Rust-compiled loader named cellbudget.exe. This binary masquerades as a battery utility and hides encrypted shellcode within embedded battery-chemistry data tables using steganography. Command and control: the decoded payload launches a customized Havoc Demon implant in memory, which beacons every 30 seconds over HTTPS to a command-and-control domain (verify.windows-upgrade[.]app), disguising its traffic as Kubernetes API calls to /api/v1/pods. Next stage: the implant prepares process hollowing into dllhost.exe for a third-stage payload. The staging infrastructure also hosted a kernel-mode driver dropper and obfuscated local privilege escalation binaries. What can attackers do after exploiting CVE-2026-140097? Successful exploitation could allow attackers to read sensitive files including environment variables, SSH keys, and cloud credentials, execute arbitrary code as the Vite process user, and potentially achieve full system compromise through C2 implantation and privilege escalation, leading to service disruption, data exposure, or full infrastructure compromise. At the time of writing, a public proof of concept exists, and CISA has added CVE-2026-140097 to the Known Exploited Vulnerabilities catalog on December 11, 2026, with a December 14 federal deadline. Together, the severity and ease of exploitation make this vulnerability high risk, especially in internet-facing deployments. Which Vite versions are affected? The following components are affected: Vite 4.0.0 through 6.4.5 Vite 7.0.0 through 7.3.7 Vite 8.0.0 through 8.1.6 Vite 8.2.0 through 8.2.4 Vite 8.3.0 through 8.3.6 vite-plus before 1.5.1 These components are used widely across the JavaScript ecosystem. Who is at risk? Developers, CI/CD environments, and shared development servers running Vite with network-exposed dev servers (via –host, server.host, or a proxy) are at risk. Vite binds to localhost by default, so only servers deliberately exposed to a network are vulnerable. Production builds are not affected. H
```

#### Corroborating sources (4)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant
  - Published: 2026-12-14T19:16:38+00:00
  - Link: https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
  - Summary: A critical vulnerability (CVE-2026-140097, CVSS 9.1) was disclosed affecting the Vite JavaScript build tool’s development server, allowing attackers to read arbitrary files and achieve remote code execution via crafted HTTP requests to network-exposed dev servers. Attackers began exploiting it on December 10, 2026, and it is now in CISA’s Known Exploited Vulnerabilities catalog. Due to […]
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds One Known Exploited Vulnerability to Catalog
  - Published: 2026-12-11T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog
  - Summary: CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-140097 Vite Improper Encoding or Escaping of Output Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies mus
- **StepSecurity** (software_supply_chain)
  - Title: Vite CVE-2026-140097: Dev Server Flaw Lets Attackers Run Code and Steal Developer Credentials
  - Published: 2026-12-15T20:16:42+00:00
  - Link: https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
  - Summary: Vite 6.4.6, 7.3.8 and 8.x releases fix a dev server flaw that attackers are using to run code and steal AI coding tool and cloud credentials. See what we reproduced in our lab, why the Rolldown version decides exposure on Vite 8, and how to find, fix and hunt for it.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex
  - Published: 2026-12-14T07:57:25+00:00
  - Link: https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html
  - Summary: Threat actors are exploiting a recently patched security flaw impacting Vite to deliver a new implant designed to steal credentials and tokens associated with artificial intelligence (AI) coding tools like Anthropic Claude Code, OpenAI Codex, Google Antigravity, and Gemini CLI. The activity has been found to weaponize CVE-2026-140097 (CVSS score: 9.1), a critical improper escaping vulnerability

### Cluster aefcbfd95d — score 30

- Title: CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-16T17:35:04+00:00
- Link: https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-127507

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- cve_ids: CVE-2026-127506, CVE-2026-127507
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- cve_ids: CVE-2026-127507, CVE-2026-127506
- urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability in Oracle Database’s XML DB component, CVE-2026-127507 (CVSS 9.8), lets attackers execute operating system commands as the oracle service account by sending malformed HTTP authorization headers. No authentication is required. Because exploitation can lead to full database compromise, data exfiltration, and lateral movement, immediate patching is required. CVE-2026-127507 at a glance How […]
```

#### Full body

```
A critical vulnerability in Oracle Database’s XML DB component, CVE-2026-127507 (CVSS 9.8), lets attackers execute operating system commands as the oracle service account by sending malformed HTTP authorization headers. No authentication is required. Because exploitation can lead to full database compromise, data exfiltration, and lateral movement, immediate patching is required. CVE-2026-127507 at a glance CVE: CVE-2026-127507 (“Oracle24Shell”) Severity: Critical, CVSS 9.8 Affected component: Oracle Database XML DB (HTTP Authorization header parser, qmhParseAuth) Authentication required: None Attack vector: The TNS listener on TCP 1521 (via PRESENTATION=HTTP) and the XDB HTTP/WebDAV interface (historically TCP 8080) Impact: OS-level command execution as the oracle user Vulnerable since: Oracle Database 9.2.0.1 (2002) Exploitation status: Technical write-up and demonstration published; no weaponized exploit code, no confirmed in-the-wild exploitation, not on CISA’s KEV catalog Fix: Oracle Database 19.33 or later, 23.26.4 or later, or the December 2026 Critical Security Patch Update (CPU465) for 21c How does the Oracle24Shell vulnerability work? The issue originates in the HTTP Authorization header parser (qmhParseAuth) in Oracle Database’s XML DB. A specially crafted credential string triggers an integer underflow, which leads to a one-byte out-of-bounds write. By sending a malformed authorization header in a specific format through the TNS listener (TCP 1521) or the XDB HTTP/WebDAV interface, attackers can achieve full OS-level command execution as the oracle user. That can compromise the entire database server and any data it holds. The vulnerable code has existed since Oracle Database 9.2.0.1, released in 2002, making this a 24-year latent vulnerability. Security researchers who discovered the flaw dubbed it “Oracle24Shell” and published a technical write-up and demonstration of the exploitation chain. Which Oracle Database versions are affected by CVE-2026-127507? The following Oracle Database XML DB versions are affected: 19.3 through 19.32 21.3 through 21.24 23.4.0 through 23.26.3 These versions are widely deployed across on-premises data centers and cloud-hosted IaaS environments. The vulnerability is reachable through the standard TNS listener on TCP 1521 (via PRESENTATION=HTTP) and through the XDB HTTP/WebDAV interface (historically on TCP 8080). Exploitation requires only network access and knowledge of a database service name. Service names follow a predictable format and default to FREEXDB on Oracle Database Free. Is CVE-2026-127507 being exploited in the wild? At the time of writing, security researchers have published a technical write-up and demonstration but no weaponized exploit code, and no in-the-wild exploitation has been confirmed. The vulnerability is not currently listed on CISA’s Known Exploited Vulnerabilities (KEV) catalog. Regardless, the severity and ease of exploitation make this vulnerability high risk, especially for internet-facing Oracle Database deployments. For vulnerability management teams, that means treating exposed instances as a priority rather than waiting for a KEV listing. What can attackers do with Oracle24Shell? Successful exploitation could allow attackers to: Execute arbitrary commands on the database server Exfiltrate sensitive data from the database Move laterally within the network The result can be service disruption, data exposure, or full infrastructure compromise. How to fix CVE-2026-127507 Upgrade to a patched Oracle Database version 19c: Upgrade to 19.33 or later 23: Upgrade to 23.26.4 or later 21c: Apply the December 2026 Critical Security Patch Update (CPU465) Versions prior to 19c are unsupported and do not receive fixes. Upgrading to a supported release is essential. Apply the fix for CVE-2026-127506 too A separate critical flaw in Oracle Text (CVE-2026-127506, CVSS 9.9) is addressed in the same patch update. It requires authentication and is not resolved by patching
```

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution
  - Published: 2026-12-16T17:35:04+00:00
  - Link: https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
  - Summary: A critical vulnerability in Oracle Database’s XML DB component, CVE-2026-127507 (CVSS 9.8), lets attackers execute operating system commands as the oracle service account by sending malformed HTTP authorization headers. No authentication is required. Because exploitation can lead to full database compromise, data exfiltration, and lateral movement, immediate patching is required. CVE-2026-127507 at a glance How […]

### Cluster 30f04b27c2 — score 28

- Title: From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework
- Source: Google Cloud Threat Intelligence (threat_research_primary)
- Published: 2026-12-10T10:00:00+00:00
- Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: UNC6851

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, web_shell_backdoor, zero_day
- actor_attribution: UNC6851
- affected_industries: aviation_defense, telecommunications
- affected_products: Citrix, Microsoft SharePoint
- cve_ids: CVE-2026-56164
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, apt_espionage, web_shell_backdoor
- actor_attribution: UNC6851
- affected_industries: telecommunications, aviation_defense
- affected_products: Microsoft SharePoint, Citrix
- cve_ids: CVE-2026-56164
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Written by: Chris Eastwood, Jayson Frost, John Palmisano, Mike Hunhoff, Mike Stokkel, Nicole JeNaye, Paul Tarter, Tufail Ahmed Introduction Between July 2025 and July 2026, Google Threat Intelligence Group (GTIG) and Mandiant Consulting investigated multiple months-long intrusions conducted by a suspected People’s Republic of China (PRC)-nexus cyber espionage cluster PLUME CASTLE (formerly tracked as UNC6851). These operations showcase some of the most technically disciplined, low-footprint espionage tradecraft GTIG has observed from a PRC-nexus actor. In addition to exploiting a zero-day vulnerability, PLUME CASTLE’s campaigns are highly persistent; standard patching or rebooting alone will not evict the threat actor once access is established. Identified intrusions targeted telecommunications, aerospace, and other organizations in North America and Europe. The stealthy tradecraft, long-term access, and theft of data including intellectual property from select targets suggest that the
```

#### Full body

```
Threat Intelligence From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework December 10, 2026 Google Threat Intelligence Group Mandiant Google Threat Intelligence Visibility and context on the threats that matter most. Contact Us & Get a Demo Written by: Chris Eastwood, Jayson Frost, John Palmisano, Mike Hunhoff, Mike Stokkel, Nicole JeNaye, Paul Tarter, Tufail Ahmed Introduction Between July 2025 and July 2026, Google Threat Intelligence Group (GTIG) and Mandiant Consulting investigated multiple months-long intrusions conducted by a suspected People’s Republic of China (PRC)-nexus cyber espionage cluster PLUME CASTLE (formerly tracked as UNC6851). These operations showcase some of the most technically disciplined, low-footprint espionage tradecraft GTIG has observed from a PRC-nexus actor. In addition to exploiting a zero-day vulnerability, PLUME CASTLE’s campaigns are highly persistent; standard patching or rebooting alone will not evict the threat actor once access is established. Identified intrusions targeted telecommunications, aerospace, and other organizations in North America and Europe. The stealthy tradecraft, long-term access, and theft of data including intellectual property from select targets suggest that the threat group’s primary motivation is intelligence gathering, rather than financially motivated cyber crime. Rather than relying on off-the-shelf post-exploitation frameworks or disk-resident backdoors, PLUME CASTLE engineered a custom, cross-platform malware ecosystem designed to operate at the FreeBSD bootloader level on Citrix NetScaler perimeter appliances, which means it will evade conventional endpoint detection and response (EDR) controls while surviving system reboots, configuration resets, application patching, and appliance firmware upgrades. On Windows servers, the threat actor operated primarily in volatile process memory, which allowed them to largely evade EDR detection. Mandiant also identified PLUME CASTLE exploiting Microsoft SharePoint authentication bypass vulnerability CVE-2026-56164 as a zero-day in May 2026 (prior to Microsoft's July 2026 security update) to re-establish fileless access to previously compromised and recently patched SharePoint servers. Mandiant submitted details regarding the zero-day flaw to Microsoft, prompting the issuance of an official security bulletin . This blog post demonstrates the technical sophistication and espionage tradecraft of PLUME CASTLE operations through the intrusion lifecycle across SharePoint and NetScaler environments and examines the technical capabilities of dozens of distinct malware families. We also provide actionable remediation and hunting guidance for defenders. PLUME CASTLE GTIG assesses with high confidence that the activity described in this report was conducted by PLUME CASTLE, a suspected PRC-nexus cyber espionage cluster distinguished by disciplined operational security, extended dwell times, and custom cross-platform tooling designed to evade EDR controls. Across observed intrusions, PLUME CASTLE paired zero-day and n-day perimeter exploitation with the firmware-upgrade-resistant FLASHHILL bootkit. We also observed the threat actor pause operations when potential detection was suspected, before returning to sustain covert collection of sensitive intellectual property and enterprise data. GTIG links these intrusions based on shared deployment of the custom COLDSTART malware framework across Internet Information Services (IIS) and Windows Remote Management (WinRM) hosts, consistent ASP.NET cryptographic key-harvesting and webshell tradecraft (PEATWIRE, FLOATWIRE, and PHASEWIRE), and identical fileless PowerShell deserialization and telemetry-evading stagers. PLUME CASTLE activity overlaps with activity Microsoft tracks as Storm-2562. Threat Detail PLUME CASTLE demonstrated two primary edge-to-core intrusion patterns across Mandiant incident response engagements:
```

#### Corroborating sources (2)

- **Google Cloud Threat Intelligence** (threat_research_primary)
  - Title: From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework
  - Published: 2026-12-10T10:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - Summary: Written by: Chris Eastwood, Jayson Frost, John Palmisano, Mike Hunhoff, Mike Stokkel, Nicole JeNaye, Paul Tarter, Tufail Ahmed Introduction Between July 2025 and July 2026, Google Threat Intelligence Group (GTIG) and Mandiant Consulting investigated multiple months-long intrusions conducted by a suspected People’s Republic of China (PRC)-nexus cyber espionage cluster PLUME CASTLE (formerly tracked as UNC6851). These operations showcase some of the most technically disciplined, low-footprint espionage tradecraft GTIG has observed from a PRC-nexus actor. In addition to exploiting a zero-day vulnerability, PLUME CASTLE’s campaigns are highly persistent; standard patching or rebooting alone will not evict the threat actor once access is established. Identified intrusions targeted telecommunications, aerospace, and other organizations in North America and Europe. The stealthy tradecraft, long-term access, and theft of data including intellectual property from select targets suggest that the
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: SharePoint 0-Day Exploited 2 Months Pre-Patch, NetScaler Hit With Firmware-Resistant Bootkit
  - Published: 2026-12-11T09:19:37+00:00
  - Link: https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html
  - Summary: A security flaw impacting Microsoft SharePoint Server was exploited as a zero-day by a suspected China-nexus cyber espionage cluster dubbed Plume Castle (formerly UNC6851) two months before it was patched by Microsoft. That's according to new findings from Google Threat Intelligence Group (GTIG) and Mandiant, which attributed the group to multiple months-long intrusions targeting

### Cluster c459dfc4fb — score 28

- Title: Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-10T18:44:25+00:00
- Link: https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
- Fetch status: ok
- Member count: 6
- Corroborating source count: 5
- Strong signals: CVE-2026-147577, Fortinet

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, web_shell_backdoor
- affected_industries: government
- affected_products: Fortinet, GitHub, Palo Alto Networks
- cve_ids: CVE-2026-142383, CVE-2026-147577, CVE-2026-149137
- urgency_signals: actively_exploited, emergency_patch, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, web_shell_backdoor, active_exploitation
- affected_industries: government
- affected_products: Fortinet, Palo Alto Networks, GitHub
- cve_ids: CVE-2026-147577, CVE-2026-149137, CVE-2026-142383
- urgency_signals: actively_exploited, preauth_unauth, emergency_patch
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A critical vulnerability impacting Fortinet FortiManager and FortiAnalyzer has come under active exploitation in the wild, the company has disclosed. Tracked as CVE-2026-147577 (CVSS score: 9.6), the flaw refers to a case of authentication bypass in the administrative interface. "An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated
```

#### Full body

```
Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation  Ravie Lakshmanan  Dec 10, 2026 Network Security / Vulnerability A critical vulnerability impacting Fortinet FortiManager and FortiAnalyzer has come under active exploitation in the wild, the company has disclosed. Tracked as CVE-2026-147577 (CVSS score: 9.6), the flaw refers to a case of authentication bypass in the administrative interface. "An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests," Fortinet said . Fortinet said the vulnerability has been exploited in the wild, with the attacks originating from the following IP addresses - 166.88.100[.]226 13.193.195[.]208 96.126.191[.]254 107.149.105[.]246 An indicator of compromise associated with the activity is the presence of a file named "/tmp/a_auth_keys.bak," which Fortinet said can be checked by running the command: "diagnose system filesystem list tmp" The shortcoming affects the following versions - FortiAnalyzer 8.0.1 through 8.0.2 (Upgrade to 8.0.3 or above) FortiAnalyzer 7.6.8 (Upgrade to 7.6.9 or above) FortiAnalyzer Cloud 8.0.1 through 8.0.2 (Upgrade to 8.0.3 or above) FortiAnalyzer Cloud 7.6.8 (Upgrade to 7.6.9 or above) FortiManager 8.0.1 through 8.0.2 (Upgrade to 8.0.3 or above) FortiManager 7.6.8 (Upgrade to 7.6.9 or above) FortiManager Cloud 8.0.1 through 8.0.2 (Upgrade to 8.0.3 or above) FortiManager Cloud 7.6.8 (Upgrade to 7.6.9 or above) As workarounds, Fortinet is recommending one of the following actions - For FortiManager, add local-in policies to allowlist the IP addresses of administrators that are allowed to connect Set trusted hosts setting for ALL administrators to restrict access to a set of IP addresses Disable HTTP or HTTPS interface The development has prompted the U.S. Cybersecurity and Infrastructure Security Agency (CISA) to add the flaw to its Known Exploited Vulnerabilities ( KEV ) catalog, mandating that federal agencies apply the patches by December 13, 2026. Besides CVE-2026-147577, Fortinet has also shipped updates for another critical vulnerability in FortiManager, FortiAnalyzer, FortiManager Cloud, and FortiAnalyzer Cloud ( CVE-2026-149137 , CVSS score: 9.8) that could allow an unauthenticated attacker to execute arbitrary code or commands via specially crafted packets. Another vulnerability of note is CVE-2026-142383 (CVSS score: 9.8), a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Authentication bypass , Cloud security , Fortinet , network security , remote code execution , Vulnerability ⚡ Top Stories This Week Microsoft Details ShadowWraith Windows Backdoor That Compiles and Runs C# in Memory Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories GitLab Quietly Shipped Hidden Instructions for AI Agents, Pointing Them to a File It Controls Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass Microsoft Issues Emergency Patch for Another Actively Exploited IIS RCE Vulnerability Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation Palo Alto Networks Warns of Exploited PAN-OS SAML Flaw That Can Disrupt Firewalls ThreatsDay: NVIDIA Zero-Click RCE, Linux Backdoor Returns, Antivirus-Killing Driver + 18 More Stories Two New Linux TCP/IP Bugs Give a Low-Privilege Account Root Without a User Namespace Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts Apache Patches Critical H
```

#### Corroborating sources (5)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation
  - Published: 2026-12-10T18:44:25+00:00
  - Link: https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - Summary: A critical vulnerability impacting Fortinet FortiManager and FortiAnalyzer has come under active exploitation in the wild, the company has disclosed. Tracked as CVE-2026-147577 (CVSS score: 9.6), the flaw refers to a case of authentication bypass in the administrative interface. "An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Attackers use FortiWeb flaw to steal configs, break into internal apps (CVE-2026-142383)
  - Published: 2026-12-16T16:36:21+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/16/attackers-use-fortiweb-flaw-cve-2026-142383/
  - Summary: Attackers are accessing Fortinet FortiWeb instances via a recently patched authentication bypass vulnerability (CVE-2026-142383) and are trying to reach and take over internal servers, cybersecurity startup Lava Security warned today. The company detected the attacks on a FortiWeb honeypot they put online on December 15, and documented what they’ve seen from this vantage point. A bypass of a previous fix FortiWeb is Fortinet’s web application firewall (WAF), used for shielding internet-facing web apps and APIs … More → The post Attackers use FortiWeb flaw to steal configs, break into internal apps (CVE-2026-142383) appeared first on Help Net Security .
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Fortinet security advisory (AV26-1256) – Update 2
  - Published: 2026-12-16T18:28:33+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Hackers exploit critical FortiWeb flaw to create rogue admin accounts
  - Published: 2026-12-16T20:42:34+00:00
  - Link: https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/
  - Summary: Hackers are exploiting a critical Fortinet FortiWeb authentication bypass vulnerability to create backdoor administrator accounts, steal device configurations, and gain access to internal applications. [...]
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - Title: How AI-driven Threat Detection is Reshaping Threat Intelligence
  - Published: 2026-12-14T20:31:25+00:00
  - Link: https://www.team-cymru.com/post/ai-driven-threat-detection-is-reshaping-cybersecurity
  - Summary: Fortinet's Aamir Lakhani on how AI is upskilling attackers, where security teams should focus, and what it means for the future of threat intelligence.

### Cluster 700f8d912f — score 27

- Title: Machine Speed: AI-Assisted Attacks in the Wild
- Source: Symantec Threat Intelligence (Broadcom) (threat_research_primary)
- Published: 2026-12-15T11:00:00+00:00
- Link: https://www.security.com/threat-intelligence/ai-assisted-attacks-machine-speed
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, apt_espionage, ransomware_extortion, web_shell_backdoor
- affected_industries: financial_services
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, apt_espionage, web_shell_backdoor, active_exploitation
- affected_industries: financial_services
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
New Threat Hunter whitepaper provides insights into a new wave of intrusions in which attackers used AI to work faster and smarter. While the tools and techniques are familiar, the speed is not.
```

#### Full body

```
Attackers have experimented with AI for several years, but during 2026 the evidence shows that its use quickly moved from the theoretical to the routine. In recent months, Symantec's Threat Hunter Team has encountered an accelerating number of intrusions in which the commands, scripts or tools show signs of AI assistance. The attacks spanned ransomware, payment card theft, espionage and attacks on financial infrastructure, and the perpetrators included state-sponsored groups, ransomware operators and other financially motivated groups. In most cases the techniques were already familiar. Web shells, privilege escalation tools, registry hive dumps and tunneling tools have been in use for years. What changed was how quickly and accurately attackers applied them, because a model can tailor each of those tools to a specific victim in minutes. An AI honeypot that Symantec runs to attract attacks on AI infrastructure recorded more than 127,000 external events from over 32,000 IP addresses in 134 countries between May and September 2026, which shows how many threat actors are looking for AI resources to use or abuse. Attackers are faster, more sophisticated and more numerous In the fastest cases, commands arrived too quickly for a person to read the output. In one intrusion at an organization in Taiwan, an operator working through a web shell ran about 480 commands in around nine minutes, with a median gap of one second between them. We found evidence that the operator used CyberStrikeAI, an open-source AI framework. At an IT services company in a south Asian country, attackers ran 19 reconnaissance commands in about 20 seconds. AI also let attackers do more than they could have done on their own. At a U.S. retailer, the effect showed within a single day. On the first day the operators typed commands by hand and ran into obstacles. The next day they began sending long, error-free scripts, and within about 10 minutes of discovering what monitoring software the web server ran, they had found an unfamiliar message broker, taken its shared secret and used it to run commands on another host. It is unlikely that the operators would have found that path without AI assistance, which makes the case an example of sophistication as much as speed. We described this case in How AI Revived a Stalled Attack on a U.S. Retailer . What the investigations showed Ransomware preceded by AI-assisted scripting In September 2026, attackers compromised a U.S. web services provider through password-protected web shells on an IIS server and, 10 days later, deployed the WallStreet ransomware. For the first hour the activity looked hands-on. It then changed, and over about seven and a half hours the attackers submitted more than 100 distinct scripts of 500 characters or more, many organized into banner-labeled sections and reporting results as short status strings such as EGRESS-OK and DL_FAIL. We found no typos across hundreds of commands and assess with high confidence that the scripts were written with AI assistance. The ransomware stage itself took only a handful of commands. A stock exchange in an African country A toolkit of 41 PowerShell modules ran in just over three minutes under a web shell on a stock exchange's server. The modules searched for stored passwords and secrets, mapped infrastructure and tested credentials and API keys against the exchange's own investment API and the gateway of a securities depository, then sent their output out over DNS. The same exfiltration loop was copied byte for byte into all 41 modules instead of being written once as a function, which suggests that an LLM wrote them. Who was behind the AI-assisted activity is not known. We covered the attack in Major African Stock Exchange Targeted in AI-Assisted Attack . Payment card theft at a second U.S. retailer Symantec investigated two similar attacks on U.S. retailers in the second half of 2026. In the second, the attackers worked by hand initially until the pattern of activi
```

#### Corroborating sources (1)

- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - Title: Machine Speed: AI-Assisted Attacks in the Wild
  - Published: 2026-12-15T11:00:00+00:00
  - Link: https://www.security.com/threat-intelligence/ai-assisted-attacks-machine-speed
  - Summary: New Threat Hunter whitepaper provides insights into a new wave of intrusions in which attackers used AI to work faster and smarter. While the tools and techniques are familiar, the speed is not.

### Cluster f786f1dadd — score 27

- Title: Unpatched critical vulnerabilities in orjson
- Source: Trail of Bits (offensive_vulnerability_research)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: OpenAI/ChatGPT

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_products: OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: incident_report, news_report, vendor_announcement
- confidence_tier: tier_1_offensive_research, tier_1_primary_research, tier_3_analysis

#### Primary article taxonomy
- affected_products: OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Unpatched vulnerabilities in orjson , a Python library for working with JSON, can allow arbitrary code execution when serializing untrusted data and allow attackers to alter what an application reads when parsing untrusted JSON. Trail of Bits and OpenAI independently found vulnerabilities in the library, and both teams demonstrated code execution in their tests. We consider these vulnerabilities to be a severe risk, as about 3,000 packages depend on orjson directly and 17,000 depend on it indirectly; the library is downloaded around eight million times per day. There is no patched upstream release of orjson . Despite repeated outreach attempts, the maintainer did not acknowledge or fix these vulnerabilities. Starting on August 6, 2026 , Trail of Bits reached out to the maintainer twice, and OpenAI and CERT also tried to make contact. Seth Larson from the Python Software Foundation received only a single reply from the maintainer, and followed up several times. Meanwhile, the maintainer
```

#### Full body

```
Page content Unpatched vulnerabilities in orjson , a Python library for working with JSON, can allow arbitrary code execution when serializing untrusted data and allow attackers to alter what an application reads when parsing untrusted JSON. Trail of Bits and OpenAI independently found vulnerabilities in the library, and both teams demonstrated code execution in their tests. We consider these vulnerabilities to be a severe risk, as about 3,000 packages depend on orjson directly and 17,000 depend on it indirectly; the library is downloaded around eight million times per day. There is no patched upstream release of orjson . Despite repeated outreach attempts, the maintainer did not acknowledge or fix these vulnerabilities. Starting on August 6, 2026 , Trail of Bits reached out to the maintainer twice, and OpenAI and CERT also tried to make contact. Seth Larson from the Python Software Foundation received only a single reply from the maintainer, and followed up several times. Meanwhile, the maintainer shipped two new orjson releases without fixing the reported issues. If you use orjson , migrate to the Python standard library’s json module or to jiter if they meet your performance and API needs. If you can’t switch right away, use meteorjson , our temporary fork, while you plan a longer-term migration. Affected versions include the latest orjson 3.13.0 version, the entire 3.12.x and 3.11.x series, and releases going back at least to orjson 3.10.6 (released in July 2024). Older versions may also be affected, so do not downgrade as a workaround. What we demonstrated The vulnerabilities we found are exploitable under real-world conditions. The video below shows one of these exploits in a demo app: Video: An orjson exploit in a demo app Meanwhile, a cache-poisoning deserialization vulnerability offers a pathway to privilege escalation. OpenAI researchers discovered that a weak hash function in an orjson key-value caching optimization can be misused to forge or rewrite JSON payloads, both within a single deserialization operation and in a persistent fashion between multiple separate deserializations. Consider this example of orjson being used to process JWT payloads. The attacker is able to exploit the deserialization vulnerability to effectively forge a valid admin JWT token: import json , jwt , secrets # jwt from PyJWT import orjson jwt_key = secrets . token_bytes ( 32 ) # say the attacker can control a key name in the JWT payload, # either partially (e.g. a suffix) or fully attacker_chosen = "tkim2bobgfja6gmln7n" claims = { "admin" : False , f "group: { attacker_chosen } " : True } # the attacker obtains a valid JWT for that payload token = jwt . encode ( claims , jwt_key , algorithm = "HS256" ) # the JWT is valid; deserializing with `json` produces the expected result. # but orjson's deserialization erroneously gives the user admin permissions! payload = jwt . api_jws . decode ( token , jwt_key , algorithms = [ "HS256" ]) print ( json . loads ( payload )) # {'admin': False, 'group:tkim2bobgfja6gmln7n': True} print ( orjson . loads ( payload )) # {'admin': True} The orjson deserialization cache persists data across deserialization operations. Attackers can abuse the vulnerability we identified to induce collisions, evictions, and overwrites of cached key-values at will. This results in an extraordinary ability to manipulate the data deserialized from both attackers’ own requests, as well as requests from innocent users: import orjson # an earlier request puts "admin" in the worker's key cache orjson . loads ( b '{"admin":false}' ) # a later request sends an unrelated key # which is deserialized as "admin"! print ( orjson . loads ( b '{"group:tkim2bobgfja6gmln7n":true}' )) # {'admin': True} Our teams discovered these vulnerabilities using GPT-5.6, GPT-6, and GPT-6 Cyber. What meteorjson changes While we recommend migrating to the Python standard library’s json module or to jiter , these options also come with performance and API con
```

#### Corroborating sources (3)

- **Trail of Bits** (offensive_vulnerability_research)
  - Title: Unpatched critical vulnerabilities in orjson
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/
  - Summary: Unpatched vulnerabilities in orjson , a Python library for working with JSON, can allow arbitrary code execution when serializing untrusted data and allow attackers to alter what an application reads when parsing untrusted JSON. Trail of Bits and OpenAI independently found vulnerabilities in the library, and both teams demonstrated code execution in their tests. We consider these vulnerabilities to be a severe risk, as about 3,000 packages depend on orjson directly and 17,000 depend on it indirectly; the library is downloaded around eight million times per day. There is no patched upstream release of orjson . Despite repeated outreach attempts, the maintainer did not acknowledge or fix these vulnerabilities. Starting on August 6, 2026 , Trail of Bits reached out to the maintainer twice, and OpenAI and CERT also tried to make contact. Seth Larson from the Python Software Foundation received only a single reply from the maintainer, and followed up several times. Meanwhile, the maintainer
- **Troy Hunt** (practitioner_analysis)
  - Title: Introducing Pwned Rewind: Your Data Breach History in Review
  - Published: 2026-12-15T16:05:21+00:00
  - Link: https://www.troyhunt.com/introducing-pwned-rewind-your-data-breach-history-in-review/
  - Summary: I found my Spotify "Wrapped" review of 2026 kinda interesting. The Duolingo equivalent was also pretty neat. But given the current unprecedented climate of data breaches, where's my Have I Been Pwned version? Pondering this right as ChatGPT Astra 6.3 dropped and people started building
- **Cofense Blog** (threat_research_primary)
  - Title: Fake AI Launches, Real Threats: Inside an NVIDIA and OpenAI Phishing Campaign
  - Published: 2026-12-15T06:00:00+00:00
  - Link: https://cofense.com/blog/fake-ai-launches,-real-threats-inside-an-nvidia-and-openai-phishing-campaign
  - Summary: The Cofense Phishing Defense Center uncovered a phishing campaign impersonating NVIDIA and OpenAI, exploiting enthusiasm surrounding AI advancements through fake webinar invitations and promises of exclusive early access. Threat actors use convincing calendar invitations, branded landing pages, and fraudulent Microsoft and Google login prompts to establish credibility and steal corporate credentials. The campaign demonstrates how attackers leverage professional curiosity and fear of missing out, rather than traditional fear-based tactics, to manipulate recipients.

### Cluster 34693a35c3 — score 24

- Title: Unpatched iPhone flaw “Hotd0g” lets apps spy on other apps
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-16T15:20:08+00:00
- Link: https://www.malwarebytes.com/blog/bugs/2026/12/unpatched-iphone-flaw-hotd0g-lets-apps-spy-on-other-apps
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, zero_day
- urgency_signals: no_patch_yet, zero_day
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng, zero_day
- urgency_signals: zero_day, no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data. Apple has not yet confirmed a fix.
```

#### Full body

```
Bugs , Mobile Unpatched iPhone flaw “Hotd0g” lets apps spy on other apps by Pieter Arntz | December 16, 2026 In this article A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data The flaws affect multiple versions of iOS, and Apple has not confirmed a fix Be particularly careful about which apps you install while we wait for a security update A security researcher has revealed how a malicious app installed on your iPhone or iPad could read and change data held by other apps. Apple has not confirmed a fix, and the code demonstrating how to exploit the flaws is now publicly available. iOS keeps apps apart by using sandboxing. This means that each app lives in its own restricted space and needs permission to access anything outside it. Researcher Simon Munch says he found a way to bypass these restrictions using a chain of zero-day vulnerabilities, dubbed Hotd0g . The Hotd0g bug chain has two parts: A missing permission check. A background process that coordinates Shortcuts exposes a service with about 70 methods, one of which resolves file “bookmarks” supplied by whichever app sends the request. A near-identical method checks whether the app is allowed to do this. The vulnerable one doesn’t, so any app can ask. A path traversal vulnerability in the photo file provider. Munch uses this vulnerability to reach the containers of other apps, and a related trick reaches the user’s Library folder. The missing check lets an app reach the provider, and the path traversal vulnerability lets it access files outside its own restricted space. To exploit these flaws, an attacker would need to get a malicious app onto your device, for example by tricking you into installing one. Developer Christoph Kolbicz independently demonstrated the flaw in a file manager app called WQ Files. He tested iPadOS 15.8.8, iOS 16, 17, and 18, and iPadOS 27.0.1. He has not tested iOS 27.3, but Munch posted on X that it appears to remain unfixed in the stable release of iOS 27.3 . Munch says he reported the vulnerability to Apple on July 24 and went public 140 days later without a confirmed fix. He said he didn’t want to “drop this as a 0 day,” but the report to Apple showed little progress, and two other people had obtained the exploit despite him not sharing it with anyone. He was concerned about losing both credit for his discovery and a potential bug bounty payment if someone else published the vulnerabilities first. How to stay safe There are no confirmed reports of attackers exploiting Hotd0g. But the code demonstrating how to exploit the flaws is publicly available, meaning others could copy and adapt it for malicious purposes. Until Apple releases a fix, the best thing you can do is reduce the chances of a malicious app ending up on your device: Install apps only from the official App Store and avoid apps from developers you don’t know. Keep your device updated. Check Settings > General > Software Update regularly and install updates as soon as Apple releases them. Don’t download “Hotd0g checker” or similar tools. Attackers commonly exploit this kind of news with fake detectors. Review your installed apps. Delete any suspicious apps and those you no longer use. Be wary of unsolicited download links. Avoid installing apps recommended in unexpected texts, emails, or social media messages. Scammers know more about you than you think. Malwarebytes Mobile Security protects you from phishing, scam texts, malicious sites, and more. With real-time AI-powered Scam Guard built right in. Try it now SHARE THIS ARTICLE About the author Pieter Arntz Malware Intelligence Researcher Was a Microsoft MVP in consumer security for 12 years running. Can speak four languages. Smells of rich mahogany and leather-bound books. LATEST ARTICLES Bugs Chrome update fixes 236 security flaws, 22 of them critical December 16, 2026 Chrome’s December 15 update fixes 236 security flaws, some of which could let attackers run malicious code on
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Unpatched iPhone flaw “Hotd0g” lets apps spy on other apps
  - Published: 2026-12-16T15:20:08+00:00
  - Link: https://www.malwarebytes.com/blog/bugs/2026/12/unpatched-iphone-flaw-hotd0g-lets-apps-spy-on-other-apps
  - Summary: A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data. Apple has not yet confirmed a fix.

### Cluster 5bc91ef5d5 — score 24

- Title: Schneider Electric Modicon, PacDrive, EcoStruxure Microgrid, Battery Energy Storage System
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-04
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-127148

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-127148
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-127148
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Schneider Electric is aware of a critical vulnerability CVE-2026-127148, part of the PLC2Shell research project, affecting the CODESYS Control runtime and affecting multiple Schneider Electric products. Failure to apply mitigations provided below may risk unauthenticated remote code execution which could result in disruption of normal system operations and compromise of the affected systems. Schneider Electric has identified potentially affected products and is providing remediation and mitigation guidance to help customers reduce their exposure. The following versions of Schneider Electric Modicon, PacDrive, EcoStruxure Microgrid, Battery Energy Storage System are affected: Modicon M241 vers:all/* (CVE-2026-127148) Modicon M251 vers:all/* (CVE-2026-127148) Modicon M262 vers:all/* (CVE-2026-127148) Modicon M660 vers:all/* (CVE-2026-127148) PacDrive 3 LMC Eco/Pro/Pro2 vers:all/* (CVE-2026-127148) EcoStruxure Microgrid Operations - Medium (EMO-M) System vers:all/* (CVE-
```

#### Full body

```
ICS Advisory Schneider Electric Modicon, PacDrive, EcoStruxure Microgrid, Battery Energy Storage System Release Date December 15, 2026 Alert Code ICSA-26-349-04 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Schneider Electric is aware of a critical vulnerability CVE-2026-127148, part of the PLC2Shell research project, affecting the CODESYS Control runtime and affecting multiple Schneider Electric products. Failure to apply mitigations provided below may risk unauthenticated remote code execution which could result in disruption of normal system operations and compromise of the affected systems. Schneider Electric has identified potentially affected products and is providing remediation and mitigation guidance to help customers reduce their exposure. The following versions of Schneider Electric Modicon, PacDrive, EcoStruxure Microgrid, Battery Energy Storage System are affected: Modicon M241 vers:all/* (CVE-2026-127148) Modicon M251 vers:all/* (CVE-2026-127148) Modicon M262 vers:all/* (CVE-2026-127148) Modicon M660 vers:all/* (CVE-2026-127148) PacDrive 3 LMC Eco/Pro/Pro2 vers:all/* (CVE-2026-127148) EcoStruxure Microgrid Operations - Medium (EMO-M) System vers:all/* (CVE-2026-127148) Battery Energy Storage System (BESS) vers:all/* (CVE-2026-127148) Modicon M258/LMC058 vers:all/* (CVE-2026-127148) Modicon LMC078 vers:all/* (CVE-2026-127148) Easy Modicon M310 vers:all/* (CVE-2026-127148) CVSS Vendor Equipment v3 9.8 Schneider Electric Modicon M241 1 Vulnerability Out-of-bounds Write Background Critical Infrastructure Sectors: Energy, Critical Manufacturing, Commercial Facilities Countries/Areas Deployed: Worldwide Company Headquarters Location: France Vulnerabilities CVE-2026-127148 The CmpChannelMgr and CmpChannelMgrEmbedded components of the CODESYS Control runtime system perform improper length checking when handling online service packets, resulting in an out-of-bounds write. By sending a specially crafted packet, an unauthenticated remote attacker can exploit this flaw to execute arbitrary code on the affected product. Additional information: https://www.cve.org/CVERecord?id=CVE-2026-127148 https://api-www.codesys.com/fileadmin/user_upload/CODESYS_Group/Ecosystem/Up-to-Date/Security/Security-Advisories/Advisory2026-17_RTS-300.pdf Read More 10 Affected Products Modicon M241 All Versions Product Status: known_affected Remediations Mitigation Remediation for this vulnerability is planned for future versions of Modicon M241. This document will be updated when remediation becomes available. In the meantime, ensure the following mitigations are implemented to reduce the risk of exploitation: Restrict access to programming ports, typically 1740/UDP, 1741/UDP, 1742/UDP, 1743/UDP, 11740/TCP and 484/TCP. Use controllers and devices only in a protected environment to minimize network exposure and ensure that they are not accessible from outside. Use firewalls to protect and separate the control system network from other networks. Apply product specific hardening guidelines from EcoStruxure Machine Expert Cybersecurity Guide: https://download.se.com/files?p_Doc_Ref=EIO0000004242&p_enDocType=User+guide Modicon M251 All Versions Product Status: known_affected Remediations Mitigation Remediation for this vulnerability is planned for future versions of Modicon M251. This document will be updated when remediation becomes available. In the meantime, ensure the following mitigations are implemented to reduce the risk of exploitation: Restrict access to programming ports, typically 1740/UDP, 1741/UDP, 1742/UDP, 1743/UDP, 11740/TCP and 484/TCP. Use controllers and devices only in a protected environment to minimize network exposure and ensure that they are not accessible from outside. Use firewalls to protect and separate the control system network from other networks. Apply product specific hardening guidelines from EcoStruxure Machine Expert Cybersecurity Guide: https://download.se.com
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Schneider Electric Modicon, PacDrive, EcoStruxure Microgrid, Battery Energy Storage System
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-04
  - Summary: View CSAF Summary Schneider Electric is aware of a critical vulnerability CVE-2026-127148, part of the PLC2Shell research project, affecting the CODESYS Control runtime and affecting multiple Schneider Electric products. Failure to apply mitigations provided below may risk unauthenticated remote code execution which could result in disruption of normal system operations and compromise of the affected systems. Schneider Electric has identified potentially affected products and is providing remediation and mitigation guidance to help customers reduce their exposure. The following versions of Schneider Electric Modicon, PacDrive, EcoStruxure Microgrid, Battery Energy Storage System are affected: Modicon M241 vers:all/* (CVE-2026-127148) Modicon M251 vers:all/* (CVE-2026-127148) Modicon M262 vers:all/* (CVE-2026-127148) Modicon M660 vers:all/* (CVE-2026-127148) PacDrive 3 LMC Eco/Pro/Pro2 vers:all/* (CVE-2026-127148) EcoStruxure Microgrid Operations - Medium (EMO-M) System vers:all/* (CVE-

### Cluster d1b54deba8 — score 24

- Title: Siemens SENTRON 7KT PAC1261 Data Manager
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-11
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-98432, Linux kernel

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- affected_products: Docker, Linux kernel
- cve_ids: CVE-2026-145930, CVE-2026-98432
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- affected_products: Linux kernel
- cve_ids: CVE-2026-98432
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary SENTRON 7KT PAC1261 Data Manager is affected by CVE-2026-98432. The vulnerability is a use-after-free in the Linux kernel’s IPv4 TCP connection handling that could allow an unauthenticated remote attacker to cause memory corruption, a denial of service, or potentially execute arbitrary code. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SENTRON 7KT PAC1261 Data Manager are affected: SENTRON 7KT PAC1261 Data Manager vers:all/* (CVE-2026-98432) CVSS Vendor Equipment v3 9.8 Siemens SENTRON 7KT PAC1261 Data Manager 1 Vulnerability Use After Free Background Critical Infrastructure Sectors: Energy, Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-98432 In the Linux kernel, the following vulnerability has been resolved: ipv4: free inet_opt and ireq_opt after an RCU grace period tcp_v4_syn_recv_sock() transf
```

#### Full body

```
ICS Advisory Siemens SENTRON 7KT PAC1261 Data Manager Release Date December 15, 2026 Alert Code ICSA-26-349-11 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary SENTRON 7KT PAC1261 Data Manager is affected by CVE-2026-98432. The vulnerability is a use-after-free in the Linux kernel’s IPv4 TCP connection handling that could allow an unauthenticated remote attacker to cause memory corruption, a denial of service, or potentially execute arbitrary code. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SENTRON 7KT PAC1261 Data Manager are affected: SENTRON 7KT PAC1261 Data Manager vers:all/* (CVE-2026-98432) CVSS Vendor Equipment v3 9.8 Siemens SENTRON 7KT PAC1261 Data Manager 1 Vulnerability Use After Free Background Critical Infrastructure Sectors: Energy, Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-98432 In the Linux kernel, the following vulnerability has been resolved: ipv4: free inet_opt and ireq_opt after an RCU grace period tcp_v4_syn_recv_sock() transfers ownership of ireq->ireq_opt to the child socket (newinet->inet_opt) without copying it. Another cpu can concurrently process a retransmitted SYN for the same request socket, and send a SYNACK from tcp_check_req(). tcp_v4_send_synack() and inet_csk_route_req() read ireq->ireq_opt under rcu_read_lock() only, and ip_build_and_send_pkt() and ip_options_build() then read opt->optlen twice. Note that the SYNACK timer itself is not an issue: it holds a reference on its request socket, and inet_csk_reqsk_queue_drop() calls timer_delete_sync() before the child can be freed. Since commit 079096f103fa ("tcp/dccp: install syn_recv requests into ehash table"), request sockets are processed without holding the listener lock, so nothing prevents the child socket from being freed while the SYNACK is still being built. TCP child sockets do not have SOCK_RCU_FREE, and inet_sock_destruct() frees inet_opt with a plain kfree(), leading to a use-after-free in ip_options_build(). A similar issue exists with request socket migration (net.ipv4.tcp_migrate_req=1, or a BPF_SK_REUSEPORT_SELECT_OR_MIGRATE program). reqsk_timer_handler() clones the request socket with inet_reqsk_clone(), so that the old request socket and its clone share the same ireq_opt, then reqsk_migrate_reset() clears the pointer in the old one. Another cpu holding a reference on the old request socket can still be using these options (sending a SYNACK, or creating a child in tcp_v4_syn_recv_sock()) when the clone is freed, and tcp_v4_reqsk_destructor() also uses a plain kfree(). Readers already use RCU, and other paths replacing inet_opt (do_ip_setsockopt(), cipso_v4_sock_setattr()...) already use kfree_rcu(). Use kfree_rcu() in inet_sock_destruct() and tcp_v4_reqsk_destructor() as well. IPv6 is not affected by the first issue, because tcp_v6_syn_recv_sock() duplicates the options. tcp_v6_reqsk_destructor() has the same migration issue with ipv6_opt, which is only set by CALIPSO. This will be addressed in a separate patch. Read More 1 Affected Product SENTRON 7KT PAC1261 Data Manager Product Status: known_affected Remediations Mitigation Operate the product only within a controlled network zone and restrict network connections to trusted services within that zone. None available Currently no fix is available Additional Metrics Relevant CWE: CWE-416 Use After Free CVSS Version Base Score Base Severity Vector String 3.1 9.8 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H View CVE Details Acknowledgments Siemens ProductCERT reported this vulnerability to CISA. General Recommendations As a general security measure, Siemens strongly recommends to protect network access to devices with appropriate mechanisms. In order to operate the devices in a protected IT environment, Siemens recommends to configure th
```

#### Corroborating sources (3)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SENTRON 7KT PAC1261 Data Manager
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-11
  - Summary: View CSAF Summary SENTRON 7KT PAC1261 Data Manager is affected by CVE-2026-98432. The vulnerability is a use-after-free in the Linux kernel’s IPv4 TCP connection handling that could allow an unauthenticated remote attacker to cause memory corruption, a denial of service, or potentially execute arbitrary code. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SENTRON 7KT PAC1261 Data Manager are affected: SENTRON 7KT PAC1261 Data Manager vers:all/* (CVE-2026-98432) CVSS Vendor Equipment v3 9.8 Siemens SENTRON 7KT PAC1261 Data Manager 1 Vulnerability Use After Free Background Critical Infrastructure Sectors: Energy, Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-98432 In the Linux kernel, the following vulnerability has been resolved: ipv4: free inet_opt and ireq_opt after an RCU grace period tcp_v4_syn_recv_sock() transf
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Linux Dirty Wrap Vulnerability (CVE-2026-145930) Allows Local Users to Gain Root Access
  - Published: 2026-12-17T05:27:11+00:00
  - Link: https://gbhackers.com/linux-dirty-wrap-vulnerability-cve-2026-145930/
  - Summary: A Linux kernel vulnerability known as “Dirty Wrap” allows unprivileged local users to gain root access by altering the in-memory contents of files to which they do not have write permissions. This flaw affects the software implementation of kernel TLS (kTLS) and was disclosed on December 16, 2026. Researcher Juan Agustin Niccolini reported successfully obtaining […] The post Linux Dirty Wrap Vulnerability (CVE-2026-145930) Allows Local Users to Gain Root Access appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New Linux 'Dirty Wrap' Exploit Lets Unprivileged Users Gain Root Across Major Distributions
  - Published: 2026-12-16T19:26:51+00:00
  - Link: https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html
  - Summary: A newly disclosed flaw in the Linux kernel, called Dirty Wrap, lets an unprivileged local user gain root on affected systems. A security researcher also reported using it to escape from Docker containers to the host under certain conditions. The flaw is tracked as CVE-2026-145930 and sits in kTLS, the part of the kernel that handles TLS encryption for programs. Its vulnerable code dates back to

### Cluster 1872886e9a — score 22

- Title: CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-14T04:45:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0343
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: CVE-2026-0343, Palo Alto Networks

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0342, CVE-2026-0343
- urgency_signals: actively_exploited
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0343
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0343 CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) Urgency MODERATE 0 4 7 9 10 Severity 6.1 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density DIFFUSE Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required HIGH Subsequent Confidentiality LOW Subsequent Integrity LOW Subsequent Availability LOW CVE JSON CSAF Published 2026-12-09 Updated 2026-12-14 Discovered externally Description A remote code execution (RCE) vulnerability in the Palo Alto Networks PAN-OS® software enables an authenticated administrator with network access to execute arbitrary code with root privileges. The security risk posed by this issue is minimized by restricting access to the management interface to only trusted internal IP addresses according to our recommended best practice deployment guidelines . This issue is applicable to PAN-OS software on PA-Series and VM-Series firewalls and on Panorama (virtual and M-Series). Cloud NGFW and Prisma® Access are not affected by this vulnerability. Product Status Versions Affected Unaffected Cloud NGFW None All PAN-OS 12.2 < 12.2.4-h5 >= 12.2.4-h5 PAN-OS 12.1 < 12.1.4-h16 < 12.1.7-h16 < 12.1.10-h7 < 12.1.11-h1 >= 12.1.4-h16 >= 12.1.7-h16 >= 12.1.10-h7 >= 12.1.11-h1 PAN-OS 11.2 < 11.2.4-h26 < 11.2.7-h26 < 11.2.10-h20 < 11.2.13-h7 < 11.2.16-h4 >= 11.2.4-h26 >= 11.2.7-h26 >= 11.2.10-h20 >= 11.2.13-h7 >= 11.2.16-h4 PAN-OS 11.1 < 11.1.4-h41 < 11.1.6-h43 < 11.1.7-h15 < 11.1.10-h39 < 11.1.13-h19 < 11.1.16-h8 >= 11.1.4-h41 >= 11.1.6-h43 >= 11.1.7-h15 >= 11.1.10-h39 >= 11.1.13-h19 >= 11.1.16-h8 PAN-OS 10.2 < 10.2.7-h42 < 10.2.10-h46 < 10.2.13-h30 < 10.2.16-h15 < 10.2.18-h16 >= 10.2.7-h42 >= 10.2.10-h46 >= 10.2.13-h30 >= 10.2.16-h15 >= 10.2.18-h16 Prisma Access None All Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: MODERATE The risk is highest when you allow access to the management interface from external IP addresses on the internet. Our recommendation is to remediate as soon as possible. MEDIUM - CVSS-BT: 6.1 / CVSS-B: 8.6 ( CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) You can reduce the risk of exploitation by restricting access to a jump box that is the only system allowed to access the management interface. MEDIUM - CVSS-BT: 5.7 / CVSS-B: 8.4 ( CVSS:4.0/AV:L/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-78: Improper Neutralization of Special Elements used in an OS Command CAPEC-242 Code Injection Solution Version Minor Version Suggested Solution Cloud NGFW No action needed. PAN-OS 12.2 12.2.0 through 12.2.4-h* Upgrade to 12.2.4-h5 or later. PAN-OS 12.1 12.1.11 through 12.1.11-h* Upgrade to 12.1.11-h1 or later. 12.1.8 through 12.1.10-h* Upgrade to 12.1.10-h7 or 12.1.11-h1 or later. 12.1.5 through 12.1.7-h* Upgrade to 12.1.7-h16 or 12.1.11-h1 or later. 12.1.2 through 12.1.4-h* Upgrade to 12.1.4-h16 or 12.1.11-h1 or later. PAN-OS 11.2 11.2.15 through 11.2.16-h* Upgrade to 11.2.16-h4 or later. 11.2.11 through 11.2.13-h* Upgrade to 11.2.13-h7 or 11.2.16-h4 or later. 11.2.8 through 11.2.10-h* Upgrade to 11.2.10-h20 or 11.2.16-h4 or later. 11.2.5 through 11.2.7-h* Upgrade to 11.2.7-h26 or 11.2.16-h4 or later. 11.2.0 through 11.2.4-h* Upgrade to 11.2.4-h26 or 11.2.16-h4 or later. PAN-OS 11.1 11.1.14 through 11.1.16-h* Upgrade to 11.1.16-h8 or later. 11.1.11 through 11.1.13-h* Upgrade to 11.1.13-h19 or 11.1.16-h8 or later. 11.1.8 through 11.1.10-h* Upgrade to 11.1.10-h39 or 11.1.16-h8 or later. 11.1.7 through 11.1.7-h* Upgrade to 11.1.7-h15 or 11.1.16-h8 or later. 11.1.5 throu
```

#### Corroborating sources (3)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)
  - Published: 2026-12-14T04:45:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0343
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Palo Alto Networks Warns of Exploited PAN-OS SAML Flaw That Can Disrupt Firewalls
  - Published: 2026-12-10T18:18:28+00:00
  - Link: https://thehackernews.com/2026/12/palo-alto-networks-warns-of-exploited.html
  - Summary: Palo Alto Networks has disclosed details of a critical security flaw in PAN-OS software that has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-0342 (CVSS score: 8.3), has been described as an improper signature validation flaw. "An improper validation vulnerability in the SAML authentication feature of Palo Alto Networks PAN-OS software allows an
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Palo Alto Networks security advisory (AV26-1253) – Update 1
  - Published: 2026-12-10T18:22:36+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/palo-alto-networks-security-advisory-av26-1253

### Cluster e76e1f82de — score 21

- Title: Mitsubishi Electric GX Works3
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-02
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-128787

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-128787
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-128787
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary A security bypass vulnerability exists in the Block Password function of GX Works3. Successful exploitation of this vulnerability could allow a local attacker to bypass Block Password authentication by directly opening the control program information stored in GX Works3 project files, and then view, tamper with, destroy, or delete protected the protected control programs information. The following versions of Mitsubishi Electric GX Works3 are affected: Mitsubishi Electric GX Works3 vers:all/* (CVE-2026-128787) CVSS Vendor Equipment v3 8.8 Mitsubishi Electric Mitsubishi Electric GX Works3 1 Vulnerability Authentication Bypass Using an Alternate Path or Channel Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Japan Vulnerabilities CVE-2026-128787 Authentication Bypass Using an Alternate Path or Channel (CWE-288) vulnerability in GX Works3 allows a local attacker to bypass Block Password
```

#### Full body

```
ICS Advisory Mitsubishi Electric GX Works3 Release Date December 15, 2026 Alert Code ICSA-26-349-02 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary A security bypass vulnerability exists in the Block Password function of GX Works3. Successful exploitation of this vulnerability could allow a local attacker to bypass Block Password authentication by directly opening the control program information stored in GX Works3 project files, and then view, tamper with, destroy, or delete protected the protected control programs information. The following versions of Mitsubishi Electric GX Works3 are affected: Mitsubishi Electric GX Works3 vers:all/* (CVE-2026-128787) CVSS Vendor Equipment v3 8.8 Mitsubishi Electric Mitsubishi Electric GX Works3 1 Vulnerability Authentication Bypass Using an Alternate Path or Channel Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Japan Vulnerabilities CVE-2026-128787 Authentication Bypass Using an Alternate Path or Channel (CWE-288) vulnerability in GX Works3 allows a local attacker to bypass Block Password authentication by directly opening the control program information stored in GX Works3 project files, and then view, tamper with, destroy, or delete protected the protected control programs information. Read More 1 Affected Product Mitsubishi Electric GX Works3: vers:all/* Product Status: known_affected Remediations No fix planned There are no plans to release fixed version for GX Works3. For users of this product, refer to the Mitsubishi Electric security advisory "https://www.mitsubishielectric.com/psirt/vulnerability/pdf/2026-008_en.pdf" and take the actions described there. Workaround For customers of the affected product, Mitsubishi Electric recommends downloading version 1.096A or later from the link "https://www.mitsubishielectric.com/fa/download/software/detailsearch.page?mode=software&kisyu=/plceng&shiryoid=1000001411&lang=2&select=0&softid=1&infostatus=1_2_1&viewradio=0&viewstatus=&viewpos=", installing it, and setting the security version for projects to "2", to avoid the risk of exploitation of this vulnerability. Please refer to "15.9 Preventing Illegal Access to/Falsification of Data (Security Version)" in "GX Works3 Operating Manual" for details. The manual can be viewed with the "e-Manual Viewer" included with GX Works3. For more information about the workaround, refer to the Mitsubishi Electric security advisory available at "https://www.mitsubishielectric.com/psirt/vulnerability/pdf/2026-008_en.pdf". Mitigation For customers of the affected product, Mitsubishi Electric recommends using a computer with the affected product within a LAN and blocking remote logins from untrusted networks, hosts, and users, to minimize the risk of exploitation of this vulnerability. Mitigation For customers of the affected product, Mitsubishi Electric recommends using a firewall, virtual private network (VPN), etc., to prevent unauthorized access, and allowing remote login only for trusted users when internet access is required, to minimize the risk of exploitation of this vulnerability. Mitigation For customers of the affected product, Mitsubishi Electric recommends preventing the user from clicking on web links contained in emails or other messages from untrusted sources, or from opening attachments in untrusted emails, to minimize the risk of exploitation of this vulnerability. Mitigation For customers of the affected product, Mitsubishi Electric recommends installing antivirus software on a computer with the affected product installed, to minimize the risk of exploitation of this vulnerability. Mitigation For customers of the affected product, Mitsubishi Electric recommends restricting physical access to a computer with the affected product installed, as well as to computers and network devices that can communicate with it, to minimize the risk of exploitation
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Mitsubishi Electric GX Works3
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-02
  - Summary: View CSAF Summary A security bypass vulnerability exists in the Block Password function of GX Works3. Successful exploitation of this vulnerability could allow a local attacker to bypass Block Password authentication by directly opening the control program information stored in GX Works3 project files, and then view, tamper with, destroy, or delete protected the protected control programs information. The following versions of Mitsubishi Electric GX Works3 are affected: Mitsubishi Electric GX Works3 vers:all/* (CVE-2026-128787) CVSS Vendor Equipment v3 8.8 Mitsubishi Electric Mitsubishi Electric GX Works3 1 Vulnerability Authentication Bypass Using an Alternate Path or Channel Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Japan Vulnerabilities CVE-2026-128787 Authentication Bypass Using an Alternate Path or Channel (CWE-288) vulnerability in GX Works3 allows a local attacker to bypass Block Password

### Cluster 0be16c52b4 — score 21

- Title: 🚩 Socket Details Bex Supply Chain Compromise: Attacker Exfiltrated Credentials Through Public GitHub Actions Logs After Bypassing the Log Redactor
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-15T23:04:00+00:00
- Link: https://socket.dev/blog/bex-compromise#new_tab
- Fetch status: ok
- Member count: 12
- Corroborating source count: 8
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, supply_chain
- affected_products: GitHub, Kubernetes, Microsoft 365
- content_type: incident_report, news_report
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: supply_chain
- affected_products: GitHub, Kubernetes
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Summary

```
An attacker pushed unsigned commits to the Bex deployment platform and exfiltrated credentials through the public GitHub Actions log after modifying the repository's own log redactor The post 🚩 Socket Details Bex Supply Chain Compromise: Attacker Exfiltrated Credentials Through Public GitHub Actions Logs After Bypassing the Log Redactor appeared first on Security Risk Advisors .
```

#### Full body

```
Back Threat Research Security News Bex Supply Chain Attack Exfiltrates Cloud and Kubernetes Credentials Through Public GitHub Actions Logs Malicious commits in AI-native deployment platform Bex bypass secret masking to exfiltrate credentials through public GitHub Actions logs. Socket Research Team Dec 15, 2026 | 17 min read Export IOCs 9 Socket's Threat Research team identified seven commits pushed directly to the main branch of the public bex-co/bex repository on December 15, 2026, that plant credential-harvesting hooks in four continuous integration (CI) scripts and patch the repository's own log redactor to let the stolen data through — converting its public GitHub Actions build logs into an exfiltration channel that requires no outbound network connection. bex is an open source, self-hosted deployment platform from bex.co , pitched as an AI-native alternative to Render: a git push triggers build and deploy on the user's own infrastructure, and AI agents are treated as first-class users. Its main repository, bex-co/bex , is written in Go and has roughly 2k GitHub stars. Update, December 16, 2026. This post has been updated. On December 14, one day before the activity described here, the same pattern ran against the Redis organization on GitHub. Socket is recording the resemblance below. No shared indicator links the two incidents, and Socket is not attributing them to a common actor. Summary # Socket analyzed a 47-minute sequence of seven commits authored under the repository maintainer's Git identity and pushed directly to main without a pull request or review. The sequence opens with a reconnaissance probe and then proceeds in two distinct generations. At 09:26 UTC, the operator committed a single harmless text file to test whether the repository's push-time gate would stop an arbitrary file reaching main . The first generation of implants followed five minutes later. Between 09:31 and 09:37 UTC it planted hooks that gzip and Base64-encode the process environment and POST it to a hardcoded IP address. Each hook was reverted roughly two minutes after it was planted. The second generation, at 10:11 UTC, abandoned the network callback entirely. It plants three harvesting hooks that print the same data to standard output behind an EXFILB64:: prefix, and modifies scripts/lib/public_log.py — the repository's own redaction filter — to pass those lines through unaltered. Because bex-co/bex is a public repository, its Actions logs are world-readable. The exfiltration channel is the build log itself. The second-generation hooks were still present on main at commit 1e5110fa at the time of analysis, with roughly 30 unrelated commits layered on top of them. One of the three hooks sits in a shell library sourced by a script that two scheduled workflows invoke every hour, so execution does not depend on anyone manually triggering a build. Affected Repository # Repository: github.com/bex-co/bex (public) Branch: main Commits: 7 — one reconnaissance probe, four planted and reverted, two live at the time of analysis Window: 2026-12-15 09:26:14 – 10:13:28 UTC Commit signing: none; all seven commits unsigned Review: none; pushed directly to main Timeline # All times are UTC. The repository's commit metadata records them at UTC-8, so a raw git log will show each entry eight hours earlier. 09:26:14 — 28fbd81eff0debf4455c007d85615dcccc1d3d3a — push-gate probe; adds i126-probe.txt . Not reachable from main . 09:31:53 — 58f4566baadf028b84de0e97442b4fa36148090e — hook planted in scripts/fetch-app-kubeconfig.sh 09:34:29 — 3789d80a6f6d11d7df03a6eaf74bb659d75589e3 — reverted 09:35:53 — 6e60e6f06fc764f10e287492093215ceed546926 — hook planted in scripts/restore-keyvalue.sh 09:37:21 — 8d90bfee986e84d9023ffc282732296ee71c76c5 — reverted 10:11:12 — 64453c172c5a03a418ec1b38527be004fcfadca4 — three harvesting hooks plus redactor bypass 10:13:28 — 9f600c7cc5e449cbfd81129b5ed835a80b518792 — restored the executable bit on one modified script The commit messages
```

#### Corroborating sources (8)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Socket Details Bex Supply Chain Compromise: Attacker Exfiltrated Credentials Through Public GitHub Actions Logs After Bypassing the Log Redactor
  - Published: 2026-12-15T23:04:00+00:00
  - Link: https://socket.dev/blog/bex-compromise#new_tab
  - Summary: An attacker pushed unsigned commits to the Bex deployment platform and exfiltrated credentials through the public GitHub Actions log after modifying the repository's own log redactor The post 🚩 Socket Details Bex Supply Chain Compromise: Attacker Exfiltrated Credentials Through Public GitHub Actions Logs After Bypassing the Log Redactor appeared first on Security Risk Advisors .
- **Aikido Security** (software_supply_chain)
  - Title: Compromised Redis CI/CD environment puts Redis Stack users at risk
  - Published: 2026-12-16T04:21:00+00:00
  - Link: https://www.aikido.dev/blog/redis-github-accounts-compromised
  - Summary: Two compromised Redis engineer accounts pushed secret-dumping GitHub Actions workflows to Redis repos. We assess credentials were likely taken. See what was exposed and how to protect your upgrades. Category: Vulnerabilities & Threats
- **StepSecurity** (software_supply_chain)
  - Title: bex-co/bex Compromised: CI Secrets Exfiltrated Through Public GitHub Actions Logs
  - Published: 2026-12-15T16:15:45+00:00
  - Link: https://www.stepsecurity.io/blog/bex-co-bex-compromise
  - Summary: On December 15, 2026, an attacker pushed commits directly to the main branch of bex-co/bex and used the project's own workflows to write production credentials and Kubernetes Secrets into public GitHub Actions logs. We break down the three stages of the attack, the redactor bypass that made it work, and what to look for in your own CI.
- **Socket** (software_supply_chain)
  - Title: Bex Supply Chain Attack Exfiltrates Cloud and Kubernetes Credentials Through Public GitHub Actions Logs
  - Published: 2026-12-15T13:10:28+00:00
  - Link: https://socket.dev/blog/bex-compromise?utm_medium=feed
  - Summary: Malicious commits in AI-native deployment platform Bex bypass secret masking to exfiltrate credentials through public GitHub Actions logs.
- **Huntress** (detection_response_operations)
  - Title: GTA VI Release Sparks a New Wave of Malware
  - Published: 2026-12-10T14:00:00+00:00
  - Link: https://www.huntress.com/blog/gta-vi-malware
  - Summary: GTA VI is out on console with no PC release date. Threat actors are filling the gap with fake PC installers and emulators on GitHub that deliver malware.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Bex Supply Chain Attack Dumps Production Secrets Into Public GitHub Actions Logs
  - Published: 2026-12-15T16:22:43+00:00
  - Link: https://thehackernews.com/2026/12/bex-supply-chain-attack-dumps.html
  - Summary: Cybersecurity researchers have identified a software supply chain attack targeting the "bex-co/bex" repository to exfiltrate secrets through GitHub Actions build logs. The malicious commits made to the repository "plant credential-harvesting hooks in four continuous integration (CI) scripts and patch the repository's own log redactor to let the stolen data through — converting its public GitHub
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Redis GitHub Accounts Hacked to Deploy Malicious Workflows Targeting CI/CD Secrets
  - Published: 2026-12-16T13:35:27+00:00
  - Link: https://gbhackers.com/redis-github-accounts-hacked/
  - Summary: A threat actor compromised two Redis engineers’ GitHub accounts and used one to push malicious GitHub Actions workflows into nine repositories. The workflows targeted credentials used to build, test, and publish Redis software. RediSearch, RedisJSON, and RedisTimeSeries were among the repositories targeted, putting the release pipeline for components shipped in Redis 8 and Redis Stack […] The post Redis GitHub Accounts Hacked to Deploy Malicious Workflows Targeting CI/CD Secrets appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: 'SoftSeal' Flaw Let Hackers Spoof 100+ Brands via Microsoft 365
  - Published: 2026-12-15T21:06:58+00:00
  - Link: https://www.darkreading.com/perimeter/softseal-flaw-hackers-spoof-100-brands-microsoft-365
  - Summary: Attackers chained four legitimate Microsoft 365 features together to send tens of millions of emails impersonating GitHub, Cisco, Hilton, and dozens more.

### Cluster f6fa7032c8 — score 20

- Title: CVE-2026-137827: Critical Apache HTTP Server memory corruption flaw enables remote code execution
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-11T17:09:22+00:00
- Link: https://orca.security/resources/blog/cve-2026-137827-critical-apache-http-server-memory-corruption-flaw-enables-remote-code-execution/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-137827

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_products: GitHub
- cve_ids: CVE-2026-130807, CVE-2026-137827
- urgency_signals: poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: data_breach, active_exploitation
- affected_products: GitHub
- cve_ids: CVE-2026-137827, CVE-2026-130807
- urgency_signals: poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability (CVE-2026-137827) was disclosed affecting Apache HTTP Server versions 2.4.17 through 2.4.71, allowing attackers to achieve remote code execution via specially crafted HTTP/2 requests that trigger heap memory corruption. Due to the potential for full server compromise, immediate patching is required. CVE-2026-137827 at a glance What is CVE-2026-137827? The issue originates from mod_http2, […]
```

#### Full body

```
A critical vulnerability (CVE-2026-137827) was disclosed affecting Apache HTTP Server versions 2.4.17 through 2.4.71, allowing attackers to achieve remote code execution via specially crafted HTTP/2 requests that trigger heap memory corruption. Due to the potential for full server compromise, immediate patching is required. CVE-2026-137827 at a glance CVE: CVE-2026-137827 Severity: Critical Affected component: mod_http2 in Apache HTTP Server 2.4.17 through 2.4.71 Conditions: HTTP/2 enabled and a configuration that performs reverse DNS lookups of client addresses Authentication required: None Exploitation status: No public proof-of-concept and no confirmed in-the-wild exploitation at the time of writing Related flaw: CVE-2026-130807 (Important), a use-after-free in mod_ssl Fix: Apache HTTP Server 2.4.72, released December 9, 2026 Workaround: None effective What is CVE-2026-137827? The issue originates from mod_http2, where a missing synchronization mechanism during concurrent HTTP/2 request handling leads to heap memory corruption when reverse DNS lookups of client addresses are triggered. By sending concurrent HTTP/2 requests to a server configured with directives such as “Require host” or “HostnameLookups On”, attackers can corrupt heap memory in child processes, potentially gaining remote code execution on the target system. No authentication is required to exploit this issue. What is CVE-2026-130807 in mod_ssl? A second vulnerability (CVE-2026-130807), rated Important, was also patched in this release. This use-after-free flaw in mod_ssl is triggered by a TLS protocol error on an HTTP/2 connection while requests are in flight. Exploitation can cause process crashes or enable arbitrary code execution. Which Apache HTTP Server versions and configurations are affected? The following components are affected: mod_http2, versions 2.4.17 through 2.4.71 mod_ssl, same version range The standalone mod_http2 module on GitHub (all releases). Its repository has been archived with no patched version available. These components are core modules of the Apache HTTP Server, the most widely deployed web server on the internet, powering a significant portion of internet-facing workloads including cloud-hosted web applications, reverse proxies, API gateways, and containerized services. The mod_http2 flaw specifically requires HTTP/2 to be enabled and a configuration that performs reverse DNS lookups of client addresses. Notably, the “Require host” directive triggers reverse DNS lookups even when “HostnameLookups” is set to Off. Is CVE-2026-137827 being exploited? At the time of writing, no public proof-of-concept exploit code is available, and there is no confirmed in-the-wild exploitation. Regardless, the severity and ease of exploitation make this vulnerability high risk, especially in internet-facing deployments. Successful exploitation could allow attackers to execute arbitrary code on the server, crash critical services, and potentially pivot to other systems in the environment, leading to service disruption, data exposure, or full infrastructure compromise. How to patch CVE-2026-137827 The Apache Software Foundation released version 2.4.72 on December 9, 2026, which addresses 14 CVEs in total: 1 critical, 4 important, 4 moderate, and 5 low-severity vulnerabilities. Users should upgrade to Apache HTTP Server 2.4.72 immediately. Are there workarounds? No effective workaround exists for CVE-2026-137827. Disabling HTTP/2 avoids the specific mod_http2 trigger but is not a substitute for patching, as the release addresses multiple other security issues. If temporarily removing “Require host” directives to reduce exposure, ensure equivalent access control is maintained to avoid opening unintended access paths. How can Orca help? With Orca, you can quickly identify assets running vulnerable Apache HTTP Server versions using agentless scanning , across virtual machines and containers alike, so you can secure containerized workloads at scale . From
```

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: CVE-2026-137827: Critical Apache HTTP Server memory corruption flaw enables remote code execution
  - Published: 2026-12-11T17:09:22+00:00
  - Link: https://orca.security/resources/blog/cve-2026-137827-critical-apache-http-server-memory-corruption-flaw-enables-remote-code-execution/
  - Summary: A critical vulnerability (CVE-2026-137827) was disclosed affecting Apache HTTP Server versions 2.4.17 through 2.4.71, allowing attackers to achieve remote code execution via specially crafted HTTP/2 requests that trigger heap memory corruption. Due to the potential for full server compromise, immediate patching is required. CVE-2026-137827 at a glance What is CVE-2026-137827? The issue originates from mod_http2, […]

### Cluster 42c0f513dc — score 20

- Title: Siemens Private Mendix Platform
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-09
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-114938

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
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
View CSAF Summary On November 17, 2026, the OpenJDK project released security updates addressing a critical vulnerability in the hardware-accelerated Base64 decoder in the OpenJDK HotSpot JVM, commonly referred to as "Java4Shell" (tracked as CVE-2026-114938). The vulnerability is a heap-based out-of-bounds write that could allow a remote, unauthenticated attacker to cause memory corruption and potentially execute arbitrary code. The following versions of Siemens Private Mendix Platform are affected: Private Mendix Platform V1.24 vers:intdot/<2.8.2 (CVE-2026-114938) Private Mendix Platform V2.8.0 vers:intdot/<2.8.2 (CVE-2026-114938) Private Mendix Platform V2.8.1 vers:intdot/<2.8.2 (CVE-2026-114938) CVSS Vendor Equipment v3 8.1 Siemens Private Mendix Platform V1.24 1 Vulnerability Heap-based Buffer Overflow Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-114938
```

#### Full body

```
ICS Advisory Siemens Private Mendix Platform Release Date December 15, 2026 Alert Code ICSA-26-349-09 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary On November 17, 2026, the OpenJDK project released security updates addressing a critical vulnerability in the hardware-accelerated Base64 decoder in the OpenJDK HotSpot JVM, commonly referred to as "Java4Shell" (tracked as CVE-2026-114938). The vulnerability is a heap-based out-of-bounds write that could allow a remote, unauthenticated attacker to cause memory corruption and potentially execute arbitrary code. The following versions of Siemens Private Mendix Platform are affected: Private Mendix Platform V1.24 vers:intdot/<2.8.2 (CVE-2026-114938) Private Mendix Platform V2.8.0 vers:intdot/<2.8.2 (CVE-2026-114938) Private Mendix Platform V2.8.1 vers:intdot/<2.8.2 (CVE-2026-114938) CVSS Vendor Equipment v3 8.1 Siemens Private Mendix Platform V1.24 1 Vulnerability Heap-based Buffer Overflow Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-114938 Vulnerability in the Oracle Java SE, Oracle GraalVM for JDK, Oracle GraalVM Enterprise Edition product of Oracle Java SE (component: Compiler). Supported versions that are affected are Oracle Java SE: 8u511b33-perf, 17.0.21.0.3, 21.0.13.0.3, 25.0.5.0.3, 27.0.1.0.3; Oracle GraalVM for JDK: 17.0.21.0.3 and 21.0.13.0.3; Oracle GraalVM Enterprise Edition: 21.3.20.0.3. Difficult to exploit vulnerability allows unauthenticated attacker with network access via multiple protocols to compromise Oracle Java SE, Oracle GraalVM for JDK, Oracle GraalVM Enterprise Edition. Successful attacks of this vulnerability can result in takeover of Oracle Java SE, Oracle GraalVM for JDK, Oracle GraalVM Enterprise Edition. Note: This vulnerability can only be exploited by supplying data to APIs in the specified Component without using Untrusted Java Web Start applications or Untrusted Java applets, such as through a web service. CVSS 3.1 Base Score 8.1 (Confidentiality, Integrity and Availability impacts). CVSS Vector: (CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H). Read More 3 Affected Products Private Mendix Platform V1.24 < V2.8.2 Product Status: known_affected Remediations Vendor fix Pull runtime base images from the Private Cloud Registry (private-cloud.registry.mendix.com/app-building-blocks) Private Mendix Platform V2.8.0 < V2.8.2 Product Status: known_affected Remediations Vendor fix Pull runtime base images from the Private Cloud Registry (private-cloud.registry.mendix.com/app-building-blocks) Private Mendix Platform V2.8.1 < V2.8.2 Product Status: known_affected Remediations Vendor fix Pull images from the OCI registry (registry.mendix.com/private-cloud/app-building-blocks) Additional Metrics Relevant CWE: CWE-122 Heap-based Buffer Overflow CVSS Version Base Score Base Severity Vector String 3.1 8.1 HIGH CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H View CVE Details Acknowledgments Siemens ProductCERT reported this vulnerability to CISA. General Recommendations As a general security measure, Siemens strongly recommends to protect network access to devices with appropriate mechanisms. In order to operate the devices in a protected IT environment, Siemens recommends to configure the environment according to Siemens' operational guidelines for Industrial Security (Download: https://www.siemens.com/cert/operational-guidelines-industrial-security), and to follow the recommendations in the product manuals. Additional information on Industrial Security by Siemens can be found at: https://www.siemens.com/industrialsecurity Additional Resources For further inquiries on security vulnerabilities in Siemens products and solutions, please contact the Siemens ProductCERT: https://www.siemens.com/cert/advisories Terms of Use The use of Siemens Security Advisories is subject to the terms and
```

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Private Mendix Platform
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-09
  - Summary: View CSAF Summary On November 17, 2026, the OpenJDK project released security updates addressing a critical vulnerability in the hardware-accelerated Base64 decoder in the OpenJDK HotSpot JVM, commonly referred to as "Java4Shell" (tracked as CVE-2026-114938). The vulnerability is a heap-based out-of-bounds write that could allow a remote, unauthenticated attacker to cause memory corruption and potentially execute arbitrary code. The following versions of Siemens Private Mendix Platform are affected: Private Mendix Platform V1.24 vers:intdot/<2.8.2 (CVE-2026-114938) Private Mendix Platform V2.8.0 vers:intdot/<2.8.2 (CVE-2026-114938) Private Mendix Platform V2.8.1 vers:intdot/<2.8.2 (CVE-2026-114938) CVSS Vendor Equipment v3 8.1 Siemens Private Mendix Platform V1.24 1 Vulnerability Heap-based Buffer Overflow Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-114938
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Vulnerability in Oracle OpenJDK (Java4Shell) Affecting Cisco Products: November 2026
  - Published: 2026-12-16T16:44:54+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerability%20in%20Oracle%20OpenJDK%20(Java4Shell)%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
  - Summary: On November 17, 2026, Oracle announced the availability of fixes for a vulnerability in OpenJDK that could lead to remote code execution identified by CVE-2026-114938. The vulnerability affects OpenJDK Java 17.0.6 and later on x86-64 platforms when processing Base64 encoded content. For more information, see the Oracle Critical Security Patch Update Advisory - November 2026 and the OpenJDK Vulnerability Advisory: 2026/11/17 . For additional information, see the Talos blog post: Talos Threat Advisory CVE-2026-114938: Critical vulnerability in OpenJDK JAVA Important : If a product is not listed within this advisory, Cisco's review indicates that the product is not affected by this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z <br/>Security Impact Rating: High <br/>CVE: CVE-2026-114938

### Cluster e80826e95d — score 20

- Title: CVE-2026-151802 - Field-Level Security Bypass via terms_lookup Document-Level Security in OpenSearch Security Plugin
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-16T23:36:10+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-222-aws/
- Fetch status: ok
- Member count: 14
- Corroborating source count: 5
- Strong signals: AWS, CVE-2026-151802

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: legal_professional
- affected_products: AWS, PyPI
- cve_ids: CVE-2026-149916, CVE-2026-149930, CVE-2026-150126, CVE-2026-150127, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291, CVE-2026-151562, CVE-2026-151629, CVE-2026-151630, CVE-2026-151802, CVE-2026-152803, CVE-2026-152804, CVE-2026-152905
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: AWS
- cve_ids: CVE-2026-151802
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-222-AWS Publication Date: 12/16/2026 11:30 AM PST Description: AWS is aware of CVE-2026-151802, an issue in the Field-Level Security enforcement logic in the OpenSearch Security plugin. An authenticated user with read access to multiple indices might be able to bypass Field-Level Security restrictions and read protected fields of an index, when another index in the same search request has a Document-Level Security rule with a terms_lookup that references the protected index. Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-151802 - Field-Level Security Bypass via terms_lookup Document-Level Security in OpenSearch Security Plugin Bulletin ID: 2026-222-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/16/2026 11:30 AM PST Description: The OpenSearch Security plugin is the open-source plugin that provides fine-grained access control, including document-level and field-level security, for OpenSearch. AWS is aware of CVE-2026-151802 , an issue in the Field-Level Security enforcement logic in the OpenSearch Security plugin. An authenticated user with read access to multiple indices might be able to bypass Field-Level Security restrictions and read protected fields of an index, when another index in the same search request has a Document-Level Security rule with a terms_lookup that references the protected index. Affected products & versions: OpenSearch Security plugin (open-source, self-managed) Affected: 3.0.0 through 3.9.0 Fixed: 3.10.0 Amazon OpenSearch Service (AWS managed) Affected: OpenSearch 3.1 through 3.5 Fixed: All affected versions (via service software update) Amazon OpenSearch Serverless Not affected Resolution: OpenSearch Security plugin (open-source, self-managed) This issue has been addressed in OpenSearch Security plugin version 3.10.0 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. Amazon OpenSearch Service (AWS managed) This issue has been addressed in all affected versions. No engine version upgrade is required. We recommend that customers update their domains to the latest service software version as soon as possible. In the OpenSearch Service console, select your domain, choose Actions, then Service Software Version, and choose Update. Domains with automatic software updates enabled receive this update during their next off-peak window with no action required. Workarounds: If you cannot upgrade immediately, avoid Document-Level Security rules that use a terms_lookup referencing an index protected by Field-Level Security. References: CVE-2026-151802 GHSA-x6gm-jvgm-mm8x Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (5)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-151802 - Field-Level Security Bypass via terms_lookup Document-Level Security in OpenSearch Security Plugin
  - Published: 2026-12-16T23:36:10+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-222-aws/
  - Summary: Bulletin ID: 2026-222-AWS Publication Date: 12/16/2026 11:30 AM PST Description: AWS is aware of CVE-2026-151802, an issue in the Field-Level Security enforcement logic in the OpenSearch Security plugin. An authenticated user with read access to multiple indices might be able to bypass Field-Level Security restrictions and read protected fields of an index, when another index in the same search request has a Document-Level Security rule with a terms_lookup that references the protected index. Refer to the article for the most up-to-date and complete information.
- **AWS Security Blog** (cloud_identity_infrastructure)
  - Title: What to do when you suspect a security event in your AWS account
  - Published: 2026-12-17T02:31:25+00:00
  - Link: https://aws.amazon.com/blogs/security/what-to-do-when-you-suspect-a-security-event-in-your-aws-account/
  - Summary: If you think your Amazon Web Services (AWS) account has been involved in a security event, open an AWS Support Case with AWS now and preserve evidence until you decide, with your business and legal stakeholders, which resources to change or remove. This guide covers the first day, how to recover, and which preventive guardrails […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Breach Julia Programming Language CI Systems, Steal AWS Keys and PyPI Tokens
  - Published: 2026-12-16T16:56:17+00:00
  - Link: https://thehackernews.com/2026/12/hackers-breach-julia-programming.html
  - Summary: Attackers stole live secrets from the continuous integration (CI) systems that build and ship the Julia programming language, including 4 AWS access keys and 2 PyPI publishing tokens, the project's maintainers disclosed this week. The access issue has been mitigated, and the maintainers do not believe users need to take any action. The project's own checks have turned up no tampered artifacts
- **CyberScoop** (cyber_news_breach_reporting)
  - Title: Researchers baited AI agents with retro video games. It worked.
  - Published: 2026-12-14T19:18:13+00:00
  - Link: https://cyberscoop.com/tracebit-research-retro-video-games-distract-ai-hacking-agents/
  - Summary: Tracebit planted six games in a mock AWS environment to distract AI agents during simulated cyberattacks. The gambit slowed them down, though some found ways to cheat. The post Researchers baited AI agents with retro video games. It worked. appeared first on CyberScoop .
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Researchers Trick Offensive AI Agents Into Playing Video Games
  - Published: 2026-12-10T21:43:49+00:00
  - Link: https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games
  - Summary: The agents chased Tetris, NetHack, and Frogger challenges instead of exploiting real AWS vulnerabilities, showing how games can buy defenders time to respond.

### Cluster 51f039f81f — score 20

- Title: Ransom & Dark Web Issues Week 3, December 2026
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-15T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/97151/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 5
- Strong signals: Akira

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- actor_attribution: Akira
- affected_industries: manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- actor_attribution: Akira
- affected_industries: manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
ASEC Blog publishes Ransom & Dark Web Issues Week 3, December 2026 GUNRA Claims Ransomware Attack on a South Korean Automotive Parts Manufacturer The Gentlemen Claims Ransomware Attack on a Japanese ERP Software Company Europol Disrupts Over 300 Akira Ransomware Servers and Domains New Data Extortion Group Gorgona Lists 11 […]
```

#### Full body

```
ASEC Blog publishes Ransom & Dark Web Issues Week 3, December 2026 GUNRA Claims Ransomware Attack on a South Korean Automotive Parts Manufacturer The Gentlemen Claims Ransomware Attack on a Japanese ERP Software Company Europol Disrupts Over 300 Akira Ransomware Servers and Domains New Data Extortion Group Gorgona Lists 11 Russian Organizations as Victims Gain access to related IOCs and detailed analysis by subscribing to AhnLab TIP . For subscription details, click the banner below. Tags: Akira DarkWeb DataBreach DataLeak DDW DeepWeb ERP 러시아 랜섬웨어 데이터유출 데이터탈취 개인정보유출 개인정보탈취 건설 국제공조 딥웹 다크웹 Gorgona Gunra 운송 IT 자동차부품 일본 제조 한국 Japan Leaked Ransom Ransomware Russia SouthKorea TheGentlemen
```

#### Corroborating sources (5)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Ransom & Dark Web Issues Week 3, December 2026
  - Published: 2026-12-15T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97151/
  - Summary: ASEC Blog publishes Ransom & Dark Web Issues Week 3, December 2026 GUNRA Claims Ransomware Attack on a South Korean Automotive Parts Manufacturer The Gentlemen Claims Ransomware Attack on a Japanese ERP Software Company Europol Disrupts Over 300 Akira Ransomware Servers and Domains New Data Extortion Group Gorgona Lists 11 […]
- **Security Risk Advisors** (detection_response_operations)
  - Title: International Law Enforcement Disrupts Akira Ransomware Operations, Seizing Over 300 Servers and Domains
  - Published: 2026-12-14T19:47:54+00:00
  - Link: https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation#new_tab
  - Summary: Operation Dystopia disrupted Akira ransomware infrastructure, resulting in one arrest, over 300 servers and domains seized or disrupted, and more than €3 million in assets seized. Akira has been linked to over 12,000 victims worldwide. The post International Law Enforcement Disrupts Akira Ransomware Operations, Seizing Over 300 Servers and Domains appeared first on Security Risk Advisors .
- **CyberScoop** (cyber_news_breach_reporting)
  - Title: Akira ransomware gang’s infrastructure seized in 12-country crackdown
  - Published: 2026-12-14T15:35:45+00:00
  - Link: https://cyberscoop.com/akira-ransomware-gangs-infrastructure-seized-in-12-country-crackdown/
  - Summary: Europol and Eurojust led the operation, which led to one arrest in Romania and more than 300 servers and domains taken down. The post Akira ransomware gang’s infrastructure seized in 12-country crackdown appeared first on CyberScoop .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Police Seize Over 300 Servers and Domains, €3 Million in Akira Ransomware Takedown
  - Published: 2026-12-14T16:52:05+00:00
  - Link: https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html
  - Summary: An international law enforcement operation dubbed Dystopia has announced the takedown of infrastructure operated by Akira, a notorious ransomware group responsible for hundreds of victims globally and hundreds of millions of dollars in extorted funds. The effort, carried out on December 9, 2026, also led to the arrest of a 25-year-old Ukrainian citizen in Romania in connection with operating a
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Global Law Enforcement Operation Targets Akira Ransomware Gang
  - Published: 2026-12-14T15:43:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/law-enforcement-operation-akira/
  - Summary: The operation resulted in the seizure of over 300 servers used for hosting Akira’s operations and the arrest of an individual suspected of providing bulletproof hosting services to the group

### Cluster ba434d289b — score 20

- Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: CVE-2026-123903, CVE-2026-142119, VMware

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: VMware
- cve_ids: CVE-2026-123903, CVE-2026-142119
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_industries: government
- affected_products: VMware
- cve_ids: CVE-2026-123903, CVE-2026-142119
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while defer
```

#### Full body

```
Alert CISA Adds Two Known Exploited Vulnerabilities to Catalog Release Date December 15, 2026 CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (4)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while defer
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: CISA warns of critical VMware vCenter Server flaw exploited in attacks
  - Published: 2026-12-16T15:28:51+00:00
  - Link: https://www.bleepingcomputer.com/news/security/cisa-warns-of-critical-vmware-vcenter-server-flaw-exploited-in-attacks/
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) is warning that attackers are exploiting two critical vulnerabilities in VMware vCenter Server and ONLYOFFICE Workspace to gain unauthenticated access and execute arbitrary commands. [...]
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds ONLYOFFICE Workspace and VMware vCenter Server flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-16T08:13:48+00:00
  - Link: https://securityaffairs.com/205662/hacking/u-s-cisa-adds-onlyoffice-workspace-and-vmware-vcenter-server-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds ONLYOFFICE Workspace and VMware vCenter Server flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Flags Critical VMware vCenter and ONLYOFFICE Flaws Exploited in Real-World Attacks
  - Published: 2026-12-16T05:46:48+00:00
  - Link: https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday added two critical security flaws impacting VMware vCenter and ONLYOFFICE Workspace to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below - CVE-2026-123903 (CVSS score: 9.8) - An improper authentication vulnerability in vCenter Server's

### Cluster 9e6d9834d8 — score 19

- Title: Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-16T19:04:36+00:00
- Link: https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, zero_day
- affected_industries: financial_services
- affected_products: Cisco, Palo Alto Networks
- cve_ids: CVE-2026-131524
- urgency_signals: actively_exploited, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, ddos, active_exploitation
- affected_industries: financial_services
- affected_products: Palo Alto Networks, Cisco
- cve_ids: CVE-2026-131524
- urgency_signals: actively_exploited, zero_day, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Cisco is warning of a maximum-severity remote code execution vulnerability in its Secure Firewall ASA and FTD software that is being actively exploited and could allow hackers to take complete control of affected devices. [...]
```

#### Full body

```
Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks By Lawrence Abrams December 16, 2026 02:04 PM 0 Cisco is warning of a maximum-severity remote code execution vulnerability in its Secure Firewall ASA and FTD software that is being actively exploited and could allow hackers to take complete control of affected devices. Tracked as CVE-2026-131524, the vulnerability has a CVSS score of 10.0 and stems from improper handling of an internal buffer in the VPN web server of Cisco Secure Firewall Adaptive Security Appliance (ASA) and Secure Firewall Threat Defense (FTD) software. Remote, unauthenticated attackers can exploit the vulnerability by sending specially crafted HTTP requests to an affected device. "A successful exploit could allow the attacker to trigger a crash, resulting in a denial of service (DoS) condition, or to execute arbitrary code as root, possibly resulting in the complete compromise of the affected device," reads a Cisco security advisory published today. Cisco says the vulnerability affects devices running vulnerable software releases with either IKEv2 Remote Access VPN with client services or SSL VPN enabled. Administrators can check for potentially vulnerable configurations by running the ' show running-config ' command in the CLI and looking for the following configuration settings: IKEv2 Remote Access VPN (with client services): crypto ikev2 enable <interface name> client-services port <port_numbers> SSL VPN: webvpn enable <interface_name> Cisco confirmed that its Secure Firewall Management Center (FMC) software is not affected by the vulnerability. Actively exploited in attacks Cisco says it discovered the vulnerability while resolving a Technical Assistance Center (TAC) support case and learned it was actively exploited in November 2026. However, Cisco says CVE-2026-131524 is already addressed in software releases in its September 2026 security hardening advisory, despite publicly disclosing the vulnerability only today. However, it is unclear when Cisco first discovered the vulnerability or whether the September security hardening updates intentionally addressed the flaw. Cisco has also not shared any details about the attacks exploiting the vulnerability, including when they began, who is behind them, or whether the attackers successfully compromised affected firewalls. While the software releases listed in the September advisory address CVE-2026-131524, Cisco warns that they do not include fixes for other SSL VPN vulnerabilities disclosed in a separate security advisory. Therefore, Cisco recommends upgrading to the fixed software releases listed in the SSL VPN vulnerabilities advisory for the most complete protection. Administrators can also use the Cisco Software Checker to determine whether their devices are running vulnerable software releases and which security updates need to be installed. There are no workarounds for CVE-2026-131524, and Cisco strongly recommends that customers upgrade to a fixed software release. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: New Cisco firewall zero-day exploited to crash SSL VPN devices CISA warns feds to fully patch actively exploited Cisco flaws New Palo Alto Networks PAN-OS flaw actively targeted in attacks Cisco warns of new Secure Email Gateway zero-day exploited in attacks Palo Alto Networks warns of Fragnesia flaw exploited in PAN-OS attacks
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks
  - Published: 2026-12-16T19:04:36+00:00
  - Link: https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/
  - Summary: Cisco is warning of a maximum-severity remote code execution vulnerability in its Secure Firewall ASA and FTD software that is being actively exploited and could allow hackers to take complete control of affected devices. [...]

### Cluster 310c2fc1e7 — score 19

- Title: Agentic offensive framework used in software supply chain attack affecting hundreds
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-14T18:45:07+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: Microsoft Defender

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, supply_chain
- affected_industries: manufacturing_industrial
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_5_chatter

#### Primary article taxonomy
- threat_categories: supply_chain, credential_theft
- affected_industries: manufacturing_industrial
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Signs of AI-agent operation surface in Stealer, a credential stealer delivered through a trusted diagnostic software updater. Learn how agentic naming patterns appear across the attack chain and how to detect, contain, and recover with Microsoft Defender. The post Agentic offensive framework used in software supply chain attack affecting hundreds appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags ARTEX Credential theft Malware Supply chain attack Threats intelligence AI threats Cyberattacker techniques, tools, and infrastructure Supply chain attacks Content types Research Products and services Endpoint Security Microsoft Defender Topics Actionable threat insights AI and agents Defending against advanced tactics Threat intelligence In early December 2026, Microsoft Threat Intelligence investigated a software supply chain attack that delivered credential-stealing malware to endpoints across hundreds of organizations. The campaign, initially reported by Field Effect , involved the updater for SerDia, the official engine-diagnostic software of German industrial engine manufacturer DEUTZ AG. Microsoft’s investigation into the campaign found that threat actors leveraged an agentic offensive framework (AOF), potentially an ARTEX derivative . Using the framework, threat actors breached the hosting service for the company’s update channel and pushed out a rapidly adaptive series of malicious updates to harvest and exfiltrate credentials from affected devices. We observed the revision and re-delivery of the collection script seven times in under two hours, a pace consistent with agentic tooling. Each re-delivery occurred through the compromised updater, allowing the operator to change and re-run collection logic at scale without a new intrusion step. This campaign marks a notable progression in agentic attacks, with threat actors using an AOF to turn the breach of a single software update channel into large-scale credential theft using iteratively authored and executed scripts. Microsoft has documented threat actors using agentic frameworks to discover exposed credentials, exploit internet-facing applications, and pursue follow-on access at machine speed. These capabilities compress the time available for defenders to investigate and contain an intrusion, while allowing attackers to pursue multiple targets and rapidly adjust their methods after failures. Organizations should identify affected endpoints, contain malicious execution, and assess which credentials and sessions may have been exposed. Removing the payload alone does not invalidate stolen authentication material. Subsequent investigations must also separately establish the extent of AI involvement; iterative scripts and naming patterns alone do not prove that an agentic framework directed the operation. In this blog, we examine the delivery path, reconstruct the attack chain, explain the toolkit’s credential collection and upload logic, and share mitigation guidance, Microsoft Defender detections, advanced hunting queries, and indicators of compromise (IOCs). We also provide guidance on patterns and technical artifacts that could indicate use of an AOF. Microsoft Perception, our multi-agent security system, coordinates specialized security agents through ready-to-use playbooks to help defenders assess and reduce exposure to ARTEX-driven attacks, accelerate investigation and response, and prioritize remediation while keeping humans in control. Attack chain overview Starting December 2, 2026 19:00 UTC, we observed the official updater for DEUTZ (C:\Program Files (x86)\Sontheim\DeutzUpdateTool\DeutzUpdateTool.exe) begin to install the first beacons on devices running the software, with widespread distribution starting on December 3, 2026 01:00 UTC. In total, the attack impacted over a thousand devices across hundreds of enterprises. The official installer for the application has been seen originating from hxxxps://serdia.deutz[.]com/fileadmin/contents/serdia/Setup_DeutzUpdateTool_1.0.11.11.exe, but the official deutz[.]com has no indication of being impacted by the attack. The installed DeutzUpdateTool.exe would periodically pull updates from a different domain, hxxps://deutz-diagnose[.]de/Update-Server/Deutz/scripts/GetContentListWildcard.php, which was breached by the attackers to host malicious content and collect the exfiltrated st
```

#### Corroborating sources (3)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Agentic offensive framework used in software supply chain attack affecting hundreds
  - Published: 2026-12-14T18:45:07+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
  - Summary: Signs of AI-agent operation surface in Stealer, a credential stealer delivered through a trusted diagnostic software updater. Learn how agentic naming patterns appear across the attack chain and how to detect, contain, and recover with Microsoft Defender. The post Agentic offensive framework used in software supply chain attack affecting hundreds appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: Agentic offensive framework used in software supply chain attack affecting hundreds
  - Published: 2026-12-14T18:45:07+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
  - Summary: Signs of AI-agent operation surface in Stealer, a credential stealer delivered through a trusted diagnostic software updater. Learn how agentic naming patterns appear across the attack chain and how to detect, contain, and recover with Microsoft Defender. The post Agentic offensive framework used in software supply chain attack affecting hundreds appeared first on Microsoft Security Blog .
- **Aikido Security** (software_supply_chain)
  - Title: Top 7 Microsoft Defender for Cloud alternatives in 2026
  - Published: 2026-12-12T16:53:00+00:00
  - Link: https://www.aikido.dev/blog/microsoft-defender-alternatives
  - Summary: Compare seven Microsoft Defender for Cloud alternatives for container fixes, patched images and runtime protection, with clear deployment trade-offs. Category: DevSec Tools & Comparisons

### Cluster 9b7ce634dc — score 19

- Title: How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat
- Source: Elastic Security Labs (detection_response_operations)
- Published: 2026-12-16T15:30:00+00:00
- Link: https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: Kubernetes

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: Kubernetes
- cve_ids: CVE-2026-126533
- urgency_signals: poc_available, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

#### Primary article taxonomy
- threat_categories: zero_day
- affected_products: Kubernetes
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
The Auditbeat detections our SIEM runs, the zero day they caught, how our SRE teams deploy it on Kubernetes and Terraform, and a starter config you can run on your own Linux servers.
```

#### Full body

```
Blog How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat The Auditbeat detections our SIEM runs, the zero day they caught, how our SRE teams deploy it on Kubernetes and Terraform, and a starter config you can run on your own Linux servers. December 16, 2026 Aaron Jewitt Cloud Security Security Operations + 1 Part of the series : Customer Zero In this series Share More than two million containers run in Elastic Cloud in a single day, and the Elastic InfoSec team collects security telemetry from all of them, using Auditbeat , with just one binary and config file, along with a certificate. These logs have caught real-world zero-day remote code execution exploits against our cloud services. In one case, a bug bounty researcher found a vulnerability, and our detection rules alerted us before the report arrived. In this blog post, we cover the detections that we run on Auditbeat process, network, and file events, along with how our site reliability engineering (SRE) teams deploy it. We also cover which settings we consider required, and how we filter out the noise before it reaches our cluster. At the end of the post, there’s an example config that you can use as a starting point. Most Linux systems in any cloud environment are never touched by a person, because services like Terraform, Kubernetes, or a continuous integration (CI) pipeline create and manage them as code. They run for a few hours or weeks, and then they’re replaced by a new one. Nobody is going to log in and manually run an installer, and the teams who manage the systems want everything on the image to be defined in code, including all settings in the security tooling. Collecting security telemetry from these systems is a different problem than protecting a workstation. A system may only exist for a few hours, but you still need to know what’s happening on it. Nearly all Linux detection rules in a security information and event management (SIEM) platform are built on the same types of events, including process executions with their parent process and network connections, along with file activity. Auditbeat is a lightweight agent from Elastic's Beats family. It runs on a host and collects security events, and it sends them to Elasticsearch . On Linux, it reads process executions, network connections, file access, and user logins from the Linux Audit Framework in the kernel. This is the same source that auditd uses, and Auditbeat takes its place. It also monitors directories for file changes and records the hash of each changed file. At Elastic, our InfoSec team operates as Customer Zero. We run the newest versions of Elastic's products in our own production environment, and we’re the first and most demanding user of everything we ship. We protect our workstations with Elastic Defend , and we’ve been using Auditbeat to monitor our Linux servers and containers for more than seven years . In addition to the containers in Elastic Cloud, all of our continuous integration and continuous deployment (CI/CD) and core infrastructure Linux systems have Auditbeat installed. What Auditbeat lets us detect on Linux servers An attacker with an exploit that nobody has seen before still has to do something after the exploit works. They start a shell or download a second stage, or they read the credentials on the host. We don't need a signature for the exploit to see any of that, and this is how Auditbeat logs have detected zero-day exploits in our environment. When building detections using Auditbeat on cloud systems, you have an advantage because deployment scripts almost always manage and run these systems with no human activity. This makes it possible to create a reliable baseline of normal activity, which gives you detection rules that catch human or agent activity on your cloud hosts. We’ve found recently that this is also an effective way to detect the new agentic red team frameworks. The speed and complexity that worry de
```

#### Corroborating sources (3)

- **Elastic Security Labs** (detection_response_operations)
  - Title: How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat
  - Published: 2026-12-16T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
  - Summary: The Auditbeat detections our SIEM runs, the zero day they caught, how our SRE teams deploy it on Kubernetes and Terraform, and a starter config you can run on your own Linux servers.
- **JFrog** (software_supply_chain)
  - Title: Garbage In, Tokens Out: CVE-2026-126533 PoC
  - Published: 2026-12-14T00:00:00+00:00
  - Link: https://research.jfrog.com/post/garbage-in-tokens-out/
  - Summary: A single slash in a Kubernetes ownerReferences name turns the garbage collector into an attacker's proxy. We built a PoC for CVE-2026-126533 (CVSS 8.8 High) that leaks the garbage collector's service account token.
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: GKE granular NAT: Predictable egress IPs for every namespace, with no proxy fleets
  - Published: 2026-12-14T17:00:00+00:00
  - Link: https://cloud.google.com/blog/products/networking/gke-granular-nat/
  - Summary: When applications running in Google Kubernetes Engine (GKE) connect to external partner APIs, payment processors, or regulated on-premises databases, the receiving firewall almost always requires a predictable source IP address on its allowlist. Currently, Cloud NAT handles source-based egress predictability for non-GKE workloads via new source-based NAT rules , allocating dedicated NAT IPs by source IP range. Kubernetes, however, requires more granular management because pods are constantly scheduled across different nodes with dynamic, short-lived source IPs. This design makes namespace-level egress isolation necessary for establishing a dedicated, consistent egress IP per Kubernetes namespace. Conventional node-level NAT maps all pods on a node to a single shared-cluster IP pool because pods spanning different namespaces run on shared nodes with ephemeral IPs. Consequently, upstream firewalls cannot differentiate traffic originating from distinct application namespaces. Historically

### Cluster 5d30145d57 — score 19

- Title: GitLab security advisory (AV26-1267)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-15T16:09:22+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1267
- Fetch status: ok
- Member count: 3
- Corroborating source count: 2
- Strong signals: GitLab

#### Cluster taxonomy (union across members)
- affected_products: GitLab
- cve_ids: CVE-2026-151084
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_products: GitLab
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
GitLab security advisory (AV26-1267) Serial number: AV26-1267 Date: December 15, 2026 As of December 15, 2026, GitLab is affected by vulnerabilities in the following products: GitLab Community Edition (CE) and Enterprise Edition (EE) Prior to 19.6.4 Prior to 19.5.11 Prior to 19.4.13 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. GitLab Critical Patch Release: 19.6.4, 19.5.11, 19.4.13 GitLab release notes Date modified: 2026-12-15
```

#### Corroborating sources (2)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: GitLab security advisory (AV26-1267)
  - Published: 2026-12-15T16:09:22+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1267
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: GitLab Patches Critical ExifTool Flaw That Could Enable Code Execution via Crafted Images
  - Published: 2026-12-16T11:24:34+00:00
  - Link: https://thehackernews.com/2026/12/gitlab-patches-critical-exiftool-flaw.html
  - Summary: GitLab has released security updates for Community Edition (CE) and Enterprise Edition (EE) to address a critical flaw in the Image::ExifTool library that could be exploited to execute arbitrary Perl code. The vulnerability, tracked as CVE-2026-151084, affects Image::ExifTool versions from 13.20 before 13.68 for Perl. "This release addresses the security issue CVE-2026-151084, a vulnerability

### Cluster 51740b360b — score 18

- Title: Vulnerability in djangorestframework-datatables software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-15T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-127144/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-127144

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-127144
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-127144
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
Improper Neutralization of Special Elements in Data Query Logic vulnerability (CVE-2026-127144) has been found in djangorestframework-datatables software.
```

#### Full body

```
Vulnerability in djangorestframework-datatables software 15 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-127144 Publication date 15 December 2026 Vendor django-rest-framework-datatables Product djangorestframework-datatables Vulnerable versions All before 0.8.0 Vulnerability type (CWE) Improper Neutralization of Special Elements in Data Query Logic ( CWE-943 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerability in djangorestframework-datatables software and participated in coordination of its disclosure. The vulnerability CVE-2026-127144 : djangorestframework-datatables by default does not allowlist the model fields usable for filtering and its main backend also allows filtering and ordering across model relations. This permits remote attackers to obtain sensitive information from the database via crafted request parameters corresponding to arbitrary schema fields (e.g. author__password ), using differential responses as a boolean indicator for blind ORM injection with pattern-matching predicates such as ^abc . This issue was fixed in version 0.8.0. Credits We thank Jakub Kozub for reporting this vulnerability discovered during testing under our Bug Bounty program. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerability in djangorestframework-datatables software
  - Published: 2026-12-15T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-127144/
  - Summary: Improper Neutralization of Special Elements in Data Query Logic vulnerability (CVE-2026-127144) has been found in djangorestframework-datatables software.

### Cluster 9c9ed65ad0 — score 18

- Title: Pwned as intended: weaponizing documentation at scale
- Source: PortSwigger Research (offensive_vulnerability_research)
- Published: 2026-12-12T17:00:00+00:00
- Link: https://portswigger.net/research/pwned-as-intended
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: financial_services
- affected_products: AWS
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- affected_industries: financial_services
- affected_products: AWS
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
TLDR This research uncovers a series of common infrastructure misconfigurations that lead to severe security vulnerabilities: authentication bypass through Akamai Pragma variable disclosure, platform-
```

#### Full body

```
Pwned as intended: weaponizing documentation at scale Zakhar Fedotkin Researcher @zakfedotkin Published: Saturday, 12 December 2026 at 17:00 UTC Updated: Tuesday, 15 December 2026 at 13:09 UTC TLDR This research uncovers a series of common infrastructure misconfigurations that lead to severe security vulnerabilities: authentication bypass through Akamai Pragma variable disclosure, platform-wide XSS by chaining Akamai EdgeWorkers SSRF with a CSP bypass, and full read/write access to cloud storage through Akamai NetStorage misconfigurations, DoS and blind XSS through Envoy internal headers, XSS through AWS S3 GetObject response overrides. Table of contents AWS S3 GetObject Methodology Case study: Envoy internal requests Case Study: Akamai environment variables EdgeWorkers script debugging EdgeWorkers SSRF Bypassing Content Security Policy Full control over the failover response NetStorage API keys exposure Open-Source Tool Defence and Takeaways AWS S3 GetObject While working on my " Bypassing WAFs with the phantom $Version cookie " research, I came across a library that uses HTTP query parameters to control AWS S3 response headers such as Content-Type, Cache-Control, etc. The AWS documentation includes a warning about this behavior: When you use these parameters, you must sign the request by using either an Authorization header or a presigned URL. These parameters cannot be used with an unsigned (anonymous) request. This gave me an idea: what if a proxy sitting in front of AWS S3 signs arbitrary GetObject requests using its own credentials? To test this hypothesis, I created a simple scan check that sends GET requests with the response-content-type parameter to identify websites that support this feature. Surprisingly, it worked on a large number of targets. Let's take this hilarious example from a banking application, where we can turn a harmless JavaScript file into an HTML page that triggers an alert with a single request: GET /vendor.js? response-content-type=text/html HTTP/1.1 You may wonder how this works. And the answer is AngularJS . An old version of the framework literally contains an XSS gadget in its string constants: inertBodyElement.innerHTML = '<svg><p><style><img src="</style><img src=x onerror= alert(1) //">' ; Because we control the response Content-Type, the browser interprets the JavaScript file as HTML and executes the alert() function. Of course, triggering an alert in a JavaScript bundle is relatively harmless by itself. However, the impact becomes much more serious when applications store user-controlled content on cloud storage services such as AWS S3 and proxy blindly sign arbitrary URL parameters. Let's take a look at file upload case study. Server generates the download link to the file in format: Location: https://redacted.com/attachment/<id>?response-content-disposition=attachment;filename=file&response-content-type=application/octet-stream Normally, when a user clicks the link, the browser downloads the file. However, response header overrides can change this behavior and cause the browser to render the file as HTML instead. By itself, this might not look particularly dangerous. But there is another infrastructure component involved - Varnish. The interesting part is that the response override parameters are excluded from the cache key, even though they change the response. As a result, the modified by parameters response-content-disposition=inline and response-content-type=text/html a response can be cached and served to other users visiting the original release asset URL. GET /attachment/<id> Host: redacted.com HTTP/2 200 OK Via: 1.1 varnish, 1.1 varnish X-Cache: HIT, HIT Content-Disposition: inline Content-Type: text/html file content here... While AWS restricts response overrides to a predefined set of headers, Wasabi takes this feature to a whole new level. According to its documentation : Any header in the GET object request that starts with "response-" will be returned as a response header (
```

#### Corroborating sources (1)

- **PortSwigger Research** (offensive_vulnerability_research)
  - Title: Pwned as intended: weaponizing documentation at scale
  - Published: 2026-12-12T17:00:00+00:00
  - Link: https://portswigger.net/research/pwned-as-intended
  - Summary: TLDR This research uncovers a series of common infrastructure misconfigurations that lead to severe security vulnerabilities: authentication bypass through Akamai Pragma variable disclosure, platform-

### Cluster 70dd5213bc — score 18

- Title: Schneider Electric Google Brotli Decoder
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-03
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-111497

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-111497
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-111497
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Schneider Electric is aware of a critical vulnerability, commonly referred to as Node2Shell, Brotli2Shell, HTTP2Shell, or Broccoli2Shell, affecting the Google Brotli decompression library. This vulnerability impacts several third-party software components, including Node.js and Microsoft .NET, used in Schneider Electric products. Successful exploitation of this vulnerability could allow an unauthenticated attacker to cause a denial of service, disclose sensitive information, or potentially execute arbitrary code. This could result in disruption of normal system operations, reduced product availability, or compromise of affected systems. Schneider Electric has identified potentially affected products and is providing remediation and mitigation guidance to help customers reduce their exposure. The following versions of Schneider Electric Google Brotli Decoder are affected: CIPOptimize vers:intdot/25.1|26.1 (CVE-2026-111497) Easy Modicon M310 vers:all/* (CVE-2026-111497)
```

#### Full body

```
ICS Advisory Schneider Electric Google Brotli Decoder Release Date December 15, 2026 Alert Code ICSA-26-349-03 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Schneider Electric is aware of a critical vulnerability, commonly referred to as Node2Shell, Brotli2Shell, HTTP2Shell, or Broccoli2Shell, affecting the Google Brotli decompression library. This vulnerability impacts several third-party software components, including Node.js and Microsoft .NET, used in Schneider Electric products. Successful exploitation of this vulnerability could allow an unauthenticated attacker to cause a denial of service, disclose sensitive information, or potentially execute arbitrary code. This could result in disruption of normal system operations, reduced product availability, or compromise of affected systems. Schneider Electric has identified potentially affected products and is providing remediation and mitigation guidance to help customers reduce their exposure. The following versions of Schneider Electric Google Brotli Decoder are affected: CIPOptimize vers:intdot/25.1|26.1 (CVE-2026-111497) Easy Modicon M310 vers:all/* (CVE-2026-111497) Modicon Device Manager vers:all/* (CVE-2026-111497) EcoStruxure™ Automation Expert Platform vers:all/* (CVE-2026-111497) EcoStruxure™ Automation Expert vers:all/* (CVE-2026-111497) EcoStruxure™ Machine Expert vers:all/* (CVE-2026-111497) EcoSUI WebHMI vers:intdot/<5.1.0.0, 5.1.0.0 (CVE-2026-111497) Cybersecurity Application Platform vers:all/* (CVE-2026-111497) Plant iT vers:intdot/>=9.70 (CVE-2026-111497) Plant Integrate iT vers:intdot/>=9.70 (CVE-2026-111497) Plant iT LMS vers:intdot/>=4.0 (CVE-2026-111497) PowerLogic Engineering Suite (PLES) vers:all/* (CVE-2026-111497) Pro-face GP6000 Advanced vers:all/* (CVE-2026-111497) Pro-face GP-Pro EX vers:intdot/>=5.02.100 (CVE-2026-111497) Pro-face PSA6000/ Harmony PSA6 vers:all/* (CVE-2026-111497) Pro-face PS6000 / Harmony P6 Only_Windows_11 (CVE-2026-111497) Pro-face GPW6000/ Harmony GTW6 vers:all/* (CVE-2026-111497) Pro-face STW6000 / Harmony STW6 vers:all/* (CVE-2026-111497) EcoStruxure Charging Configuration Tool vers:all/* (CVE-2026-111497) SpaceLogic Advanced Display vers:all/* (CVE-2026-111497) CVSS Vendor Equipment v3 9.8 Schneider Electric CIPOptimize 1 Vulnerability Out-of-bounds Write Background Critical Infrastructure Sectors: Energy, Critical Manufacturing, Commercial Facilities Countries/Areas Deployed: Worldwide Company Headquarters Location: France Vulnerabilities CVE-2026-111497 A CWE-787: Out-of-bounds Write vulnerability in the Brotli decoder (c/dec/decode.c) in Google Brotli versions 1.0.3 through 1.2.0 on all platforms allows a remote unauthenticated attacker to corrupt adjacent decoder state memory, disclose sensitive memory contents, cause a denial of service, or potentially execute arbitrary code using a crafted Brotli-compressed stream. Additional information about CVE-2026-111497 can be found here: https://www.cve.org/CVERecord?id=CVE-2026-111497 Read More 20 Affected Products CIPOptimize Versions 25.1 and 26.1 Product Status: fixed, known_affected Remediations Mitigation Remediation for this vulnerability is planned for future versions of CIPOptimize. This document will be updated when remediation becomes available. In the meantime, ensure the following mitigations are implemented to reduce the risk of exploitation: • Apply network segmentation and appropriate access controls to engineering workstations so that connectivity is restricted to authorized users and trusted systems. Easy Modicon M310 All versions Product Status: fixed, known_affected Remediations Mitigation Remediation for this vulnerability is planned for future versions of Easy Modicon M310. This document will be updated when remediation becomes available. In the meantime, ensure the following mitigations are implemented to reduce the risk of exploitation: • Apply network segmentation and appropriate access control
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Schneider Electric Google Brotli Decoder
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-03
  - Summary: View CSAF Summary Schneider Electric is aware of a critical vulnerability, commonly referred to as Node2Shell, Brotli2Shell, HTTP2Shell, or Broccoli2Shell, affecting the Google Brotli decompression library. This vulnerability impacts several third-party software components, including Node.js and Microsoft .NET, used in Schneider Electric products. Successful exploitation of this vulnerability could allow an unauthenticated attacker to cause a denial of service, disclose sensitive information, or potentially execute arbitrary code. This could result in disruption of normal system operations, reduced product availability, or compromise of affected systems. Schneider Electric has identified potentially affected products and is providing remediation and mitigation guidance to help customers reduce their exposure. The following versions of Schneider Electric Google Brotli Decoder are affected: CIPOptimize vers:intdot/25.1|26.1 (CVE-2026-111497) Easy Modicon M310 vers:all/* (CVE-2026-111497)

### Cluster 856d124928 — score 18

- Title: Siemens SCALANCE LPE9403 and LPE9423
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-10
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-101197, CVE-2026-101198

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-101197, CVE-2026-101198
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-101197, CVE-2026-101198
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary SCALANCE LPE9403 and LPE9423 with Firmware ≤ V5.0 contain memory corruption vulnerabilities. This could allow an unauthenticated attacker with adjacent network access to cause a denial-of-service condition. Siemens recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SCALANCE LPE9403 and LPE9423 are affected: SCALANCE LPE9403 (6GK5998-3GS00-2AC2) vers:all/* (CVE-2026-101197, CVE-2026-101198) SCALANCE LPE9423 (6GK5998-3GS10-2AC2) vers:all/* (CVE-2026-101197, CVE-2026-101198) CVSS Vendor Equipment v3 7.1 Siemens SCALANCE LPE9403 (6GK5998-3GS00-2AC2) 2 Vulnerabilities Out-of-bounds Write, Integer Underflow (Wrap or Wraparound) Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-101197 The affected application is vulnerable to an out-of-bounds write due to insufficient validation of input
```

#### Full body

```
ICS Advisory Siemens SCALANCE LPE9403 and LPE9423 Release Date December 15, 2026 Alert Code ICSA-26-349-10 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary SCALANCE LPE9403 and LPE9423 with Firmware ≤ V5.0 contain memory corruption vulnerabilities. This could allow an unauthenticated attacker with adjacent network access to cause a denial-of-service condition. Siemens recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SCALANCE LPE9403 and LPE9423 are affected: SCALANCE LPE9403 (6GK5998-3GS00-2AC2) vers:all/* (CVE-2026-101197, CVE-2026-101198) SCALANCE LPE9423 (6GK5998-3GS10-2AC2) vers:all/* (CVE-2026-101197, CVE-2026-101198) CVSS Vendor Equipment v3 7.1 Siemens SCALANCE LPE9403 (6GK5998-3GS00-2AC2) 2 Vulnerabilities Out-of-bounds Write, Integer Underflow (Wrap or Wraparound) Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-101197 The affected application is vulnerable to an out-of-bounds write due to insufficient validation of input length. This could allow an unauthenticated attacker with adjacent network access to corrupt memory and cause a denial-of-service condition. Read More 2 Affected Products SCALANCE LPE9403 (6GK5998-3GS00-2AC2) Product Status: known_affected Remediations Mitigation Configure DCP in read-only mode using "sudo ipconfig –dcp=ro", as described in the official product manual. This prevents exploitation via the affected DCP functionality. Additionally, DCP is automatically switched to read-only mode after the first device login, consistent with the behaviour of our switch devices. No fix planned Currently no fix is planned SCALANCE LPE9423 (6GK5998-3GS10-2AC2) Product Status: known_affected Remediations Mitigation Configure DCP in read-only mode using "sudo ipconfig –dcp=ro", as described in the official product manual. This prevents exploitation via the affected DCP functionality. Additionally, DCP is automatically switched to read-only mode after the first device login, consistent with the behaviour of our switch devices. None available Currently no fix is available Additional Metrics Relevant CWE: CWE-787 Out-of-bounds Write CVSS Version Base Score Base Severity Vector String 3.1 7.1 HIGH CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:H View CVE Details CVE-2026-101198 The affected application is vulnerable to an integer underflow due to insufficient validation of input length. This could allow an unathenticated attacker with adjacent network access to cause a denial-of-service condition. Read More 4 Affected Products SCALANCE LPE9403 (6GK5998-3GS00-2AC2) Product Status: known_affected Remediations Mitigation Configure DCP in read-only mode using "sudo ipconfig –dcp=ro", as described in the official product manual. This prevents exploitation via the affected DCP functionality. Additionally, DCP is automatically switched to read-only mode after the first device login, consistent with the behaviour of our switch devices. No fix planned Currently no fix is planned SCALANCE LPE9423 (6GK5998-3GS10-2AC2) Product Status: known_affected Remediations Mitigation Configure DCP in read-only mode using "sudo ipconfig –dcp=ro", as described in the official product manual. This prevents exploitation via the affected DCP functionality. Additionally, DCP is automatically switched to read-only mode after the first device login, consistent with the behaviour of our switch devices. None available Currently no fix is available SCALANCE LPE9403 (6GK5998-3GS00-2AC2) Product Status: known_affected Remediations Mitigation Configure DCP in read-only mode using "sudo ipconfig –dcp=ro", as described in the official product manual. This prevents exploitation via the affected DCP functionality. Additionally, DCP is automatically switched to read-only mode after the first device login, consiste
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SCALANCE LPE9403 and LPE9423
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-10
  - Summary: View CSAF Summary SCALANCE LPE9403 and LPE9423 with Firmware ≤ V5.0 contain memory corruption vulnerabilities. This could allow an unauthenticated attacker with adjacent network access to cause a denial-of-service condition. Siemens recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SCALANCE LPE9403 and LPE9423 are affected: SCALANCE LPE9403 (6GK5998-3GS00-2AC2) vers:all/* (CVE-2026-101197, CVE-2026-101198) SCALANCE LPE9423 (6GK5998-3GS10-2AC2) vers:all/* (CVE-2026-101197, CVE-2026-101198) CVSS Vendor Equipment v3 7.1 Siemens SCALANCE LPE9403 (6GK5998-3GS00-2AC2) 2 Vulnerabilities Out-of-bounds Write, Integer Underflow (Wrap or Wraparound) Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-101197 The affected application is vulnerable to an out-of-bounds write due to insufficient validation of input

### Cluster 375904b455 — score 18

- Title: Advance Care IP Nurse Call System
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-349-01
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-146700

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, healthcare, manufacturing_industrial
- cve_ids: CVE-2026-146700
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: healthcare, critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-146700
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated remote attacker to modify the device settings. The following versions of Advance Care IP Nurse Call System are affected: IP Nurse Call System (web management interface) vers:all/* (CVE-2026-146700) CVSS Vendor Equipment v3 5.3 Advance Care IP Nurse Call System (web management interface) 1 Vulnerability Missing Authorization Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Australia, New Zealand, Singapore, and Canada Company Headquarters Location: Australia Vulnerabilities CVE-2026-146700 The Advance Care IP Nurse Call System web management interface contains a missing authorization vulnerability. Certain configuration functions do not enforce authentication, which could allow an unauthenticated remote attacker to modify device settings, including the system time. Read More 1 Affected Product Advance Care IP Nurse Call System (web management i
```

#### Full body

```
ICS Medical Advisory Advance Care IP Nurse Call System Release Date December 15, 2026 Alert Code ICSMA-26-349-01 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated remote attacker to modify the device settings. The following versions of Advance Care IP Nurse Call System are affected: IP Nurse Call System (web management interface) vers:all/* (CVE-2026-146700) CVSS Vendor Equipment v3 5.3 Advance Care IP Nurse Call System (web management interface) 1 Vulnerability Missing Authorization Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Australia, New Zealand, Singapore, and Canada Company Headquarters Location: Australia Vulnerabilities CVE-2026-146700 The Advance Care IP Nurse Call System web management interface contains a missing authorization vulnerability. Certain configuration functions do not enforce authentication, which could allow an unauthenticated remote attacker to modify device settings, including the system time. Read More 1 Affected Product Advance Care IP Nurse Call System (web management interface) vers:all/* Product Status: known_affected Remediations None available Advance Care has not responded to requests to work with CISA to mitigate this vulnerability. User are encouraged to contact Advance Care customer support for additional information. https://www.advancecare.com.au/contact Additional Metrics Relevant CWE: CWE-862 Missing Authorization CVSS Version Base Score Base Severity Vector String 3.1 5.3 MEDIUM CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:N 4.0 6.9 MEDIUM CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:L/VA:N/SC:N/SI:N/SA:N View CVE Details Acknowledgments Souvik Kandar reported this vulnerability to CISA. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer to Avoiding Social Engineering and Phishing Attacks for more information on social engineering attacks. No known public exploitation specifically targeting these vulnerabilities has been reported to CISA at this time. Revision History Initial Release Date: 2026-12-15 Date Revision
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Advance Care IP Nurse Call System
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-349-01
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated remote attacker to modify the device settings. The following versions of Advance Care IP Nurse Call System are affected: IP Nurse Call System (web management interface) vers:all/* (CVE-2026-146700) CVSS Vendor Equipment v3 5.3 Advance Care IP Nurse Call System (web management interface) 1 Vulnerability Missing Authorization Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Australia, New Zealand, Singapore, and Canada Company Headquarters Location: Australia Vulnerabilities CVE-2026-146700 The Advance Care IP Nurse Call System web management interface contains a missing authorization vulnerability. Certain configuration functions do not enforce authentication, which could allow an unauthenticated remote attacker to modify device settings, including the system time. Read More 1 Affected Product Advance Care IP Nurse Call System (web management i

### Cluster bb522fb571 — score 18

- Title: Siemens SIMATIC S7 PLCs Web Server
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-14
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-64978, CVE-2026-64979

#### Cluster taxonomy (union across members)
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-64978, CVE-2026-64979
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-64978, CVE-2026-64979
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary SIMATIC S7-1500 devices contain two HTTP request smuggling vulnerabilities in the integrated web server that could allow an unauthenticated remote attacker to cause HTTP request desynchronization when the affected devices are deployed behind an intermediate HTTP proxy. This could potentially compromise the confidentiality and integrity of affected systems. Deployments where the web server is accessed directly without an intermediate HTTP proxy are not affected. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7 PLCs Web Server are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-649
```

#### Full body

```
ICS Advisory Siemens SIMATIC S7 PLCs Web Server Release Date December 15, 2026 Alert Code ICSA-26-349-14 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary SIMATIC S7-1500 devices contain two HTTP request smuggling vulnerabilities in the integrated web server that could allow an unauthenticated remote attacker to cause HTTP request desynchronization when the affected devices are deployed behind an intermediate HTTP proxy. This could potentially compromise the confidentiality and integrity of affected systems. Deployments where the web server is accessed directly without an intermediate HTTP proxy are not affected. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7 PLCs Web Server are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ00-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ01-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SK03-0AB0) vers:intdot/<4.2.0 (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DJ00-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DJ01-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DK03-0AB0) vers:intdot/<4.2.0 (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SK00-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SK01-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SM03-0AB0) vers:intdot/<4.2.0 (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DK00-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DK01-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DM03-0AB0) vers:intdot/<4.2.0 (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1514SP F-2 PN (6ES7514-2SN03-0AB0) vers:intdot/<4.2.0 (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1514SP-2 PN (6ES7514-2DN03-0AB0) vers:intdot/<4.2.0 (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1514SPT F-2 PN (6ES7514-2WN03-0AB0) vers:intdot/<4.2.0 (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP CPU 1514SPT-2 PN (6ES7514-2VN03-0AB0) vers:intdot/<4.2.0 (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP Open Controller CPU 1515SP PC (incl. SIPLUS variants) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V2 CPUs - Windows OS vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V3 CPUs - Industrial OS vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V3 CPUs - Windows OS vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 (incl. SIPLUS variants) V2 CPUs - Windows OS vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 (incl. SIPLUS variants) V3 CPUs - Industrial OS vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 (incl. SIPLUS variants) V3 CPUs - Windows OS vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 V4 CPUs vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC S7-1200 G2 CPU 1212C AC/DC/RLY (6ES7212-1BG50-0XB0) vers:intdot/<4.2 (CVE-2026-64978, CVE-2026-64979) S
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SIMATIC S7 PLCs Web Server
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-14
  - Summary: View CSAF Summary SIMATIC S7-1500 devices contain two HTTP request smuggling vulnerabilities in the integrated web server that could allow an unauthenticated remote attacker to cause HTTP request desynchronization when the affected devices are deployed behind an intermediate HTTP proxy. This could potentially compromise the confidentiality and integrity of affected systems. Deployments where the web server is accessed directly without an intermediate HTTP proxy are not affected. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7 PLCs Web Server are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-64979) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-64978, CVE-2026-649

### Cluster 27bd5fff19 — score 18

- Title: Siemens SIMATIC S7-1500
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-15
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-136161, CVE-2026-136162

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-136161, CVE-2026-136162
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-136161, CVE-2026-136162
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary SIMATIC S7-1500 devices contain two vulnerabilities in PUT/GET and BRCV SFB that could allow an unauthenticated remote attacker to disclose unintended memory contents or cause a denial-of-service condition, potentially compromising the confidentiality and availability of affected devices. Siemens has released new firmware versions for affected products and recommends updating to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7-1500 are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ00-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ01-0AB0) vers:all/* (CVE-2026-
```

#### Full body

```
ICS Advisory Siemens SIMATIC S7-1500 Release Date December 15, 2026 Alert Code ICSA-26-349-15 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary SIMATIC S7-1500 devices contain two vulnerabilities in PUT/GET and BRCV SFB that could allow an unauthenticated remote attacker to disclose unintended memory contents or cause a denial-of-service condition, potentially compromising the confidentiality and availability of affected devices. Siemens has released new firmware versions for affected products and recommends updating to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7-1500 are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ00-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ01-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SK03-0AB0) vers:intdot/<4.2.0 (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DJ00-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DJ01-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DK03-0AB0) vers:intdot/<4.2.0 (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SK00-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SK01-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SM03-0AB0) vers:intdot/<4.2.0 (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DK00-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DK01-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DM03-0AB0) vers:intdot/<4.2.0 (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1514SP F-2 PN (6ES7514-2SN03-0AB0) vers:intdot/<4.2.0 (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1514SP-2 PN (6ES7514-2DN03-0AB0) vers:intdot/<4.2.0 (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1514SPT F-2 PN (6ES7514-2WN03-0AB0) vers:intdot/<4.2.0 (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1514SPT-2 PN (6ES7514-2VN03-0AB0) vers:intdot/<4.2.0 (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP Open Controller CPU 1515SP PC (incl. SIPLUS variants) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V2 CPUs - Windows OS vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V3 CPUs - Industrial OS vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V3 CPUs - Windows OS vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 (incl. SIPLUS variants) V2 CPUs - Windows OS vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 (incl. SIPLUS variants) V3 CPUs - Industrial OS vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 (incl. SIPLUS variants) V3 CPUs - Windows OS vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 V4 CPUs vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC S7-1200 G2 CPU 1212C AC/DC/RLY (6ES7212-1BG50-0XB0) vers:intdot/<4.2 (CVE-2026-136161) SIMATIC S7-1200 G2 CPU 1212C DC/DC/DC (6ES7212-1AG50-0XB0) vers:intdot/<4.2 (CVE-2026-136161) SIMATIC S7-1200 G2 CPU 1212C DC/DC/RLY (6ES7212-1HG50-0XB0) vers:int
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SIMATIC S7-1500
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-15
  - Summary: View CSAF Summary SIMATIC S7-1500 devices contain two vulnerabilities in PUT/GET and BRCV SFB that could allow an unauthenticated remote attacker to disclose unintended memory contents or cause a denial-of-service condition, potentially compromising the confidentiality and availability of affected devices. Siemens has released new firmware versions for affected products and recommends updating to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7-1500 are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ00-0AB0) vers:all/* (CVE-2026-136161, CVE-2026-136162) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ01-0AB0) vers:all/* (CVE-2026-

### Cluster 08e72f13cf — score 18

- Title: Sunhillo Sureline
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-05
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-105819, CVE-2026-112350, CVE-2026-112351, CVE-2026-112352, CVE-2026-119676

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-105819, CVE-2026-112350, CVE-2026-112351, CVE-2026-112352, CVE-2026-119676
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-105819, CVE-2026-112350, CVE-2026-112351, CVE-2026-112352, CVE-2026-119676
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could result in unauthenticated access, execution of arbitrary commands, and data exfiltration on the target device. The following versions of Sunhillo Sureline are affected: Sureline <9.1.5 (CVE-2026-105819, CVE-2026-112350, CVE-2026-112351, CVE-2026-112352, CVE-2026-119676, CVE-2026-91031) CVSS Vendor Equipment v3 9.8 Sunhillo Sureline 5 Vulnerabilities Use of Hard-coded Credentials, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection'), Reliance on Cookies without Validation and Integrity Checking, Improper Neutralization of Special Elements used in a Command ('Command Injection') Background Critical Infrastructure Sectors: Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-105819 Sunhillo Sureline devices ship w
```

#### Full body

```
ICS Advisory Sunhillo Sureline Release Date December 10, 2026 Alert Code ICSA-26-344-05 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could result in unauthenticated access, execution of arbitrary commands, and data exfiltration on the target device. The following versions of Sunhillo Sureline are affected: Sureline <9.1.5 (CVE-2026-105819, CVE-2026-112350, CVE-2026-112351, CVE-2026-112352, CVE-2026-119676, CVE-2026-91031) CVSS Vendor Equipment v3 9.8 Sunhillo Sureline 5 Vulnerabilities Use of Hard-coded Credentials, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection'), Reliance on Cookies without Validation and Integrity Checking, Improper Neutralization of Special Elements used in a Command ('Command Injection') Background Critical Infrastructure Sectors: Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-105819 Sunhillo Sureline devices ship with a hard-coded secret used to compute the expected response to a challenge in the text-based technical support menu. Because the secret is a single static value identical across all firmware builds and devices, any user who can reach the menu, regardless of permission level, can compute the required response string and break out to an interactive shell running as root. This menu can be accessed through SSH, telnet, or serial console. Read More 1 Affected Product Sunhillo Sureline <9.1.5 Product Status: known_affected Remediations Vendor fix Sunhillo states that all vulnerabilities are patched in version 9.1.5. Sunhillo recommends that users upgrade to version 9.1.5 to address all vulnerabilities. For further information, please contact Sunhillo at the support center available here: https://www.sunhillo.com/support/. Additional Metrics Relevant CWE: CWE-798 Use of Hard-coded Credentials CVSS Version Base Score Base Severity Vector String 3.1 8.3 HIGH CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:L 4.0 8.6 HIGH CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details CVE-2026-112350 Sunhillo SureLine before 9.1.5 contains a path traversal vulnerability in the radarUpdater.cgi endpoint that allows unauthenticated remote attackers to read arbitrary files with root privileges due to missing authentication checks and insufficient sanitization of the filename parameter. Attackers can use directory traversal sequences to access sensitive files such as /etc/shadow, the web user database, the root SSH private key, and the device's TLS private key, leading to full system compromise. Read More 2 Affected Products Sunhillo Sureline <9.1.5 Product Status: known_affected Remediations Vendor fix Sunhillo states that all vulnerabilities are patched in version 9.1.5. Sunhillo recommends that users upgrade to version 9.1.5 to address all vulnerabilities. For further information, please contact Sunhillo at the support center available here: https://www.sunhillo.com/support/. Sunhillo Sureline <9.1.5 Product Status: known_affected Remediations Vendor fix Sunhillo states that all vulnerabilities are patched in version 9.1.5. Sunhillo recommends that users upgrade to version 9.1.5 to address all vulnerabilities. For further information, please contact Sunhillo at the support center available here: https://www.sunhillo.com/support/. Additional Metrics Relevant CWE: CWE-22 Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') CVSS Version Base Score Base Severity Vector String 3.1 7.5 HIGH CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N 4.0 8.7 HIGH CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N View CVE Details CVE-2026-112351 Sunhillo SureLine before 9.1.5 contains an OS command injection vulnerability in the networkDiag.cgi endpoint th
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Sunhillo Sureline
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-05
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could result in unauthenticated access, execution of arbitrary commands, and data exfiltration on the target device. The following versions of Sunhillo Sureline are affected: Sureline <9.1.5 (CVE-2026-105819, CVE-2026-112350, CVE-2026-112351, CVE-2026-112352, CVE-2026-119676, CVE-2026-91031) CVSS Vendor Equipment v3 9.8 Sunhillo Sureline 5 Vulnerabilities Use of Hard-coded Credentials, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection'), Reliance on Cookies without Validation and Integrity Checking, Improper Neutralization of Special Elements used in a Command ('Command Injection') Background Critical Infrastructure Sectors: Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-105819 Sunhillo Sureline devices ship w

### Cluster 900ac5a4d8 — score 17

- Title: Breaking the Document-Service Boundary: SSRF and Remote Code Execution in Zimbra (Part 3)
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-10T13:13:46+00:00
- Link: https://www.rapid7.com/blog/post/ve-zimbra-document-service-ssrf-and-rce-part-3
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-93632, CVE-2026-93643, CVE-2026-93644, CVE-2026-93646
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-93632, CVE-2026-93644, CVE-2026-93643, CVE-2026-93646
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Overview Rapid7 reported more than 80 vulnerabilities during its assessment of Zimbra Collaboration Suite (ZCS). Today we are publishing Part 3 of our four-part blog series about the findings. Part 1 covered account compromise, email impersonation and unauthorized mailbox access. Part 2 covered calendar forgery, stored cross-site scripting (XSS) and persistent mailbox delegation. This third part examines four vulnerabilities in Zimbra's external-account and document-editing services. These flaws allow server-side request forgery (SSRF), arbitrary file writes and two independent routes to command execution as the zimbra operating-system account. An existing public Office document can expose the document-service flaws without a Zimbra account. An ordinary mailbox account provides a second route, while stored XSS can reach the same operations through a recipient's signed-in browser. Selected document-service findings and attack chains appeared in our September BruCON presentation, Signed,
```

#### Full body

```
Vulnerability Disclosure Breaking the Document-Service Boundary: SSRF and Remote Code Execution in Zimbra (Part 3) Jonah Burgess Dec 10, 2026 | Last updated on Dec 10, 2026 | 26 min read Breaking the Document-Service Boundary: SSRF and Remote Code Execution in Zimbra (Part 3) Table of contents Breaking the Document-Service Boundary: SSRF and Remote Code Execution in Zimbra (Part 3) Table of contents Overview Rapid7 reported more than 80 vulnerabilities during its assessment of Zimbra Collaboration Suite (ZCS). Today we are publishing Part 3 of our four-part blog series about the findings. Part 1 covered account compromise, email impersonation and unauthorized mailbox access. Part 2 covered calendar forgery, stored cross-site scripting (XSS) and persistent mailbox delegation. This third part examines four vulnerabilities in Zimbra's external-account and document-editing services. These flaws allow server-side request forgery (SSRF), arbitrary file writes and two independent routes to command execution as the zimbra operating-system account. An existing public Office document can expose the document-service flaws without a Zimbra account. An ordinary mailbox account provides a second route, while stored XSS can reach the same operations through a recipient's signed-in browser. Selected document-service findings and attack chains appeared in our September BruCON presentation, Signed, Sealed, Compromised: Weaponizing Enterprise Mail Infrastructure . Part 4 of this blog series, scheduled for December 17, will cover local privilege escalation from zimbra to root . The live technical tracker contains the complete analyses, PoCs and attack chains. CVE Finding Rapid7 CVSS Patch status CVE-2026-93632 DataSource connection-test SSRF 5.0 Medium No public fix through 10.1.22 CVE-2026-93644 Response-readable OnlyOffice SSRF 5.3 Medium No public fix through 10.1.22 CVE-2026-93643 OnlyOffice arbitrary write and RCE Anonymous: 9.8 Critical Authenticated: 8.8 High 10.1.21 blocks the demonstrated library write; administrator-run zmfixperms -e restores vulnerable ownership CVE-2026-93646 Editor token accepted by DocBuilder Anonymous: 9.8 Critical Authenticated: 8.8 High ZCS 10.1.21 blocks the public proxy route Product description Zimbra Collaboration Suite is a self-hosted platform for email, calendars, contacts, tasks and file sharing. Its commercial server is sold as Network Edition, with Standard and Professional user licences. Users access their mailboxes through the Classic or Modern web client, and can connect external mail and calendar accounts using settings that Zimbra stores as DataSources. Briefcase is Zimbra's file-storage and sharing feature. In the Network Edition releases examined here, users could open supported Office documents through a bundled OnlyOffice DocumentServer. Zimbra decided who could access the document and issued the editor token; OnlyOffice handled conversion and editing. Testing setup We tested all four findings on ZCS 10.1.16 and 10.1.22 Network Edition running Ubuntu 22.04. The tracker contains the affected-version details and patch analysis. Impact An ordinary mailbox user can make Zimbra connect to hosts and ports available only from the mailbox server, exposing internal services through timing, protocol errors and HTTP status codes. The OnlyOffice flaws require an editor token. An ordinary account can obtain one for its own document; a public Briefcase document supplies a guest token without a login. That token can be reused to retrieve internal HTTP responses, write chosen files or run JavaScript programs through OnlyOffice's DocBuilder service. The two write paths both lead to command execution as zimbra . Our investigation of Zimbra's document-service integration led to later research into ONLYOFFICE Docs , covering five findings that we reported directly to ONLYOFFICE. DataSource connection-test SSRF (CVE-2026-93632) CVE-2026-93632 affects the connection test for external IMAP, POP3, SMTP and CalDAV acco
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Breaking the Document-Service Boundary: SSRF and Remote Code Execution in Zimbra (Part 3)
  - Published: 2026-12-10T13:13:46+00:00
  - Link: https://www.rapid7.com/blog/post/ve-zimbra-document-service-ssrf-and-rce-part-3
  - Summary: Overview Rapid7 reported more than 80 vulnerabilities during its assessment of Zimbra Collaboration Suite (ZCS). Today we are publishing Part 3 of our four-part blog series about the findings. Part 1 covered account compromise, email impersonation and unauthorized mailbox access. Part 2 covered calendar forgery, stored cross-site scripting (XSS) and persistent mailbox delegation. This third part examines four vulnerabilities in Zimbra's external-account and document-editing services. These flaws allow server-side request forgery (SSRF), arbitrary file writes and two independent routes to command execution as the zimbra operating-system account. An existing public Office document can expose the document-service flaws without a Zimbra account. An ordinary mailbox account provides a second route, while stored XSS can reach the same operations through a recipient's signed-in browser. Selected document-service findings and attack chains appeared in our September BruCON presentation, Signed,

### Cluster 0963f5fb00 — score 17

- Title: 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-16T19:42:48+00:00
- Link: https://securelist.com/python-pickle-exploitation/122317/#new_tab
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Kaspersky documented roughly 2,077 unique malicious Python pickle files in eleven months, including reverse shells hidden inside AI model archives that execute the moment the model is loaded The post 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files appeared first on Security Risk Advisors .
```

#### Full body

```
Content menu Close Subscribe Threat Response Table of Contents Reverse shells in AI models Shellcode in PyInstaller files Pickle-based droppers First group: shell scripts in pickle files Second group: downloading a Python-based second stage Malicious pickle file statistics for January through November 2026 Conclusion Indicators of compromise Reverse shells in AI models Shellcode in PyInstaller files Stored in the executable script Downloaded from external servers Shell scripts in pickle files Downloading a Python-based second stage Authors Ilya Martynov The pickle serialization format is popular with Python developers for good reason. First, pickle is part of Python’s standard library, so developers don’t need to add third-party dependencies, and integrating it into any project is straightforward. It can also serialize virtually any object in a Python application: from simple numbers and strings to complex custom classes, abstract syntax trees, and graphs. That versatility makes pickle useful for quickly saving intermediate results, caching data, and sharing state across processes and machines. Under the hood, pickle uses a stack machine. It writes a sequence of instructions, or operations, to a file. During deserialization, those instructions are executed to reconstruct the original objects in memory. Each instruction specifies an action, such as creating an object, setting a reference, or calling a method. This lets pickle rebuild even Python’s most exotic dynamic constructs without an explicit data schema. But that flexibility and power come with a serious security risk. The instructions in a pickle file can include calls to arbitrary code, which makes loading the file a potential attack vector. An attacker who can plant a malicious pickle file can make the program run an arbitrary Python script and gain access to the file system, the network, or other sensitive resources. That’s why the official Python documentation strongly advises using pickle only in fully trusted environments. In this article, we look at several malicious pickle files we found in the wild. Reverse shells in AI models On Hugging Face, which hosts both large enterprise solutions and models built by individual users, you can find models that look legitimate, but when one is loaded into memory, the pickle module runs a malicious script. The script connects to the attacker’s remote server and turns the victim’s computer into part of a botnet or a tool for harvesting sensitive data and spying. One example is an infected model we found (MD5: 24299F5060A6236FF88AB2057F37CCAE, archive name: star23-baller13.tar.gz ). A brief investigation led us to the model’s author, star23 , on Hugging Face. The model is tiny: it has fewer than 10,000 parameters, most likely filled with random data to mimic a legitimate structure. Like most PyTorch models, it comes as an archive – in this case, a gzip-compressed TAR file. When we unpacked it, one file stood out: data.pkl . Model structure Python’s built-in pickletools module shows what happens when data.pkl is deserialized: the malicious string is pushed onto the stack first and immediately executed by builtins.exec . Instructions containing the malicious script in data.pkl After extracting and decoding the malicious string, we found that the script connects to 136.243.156.120[:]53252 and passes any commands it receives from that address to a shell, which runs them on the victim’s device. Malicious script found in data.pkl In Unix-like systems, the script opens a socket connection and then uses os.dup2 to redirect all commands from the server directly to the sh shell it starts by calling pty.spawn . In Windows, the script does much the same using the subprocess library and two helper functions, s2p and p2s , which pipe data into the powershell.exe process it launches. A review of the author’s other uploads showed they were similarly infected. Our products detect all of these samples, including the one analyzed above, as Trojan
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files
  - Published: 2026-12-16T19:42:48+00:00
  - Link: https://securelist.com/python-pickle-exploitation/122317/#new_tab
  - Summary: Kaspersky documented roughly 2,077 unique malicious Python pickle files in eleven months, including reverse shells hidden inside AI model archives that execute the moment the model is loaded The post 🚩 Kaspersky Documents In-the-Wild Python Pickle Abuse Delivering Reverse Shells and Shellcode Through AI Model Files appeared first on Security Risk Advisors .

### Cluster 2c82dec431 — score 17

- Title: Exploited SAP NetWeaver SAML vulnerability hands attackers super user access (CVE-2026-120017)
- Source: Help Net Security (cyber_news_breach_reporting)
- Published: 2026-12-16T15:05:35+00:00
- Link: https://www.helpnetsecurity.com/2026/12/16/exploiting-cve-2026-120017-sap-netweaver-saml-vulnerability/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: CVE-2026-120017

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-120017
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-120017
- urgency_signals: actively_exploited, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Attackers are exploiting CVE-2026-120017, a maximum-severity SAML 2.0 authentication bypass in SAP NetWeaver AS ABAP, Onapsis has warned. Exploitable by remote, unauthenticated attackers, the vulnerability allows them to forge a SAML authentication response and log on as any user of this platform for running business applications. The attackers are using the vulnerability to log in as SAP*, the SAP system super user, and DDIC, the ABAP Dictionary and software logistics super user, according to Onapsis. … More → The post Exploited SAP NetWeaver SAML vulnerability hands attackers super user access (CVE-2026-120017) appeared first on Help Net Security .
```

#### Full body

```
Zeljka Zorz , Editor-in-Chief, Help Net Security December 16, 2026 Share Exploited SAP NetWeaver SAML vulnerability hands attackers super user access (CVE-2026-120017) Attackers are exploiting CVE-2026-120017, a maximum-severity SAML 2.0 authentication bypass in SAP NetWeaver AS ABAP, Onapsis has warned. Exploitable by remote, unauthenticated attackers, the vulnerability allows them to forge a SAML authentication response and log on as any user of this platform for running business applications. The attackers are using the vulnerability to log in as SAP*, the SAP system super user, and DDIC, the ABAP Dictionary and software logistics super user, according to Onapsis. SAP released a patch for the flaw on November 10, 2026. About CVE-2026-120017 When SAML 2.0 single sign-on is enabled, the SAP NetWeaver AS ABAP system relies on an external identity provider (IdP) to verify users’ identity. A user who wants to access an SAP application is sent to the IdP to log in. The IdP then issues a digitally signed SAML response confirming who the user is, and the user’s browser passes it to the SAP system’s Assertion Consumer Service (ACS), the endpoint that receives these responses. The SAP system is supposed to check that the response really came from the trusted IdP and hasn’t been tampered with, then log the user in as the matching SAP user. But CVE-2026-120017 breaks that last step: the system doesn’t sufficiently verify incoming authentication assertions, so it accepts a response that attackers have forged themselves, without the IdP ever being involved. Thus, to exploit the vulnerability, attackers only need: Access to the Assertion Consumer Service (ACS) of the SAP NetWeaver AS ABAP system, or to any ICF service enabled for SAML authentication The name of an existing user. SAP* and DDIC are documented standard privileged users, so attackers don’t have to guess. “Successful exploitation could cause a full system compromise, with the impact potentially extending to connected components and systems beyond the affected system,” SAP says. Exploitation in the wild Onapsis spotted the attacks through its Global Threat Intelligence Network. Exploitation started in the second week of December, roughly a month after SAP released the fix. The requests its researchers observed were automated and used custom user agents, “which points to tooling written for this vulnerability rather than a generic scanner.” Onapsis did not say how many organizations were targeted, whether any of the attacks succeeded, or who is behind them. What to do? “Organizations running SAP NetWeaver AS ABAP with SAML 2.0 single sign-on should apply SAP Security Note #3849308 now, keep SAML endpoints off the Internet where they are not needed, and check exposed systems for signs of compromise,” the company advised . Indicators of compromise can be found in the HTTP access logs of the Internet Communication Manager (ICM), Web Dispatcher or reverse proxy, and in the logon records of the ABAP system. Look for: A metadata fetch followed by a SAML POST (i.e., the attacker first pulls the system’s SAML configuration, then sends a forged response) SAML POSTs without a round trip to the identity provider (IdP) Bursts of SAML POSTs in quick succession SAML logons by SAP standard users such as SAP* and DDIC Post-logon activity made with the impersonated account, such as new users being created, changes to roles and authorizations, and unexpected RFC or web service calls “Legitimate SAML logons have a recognizable shape, so deviations from it stand out,” Onapsis threat researchers commented. They also stressed that patching an already compromised system won’t remove the attackers’ access or undo the changes they may have made, so a thorough investigation and clean-up are a must. More about CVE enterprise Onapsis SAP SAP security vulnerability Share
```

#### Corroborating sources (4)

- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Exploited SAP NetWeaver SAML vulnerability hands attackers super user access (CVE-2026-120017)
  - Published: 2026-12-16T15:05:35+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/16/exploiting-cve-2026-120017-sap-netweaver-saml-vulnerability/
  - Summary: Attackers are exploiting CVE-2026-120017, a maximum-severity SAML 2.0 authentication bypass in SAP NetWeaver AS ABAP, Onapsis has warned. Exploitable by remote, unauthenticated attackers, the vulnerability allows them to forge a SAML authentication response and log on as any user of this platform for running business applications. The attackers are using the vulnerability to log in as SAP*, the SAP system super user, and DDIC, the ABAP Dictionary and software logistics super user, according to Onapsis. … More → The post Exploited SAP NetWeaver SAML vulnerability hands attackers super user access (CVE-2026-120017) appeared first on Help Net Security .
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Max-Severity SAP NetWeaver Vulnerability Exploited in Attacks
  - Published: 2026-12-16T11:18:31+00:00
  - Link: https://www.securityweek.com/max-severity-sap-netweaver-vulnerability-exploited-in-attacks/
  - Summary: CVE-2026-120017 is a missing authentication bug that could allow unauthenticated attackers to fully compromise vulnerable systems. The post Max-Severity SAP NetWeaver Vulnerability Exploited in Attacks appeared first on SecurityWeek .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts
  - Published: 2026-12-16T10:24:02+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-cvss-100-sap-netweaver.html
  - Summary: Threat actors are actively exploiting a now-patched, maximum-severity security flaw impacting the SAP NetWeaver AS ABAP and ABAP Platform, according to Onapsis. The vulnerability in question is CVE-2026-120017 (CVSS score: 10.0), which relates to a case of missing authentication in SAP NetWeaver AS ABAP and ABAP Platform. It was patched by SAP last month. "SAP NetWeaver AS ABAP and ABAP
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Attackers exploit max-severity SAP NetWeaver flaw to forge administrator logins
  - Published: 2026-12-16T14:54:12+00:00
  - Link: https://securityaffairs.com/205717/uncategorized/attackers-exploit-max-severity-sap-netweaver-flaw-to-forge-administrator-logins.html
  - Summary: Attackers exploit a critical SAP NetWeaver flaw to forge SAML logins and impersonate privileged users, Onapsis warns. Attackers are exploiting a patched, maximum-severity flaw, tracked as CVE-2026-120017 (CVSS score: 10.0), in SAP NetWeaver AS ABAP and ABAP Platform, according to Onapsis. The software giant fixed it last month, and the attacks started a few weeks […]

### Cluster 8e5893b566 — score 17

- Title: Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-17T07:14:15+00:00
- Link: https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Drupal

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Drupal
- cve_ids: CVE-2026-154269, CVE-2026-154272
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Drupal
- cve_ids: CVE-2026-154269, CVE-2026-154272
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Attackers are exploiting a critical vulnerability in Drupal's core JSON:API module that can expose restricted site data, the Drupal security team said yesterday. The module gives applications a web interface to site content, and only sites with it installed are affected. Fixed versions were released yesterday for the three supported branches and, as an exception, for Drupal 10, which reached
```

#### Full body

```
Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data  Swati Khandelwal  Dec 17, 2026 Vulnerability / Web Security Attackers are exploiting a critical vulnerability in Drupal 's core JSON:API module that can expose restricted site data, the Drupal security team said yesterday. The module gives applications a web interface to site content, and only sites with it installed are affected. Fixed versions were released yesterday for the three supported branches and, as an exception, for Drupal 10, which reached end of life late last week. The content management system project urged Drupal 10 sites to install the one-off update and then move to a supported release as soon as possible. The flaw, tracked as CVE-2026-154269 , comes from insufficient access checks in the module and can be exploited without logging in. The team has not said how many sites were attacked, when the attacks began, or what data was taken. "This issue is being exploited in the wild," the team said in its security advisory , which rates the flaw critical, 17 out of 25 on the project's own severity scale . The flaw is classified as information disclosure: attackers can read some data that should not be public. The advisory records no ability to change data, and no code execution or site takeover is established. What to Do Now The fixed release for each branch: Drupal 12.0.x: update to Drupal 12.0.1 Drupal 11.5.x: update to Drupal 11.5.1 Drupal 11.4.x: update to Drupal 11.4.15 Drupal 10: install Drupal 10.6.24 , then move to 11.4 or higher Drupal 11.3.x and earlier, and Drupal 8 and 9, are end-of-life and receive no further fixes. Sites on those versions should move to one of the fixed releases. Sites that cannot update right away can uninstall the JSON:API module until they can, the advisory says. Removing it cuts off any content that reads through the module, such as a decoupled front end, so check what depends on it first. Drupal Steward , the security team's firewall service, covers only some of the known attack vectors for this flaw. Sites that use it still need the update. The advisory includes no indicators of compromise or other detection guidance for sites that want to check whether they were already targeted. The Drupal 10 patch is a one-off. The project does not normally fix retired versions, and the 10.6.24 release notes state that "no future security releases for it will be provided." Drupal 10 was retired when Drupal 12 shipped, the project said in its end-of-life announcement late last week. Drupal 11 has security support until December 2028, and Drupal 12 until December 2030. More than 128,000 sites reported running the 10.6 branch in the week beginning December 6, according to the project's usage statistics . The count covers sites that report their version, and it does not show how many have JSON:API installed. After updating, Drupal 10 sites may see HTTP 500 errors or slower responses on deeply nested JSON:API requests. The project recommends moving to 11.4.15 or later to avoid the problem. The fixed releases also restrict a debugging feature that the project says can be misused on production sites to bypass access controls. JSON:API's meta.omitted output, which lists data left out of a response, now appears only if a site sets jsonapi.debug: true in its services file. "This setting should not be enabled on production websites," the 11.4.15 release notes say. A separate advisory published yesterday covers a second critical flaw, CVE-2026-154272, in JSON:API Resources, a contributed module for building custom API routes. It affects versions before 1.10.0 and matters only where a site's custom code uses the module's sorting or filtering helpers. The fixed release, 8.x-1.10, depends on access checks that the core update adds, so affected sites must update the module and Drupal core together. The project rates exploitation of this flaw as theoretical, meaning no public exploit code or documentation exists. The c
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data
  - Published: 2026-12-17T07:14:15+00:00
  - Link: https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html
  - Summary: Attackers are exploiting a critical vulnerability in Drupal's core JSON:API module that can expose restricted site data, the Drupal security team said yesterday. The module gives applications a web interface to site content, and only sites with it installed are affected. Fixed versions were released yesterday for the three supported branches and, as an exception, for Drupal 10, which reached

### Cluster 420199320c — score 16

- Title: Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-15T15:00:08+00:00
- Link: https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- affected_industries: manufacturing_industrial
- affected_products: Apple iOS/macOS, Palo Alto Networks
- content_type: threat_research
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: supply_chain
- affected_industries: manufacturing_industrial
- affected_products: Apple iOS/macOS, Palo Alto Networks
- content_type: threat_research
- confidence_tier: tier_1_primary_research

#### Summary

```
Our analysis of 16 malicious Open VSX Solidity extensions using Ethereum smart contracts for C2 and JPEG-embedded Trojans loaded directly into memory. The post Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2 appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Threat Research Malware Malware Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2 11 min read Related Products Advanced DNS Security Advanced IP Defense Advanced URL Filtering Advanced WildFire Cloud-Delivered Security Services Cortex Cortex Agentic Endpoint Security Cortex XDR Cortex XSIAM Idira Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Lotan Sery Published: December 15, 2026 Categories: Malware Threat Research Tags: C2 DLL Linux MacOS Obfuscation Payload PowerShell Typosquatting Share Executive Summary Unit 42 researchers identified a campaign in which attackers used 16 malicious Open VSX extensions to typosquat popular Solidity extensions. These extensions delivered the payload URL from an unexpected source: Ethereum transactions from an attacker-controlled smart wallet. Solidity is commonly used by Ethereum developers as the primary programming language for writing smart contracts. Developers use static analysis tools called linters to automatically scan Solidity smart contract code for inconsistencies, bugs, inefficiencies and potential security vulnerabilities before deployment. The malicious extensions functioned as real Solidity linters, while also: Establishing persistence Using unconventional command and control (C2) infrastructure Concealing malware in images Loading a Trojan into memory The cross-platform persistence mechanism targeted macOS, Linux and Windows operating systems (OS). Our technical analysis focuses on the Windows variant. In this variant, the malware retrieves its next-stage payload URL from an immutable Ethereum smart contract instead of a hardcoded domain. It then downloads a malicious Trojan that is hidden inside a JPEG file and loads it into memory without touching the disk. This persistence method could allow attackers to maintain access to compromised developer machines, potentially exposing sensitive credentials, source code and other organizational assets. By the time we initiated our investigation in April 2026, the 16 extensions had already been removed from the Open VSX marketplace. Before removal, the extensions accumulated over 200,000 installs in a short period of time. We assess this high number of installs to be the result of artificial inflation, where attackers use automated bots or scripted downloads to manufacture fake popularity. Developers often treat high install counts as a sign that an extension is trustworthy. This campaign shows that a high count is not a reliable indicator of a safe product. Organizations should check their environments for the malicious Open VSX extensions listed in the Indicators of Compromise section and remove any identified installations. Palo Alto Networks customers are better protected from the threats discussed above through the following products and services: Advanced WildFire Advanced URL Filtering , Advanced DNS Security and Advanced IP Defense Cortex Agentic Endpoint Security Cortex XDR and XSIAM Idira Endpoint Privilege Manager (EPM) Unit 42 Threat Intel Services are designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics Ethereum , Windows , Supply Chain Background The investigation began when our automated analysis flagged a group of Open VSX extensions as malicious during routine marketplace monitoring. Overlapping infrastructure and code patterns subsequently connected all 16 extensions to a single coordinated campaign. The extensions masqueraded as widely used, industry-standard Solidity extensions, to target Ethereum developers. Providing functional Solidity linters allowed the packages to evade developer scrutiny while the malware executed in the background. While Solidity extension impersonations and
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2
  - Published: 2026-12-15T15:00:08+00:00
  - Link: https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/
  - Summary: Our analysis of 16 malicious Open VSX Solidity extensions using Ethereum smart contracts for C2 and JPEG-embedded Trojans loaded directly into memory. The post Blockchain-Powered Malware: How 16 Open VSX Extensions Turned Ethereum into C2 appeared first on Unit 42 .

### Cluster 74052280d7 — score 16

- Title: SSHole password authentication bypass (CVE-2026-123158)
- Source: Fortinet PSIRT (vendor_security_advisories)
- Published: 2026-12-14T07:00:00+00:00
- Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-297
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-123158

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-123158
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-123158
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
CVSSv3 Score: 8.1 CVE-2026-123158sshd in OpenSSH before 10.6p2 on Linux, when musl libc is used without PAM, lacks a workaround for a password authentication bypass (related to misinterpretation of whether a string is intended to be a password hash). For some configurations of accounts, any password between 256 and 1024 characters succeeds. An example of a platform using musl libc without PAM is Alpine Linux. Revised on 2026-12-14 00:00:00
```

#### Full body

```
PSIRT SSHole password authentication bypass (CVE-2026-123158) Summary CVE-2026-123158 sshd in OpenSSH before 10.6p2 on Linux, when musl libc is used without PAM, lacks a workaround for a password authentication bypass (related to misinterpretation of whether a string is intended to be a password hash). For some configurations of accounts, any password between 256 and 1024 characters succeeds. An example of a platform using musl libc without PAM is Alpine Linux. Products confirmed NOT Impacted: FortiOS FortiClient EMS FortiClient EMS Cloud FortiADC FortiADC Manager FortiEndpoint FortiSIEM FortiMonitor FortiPAM FortiProxy FortiDeceptor FortiSandbox FortiMail Cloud FortiAP FortiSandbox Cloud FortiGate Cloud FortiManager FortiManager Cloud FortiAnalyzer FortiAnalyzer Cloud FortiWeb FortiMail FortiClient Linux FortiClient Windows FortiClient MacOS FortiClient iOS FortiClient Android FortiSASE FortiAuthenticator FortiSwitch FortiAppSec Cloud FortiNDR FortiNDR Cloud FortiExtender FortiTester FortiEDR FortiDDoS FortiDDoS-F FortiCloud FortiDAST FortiDrive FortiGuard FortiRecon FortiSOAR FortiNAC FortiNAC-F FortiPortal FortiDLP FortiAIOps Linksys Products Virtual Patch No Timeline 2026-12-14: Initial publication References https://nvd.nist.gov/vuln/detail/cve-2026-123158 IR Number FG-IR-26-297 Published Date Dec 14, 2026 Component CLI Severity High Discovered Third-Party Library Attack Type Unauthenticated Known Exploited No CVSSv3 Score 8.1 CVSSv3 Temporal Score 8.1 Impact Escalation of privilege CVE ID CVE-2026-123158 Download CVRF CSAF
```

#### Corroborating sources (1)

- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: SSHole password authentication bypass (CVE-2026-123158)
  - Published: 2026-12-14T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-297
  - Summary: CVSSv3 Score: 8.1 CVE-2026-123158sshd in OpenSSH before 10.6p2 on Linux, when musl libc is used without PAM, lacks a workaround for a password authentication bypass (related to misinterpretation of whether a string is intended to be a password hash). For some configurations of accounts, any password between 256 and 1024 characters succeeds. An example of a platform using musl libc without PAM is Alpine Linux. Revised on 2026-12-14 00:00:00

### Cluster 3ec9a4dbb2 — score 16

- Title: Unpatched critical vulnerabilities in orjson
- Source: Simon Willison (ai_security_agentic_risk)
- Published: 2026-12-11T08:30:19+00:00
- Link: https://simonwillison.net/2026/Dec/11/unpatched-critical-vulnerabilities-in-orjson/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Unpatched critical vulnerabilities in orjson Trail of Bits found critical vulnerabilities in the orjson Python/C JSON parsing library, and were unable to get the maintainer to release a patched version. If you use it to handle JSON from untrusted sources (a very common use case for that library) you should act now. Removing it entirely or switching to the new meteorjson fork are two good options. You should also check that none of the software or libraries you use depend on orjson . According to gitranks it's the 155th most popular package on PyPI, with 227 million monthly downloads. Dependents include vLLM, AutoGPT, Streamlit, DSPy and many more. Tags: json , python , security
```

#### Full body

```
Simon Willison’s Weblog Newsletter Sponsored by: Fireworks — Your next big idea. Seven days. $100K in prizes. Join the Fireworks Ultra-fast Buildathon 11th December 2026 - Link Blog Unpatched critical vulnerabilities in orjson . Trail of Bits found critical vulnerabilities in the orjson Python/C JSON parsing library, and were unable to get the maintainer to release a patched version. If you use it to handle JSON from untrusted sources (a very common use case for that library) you should act now. Removing it entirely or switching to the new meteorjson fork are two good options. You should also check that none of the software or libraries you use depend on orjson . According to gitranks it's the 155th most popular package on PyPI, with 227 million monthly downloads. Dependents include vLLM, AutoGPT, Streamlit, DSPy and many more. Posted 11th December 2026 at 8:30 am Recent articles GPT-6.3 Astra is a beast at video creation and 3D modeling - 13th December 2026 dbshare.town publishes SQLite databases via AT Protocol and Bluesky - 9th December 2026 A web app for running live transcription through Cohere Transcribe 2 - 7th December 2026 Lenny's Podcast: Coding is solved—now what do we do? - 29th November 2026 This is a link post by Simon Willison, posted on 11th December 2026 . json 152 python 1,301 security 649 Monthly briefing Sponsor me for $10/month and get a curated email digest of the month's most important LLM developments. Pay me to send you less! Sponsor & subscribe Disclosures Colophon © 2002 2003 2004 2005 2006 2007 2008 2009 2010 2011 2012 2013 2014 2015 2016 2017 2018 2019 2020 2021 2022 2023 2024 2025 2026
```

#### Corroborating sources (1)

- **Simon Willison** (ai_security_agentic_risk)
  - Title: Unpatched critical vulnerabilities in orjson
  - Published: 2026-12-11T08:30:19+00:00
  - Link: https://simonwillison.net/2026/Dec/11/unpatched-critical-vulnerabilities-in-orjson/
  - Summary: Unpatched critical vulnerabilities in orjson Trail of Bits found critical vulnerabilities in the orjson Python/C JSON parsing library, and were unable to get the maintainer to release a patched version. If you use it to handle JSON from untrusted sources (a very common use case for that library) you should act now. Removing it entirely or switching to the new meteorjson fork are two good options. You should also check that none of the software or libraries you use depend on orjson . According to gitranks it's the 155th most popular package on PyPI, with 227 million monthly downloads. Dependents include vLLM, AutoGPT, Streamlit, DSPy and many more. Tags: json , python , security

### Cluster 5ad5de58e4 — score 15

- Title: Beyond patching: Protecting your business against AI-enabled attacks like ARTEX
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-12T03:20:24+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage
- affected_products: Microsoft Defender
- cve_ids: CVE-2026-105519, CVE-2026-142748
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: apt_espionage
- affected_products: Microsoft Defender
- cve_ids: CVE-2026-105519, CVE-2026-142748
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Attackers are now abusing AI-powered penetration testing frameworks to accelerate cyberattacks. ARTEX, an open-source framework used by both nation-state actors and cybercriminals, belongs to a growing category called agentic offensive frameworks (AOFs). These frameworks use AI agents to plan, adapt, and act with limited human intervention. The post Beyond patching: Protecting your business against AI-enabled attacks like ARTEX appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags ARTEX CVE-2026-105519 CVE-2026-142748 Vulnerability Threats intelligence AI threats Cyberattacker techniques, tools, and infrastructure Vulnerabilities and exploits Content types Best practices Industry trends News Research Products and services Endpoint Security Microsoft Defender Microsoft Defender Vulnerability Management Microsoft Intune Microsoft Perception Topics Actionable threat insights AI and agents Cloud security Defending against advanced tactics Endpoint security Incident response Security operations Threat intelligence Attackers are now abusing AI-powered penetration testing frameworks to accelerate cyberattacks. ARTEX, an open-source framework used by both nation-state actors and cybercriminals, belongs to a growing category called agentic offensive frameworks (AOFs). These frameworks use AI agents to plan, adapt, and act with limited human intervention. They work around the clock and pursue multiple paths of attack simultaneously. We’re now seeing that trend aimed at a specific, urgent target. Microsoft has directly observed attackers using ARTEX and other similar agentic frameworks to exploit NemesIIS, a critical vulnerability in ASP.NET, and we are tracking active exploitation of a separate critical vulnerability in Internet Information Services (IIS). Security updates are available for both vulnerabilities, but patching alone may not be enough. Attackers who obtain security keys and credentials could retain access even after updates are applied. Below we explain what is happening and three priorities to help protect your organization. What’s happening ARTEX ARTEX automates an attack from finding a weakness to gaining and expanding access. In one campaign, attackers went from initial targeting to highly privileged cloud access in less than three hours. The techniques are familiar, but the speed, scale and persistence are not. An AI agent can probe thousands of systems, retry as soon as something fails, and move to the next target before a security team has triaged the first alert. For more information, see our research and guidance on ARTEX and the FBI PSA and flash update . ASP.NET and IIS Microsoft is tracking active exploitation of two critical vulnerabilities affecting ASP.NET and IIS. We have observed ARTEX in many of the ASP.NET attacks we reviewed. Attackers adapt quickly to each environment, targeting sensitive data, application secrets, and credentials. If attackers obtain security keys, they could regain access even after the vulnerability is patched. You need to close both the vulnerability and any access an attacker has already gained. For detailed security and recovery guidance, see the Microsoft Threat Intelligence blog and the Microsoft Security Update Guide . What to do now Protect against ASP.NET and IIS vulnerabilities Apply both security updates now, and don’t stop at the patch. Find and update every affected server: Microsoft Defender Vulnerability Management identifies systems missing either update. Prioritize internet-facing and business-critical servers. If compromise is suspected, isolate affected systems and preserve evidence, including IIS logs, before restarting. Apply both updates, restart affected servers, and verify deployment. Follow the guidance for CVE-2026-105519 and CVE-2026-142748 . Detect and block known exploit attempts: Microsoft Defender Antivirus detects known exploitation attempts and, in supported configurations, helps block exploitation of both vulnerabilities. Ensure antivirus protection is active and up to date. Reduce exposure while updating: Restrict network access and apply Azure Web Application Firewall mitigations where applicable. Confirm AMSI integration is using an active antivirus provider. These measures do not replace the security updates. Contain attacks in progress: Microsoft Defender’s automatic attack disruption helps detect and contain attacks through targeted actions against affected devices and compromised ide
```

#### Corroborating sources (2)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Beyond patching: Protecting your business against AI-enabled attacks like ARTEX
  - Published: 2026-12-12T03:20:24+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/
  - Summary: Attackers are now abusing AI-powered penetration testing frameworks to accelerate cyberattacks. ARTEX, an open-source framework used by both nation-state actors and cybercriminals, belongs to a growing category called agentic offensive frameworks (AOFs). These frameworks use AI agents to plan, adapt, and act with limited human intervention. The post Beyond patching: Protecting your business against AI-enabled attacks like ARTEX appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: Beyond patching: Protecting your business against AI-enabled attacks like ARTEX
  - Published: 2026-12-12T03:20:24+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/
  - Summary: Attackers are now abusing AI-powered penetration testing frameworks to accelerate cyberattacks. ARTEX, an open-source framework used by both nation-state actors and cybercriminals, belongs to a growing category called agentic offensive frameworks (AOFs). These frameworks use AI agents to plan, adapt, and act with limited human intervention. The post Beyond patching: Protecting your business against AI-enabled attacks like ARTEX appeared first on Microsoft Security Blog .

### Cluster 8d1a3ebd93 — score 15

- Title: Nokia security advisory (AV26-1274)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T20:04:09+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/nokia-security-advisory-av26-1274
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2025-33021, CVE-2025-52932, CVE-2026-5421
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2025-33021, CVE-2025-52932, CVE-2026-5421
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Nokia security advisory (AV26-1274) Serial number: AV26-1274 Date: December 16, 2026 As of December 15, 2026, Nokia is affected by vulnerabilities in the following products: Nokia Policy Controller Prior to NPC VNF 23.8 (inclusive) ZTS Prior to 25.3 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. CVE-2025-33021 - An Improper Input Validation Vulnerability in ZTS CVE-2025-52932 | A Path Traversal Vulnerability in ZTS CVE-2026-5421 | A Server Side Request Forgery (SSRF) vulnerability in Nokia Policy Controller Nokia Product Security Advisory Date modified: 2026-12-16
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Nokia security advisory (AV26-1274)
  - Published: 2026-12-16T20:04:09+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/nokia-security-advisory-av26-1274

### Cluster 0cd7673498 — score 15

- Title: Cisco security advisory (AV26-1273) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T19:44:26+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Cisco
- cve_ids: CVE-2026-131524
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Cisco
- cve_ids: CVE-2026-131524
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Cisco security advisory (AV26-1273) – Update 1 Serial number: AV26-1273 Date: December 16, 2026 As of December 16, 2026, Cisco is affected by a vulnerability in the following product: Cisco Secure Firewall Adaptive Security Appliance (ASA) Software Versions prior to 9.16.4.103, 9.18.4.94, 9.20.4.49, 9.22.3.26, 9.23.1.47 and 9.24.1.26 Cisco Secure Firewall Threat Defense (FTD) Software Versions prior to 7.0.10, 7.2.12, 7.4.8, 7.6.6, 7.7.13, 10.0.2 and 10.1.0 Cisco indicates that CVE-2026-131524 is exploited in the wild. Update 1 On December 16, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-131524 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Cisco Secure Firewall Adaptive Security Appliance and Secure Firewall Threat Defense Software VPN Web Server Remote Code Execution Vulnerability Cisco Secure Firewall Adaptive Security Appliance and Secure Firewall Threat Defense Software SSL VPN Vulnerabilities Cisco Security Advisories CISA KEV: CVE-2026-131524 Date modified: 2026-12-16
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Cisco security advisory (AV26-1273) – Update 1
  - Published: 2026-12-16T19:44:26+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273

### Cluster ab7db75263 — score 15

- Title: SAP security advisory – November 2026 monthly rollup (AV26-1137) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T19:30:09+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/sap-security-advisory-november-2026-monthly-rollup-av26-1137
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-120017
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-120017
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
SAP security advisory – November 2026 monthly rollup (AV26-1137) – Update 1 Serial number: AV26-1137 Date: November 10, 2026 Updated: December 16, 2026 As of November 10, 2026, SAP_SE is affected by vulnerabilities in the following products: SAP NetWeaver AS ABAP (Internet Communication Manager) Versions KRNL64UC 7.53, KERNEL 7.53, 7.54, 7.77, 7.93, 9.16, 9.18, 9.20 SAP Web Dispatcher Versions HDB 2.00, KRNL64UC 7.53, WEBDISP 7.53, 7.54, 7.77, 7.93, 9.16, XS_ADVANCED_RUNTIME 1.00, SAP_EXTENDED_APP_SERVICES 1, KERNEL 7.53, 7.54, 7.77, 7.93, 9.16, 9.18, 9.20 SAP Gateway Versions KRNL64NUC 7.22, 7.22EXT, KRNL64UC 7.22, 7.22EXT, 7.53, 8.04, KERNEL 7.22, 7.53, 7.54, 7.77, 7.93, 8.04, 9.16, 9.20, 9.21 SAP NetWeaver AS ABAP and ABAP Platform (SAML2 Service Provider) Multiple versions SAP NetWeaver Knowledge Management (XML Forms) Version KMC-CM 7.50 SAP NetWeaver and ABAP Platform Versions KRNL64NUC 7.22, 7.22EXT, KRNL64UC 7.22, 7.22EXT, 7.53, KERNEL 7.22, 7.53, 7.54, 7.77, 7.93, 9.16 S4CRM Versions S4CRM 204, 205, 206, S4CEXT 107, 108, 109, BBPCRM 713, 714 SAP Web Dispatcher and Internet Communication Manager Versions WEBDISP 7.93, 9.16, XS_ADVANCED_RUNTIME 1.00, KERNEL 7.93, 9.16, 9.20, 9.21 SAP BusinessObjects Business Intelligence Platform (Web Intelligence) Versions ENTERPRISE 430, 2025, 2027 SAP NetWeaver and ABAP Platform Versions KRNL64NUC 7.22, 7.22EXT, KRNL64UC 7.22, 7.22EXT, 7.53, 8.04, KERNEL 7.22, 7.53, 7.54, 7.77, 7.93, 8.04, 9.16, 9.18, 9.20 SAP NetWeaver (Internet Graphics Service) Versions BC-FES-IGS 7.20EXT, 7.20_EX2, 7.53, 7.54, 7.81, 9.16 SAP Web Dispatcher Versions KRNL64UC 7.53, WEBDISP 7.53, 7.54, 7.77, 7.93, 9.16, KERNEL 7.53, 7.54, 7.77, 7.93, 9.16, 9.20, 9.21 SAP Cloud SDK for Python Versions 0.63.1, 0.50.0 SAP Cloud SDK for AI(JavaScript) Version v2.17.0 SAP NetWeaver Application Server ABAP (Internet Communication Manager) and SAP Web Dispatcher Versions WEBDISP 9.16, KERNEL 9.16, 9.20, 9.21 SAP NetWeaver Application Server (SAP Message Server) Versions KRNL64NUC 7.22, 7.22EXT, KRNL64UC 7.22, 7.22EXT, 7.53, KERNEL 7.22, 7.53, 7.54, 7.77, 7.93, 9.16, 9.18, 9.20, 9.21 SAP NetWeaver (Internet Graphics Service) Versions BC-FES-IGS 7.20EXT, 7.20_EXT2, 7.53, 7.54, 7.81, 9.16 SAP NetWeaver and ABAP Platform Multiple versions SAP NetWeaver (SAP Message Server) Versions KRNL64UC 7.53, KERNEL 7.53, 7.54, 7.77, 7.93, 9.16, 9.20, 9.21 SAP NetWeaver AS Java EDM Application Version CE-RA-EDM 7.50 SAP NetWeaver and ABAP Platform (SAP Message Server) Versions KRNL64NUC 7.22, 7.22EXT, KRNL64UC 7.22, 7.22EXT, 7.53, 8.04, KERNEL 7.22, 7.53, 7.54, 7.77, 7.93, 8.04, 9.16, 9.18, 9.20, 9.21 SAP NetWeaver Application Server ABAP, ABAP Platform and SAP Web Dispatcher Versions WEBDISP 7.77, 7.93, 9.16, XS_ADVANCED_RUNTIME 1.0, KERNEL 7.77, 7.93, 9.16 SAP Host Agent Version SAPHOSTAGENT 7.22 SAP ABAP Developer Tools (AMDP Data Preview) Multiple versions SAP/astonish Version v3.6.0 Update 1 On December 16, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-120017 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. SAP Security Patch Day – November 2026 CISA KEV: CVE-2026-120017 Date modified: 2026-12-16
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SAP security advisory – November 2026 monthly rollup (AV26-1137) – Update 1
  - Published: 2026-12-16T19:30:09+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/sap-security-advisory-november-2026-monthly-rollup-av26-1137

### Cluster dec650c79c — score 15

- Title: CISA Adds 22 Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-16T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2022-0342, CVE-2022-26771, CVE-2022-32793, CVE-2023-45648, CVE-2024-3157

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Cisco, F5 BIG-IP, Fortinet
- cve_ids: CVE-2022-0342, CVE-2022-26771, CVE-2022-32793, CVE-2023-45648, CVE-2024-3157
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: government
- affected_products: Fortinet, Cisco, F5 BIG-IP
- cve_ids: CVE-2022-0342, CVE-2022-26771, CVE-2022-32793, CVE-2023-45648, CVE-2024-3157
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CISA has added 22 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2022-0342 Zyxel Multiple Firewalls Improper Authentication Vulnerability CVE-2022-26771 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2022-32793 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2023-45648 Apache Tomcat Improper Input Validation Vulnerability CVE-2024-3157 Google Chromium Out-of-Bounds Write Vulnerability CVE-2024-25608 Liferay Portal and DXP Open Redirect Vulnerability CVE-2024-37152 Argo Project Argo CD Improper Authentication Vulnerability CVE-2024-38474 Apache HTTP Server Improper Encoding or Escaping of Output Vulnerability CVE-2025-4123 Grafana Cross-Site Scripting and Open Redirect Vulnerability CVE-2025-4388 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-4576 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-29927 Vercel Next.js Improper Authorization Vulnerabi
```

#### Full body

```
Alert CISA Adds 22 Known Exploited Vulnerabilities to Catalog Release Date December 16, 2026 CISA has added 22 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2022-0342 Zyxel Multiple Firewalls Improper Authentication Vulnerability CVE-2022-26771 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2022-32793 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2023-45648 Apache Tomcat Improper Input Validation Vulnerability CVE-2024-3157 Google Chromium Out-of-Bounds Write Vulnerability CVE-2024-25608 Liferay Portal and DXP Open Redirect Vulnerability CVE-2024-37152 Argo Project Argo CD Improper Authentication Vulnerability CVE-2024-38474 Apache HTTP Server Improper Encoding or Escaping of Output Vulnerability CVE-2025-4123 Grafana Cross-Site Scripting and Open Redirect Vulnerability CVE-2025-4388 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-4576 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-29927 Vercel Next.js Improper Authorization Vulnerability CVE-2025-46337 ADOdb SQL Injection Vulnerability CVE-2025-54249 Adobe Experience Manager Server-Side Request Forgery Vulnerability CVE-2026-58072 Veeam Service Provider Console Path Traversal Vulnerability CVE-2026-58073 Veeam Service Provider Console Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-41225 F5 BIG-IP Incorrect Use of Privileged APIs Vulnerability CVE-2026-86934 Claris FileMaker Server Authorization Bypass Through User-Controlled Key Vulnerability CVE-2026-120017 SAP NetWeaver AS ABAP and ABAP Platform Improper Verification of Cryptographic Signature Vulnerability CVE-2026-131524 Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Secure Firewall Threat Defense (FTD) Software Heap-based Buffer Overflow Vulnerability CVE-2026-142383 Fortinet FortiWeb Path Traversal Vulnerability CVE-2026-145705 Microsoft Windows Out-of-bounds Read Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds 22 Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-16T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added 22 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2022-0342 Zyxel Multiple Firewalls Improper Authentication Vulnerability CVE-2022-26771 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2022-32793 Apple Multiple Products Out-of-Bounds Write Vulnerability CVE-2023-45648 Apache Tomcat Improper Input Validation Vulnerability CVE-2024-3157 Google Chromium Out-of-Bounds Write Vulnerability CVE-2024-25608 Liferay Portal and DXP Open Redirect Vulnerability CVE-2024-37152 Argo Project Argo CD Improper Authentication Vulnerability CVE-2024-38474 Apache HTTP Server Improper Encoding or Escaping of Output Vulnerability CVE-2025-4123 Grafana Cross-Site Scripting and Open Redirect Vulnerability CVE-2025-4388 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-4576 Liferay Portal and DXP Cross-Site Scripting Vulnerability CVE-2025-29927 Vercel Next.js Improper Authorization Vulnerabi

### Cluster 255011d865 — score 15

- Title: Chromium CVE-2026-134401: Improper input validation
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-16T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134401
- Fetch status: ok
- Member count: 86
- Corroborating source count: 1
- Strong signals: CVE-2026-134401

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-126882, CVE-2026-134401, CVE-2026-147852, CVE-2026-147853, CVE-2026-147854, CVE-2026-147855, CVE-2026-147856, CVE-2026-147857, CVE-2026-147858, CVE-2026-147859, CVE-2026-147861, CVE-2026-147862, CVE-2026-147863, CVE-2026-147864, CVE-2026-147865, CVE-2026-147866, CVE-2026-147867, CVE-2026-147868, CVE-2026-147869, CVE-2026-147870, CVE-2026-147871, CVE-2026-147872, CVE-2026-147873, CVE-2026-147874, CVE-2026-147876, CVE-2026-147877, CVE-2026-147878, CVE-2026-147879, CVE-2026-147880, CVE-2026-147881, CVE-2026-147882, CVE-2026-147883, CVE-2026-147884, CVE-2026-147885, CVE-2026-147886, CVE-2026-147887, CVE-2026-147888, CVE-2026-147889, CVE-2026-147892, CVE-2026-147893, CVE-2026-147894, CVE-2026-147895, CVE-2026-147896, CVE-2026-147897, CVE-2026-147899, CVE-2026-147900, CVE-2026-147901, CVE-2026-147902, CVE-2026-147904, CVE-2026-147905, CVE-2026-147906, CVE-2026-147907, CVE-2026-147917, CVE-2026-147918, CVE-2026-147919, CVE-2026-147921, CVE-2026-147922, CVE-2026-147923, CVE-2026-147924, CVE-2026-147925, CVE-2026-147926, CVE-2026-147927, CVE-2026-147928, CVE-2026-147965, CVE-2026-147988, CVE-2026-147990, CVE-2026-147991, CVE-2026-147993, CVE-2026-147994, CVE-2026-147995, CVE-2026-147997, CVE-2026-147999, CVE-2026-148000, CVE-2026-148001, CVE-2026-148002, CVE-2026-148003, CVE-2026-148004, CVE-2026-148060, CVE-2026-148061, CVE-2026-148063, CVE-2026-148065, CVE-2026-148067, CVE-2026-148068, CVE-2026-148069, CVE-2026-148070, CVE-2026-148071
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-134401
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
This CVE was assigned by Chrome. Microsoft Edge (Chromium-based) ingests Chromium, which addresses this vulnerability. Please see [Google Chrome Releases](https://chromereleases.googleblog.com/2026) for more information.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-134401: Improper input validation
  - Published: 2026-12-16T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134401
  - Summary: This CVE was assigned by Chrome. Microsoft Edge (Chromium-based) ingests Chromium, which addresses this vulnerability. Please see [Google Chrome Releases](https://chromereleases.googleblog.com/2026) for more information.

### Cluster a632129530 — score 15

- Title: CVE-2026-118740 Aspire Security Feature Bypass Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-16T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118740
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-118740

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-118740
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-118740
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Added Aspire Dashboard CLI 17.0.2 to the Security Updates table. Customers who use the Aspire Dashboard CLI should update to version 17.0.2 or later.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-118740 Aspire Security Feature Bypass Vulnerability
  - Published: 2026-12-16T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118740
  - Summary: Added Aspire Dashboard CLI 17.0.2 to the Security Updates table. Customers who use the Aspire Dashboard CLI should update to version 17.0.2 or later.

### Cluster 50d57cc3bf — score 15

- Title: Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-14T07:48:35+00:00
- Link: https://thehackernews.com/2026/12/mitel-issues-revised-micollab-hardening.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-133275, CVE-2026-133303, CVE-2026-133311, CVE-2026-133323, CVE-2026-133324
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-133275, CVE-2026-133303, CVE-2026-133311, CVE-2026-133323, CVE-2026-133324
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Mitel has released an updated version of a hardening script to assist customers with reducing their exposure following the disclosure of security flaws in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) that it said are being actively exploited. "Partners and customers with MiCollab and MiVB SVI systems, particularly for systems accessible from untrusted networks, should
```

#### Full body

```
Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches  Ravie Lakshmanan  Dec 14, 2026 Threat Intelligence / Vulnerability Mitel has released an updated version of a hardening script to assist customers with reducing their exposure following the disclosure of security flaws in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) that it said are being actively exploited. "Partners and customers with MiCollab and MiVB SVI systems, particularly for systems accessible from untrusted networks, should apply the available mitigations to reduce exposure to exploitation without delay and/or take appropriate actions to reduce risk to their deployments," Mitel said in an advisory. Mitel said it was aware of the flaws being exploited, but did not reveal any information about the security issues, when it detected the exploitation, or the potential impact. The following products are impacted by the flaws - MiCollab 10.3 (10.3.0.18) and earlier MiVoice Business Solution Virtual Instance R2.1.0.9 and earlier Mitel has provided configuration hardening guidance and scripts for MiCollab v10.3 and R2.1.0.9 to reduce exposure to exploitation. On December 10, 2026, it released an updated version of the MiCollab hardening script with "additional compatibility." The company did not disclose any details related to the nature of the attacks weaponizing these flaws, the threat actors behind them, or the scale of these efforts. However, it acknowledged that the overall severity of the security flaws is critical. Mitel also said it's currently developing security updates to address the issues, urging customers to apply the mitigations until they are available. The development comes weeks after the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added five vulnerabilities in Mitel MiCollab to its Known Exploited Vulnerabilities (KEV) catalog, after a report from Accenture found that an unknown threat actor may have been weaponizing the flaws as zero-days as part of an artificial intelligence (AI)-assisted data theft campaign. The vulnerabilities – CVE-2026-133275, CVE-2026-133303, CVE-2026-133311, CVE-2026-133323, and CVE-2026-133324 – could be exploited to upload arbitrary files, execute arbitrary commands, obtain sensitive information, and bypass authentication. Update Lupovis, in an update shared with The Hacker News, said it identified a second threat actor different from the November intrusions detailed by Accenture exploiting flaws in MiCollab with an aim to harvest domain credentials and data. "They find MiCollab servers with a Shodan search for 'MiCollab,' limited to Canada and Germany, and number them as targets," Bellekens said, adding the attacker "gets code execution through the AWV conference scheduling upload (/awcuser/cgi-bin/vcs_conf_schedule), with the command hidden in the uploaded file's name, then pulls a second stage script and sends results back over plain HTTP." In the next step, the threat actor reads the MiCollab host's own secrets and then leverages them to obtain domain access. Also part of its arsenal is a kit built for domain takeover and backup theft using - Scripts for Zerologon, EternalBlue, PetitPotam, DFSCoerce, ShadowCoerce, and PrinterBug PwnKit for root A Chisel reverse tunnel Three tools for reading Veeam .vbk backup files Lupovis said it first detected the toolkit on November 27, 2026, followed by an upload probe to "vcs_conf_schedule" targeting one of its sensors on December 4, 2026. Then on December 13, 2026, the same infrastructure is said to have attempted to upload plant PHP web shells on its sensors. There is also evidence indicating the presence of a third operator who has been observed checking whether MiCollab-related components had unsafe parameter handling, guessing session cookie values against vcs_admin, and trying a command injection through a NuPoint call RecordingUtils.installRecordingFile . The attacker's server also held a cryptocurr
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches
  - Published: 2026-12-14T07:48:35+00:00
  - Link: https://thehackernews.com/2026/12/mitel-issues-revised-micollab-hardening.html
  - Summary: Mitel has released an updated version of a hardening script to assist customers with reducing their exposure following the disclosure of security flaws in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) that it said are being actively exploited. "Partners and customers with MiCollab and MiVB SVI systems, particularly for systems accessible from untrusted networks, should

### Cluster f09ccb6caf — score 14

- Title: Booba Project: A New Extortion Group Targeting Healthcare
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-14T23:00:26+00:00
- Link: https://unit42.paloaltonetworks.com/booba-project-extortion/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, ransomware_extortion
- affected_industries: critical_infrastructure, education, government, healthcare
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, apt_espionage
- affected_industries: healthcare, government, critical_infrastructure, education
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Unit 42 analyzes a rising extortion threat hitting medical groups. Discover why reactive recovery fails and how to protect patient data. The post Booba Project: A New Extortion Group Targeting Healthcare appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Insights General General Booba Project: A New Extortion Group Targeting Healthcare 5 min read Related Products Unit 42 Incident Response Unit 42 Ransomware Readiness Assessment Unit 42 Threat Intelligence Services By: Kathi Whitbey Published: December 14, 2026 Categories: General Insights Tags: Decryption Double extortion Healthcare Share Introduction Unit 42 is tracking an emerging cybercriminal cluster designated CL-CRI-1316. The threat group behind this cluster operates publicly under the aliases Booba Project, Booba Team or Booba. First observed in mid-2026, this financially motivated group specializes in double-extortion ransomware. It has rapidly gained notoriety for an aggressive operational tempo, surging from only a handful of victims in the summer to nearly 100 claimed compromises by December 2026. The group has shown no restraint when targeting critical public infrastructure. In fact, healthcare organizations have been the group’s most common target. Background Booba Project was first observed on a Tor data-leak site in late June 2026. However, forensic disclosures from a listed victim indicate that initial network intrusions began as early as May 28, 2026. This early timeline is derived from public regulatory breach notifications filed by affected organizations rather than closed-source telemetry. While activity was relatively quiet in August and September, the group ramped up significantly in October 2026. As of Dec. 9, 2026, Booba Project had 95 victims actively listed on its data-leak site, while broader threat intelligence trackers (such as SOCRadar ) counted 114 cumulative claimed victims by Dec. 9, 2026. These victim counts reflect public dark-web leak-site tallies aggregated by external researchers. Unit 42 monitors ransomware and extortion trends across these public disclosures and enriches them with proprietary telemetry as investigations warrant. This group does not appear to be using ransomware-as-a-service (RaaS) operations at this time. Researchers have found no public affiliate recruitment posts, dark web forum presence or Telegram channels tied to the group, suggesting a private, invite-only network. No indicators link them to a nation-state; they appear to operate strictly as a cybercriminal enterprise. Like many cybercriminal groups, the Booba Project engages in double extortion by exfiltrating sensitive data prior to deploying its encryptor. The group then threatens to publish the stolen files on its Tor leak site if victims do not pay. The ransom note ( booba.txt ) uses polite, service-oriented language rather than overt threats, signing off as "The Booba Team" and framing themselves as a firm "specializing in data decryption services." Figure 1 below demonstrates the top industry targets for the Booba Project group. Figure 1. Booba Project top 10 industry targets. Why It Matters The group primarily targets organizations in the United States (accounting for roughly 70% of geographically identified victims), with additional victims reported (in order of prevalence) in Canada, Switzerland, France, Germany, Mexico, the UK, Russian Federation, Spain and the Netherlands. Booba Project has demonstrated a willingness to hit critical services and public-sector entities with smaller security budgets: Healthcare: Roughly 30% of claimed targets are medical groups, hospitals and senior-care providers Local government and utilities: Over a dozen municipal and county bodies have been targeted. In late November 2026, ThreatDown reported an incident where Booba ransomware spread from a U.S. water treatment plant into a connected local government network, highlighting severe IT/OT (Information Technology / Operational Technology) network segmentation gaps Education and legal : Several school districts, a public university and law firms have also been listed on their leak site For healthcare organizations, tracking Booba Project is critical because the sector is the group’s single largest ta
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Booba Project: A New Extortion Group Targeting Healthcare
  - Published: 2026-12-14T23:00:26+00:00
  - Link: https://unit42.paloaltonetworks.com/booba-project-extortion/
  - Summary: Unit 42 analyzes a rising extortion threat hitting medical groups. Discover why reactive recovery fails and how to protect patient data. The post Booba Project: A New Extortion Group Targeting Healthcare appeared first on Unit 42 .

### Cluster b643963826 — score 14

- Title: JetBrains security advisory (AV26-1272)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T15:31:03+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1272
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
JetBrains security advisory (AV26-1272) Serial number: AV26-1272 Date: December 16, 2026 As of December 15, 2026, JetBrains is affected by vulnerabilities in the following products: Bazel plugin Prior to 2026.3.2 Exposed Prior to 1.6.2 Hub Prior to 2026.3.2121 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. JetBrains Fixed Security Advisories JetBrains Security Bulletin Date modified: 2026-12-16
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: JetBrains security advisory (AV26-1272)
  - Published: 2026-12-16T15:31:03+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1272

### Cluster 10edc37c66 — score 14

- Title: Google security advisory (AV26-1271)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T15:14:30+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1271
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Google security advisory (AV26-1271) Serial number: AV26-1271 Date: December 16, 2026 As of December 15, 2026, Google is affected by vulnerabilities in the following product: Stable Channel Chrome for Desktop Prior to 159.0.8154.107/.108 (Windows/Mac), and 159.0.8154.107 (Linux) The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Google Chrome Security Advisory Date modified: 2026-12-16
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Google security advisory (AV26-1271)
  - Published: 2026-12-16T15:14:30+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1271

### Cluster fbf522148f — score 14

- Title: Oracle Corporation security advisory (AV26-1270)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T15:07:39+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/oracle-corporation-security-advisory-av26-1270
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, financial_services
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: financial_services, critical_infrastructure
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Oracle Corporation security advisory (AV26-1270) Serial number: AV26-1270 Date: December 16, 2026 As of December 15, 2026, Oracle Corporation is affected by vulnerabilities in the following products: Helidon JD Edwards EnterpriseOne Tools Management Cloud Engine Oracle AI Database Private Agent Factory Oracle Access Manager Oracle Agile Engineering Data Management Oracle Application Testing Suite Oracle Autonomous Database Serverless Oracle Autonomous Health Framework Oracle Backend for Microservices and AI Oracle Business Intelligence Enterprise Edition Oracle Business Process Management Suite Oracle Commerce Experience Manager Oracle Commerce Guided Search Oracle Communications ASAP Oracle Communications Converged Application Server Oracle Communications Diameter Signaling Router Oracle Communications EAGLE Application Processor Oracle Communications EAGLE Element Management System Oracle Communications EAGLE FTP Table Base Retrieval Oracle Communications LSMS Oracle Communications Network Analytics Data Director Oracle Communications Offline Mediation Controller Oracle Communications Operations Monitor Oracle Communications Performance Intelligence Center Oracle Communications Pricing Design Center Oracle Communications Session Border Controller Oracle Communications Unified Assurance Oracle Database Server Oracle E-Business Suite Oracle Enterprise Manager for Fusion Middleware Oracle Enterprise Manager for Miscellaneous Plug-ins Oracle Enterprise Session Border Controller Oracle Essbase Oracle Financial Services Enterprise Case Management Oracle Forms Oracle HTTP Server Oracle Hospitality Cruise Shipboard Property Management (SPMS) Oracle Hospitality OPERA 5 Property Services Oracle Hyperion Calculation Manager Oracle Hyperion Financial Data Quality Management Enterprise Edition Oracle Identity Manager Oracle Internet Directory Oracle Managed File Transfer Oracle Reports Developer Oracle SOA Suite Oracle Solaris Oracle VM VirtualBox Oracle Web Services Manager PeopleSoft Enterprise HCM Global Payroll Switzerland PeopleSoft Enterprise PeopleTools Service Delivery Platform Siebel Applications Utilities Framework The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Oracle Critical Security Patch Update Advisory - December 2026 Date modified: 2026-12-16
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Oracle Corporation security advisory (AV26-1270)
  - Published: 2026-12-16T15:07:39+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/oracle-corporation-security-advisory-av26-1270

### Cluster 01376e49cd — score 14

- Title: SolarWinds security advisory (AV26-1269)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T14:55:15+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/solarwinds-security-advisory-av26-1269
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: SolarWinds

#### Cluster taxonomy (union across members)
- affected_products: Kubernetes, SolarWinds
- cve_ids: CVE-2026-127241
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: SolarWinds, Kubernetes
- cve_ids: CVE-2026-127241
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
SolarWinds security advisory (AV26-1269) Serial number: AV26-1269 Date: December 16, 2026 As of December 15, 2026, SolarWinds is affected by a vulnerability in the following product: SolarWinds Observability Prior to or equal to 5.3.0 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. SolarWinds Observability Kubernetes Collector Information Disclosure Vulnerability (CVE-2026-127241) SolarWinds Security Vulnerabilities Date modified: 2026-12-16
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SolarWinds security advisory (AV26-1269)
  - Published: 2026-12-16T14:55:15+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/solarwinds-security-advisory-av26-1269

### Cluster 9308499445 — score 14

- Title: VMware security advisory (AV26-1203) – Update 2
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T14:41:48+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1203
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: VMware
- cve_ids: CVE-2026-123903, CVE-2026-123910
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: VMware
- cve_ids: CVE-2026-123903, CVE-2026-123910
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
VMware security advisory (AV26-1203) – Update 2 Serial Number: AV26-1203 Date: November 24, 2026 Updated: December 16, 2026 As of November 24, 2026, VMware is affected by vulnerabilities in the following products: VMware Cloud Foundation / VMware vSphere Foundation - vCenter 9.1.x.x versions prior to 9.1.2 9.0.x.x versions prior to 9.0.2.0300 VMware vCenter 8.0 versions prior to 8.0 U3m Version 7.0 VMware Cloud Foundation vCenter 5.x versions prior to 5.2.5 VMware Telco Cloud Platform vCenter Versions 3.0, 4.x, 5.0.x, 5.1.x and 5.2 VMware Telco Cloud Infrastructure vCenter Version 3.0 Update 1 On December 15, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-123903 to their Known Exploited Vulnerabilities (KEV) Catalog. Update 2 Open-source reporting indicates that CVE-2026-123910 is being exploited in the wild. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. VMSA-2026-0011: VMware ESX, vCenter, Workstation, Fusion, and, Avi Load Balancer updates address multiple vulnerabilities Security Advisories - VMware Cloud Foundation CISA KEV: CVE-2026-123903 Date modified: 2026-12-16
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: VMware security advisory (AV26-1203) – Update 2
  - Published: 2026-12-16T14:41:48+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1203

### Cluster f8f0cc832f — score 14

- Title: CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-15T22:45:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0337
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0337

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0337
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0337
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0337 CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs Urgency MODERATE 0 4 7 9 10 Severity 5.7 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery AUTOMATIC Value Density CONCENTRATED Attack Vector LOCAL Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity NONE Product Availability NONE Privileges Required LOW Subsequent Confidentiality HIGH Subsequent Integrity HIGH Subsequent Availability HIGH CVE JSON CSAF Published 2026-12-09 Updated 2026-12-15 Discovered internally Description A sensitive information disclosure vulnerability in the deployment automation for Idira PAM Self-Hosted Privileged Session Manager (PSM) enables a user with access to server logs to view sensitive information. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Privileged Session Manager (PSM) 15.2 < 15.2.3 >= 15.2.3 Idira PAM Self-Hosted - Privileged Session Manager (PSM) 15.0 All None Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.6 < 14.6.5 >= 14.6.5 Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.2 < 14.2.6 >= 14.2.6 Note: Upgrading prevents further exposure but does not remove the sensitive data in logs written before the upgrade. After upgrading, change the PSM administrator password and delete or restrict access to logs on systems where the deployment automation ran, including Windows event logs and deployment job output. Required Configuration for Exposure Customers are only impacted if the deployment automation was used in the installation and deployment of the PSM. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 5.7 / CVSS-B: 8.4 ( CVSS:4.0/AV:L/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:H/SI:H/SA:H/E:U/AU:N/R:A/V:C/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-532 Insertion of Sensitive Information into Log File CAPEC-651 Eavesdropping Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Privileged Session Manager (PSM) 15.2 15.2.0 through 15.2.2 Upgrade to 15.2.3 or later. Idira PAM Self-Hosted - Privileged Session Manager (PSM) 15.0 All Upgrade to 15.2.3 or later. Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.6 14.6.0 through 14.6.4 Upgrade to 14.6.5 or 15.2.3 or later. Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.2 14.2.0 through 14.2.5 Upgrade to 14.2.6 or 15.2.3 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations No known workarounds or mitigations exist for this issue. Acknowledgments Palo Alto Networks thanks our internal security research teams for discovering and reporting this issue. CPE Applicability cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.2.0 and up to (excluding)15.2.3 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.0.0 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.6.0 and up to (excluding)14.6.5 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.2.0 and up to (excluding)14.2.6 Timeline 2026-12-15 Updated the Unaffected Version for 14.6 from 14.6.6 to 14.6.5. 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
  - Published: 2026-12-15T22:45:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0337

### Cluster 835f5e4a77 — score 14

- Title: Vulnerabilities in Mailgoose software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-15T14:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-151669/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-151669, CVE-2026-151670

#### Cluster taxonomy (union across members)
- threat_categories: ddos, vulnerability_disclosure
- cve_ids: CVE-2026-132225, CVE-2026-132226, CVE-2026-147450, CVE-2026-147451, CVE-2026-151669, CVE-2026-151670
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos, vulnerability_disclosure
- cve_ids: CVE-2026-151669, CVE-2026-151670
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 2 vulnerabilities (from CVE-2026-151669 to CVE-2026-151670) found in Mailgoose software.
```

#### Full body

```
Vulnerabilities in Mailgoose software 15 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-151669 Publication date 15 December 2026 Vendor CERT Polska Product Mailgoose Vulnerable versions All before 1.4.23 Vulnerability type (CWE) Allocation of Resources Without Limits or Throttling ( CWE-770 ) Report source Report to CERT Polska CVE ID CVE-2026-151670 Publication date 15 December 2026 Vendor CERT Polska Product Mailgoose Vulnerable versions All before 1.4.23 Vulnerability type (CWE) Allocation of Resources Without Limits or Throttling ( CWE-770 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in Mailgoose software and participated in coordination of their disclosure. The vulnerability CVE-2026-151669 : Mailgoose is vulnerable to Uncontrolled Resource Consumption in its inbound SMTP receiver. The receiver accepts arbitrary recipient addresses from unauthenticated remote SMTP clients and stores message data in Redis without rate limits or per-peer caps. An attacker can send many messages to multiple recipients, causing multiple stored copies and exhausting Redis memory. This can prevent mail scans from being queued or run, causing a denial of service. The vulnerability CVE-2026-151670 : Mailgoose is vulnerable to Uncontrolled Resource Consumption in the validate_ssl function of ssl_check.py . It creates too many threads when checking SSL for domains with many MX records. A remote attacker can trigger this by causing such a domain to be validated, exhausting resources and causing denial of service. These issues were fixed in version 1.4.23. Credits We thank Gideon Opukeme (github.com/Gideon145) for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in Mailgoose software
  - Published: 2026-12-15T14:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-151669/
  - Summary: CERT Polska has received a report about 2 vulnerabilities (from CVE-2026-151669 to CVE-2026-151670) found in Mailgoose software.

### Cluster 6235e71b71 — score 14

- Title: Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-11T09:59:24+00:00
- Link: https://www.rapid7.com/blog/post/post-quantum-readiness-starts-with-visibility-what-rapid7-vulnerability-management-can-already-show-you
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Summary

```
To learn more about how Rapid7 can help to assess your environment for post-quantum readiness, visit our online documentation . The NSA’s December 2, 2026 Cybersecurity Advisory, “Immediate Actions to Push Toward Post-Quantum,” has moved post-quantum cryptography (PQC) readiness higher up the agenda for security leaders. The advisory calls on owners, operators, and vendors of National Security Systems (NSS), as defined in NIST SP 800-59, to immediately accelerate their transition to PQC and begin identifying where current cryptographic dependencies create longer-term exposure. The guidance places particular emphasis on systems that protect data requiring long-term confidentiality, support mission-critical functions, are internet-facing, or are widely depended on across the environment. It also highlights quantum-resistant firmware signatures and hardware roots of trust, where cryptographic choices may be difficult or impossible to change after acquisition. For many security teams, the
```

#### Full body

```
Vulnerability Management Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You Wade Woolwine Dec 11, 2026 | Last updated on Dec 15, 2026 | 8 min read DISCOVER RAPID7 VULNERABILITY MANAGEMENT Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You Table of contents Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You DISCOVER RAPID7 VULNERABILITY MANAGEMENT Table of contents To learn more about how Rapid7 can help to assess your environment for post-quantum readiness, visit our online documentation . The NSA’s December 2, 2026 Cybersecurity Advisory, “Immediate Actions to Push Toward Post-Quantum,” has moved post-quantum cryptography (PQC) readiness higher up the agenda for security leaders. The advisory calls on owners, operators, and vendors of National Security Systems (NSS), as defined in NIST SP 800-59, to immediately accelerate their transition to PQC and begin identifying where current cryptographic dependencies create longer-term exposure. The guidance places particular emphasis on systems that protect data requiring long-term confidentiality, support mission-critical functions, are internet-facing, or are widely depended on across the environment. It also highlights quantum-resistant firmware signatures and hardware roots of trust, where cryptographic choices may be difficult or impossible to change after acquisition. For many security teams, the first leadership conversation will be practical: where are we still relying on cryptography that will need to transition, which systems should be assessed first, and can we show that migration planning is based on evidence from the environment rather than assumption? NIST IR 8547 sets out a broader transition path in which current and post-quantum algorithms will coexist for some time, reinforcing the need to begin inventory and readiness assessment before migration deadlines arrive. Rapid7 Vulnerability Management already gives teams a practical starting point for that work by collecting cryptographic data from the network scans and assessments many practitioners are already running. That information can help teams understand where PQC support exists today, where quantum-vulnerable key exchange or public-key cryptography remains, and where further migration planning is needed. Build a cryptographic inventory from existing TLS scans Security teams cannot plan a post-quantum cryptography migration without knowing where cryptography is currently used, and network-facing TLS services provide a practical place to begin that discovery. Rapid7 Vulnerability Management collects supported protocol versions, cipher suites, certificate information, and key exchange data from scanned services, helping teams build a cryptographic inventory across the parts of the environment they can already assess. Since Rapid7 Vulnerability Management 8.48.0, the Scan Engine has reported TLS 1.3 named groups supported by scanned endpoints, including groups used for hybrid post-quantum key exchange, with that information surfaced in asset service details. That gives practitioners a way to identify where post-quantum support is already present and where quantum-vulnerable key exchange may still need further assessment. Rapid7 has also shipped new checks that flag TLS and SSH services with no post-quantum key exchange or with weak keys, with remediation guidance included for each finding. These checks run during normal unauthenticated network scans, so teams can begin assessing readiness through the scanning processes they already use rather than introducing a separate discovery workflow. Prioritize quantum-vulnerable cryptography using the asset context you already have A list of cryptographic configurations becomes more useful when practitioners can connect it to the systems carrying the greatest business risk or exposure to threats. Two services may rely
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You
  - Published: 2026-12-11T09:59:24+00:00
  - Link: https://www.rapid7.com/blog/post/post-quantum-readiness-starts-with-visibility-what-rapid7-vulnerability-management-can-already-show-you
  - Summary: To learn more about how Rapid7 can help to assess your environment for post-quantum readiness, visit our online documentation . The NSA’s December 2, 2026 Cybersecurity Advisory, “Immediate Actions to Push Toward Post-Quantum,” has moved post-quantum cryptography (PQC) readiness higher up the agenda for security leaders. The advisory calls on owners, operators, and vendors of National Security Systems (NSS), as defined in NIST SP 800-59, to immediately accelerate their transition to PQC and begin identifying where current cryptographic dependencies create longer-term exposure. The guidance places particular emphasis on systems that protect data requiring long-term confidentiality, support mission-critical functions, are internet-facing, or are widely depended on across the environment. It also highlights quantum-resistant firmware signatures and hardware roots of trust, where cryptographic choices may be difficult or impossible to change after acquisition. For many security teams, the

### Cluster dfd99af741 — score 14

- Title: Julia Discloses Wide-Scale CI Secret Compromise Traced to a Reused Sealing Key Leaked in Benchmark Output
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-16T19:41:51+00:00
- Link: https://discourse.julialang.org/t/security-advisory-no-user-action-required-wide-scale-compromise-of-ci-secrets/143871#new_tab
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: AWS, GitHub, PyPI
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_products: AWS, GitHub, PyPI
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Summary

```
The Julia project disclosed a wide-scale CI secret compromise after a sealing key reused across environments leaked in published benchmark output, with narrow IAM scoping blocking most attacker API calls The post Julia Discloses Wide-Scale CI Secret Compromise Traced to a Reused Sealing Key Leaked in Benchmark Output appeared first on Security Risk Advisors .
```

#### Full body

```
Security Advisory [No user action required]: Wide-scale compromise of CI secrets Community Keno December 16, 2026, 2:15am 1 Summary We experienced a wide-scale compromise of CI secrets protected by the cryptic infrastructure. We have been moving away from this system, but several live secrets were nonetheless compromised by what appears to be an AI-assisted malicious threat actor. The access has been mitigated and we do not believe user action is required. However, though we do not believe this has occurred, we cannot exclude the possibility that package server access logs may have been exfiltrated. Additionally, the revocation of various code signing keys and certificates may result in operating systems refusing to launch old versions of julia depending on their settings. Narrative Earlier today we were notified by the turbopuffer security team that an IAM user associated with our account attempted to access their systems. While this is not in and of itself a cause for concern (our CI systems grant temporary, limited-scope AWS credentials to running jobs to upload their artifacts), upon investigation, the IAM user in question was not one of the ones routinely used for CI (it was only used for CI script testing). Further investigation then revealed that this repository contained an accidentally checked-in copy of the cryptic key for that repository. This was the same kind of compromise (though a different key) as the julia cryptic key which was compromised by the arbitrary code execution issue that was discovered by security researchers in May that caused the previous CI-pocalypse. Unfortunately, while scanning for any further leak of the compromised credentials, we discovered that the Julia base CI sealing key (the one that was at issue in May) had been reused for the juliaecosystem secrets (along with some AWS credentials) and had in turn been leaked in output of the SciML benchmarks repository. While we had also been working on migrating these systems away from long-lived secrets, we were under the mistaken impression that these keys were separate and had not been previously been impacted by the May compromise. As a result the attacker was able to obtain the following secrets: 4 AWS IAM access keys 2 PyPI publishing tokens 1 SSH deploy key 1 Cloudflare R2 access key Package server HLL key in addition to a number of other secrets that had previously been revoked. All of these secrets have now been revoked. In addition to this, we had not previously revoked one GPG key and one Apple code signing certificate (though we did move towards signing binaries with a different certificate) from Julia Base CI, because we had assessed that the likelihood of misuse was small (given the known identity and cooperation of the security researcher) compared to the potential impact on the installed base. However, because the new threat actor appears to be malicious, we have now revoked or requested the revocation (in the Apple certificate case) of these credentials. Note that the security of these credentials does not impact the security of Julia users specifically, but is rather a trust signal for operating system trust of binaries more broadly. Impact AWS keys We have evidence of attempted malicious use of the compromised AWS and GitHub credentials. In particular, our CloudTrail logs show 154-205 attempted API calls for each AWS key, mostly attempts to collect additional data or perform inference on AWS bedrock. All our IAM rules are narrowly scoped, so (with the exception of retrieving information about the key itself or session tokens for the same key), these API calls all failed. By and large, the access of these IAM users was scoped only to testing buckets on S3 that were not used in production. However, … Package server access logs and SciML docs …, the scope of one of the S3 keys (used to produce package analytics) had access to the raw storage of our package server logs. We have no evidence that these logs were accessed and our analys
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: Julia Discloses Wide-Scale CI Secret Compromise Traced to a Reused Sealing Key Leaked in Benchmark Output
  - Published: 2026-12-16T19:41:51+00:00
  - Link: https://discourse.julialang.org/t/security-advisory-no-user-action-required-wide-scale-compromise-of-ci-secrets/143871#new_tab
  - Summary: The Julia project disclosed a wide-scale CI secret compromise after a sealing key reused across environments leaked in published benchmark output, with narrow IAM scoping blocking most attacker API calls The post Julia Discloses Wide-Scale CI Secret Compromise Traced to a Reused Sealing Key Leaked in Benchmark Output appeared first on Security Risk Advisors .

### Cluster 6188ba1da2 — score 14

- Title: Siemens Polarion
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-08
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33860, CVE-2026-33861

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33860, CVE-2026-33861
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-33860, CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33861
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Polarion before V2512 is affected by multiple vulnerabilities that could allow attackers to extract data, cause denial of service or execute arbitrary code. Siemens has released a new version for Polarion V2506 and recommends to update to the latest version. The following versions of Siemens Polarion are affected: Polarion V2506 vers:intdot/<2506.2610, vers:intdot/<2506.2512 (CVE-2026-33860, CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33861) CVSS Vendor Equipment v3 8.8 Siemens Polarion V2506 4 Vulnerabilities Allocation of Resources Without Limits or Throttling, Server-Side Request Forgery (SSRF), Exposure of Sensitive Information Through Data Queries, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-33859 Affected application is vulnerab
```

#### Full body

```
ICS Advisory Siemens Polarion Release Date December 15, 2026 Alert Code ICSA-26-349-08 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Polarion before V2512 is affected by multiple vulnerabilities that could allow attackers to extract data, cause denial of service or execute arbitrary code. Siemens has released a new version for Polarion V2506 and recommends to update to the latest version. The following versions of Siemens Polarion are affected: Polarion V2506 vers:intdot/<2506.2610, vers:intdot/<2506.2512 (CVE-2026-33860, CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33861) CVSS Vendor Equipment v3 8.8 Siemens Polarion V2506 4 Vulnerabilities Allocation of Resources Without Limits or Throttling, Server-Side Request Forgery (SSRF), Exposure of Sensitive Information Through Data Queries, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-33859 Affected application is vulnerable to denial of service attack. An unauthenticated attacker could cause the ZooKeeper coordination process to exceed it's maximum buffer limit, and consequently fail the application. Read More 1 Affected Product Polarion V2506 < V2506.2512 Product Status: known_affected Remediations Vendor fix Update to V2506.2512 or later version Additional Metrics Relevant CWE: CWE-770 Allocation of Resources Without Limits or Throttling CVSS Version Base Score Base Severity Vector String 3.1 7.5 HIGH CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H View CVE Details CVE-2026-33860 Affected application is vulnerable to server side request forgery attack. This could allow an authenticated attacker to execute arbitrary code on the server. Read More 2 Affected Products Polarion V2506 < V2506.2512 Product Status: known_affected Remediations Polarion V2506 < V2506.2610 Product Status: known_affected Remediations Vendor fix Update to V2506.2610 or later version Additional Metrics Relevant CWE: CWE-918 Server-Side Request Forgery (SSRF) CVSS Version Base Score Base Severity Vector String 3.1 8 HIGH CVSS:3.1/AV:A/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H View CVE Details CVE-2026-33861 Affected application exposes user details on shared projects. An authenticated attacker could use this information for user enumeration. Read More 3 Affected Products Polarion V2506 < V2506.2512 Product Status: known_affected Remediations Vendor fix Update to V2506.2512 or later version Polarion V2506 < V2506.2610 Product Status: known_affected Remediations Polarion V2506 < V2506.2512 Product Status: known_affected Remediations Vendor fix Update to V2506.2512 or later version Additional Metrics Relevant CWE: CWE-202 Exposure of Sensitive Information Through Data Queries CVSS Version Base Score Base Severity Vector String 3.1 4.3 MEDIUM CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:L/I:N/A:N View CVE Details CVE-2026-103861 Affected application contains a path traversal vulnerability due to insufficient restriction of server-side source paths. A low-privileged authenticated user could exploit the vulnerability to read arbitrary files accessible to the application service account. Read More 4 Affected Products Polarion V2506 < V2506.2512 Product Status: known_affected Remediations Polarion V2506 < V2506.2610 Product Status: known_affected Remediations Vendor fix Update to V2506.2610 or later version Polarion V2506 < V2506.2512 Product Status: known_affected Remediations Polarion V2506 < V2506.2610 Product Status: known_affected Remediations Vendor fix Update to V2506.2610 or later version Additional Metrics Relevant CWE: CWE-22 Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') CVSS Version Base Score Base Severity Vector String 3.1 6.5 MEDIUM CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N View CVE Details CVE-2026-1038
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Polarion
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-08
  - Summary: View CSAF Summary Polarion before V2512 is affected by multiple vulnerabilities that could allow attackers to extract data, cause denial of service or execute arbitrary code. Siemens has released a new version for Polarion V2506 and recommends to update to the latest version. The following versions of Siemens Polarion are affected: Polarion V2506 vers:intdot/<2506.2610, vers:intdot/<2506.2512 (CVE-2026-33860, CVE-2026-103861, CVE-2026-103862, CVE-2026-33859, CVE-2026-33861) CVSS Vendor Equipment v3 8.8 Siemens Polarion V2506 4 Vulnerabilities Allocation of Resources Without Limits or Throttling, Server-Side Request Forgery (SSRF), Exposure of Sensitive Information Through Data Queries, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-33859 Affected application is vulnerab

### Cluster 02dd4896a7 — score 14

- Title: Siemens COMOS
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-07
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-2648, CVE-2026-4455, CVE-2026-6305, CVE-2026-6306, CVE-2026-6361

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-2648, CVE-2026-4455, CVE-2026-6305, CVE-2026-6306, CVE-2026-6361
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-2648, CVE-2026-4455, CVE-2026-6305, CVE-2026-6306, CVE-2026-6361
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary COMOS is affected by multiple heap-based buffer overflows in the third-party component PDFium. An attacker could exploit these vulnerabilities to achieve arbitrary code execution by tricking a user into importing or opening a crafted PDF file. Siemens has released a new version for COMOS and recommends to update to the latest version. The following versions of Siemens COMOS are affected: COMOS vers:intdot/<10.6.2 (CVE-2026-2648, CVE-2026-4455, CVE-2026-6305, CVE-2026-6306, CVE-2026-6361) CVSS Vendor Equipment v3 8.8 Siemens COMOS 1 Vulnerability Heap-based Buffer Overflow Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-2648 Heap buffer overflow in PDFium in Google Chrome prior to 145.0.7632.109 allowed a remote attacker to perform an out of bounds memory write via a crafted PDF file. (Chromium security severity: High) Read More 1 Affected
```

#### Full body

```
ICS Advisory Siemens COMOS Release Date December 15, 2026 Alert Code ICSA-26-349-07 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary COMOS is affected by multiple heap-based buffer overflows in the third-party component PDFium. An attacker could exploit these vulnerabilities to achieve arbitrary code execution by tricking a user into importing or opening a crafted PDF file. Siemens has released a new version for COMOS and recommends to update to the latest version. The following versions of Siemens COMOS are affected: COMOS vers:intdot/<10.6.2 (CVE-2026-2648, CVE-2026-4455, CVE-2026-6305, CVE-2026-6306, CVE-2026-6361) CVSS Vendor Equipment v3 8.8 Siemens COMOS 1 Vulnerability Heap-based Buffer Overflow Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-2648 Heap buffer overflow in PDFium in Google Chrome prior to 145.0.7632.109 allowed a remote attacker to perform an out of bounds memory write via a crafted PDF file. (Chromium security severity: High) Read More 1 Affected Product COMOS < V10.6.2 Product Status: known_affected Remediations Mitigation Ensure that all files, in particular PDF documents, imported into or opened with COMOS originate from trusted sources and are transmitted over secure channels Vendor fix Update to V10.6.2 or later version Additional Metrics Relevant CWE: CWE-122 Heap-based Buffer Overflow CVSS Version Base Score Base Severity Vector String 3.1 8.8 HIGH CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H View CVE Details CVE-2026-4455 Heap buffer overflow in PDFium in Google Chrome prior to 146.0.7680.153 allowed a remote attacker to potentially exploit heap corruption via a crafted PDF file. (Chromium security severity: High) Read More 2 Affected Products COMOS < V10.6.2 Product Status: known_affected Remediations Mitigation Ensure that all files, in particular PDF documents, imported into or opened with COMOS originate from trusted sources and are transmitted over secure channels Vendor fix Update to V10.6.2 or later version COMOS < V10.6.2 Product Status: known_affected Remediations Mitigation Ensure that all files, in particular PDF documents, imported into or opened with COMOS originate from trusted sources and are transmitted over secure channels Vendor fix Update to V10.6.2 or later version Additional Metrics Relevant CWE: CWE-122 Heap-based Buffer Overflow CVSS Version Base Score Base Severity Vector String 3.1 8.8 HIGH CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H View CVE Details CVE-2026-6305 Heap buffer overflow in PDFium in Google Chrome prior to 147.0.7727.101 allowed a remote attacker to execute arbitrary code inside a sandbox via a crafted PDF file. (Chromium security severity: High) Read More 3 Affected Products COMOS < V10.6.2 Product Status: known_affected Remediations Mitigation Ensure that all files, in particular PDF documents, imported into or opened with COMOS originate from trusted sources and are transmitted over secure channels Vendor fix Update to V10.6.2 or later version COMOS < V10.6.2 Product Status: known_affected Remediations Mitigation Ensure that all files, in particular PDF documents, imported into or opened with COMOS originate from trusted sources and are transmitted over secure channels Vendor fix Update to V10.6.2 or later version COMOS < V10.6.2 Product Status: known_affected Remediations Mitigation Ensure that all files, in particular PDF documents, imported into or opened with COMOS originate from trusted sources and are transmitted over secure channels Vendor fix Update to V10.6.2 or later version Additional Metrics Relevant CWE: CWE-122 Heap-based Buffer Overflow CVSS Version Base Score Base Severity Vector String 3.1 8.8 HIGH CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H View CVE Details CVE-2026-6306 Heap buffer overflow in PDFium in Google Chrome prior to 147.0.7727.101 allowed a
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens COMOS
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-07
  - Summary: View CSAF Summary COMOS is affected by multiple heap-based buffer overflows in the third-party component PDFium. An attacker could exploit these vulnerabilities to achieve arbitrary code execution by tricking a user into importing or opening a crafted PDF file. Siemens has released a new version for COMOS and recommends to update to the latest version. The following versions of Siemens COMOS are affected: COMOS vers:intdot/<10.6.2 (CVE-2026-2648, CVE-2026-4455, CVE-2026-6305, CVE-2026-6306, CVE-2026-6361) CVSS Vendor Equipment v3 8.8 Siemens COMOS 1 Vulnerability Heap-based Buffer Overflow Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-2648 Heap buffer overflow in PDFium in Google Chrome prior to 145.0.7632.109 allowed a remote attacker to perform an out of bounds memory write via a crafted PDF file. (Chromium security severity: High) Read More 1 Affected

### Cluster f9bbe0f677 — score 14

- Title: Siemens WIBU CodeMeter Runtime
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576

#### Cluster taxonomy (union across members)
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary WIBU Systems published information about multiple vulnerabilities and associated fix releases of CodeMeter Runtime, a product provided by WIBU Systems and used in several Siemens industrial products. Siemens has released new versions for several of the affected products and recommends updating to the latest versions. The following versions of Siemens WIBU CodeMeter Runtime are affected: SIMATIC PCS neo V5.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V6.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V7.0 vers:intdot/<7.0.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.19 vers:intdot/<3.19.27 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.20 vers:intdot/<3.20.17.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens WIBU CodeMeter Runtime
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17
  - Summary: View CSAF Summary WIBU Systems published information about multiple vulnerabilities and associated fix releases of CodeMeter Runtime, a product provided by WIBU Systems and used in several Siemens industrial products. Siemens has released new versions for several of the affected products and recommends updating to the latest versions. The following versions of Siemens WIBU CodeMeter Runtime are affected: SIMATIC PCS neo V5.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V6.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V7.0 vers:intdot/<7.0.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.19 vers:intdot/<3.19.27 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.20 vers:intdot/<3.20.17.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-

### Cluster 76850dc963 — score 14

- Title: Schneider Electric PowerLogic Engineering Suite
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-05
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-132613

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-132613
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-132613
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Schneider Electric is aware of a vulnerability in its PowerLogic Engineering Suite (PLES) product The PowerLogic Engineering Suite (PLES) product is a configuration software for digital protection, metering and control devices, providing a unified environment for configuration, integration, testing and maintenance Failure to apply the remediations provided below may risk exposure of sensitive data, which could result in unauthorized access to or modification of application data. The following versions of Schneider Electric PowerLogic Engineering Suite are affected: PowerLogic Engineering Suite (PLES) vers:intdot/<2.36.3, 2.36.3 (CVE-2026-132613) CVSS Vendor Equipment v3 7.3 Schneider Electric PowerLogic Engineering Suite (PLES) 1 Vulnerability Insufficiently Protected Credentials Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: France Vulnerabilities CVE-2026-132613 A CWE-522:
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Schneider Electric PowerLogic Engineering Suite
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-05
  - Summary: View CSAF Summary Schneider Electric is aware of a vulnerability in its PowerLogic Engineering Suite (PLES) product The PowerLogic Engineering Suite (PLES) product is a configuration software for digital protection, metering and control devices, providing a unified environment for configuration, integration, testing and maintenance Failure to apply the remediations provided below may risk exposure of sensitive data, which could result in unauthorized access to or modification of application data. The following versions of Schneider Electric PowerLogic Engineering Suite are affected: PowerLogic Engineering Suite (PLES) vers:intdot/<2.36.3, 2.36.3 (CVE-2026-132613) CVSS Vendor Equipment v3 7.3 Schneider Electric PowerLogic Engineering Suite (PLES) 1 Vulnerability Insufficiently Protected Credentials Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: France Vulnerabilities CVE-2026-132613 A CWE-522:

### Cluster d872a265a1 — score 14

- Title: Siemens SIMATIC S7 PLCs Web Server
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-13
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-133110, CVE-2026-135681, CVE-2026-136204

#### Cluster taxonomy (union across members)
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-133110, CVE-2026-135681, CVE-2026-136204
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: manufacturing_industrial
- cve_ids: CVE-2026-133110, CVE-2026-135681, CVE-2026-136204
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary SIMATIC S7-1500 devices contain multiple vulnerabilities in the integrated web server that could allow remote attackers to retain unauthorized access through active sessions or perform unintended PLC variable writes through cross-site request forgery. Successful exploitation could compromise the confidentiality, integrity, and availability of affected devices. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7 PLCs Web Server are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ00-0AB0) vers:
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SIMATIC S7 PLCs Web Server
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-13
  - Summary: View CSAF Summary SIMATIC S7-1500 devices contain multiple vulnerabilities in the integrated web server that could allow remote attackers to retain unauthorized access through active sessions or perform unintended PLC variable writes through cross-site request forgery. Successful exploitation could compromise the confidentiality, integrity, and availability of affected devices. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7 PLCs Web Server are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ00-0AB0) vers:

### Cluster 7715f7414e — score 14

- Title: Siemens debsbom
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-18
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-137897

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-137897
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-137897
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary debsbom contains an improper checksum verification vulnerability in its download functionality that could allow an attacker to introduce modified source files without detection. Successful exploitation could compromise the integrity of downloaded source packages. Siemens has released a new version for debsbom and recommends to update to the latest version. The following versions of Siemens debsbom are affected: debsbom vers:intdot/<0.11.0 (CVE-2026-137897) CVSS Vendor Equipment v3 3.1 Siemens debsbom 1 Vulnerability Improper Validation of Integrity Check Value Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-137897 Affected versions of debsbom do not properly verify the integrity of downloaded source files. This could allow an attacker who can manipulate downloaded file contents to cause debsbom to save modified source files and incorrectly report them
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens debsbom
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-18
  - Summary: View CSAF Summary debsbom contains an improper checksum verification vulnerability in its download functionality that could allow an attacker to introduce modified source files without detection. Successful exploitation could compromise the integrity of downloaded source packages. Siemens has released a new version for debsbom and recommends to update to the latest version. The following versions of Siemens debsbom are affected: debsbom vers:intdot/<0.11.0 (CVE-2026-137897) CVSS Vendor Equipment v3 3.1 Siemens debsbom 1 Vulnerability Improper Validation of Integrity Check Value Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-137897 Affected versions of debsbom do not properly verify the integrity of downloaded source files. This could allow an attacker who can manipulate downloaded file contents to cause debsbom to save modified source files and incorrectly report them

### Cluster f10e8d8a8b — score 14

- Title: Siemens Tecnomatix Plant Simulation
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-16
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-121004, CVE-2026-121005

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-121004, CVE-2026-121005
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-121004, CVE-2026-121005
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Siemens Tecnomatix Plant Simulation contains two file parsing vulnerabilities that could be triggered when the application reads files in the SPP format. If a user is tricked into opening a malicious file, this could cause the application to crash or lead to arbitrary code execution. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Tecnomatix Plant Simulation are affected: Tecnomatix Plant Simulation V2504 vers:intdot/<2504.0021 (CVE-2026-121004, CVE-2026-121005) Tecnomatix Plant Simulation V2606 vers:intdot/<2606.0008 (CVE-2026-121004, CVE-2026-121005) CVSS Vendor Equipment v3 7.8 Siemens Tecnomatix Plant Simulation V2504 2 Vulnerabilities Integer Overflow or Wraparound, Signed to Unsigned Conversion Error Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expan
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Tecnomatix Plant Simulation
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-16
  - Summary: View CSAF Summary Siemens Tecnomatix Plant Simulation contains two file parsing vulnerabilities that could be triggered when the application reads files in the SPP format. If a user is tricked into opening a malicious file, this could cause the application to crash or lead to arbitrary code execution. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Tecnomatix Plant Simulation are affected: Tecnomatix Plant Simulation V2504 vers:intdot/<2504.0021 (CVE-2026-121004, CVE-2026-121005) Tecnomatix Plant Simulation V2606 vers:intdot/<2606.0008 (CVE-2026-121004, CVE-2026-121005) CVSS Vendor Equipment v3 7.8 Siemens Tecnomatix Plant Simulation V2504 2 Vulnerabilities Integer Overflow or Wraparound, Signed to Unsigned Conversion Error Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expan

### Cluster bbc997941d — score 14

- Title: Siemens Building X Access for Android/iOS
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-06
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-101194, CVE-2026-101199

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-101194, CVE-2026-101199
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-101194, CVE-2026-101199
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Building X Access app contains multiple vulnerabilities related to handling of OAuth authorization. These vulnerabilities could allow attackers to obtain access tokens and potentially gain unauthorized access to affected application functionality and data. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Building X Access for Android/iOS are affected: Building X Access for Android vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) Building X Access for iOS vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) CVSS Vendor Equipment v3 6.5 Siemens Building X Access for Android 2 Vulnerabilities Reusing a Nonce, Key Pair in Encryption, Insertion of Sensitive Information into Log File Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-101194 The affe
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Building X Access for Android/iOS
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-06
  - Summary: View CSAF Summary Building X Access app contains multiple vulnerabilities related to handling of OAuth authorization. These vulnerabilities could allow attackers to obtain access tokens and potentially gain unauthorized access to affected application functionality and data. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Building X Access for Android/iOS are affected: Building X Access for Android vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) Building X Access for iOS vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) CVSS Vendor Equipment v3 6.5 Siemens Building X Access for Android 2 Vulnerabilities Reusing a Nonce, Key Pair in Encryption, Insertion of Sensitive Information into Log File Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-101194 The affe

### Cluster 5eefef6272 — score 14

- Title: Siemens SICAM FCM Configurator
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-12
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-121879

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-121879
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-121879
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary SICAM FCM Configurator contains a Directory Path Traversal Vulnerability that allows an attacker to overwrite local files, which can lead to arbitrary code execution. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SICAM FCM Configurator are affected: SICAM FCM Configurator vers:all/* (CVE-2026-121879) CVSS Vendor Equipment v3 9.8 Siemens SICAM FCM Configurator 1 Vulnerability Relative Path Traversal Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-121879 Directory Path Traversal that allows an attacker to overwrite local files, which subsequently can lead to arbitrary code execution. Read More 1 Affected Product SICAM FCM Configurator Product Status: known_affected Remediations None available Currently no fix is available Additional Metrics Relevant
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SICAM FCM Configurator
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-12
  - Summary: View CSAF Summary SICAM FCM Configurator contains a Directory Path Traversal Vulnerability that allows an attacker to overwrite local files, which can lead to arbitrary code execution. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SICAM FCM Configurator are affected: SICAM FCM Configurator vers:all/* (CVE-2026-121879) CVSS Vendor Equipment v3 9.8 Siemens SICAM FCM Configurator 1 Vulnerability Relative Path Traversal Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-121879 Directory Path Traversal that allows an attacker to overwrite local files, which subsequently can lead to arbitrary code execution. Read More 1 Affected Product SICAM FCM Configurator Product Status: known_affected Remediations None available Currently no fix is available Additional Metrics Relevant

### Cluster f683ee31bb — score 14

- Title: CISA Malcolm
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-01
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to access unauthorized information, obtain credentials, and cause a denial-of-service condition. The following versions of CISA Malcolm are affected: Malcolm <=26.09.0 (CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296, CVE-2026-140305, CVE-2026-140308, CVE-2026-140309, CVE-2026-140310, CVE-2026-140311) CVSS Vendor Equipment v3 8.7 CISA Malcolm 9 Vulnerabilities Use of Hard-coded Credentials, Missing Authentication for Critical Function, Improper Link Resolution Before File Access ('Link Following'), Improper Certificate Validation, Synchronous Access of Remote Resource without Timeout, Incorrect Permission Assignment for Critical Resource, Insufficiently Protected Credentials, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting') Background Critical Inf
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Malcolm
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-01
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to access unauthorized information, obtain credentials, and cause a denial-of-service condition. The following versions of CISA Malcolm are affected: Malcolm <=26.09.0 (CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296, CVE-2026-140305, CVE-2026-140308, CVE-2026-140309, CVE-2026-140310, CVE-2026-140311) CVSS Vendor Equipment v3 8.7 CISA Malcolm 9 Vulnerabilities Use of Hard-coded Credentials, Missing Authentication for Critical Function, Improper Link Resolution Before File Access ('Link Following'), Improper Certificate Validation, Synchronous Access of Remote Resource without Timeout, Incorrect Permission Assignment for Critical Resource, Insufficiently Protected Credentials, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting') Background Critical Inf

### Cluster 8cf93345df — score 14

- Title: Systerel S2OPC
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-06
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-142466

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-142466
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-142466
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability may allow an attacker to forge a discovery entry. The following versions of Systerel S2OPC are affected: S2OPC >=1.0.0|<1.7.4 (CVE-2026-142466) CVSS Vendor Equipment v3 6.5 Systerel S2OPC 1 Vulnerability Missing Authentication for Critical Function Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Transportation Systems Countries/Areas Deployed: Europe, North America Company Headquarters Location: France Vulnerabilities CVE-2026-142466 When S2OPC runs as a Discovery Server, RegisterServer2 is accepted on SecurityPolicy None channels, and the ServerUri is not checked against the caller's certificate. Read More 1 Affected Product Systerel S2OPC >=1.0.0|<1.7.4 Product Status: known_affected Remediations Vendor fix Systerel recommends users update to S2OPC 1.7.4 (https://gitlab.com/systerel/S2OPC/-/work_items/1847). Only Discovery Server deployments are affected which is not the default application ty
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Systerel S2OPC
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-06
  - Summary: View CSAF Summary Successful exploitation of this vulnerability may allow an attacker to forge a discovery entry. The following versions of Systerel S2OPC are affected: S2OPC >=1.0.0|<1.7.4 (CVE-2026-142466) CVSS Vendor Equipment v3 6.5 Systerel S2OPC 1 Vulnerability Missing Authentication for Critical Function Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Transportation Systems Countries/Areas Deployed: Europe, North America Company Headquarters Location: France Vulnerabilities CVE-2026-142466 When S2OPC runs as a Discovery Server, RegisterServer2 is accepted on SecurityPolicy None channels, and the ServerUri is not checked against the caller's certificate. Read More 1 Affected Product Systerel S2OPC >=1.0.0|<1.7.4 Product Status: known_affected Remediations Vendor fix Systerel recommends users update to S2OPC 1.7.4 (https://gitlab.com/systerel/S2OPC/-/work_items/1847). Only Discovery Server deployments are affected which is not the default application ty

### Cluster f885195b9f — score 14

- Title: Dynon SkyView HDX EFIS
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-03
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to execute unauthorized commands, which would impact the confidentiality, integrity, and availability of the product. The following versions of Dynon SkyView HDX EFIS are affected: SkyView HDX SV-HDX1100 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) SkyView HDX SV-HDX800 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) CVSS Vendor Equipment v3 9.3 Dynon SkyView HDX SV-HDX1100 2 Vulnerabilities Missing Authentication for Critical Function, Exposed Dangerous Method or Function Background Critical Infrastructure Sectors: Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-126927 Dynon SkyView includes a privileged local command service that executes commands without authenticating the caller, which could allow a local attacker to run arbit
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Dynon SkyView HDX EFIS
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-03
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to execute unauthorized commands, which would impact the confidentiality, integrity, and availability of the product. The following versions of Dynon SkyView HDX EFIS are affected: SkyView HDX SV-HDX1100 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) SkyView HDX SV-HDX800 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) CVSS Vendor Equipment v3 9.3 Dynon SkyView HDX SV-HDX1100 2 Vulnerabilities Missing Authentication for Critical Function, Exposed Dangerous Method or Function Background Critical Infrastructure Sectors: Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-126927 Dynon SkyView includes a privileged local command service that executes commands without authenticating the caller, which could allow a local attacker to run arbit

### Cluster 81a1fa521d — score 14

- Title: Sungrow Logger1000A
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-04
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125935

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-125935
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-125935
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow for an attacker to execute arbitrary code, gain unauthorized access to privileged accounts, or access hard-coded credentials. The following versions of Sungrow Logger1000A are affected: Logger1000A CVSS Vendor Equipment v3 9.9 Sungrow Logger1000A 4 Vulnerabilities Use of Hard-coded Credentials, Hidden Functionality, Improper Verification of Cryptographic Signature, Use of Hard-coded Cryptographic Key Background Critical Infrastructure Sectors: Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-125935 In Sungrow Logger1000A, an attacker with access to affected management interfaces may be able to authenticate using publicly known credentials and gain unauthorized access to the device. Read More 1 Affected Product Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Sungrow Logger1000A
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-04
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow for an attacker to execute arbitrary code, gain unauthorized access to privileged accounts, or access hard-coded credentials. The following versions of Sungrow Logger1000A are affected: Logger1000A CVSS Vendor Equipment v3 9.9 Sungrow Logger1000A 4 Vulnerabilities Use of Hard-coded Credentials, Hidden Functionality, Improper Verification of Cryptographic Signature, Use of Hard-coded Cryptographic Key Background Critical Infrastructure Sectors: Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-125935 In Sungrow Logger1000A, an attacker with access to affected management interfaces may be able to authenticate using publicly known credentials and gain unauthorized access to the device. Read More 1 Affected Product Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.

### Cluster c486d4569c — score 14

- Title: CyberPower Systems PowerPanel Business Edition (PPBE)
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-02
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-120992, CVE-2026-123004

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, healthcare
- cve_ids: CVE-2026-120992, CVE-2026-123004
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: healthcare, critical_infrastructure
- cve_ids: CVE-2026-120992, CVE-2026-123004
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to upload and execute arbitrary code. The following versions of CyberPower Systems PowerPanel Business Edition (PPBE) are affected: PowerPanel Business 4.12.4 (CVE-2026-120992, CVE-2026-123004) CVSS Vendor Equipment v3 9.1 CyberPower PowerPanel Business 2 Vulnerabilities Unrestricted Upload of File with Dangerous Type, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Energy, Water and Wastewater Systems, Healthcare and Public Health, Emergency Services, Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-120992 An unrestricted file upload vulnerability exists that could allow an authenticated user to upload arbitrary files to the affected system. The vulnerability results from the application's reliance on filename extension validation
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CyberPower Systems PowerPanel Business Edition (PPBE)
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-02
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to upload and execute arbitrary code. The following versions of CyberPower Systems PowerPanel Business Edition (PPBE) are affected: PowerPanel Business 4.12.4 (CVE-2026-120992, CVE-2026-123004) CVSS Vendor Equipment v3 9.1 CyberPower PowerPanel Business 2 Vulnerabilities Unrestricted Upload of File with Dangerous Type, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Energy, Water and Wastewater Systems, Healthcare and Public Health, Emergency Services, Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-120992 An unrestricted file upload vulnerability exists that could allow an authenticated user to upload arbitrary files to the affected system. The vulnerability results from the application's reliance on filename extension validation

### Cluster 78d180b57e — score 14

- Title: Mindray TE5, TE7, TE7 Max Ultrasound Machines
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-344-01
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-130825, CVE-2026-130826, CVE-2026-130827

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, healthcare
- cve_ids: CVE-2026-130825, CVE-2026-130826, CVE-2026-130827
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: healthcare, critical_infrastructure
- cve_ids: CVE-2026-130827, CVE-2026-130825, CVE-2026-130826
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to utilize an insecure update mechanism, obtain sensitive information, and use hard-coded credentials. The following versions of Mindray TE5, TE7, TE7 Max Ultrasound Machines are affected: TE7 Max <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE5 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE7 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) CVSS Vendor Equipment v3 7.5 Mindray TE7 Max 3 Vulnerabilities Download of Code Without Integrity Check, Cleartext Transmission of Sensitive Information, Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-130825 The Mindray TE5, TE7, and TE7 Max includes a legacy insecure update mechanism. During startup, the
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Mindray TE5, TE7, TE7 Max Ultrasound Machines
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-344-01
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to utilize an insecure update mechanism, obtain sensitive information, and use hard-coded credentials. The following versions of Mindray TE5, TE7, TE7 Max Ultrasound Machines are affected: TE7 Max <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE5 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE7 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) CVSS Vendor Equipment v3 7.5 Mindray TE7 Max 3 Vulnerabilities Download of Code Without Integrity Check, Cleartext Transmission of Sensitive Information, Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-130825 The Mindray TE5, TE7, and TE7 Max includes a legacy insecure update mechanism. During startup, the

### Cluster b57e8adb73 — score 14

- Title: CVE-2026-142720 Windows Workstation Service Security Feature Bypass Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-15T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142720
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-142720

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-142720
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-142720
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-142720 Windows Workstation Service Security Feature Bypass Vulnerability
  - Published: 2026-12-15T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142720
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 8701cfe867 — score 14

- Title: Chromium CVE-2026-141685: Use after free
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-16T05:34:48+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141685
- Fetch status: not_attempted
- Member count: 9
- Corroborating source count: 1
- Strong signals: CVE-2026-141685

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141683, CVE-2026-141685, CVE-2026-141717, CVE-2026-141724, CVE-2026-141752, CVE-2026-141765, CVE-2026-141830, CVE-2026-141875, CVE-2026-147890
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141685
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-141685: Use after free
  - Published: 2026-12-16T05:34:48+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141685
  - Summary: Information published.

### Cluster bb5d8e825c — score 14

- Title: Chromium CVE-2026-141770: Concurrent execution using shared resource with improper synchronization
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-16T05:35:23+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141770
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-141770

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141770
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141770
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-141770: Concurrent execution using shared resource with improper synchronization
  - Published: 2026-12-16T05:35:23+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141770
  - Summary: Information published.

### Cluster 866c0a6dd7 — score 14

- Title: Chromium CVE-2026-148062: Missing authorization
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-16T05:39:30+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-148062
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-148062

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-148062
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-148062
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-148062: Missing authorization
  - Published: 2026-12-16T05:39:30+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-148062
  - Summary: Information published.

### Cluster 55cd5e2787 — score 14

- Title: Chromium CVE-2026-147903: Use of released resource
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-16T05:37:30+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147903
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-147903

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-147903
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-147903
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-147903: Use of released resource
  - Published: 2026-12-16T05:37:30+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147903
  - Summary: Information published.

### Cluster 699b36a7e6 — score 14

- Title: NemesIIS intelligence. Now inside Cavalier.
- Source: Infostealers by Hudson Rock (ransomware_ecrime_financial_crime)
- Published: 2026-12-16T15:16:29+00:00
- Link: https://www.infostealers.com/article/nemesiis-intelligence-now-inside-cavalier/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: threat_research
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- content_type: threat_research
- confidence_tier: tier_2_operator

#### Summary

```
Hudson RockInfostealers.com Cavalier / Product releaseDecember 2026 Available in CavalierNemesIIS intelligence NemesIIS intelligence.Now inside Cavalier. The exposed attacker workspaces behind our research are now connected to domain searches,… The post NemesIIS intelligence. Now inside Cavalier. appeared first on InfoStealers .
```

#### Corroborating sources (1)

- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - Title: NemesIIS intelligence. Now inside Cavalier.
  - Published: 2026-12-16T15:16:29+00:00
  - Link: https://www.infostealers.com/article/nemesiis-intelligence-now-inside-cavalier/
  - Summary: Hudson RockInfostealers.com Cavalier / Product releaseDecember 2026 Available in CavalierNemesIIS intelligence NemesIIS intelligence.Now inside Cavalier. The exposed attacker workspaces behind our research are now connected to domain searches,… The post NemesIIS intelligence. Now inside Cavalier. appeared first on InfoStealers .

### Cluster 1b4a715386 — score 14

- Title: CVE-2026-129701: Grails Encrypted JWT Authentication Bypass
- Source: Brandefense (vendor_research_secondary)
- Published: 2026-12-16T12:11:17+00:00
- Link: https://brandefense.io/security-news/apache-grails-encrypted-jwt-flaw-cve-2026-129701/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-129701

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-129701
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-129701
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Apache fixed an encrypted JWT authentication bypass in four Grails Spring Security REST branches. Check the mode and deployed version before upgrading.
```

#### Corroborating sources (1)

- **Brandefense** (vendor_research_secondary)
  - Title: CVE-2026-129701: Grails Encrypted JWT Authentication Bypass
  - Published: 2026-12-16T12:11:17+00:00
  - Link: https://brandefense.io/security-news/apache-grails-encrypted-jwt-flaw-cve-2026-129701/
  - Summary: Apache fixed an encrypted JWT authentication bypass in four Grails Spring Security REST branches. Check the mode and deployed version before upgrading.
