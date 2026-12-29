# PHANTOMSignal Briefing Packet

- Generated: 2026-12-29T03:01:32.119315+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 160
- Total items in window: 461
- Total clusters raw: 207
- Total clusters in packet: 80
- Dropped low score: 91
- Dropped overflow: 36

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

- **Unit 42** (threat_research_primary)
  - URL: https://unit42.paloaltonetworks.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 3
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **ClearSky CyberSecurity** (threat_research_primary)
  - URL: https://www.clearskysec.com/feed/
  - Status: ok
  - Item count: 9
  - In window count: 0
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Forcepoint X-Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/forcepoint/YTuM
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 0
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 2
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **F5 Labs Threats** (threat_research_primary)
  - URL: https://www.f5.com/labs/rss-feeds/threats.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Epic Turla - The Lost Reports** (threat_research_primary)
  - URL: https://feeds.feedburner.com/EpicTurla-TheLostReports?format=xml
  - Status: ok
  - Item count: 4
  - In window count: 0
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 1
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 8
- **Lab52** (threat_research_primary)
  - URL: https://feeds.feedburner.com/Lab52?format=xml
  - Status: ok
  - Item count: 6
  - In window count: 0
- **G Data SecurityBlog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/GDataSecurityblogEnglish?format=xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - URL: https://sed-cms.broadcom.com/rss/v1/blogs/rss.xml/221
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Akamai Security Intelligence and Threat Research** (threat_research_primary)
  - URL: https://feeds.feedburner.com/akamai/sitr
  - Status: ok
  - Item count: 21
  - In window count: 0
- **EclecticIQ** (threat_research_primary)
  - URL: https://blog.eclecticiq.com/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Bitdefender Labs** (threat_research_primary)
  - URL: https://www.bitdefender.com/nuxt/api/en-us/rss/labs/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Objective-See** (threat_research_primary)
  - URL: https://objective-see.com/rss.xml
  - Status: ok
  - Item count: 100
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
  - In window count: 1
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 0
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 2
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 12
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 0
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 5
- **BAE Systems Threat Research** (threat_research_primary)
  - URL: http://baesystemsai.blogspot.com/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 15
  - In window count: 0
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **FBI IC3 Industry Alerts** (government_authoritative)
  - URL: https://www.ic3.gov/rssIndustry.xml
  - Status: ok
  - Item count: 5
  - In window count: 0
- **German BfV (Verfassungsschutz)** (government_authoritative)
  - URL: https://www.verfassungsschutz.de/SiteGlobals/Functions/RSSNewsFeed/AlleMeldungen.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **CERT-UA** (government_authoritative)
  - URL: https://cert.gov.ua/api/articles/rss
  - Status: ok
  - Item count: 9
  - In window count: 0
- **Group-IB Blog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/group-ib/gZDC?format=xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Rockwell Security Advisories** (vendor_security_advisories)
  - URL: https://www.rockwellautomation.com/bin/rss/security-advisories.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Dr.Web** (threat_research_primary)
  - URL: https://news.drweb.com/rss/get/?c=23
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 3
- **CERT Poland** (government_authoritative)
  - URL: https://www.cert.pl/en/feed/
  - Status: ok
  - Item count: 100
  - In window count: 5
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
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
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 26
  - In window count: 1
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
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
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
- **The DFIR Report** (detection_response_operations)
  - URL: https://thedfirreport.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://cloudblog.withgoogle.com/topics/threat-intelligence/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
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
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 1
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 3
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 0
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **JUMPSEC** (detection_response_operations)
  - URL: https://www.jumpsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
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
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 14
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **BankInfoSecurity** (ransomware_ecrime_financial_crime)
  - URL: https://www.bankinfosecurity.com/rss-feeds
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 1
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
- **CyberScoop** (cyber_news_breach_reporting)
  - URL: https://cyberscoop.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Cyble** (ransomware_ecrime_financial_crime)
  - URL: https://cyble.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Cyber Security News** (cyber_news_breach_reporting)
  - URL: https://cybersecuritynews.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 12
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 2
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Crisis Group** (policy_strategy_geopolitics)
  - URL: https://www.crisisgroup.org/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **WIRED - Security** (cyber_news_breach_reporting)
  - URL: https://www.wired.com/feed/category/security/latest/rss
  - Status: ok
  - Item count: 20
  - In window count: 7
- **RealClearWorld** (policy_strategy_geopolitics)
  - URL: https://www.realclearworld.com/index.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Foreign Affairs - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.foreignaffairs.com/feeds/topic/Geopolitics/rss.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **United Nations News** (policy_strategy_geopolitics)
  - URL: https://news.un.org/feed/subscribe/en/news/all/rss.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Security Affairs** (cyber_news_breach_reporting)
  - URL: https://securityaffairs.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 2
  - In window count: 1
- **Financial Times - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.ft.com/geopolitics?format=rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 48
- **Al Jazeera English** (policy_strategy_geopolitics)
  - URL: https://www.aljazeera.com/xml/rss/all.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 11
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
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
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 5
  - In window count: 5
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
- **Reddit r/netsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
- **Reddit r/cybersecurity** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/cybersecurity/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Reddit r/AskNetsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/AskNetsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **SupplyChainAttack** (software_supply_chain)
  - URL: https://supplychainattack.org/feed.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Virus Bulletin** (practitioner_analysis)
  - URL: https://www.virusbulletin.com/rss
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Aryaka** (vendor_research_secondary)
  - URL: https://www.aryaka.com/blog/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cyren** (vendor_research_secondary)
  - URL: https://www.cyren.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **JFrog** (software_supply_chain)
  - URL: https://research.jfrog.com/rss.xml
  - Status: ok
  - Item count: 9
  - In window count: 1
- **Barracuda** (vendor_research_secondary)
  - URL: https://blog.barracuda.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Socket** (software_supply_chain)
  - URL: https://socket.dev/api/blog/feed.atom
  - Status: ok
  - Item count: 10
  - In window count: 4
- **tl;dr sec** (practitioner_analysis)
  - URL: https://tldrsec.com/feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Brandefense** (vendor_research_secondary)
  - URL: https://brandefense.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **BforeAI** (vendor_research_secondary)
  - URL: https://bfore.ai/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Aikido Security** (software_supply_chain)
  - URL: https://www.aikido.dev/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 4
- **Mimecast** (vendor_research_secondary)
  - URL: https://www.mimecast.com/blog/rss/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **SecurityScorecard** (vendor_research_secondary)
  - URL: https://securityscorecard.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 0
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 8
- **BushidoToken** (practitioner_analysis)
  - URL: https://blog.bushidotoken.net/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 25
  - In window count: 0
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **IRONSCALES** (vendor_research_secondary)
  - URL: https://ironscales.com/threat-intelligence/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 4
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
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

### CVE-2026-137445 exploitation activity
- Anchor signal: CVE-2026-137445
- Theme key: cve-2026-137445
- Cluster count: 2
- Article count: 2
- Cohesion: 0.762
- Shared strong signals: CVE-2026-137445
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-137445, CVE-2026-149118, CVE-2026-149146
  - urgency_signals: preauth_unauth, no_patch_yet
- Cluster IDs: 04280dec9e, 5239d804a4
- Links:
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html#new_tab
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html

### CVE-2026-149118 exploitation activity
- Anchor signal: CVE-2026-149118
- Theme key: cve-2026-149118
- Cluster count: 2
- Article count: 2
- Cohesion: 0.762
- Shared strong signals: CVE-2026-149118
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-137445, CVE-2026-149118, CVE-2026-149146
  - urgency_signals: preauth_unauth, no_patch_yet
- Cluster IDs: 04280dec9e, 5239d804a4
- Links:
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html#new_tab
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html

### CVE-2026-149146 exploitation activity
- Anchor signal: CVE-2026-149146
- Theme key: cve-2026-149146
- Cluster count: 2
- Article count: 2
- Cohesion: 0.762
- Shared strong signals: CVE-2026-149146
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-137445, CVE-2026-149118, CVE-2026-149146
  - urgency_signals: preauth_unauth, no_patch_yet
- Cluster IDs: 04280dec9e, 5239d804a4
- Links:
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html#new_tab
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html

### CVE-2026-145459 exploitation activity
- Anchor signal: CVE-2026-145459
- Theme key: cve-2026-145459
- Cluster count: 3
- Article count: 3
- Cohesion: 0.231
- Shared strong signals: CVE-2026-145459
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_industries: government
  - cve_ids: CVE-2026-145459
  - urgency_signals: actively_exploited
- Cluster IDs: e434a3a1ed, 82e587a7b6, 050ed25cc0
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1294
  - https://research.checkpoint.com/2026/28th-december-threat-intelligence-report-2/

### zero day targeting Microsoft 365
- Anchor signal: Microsoft 365
- Theme key: microsoft-365
- Cluster count: 2
- Article count: 2
- Cohesion: 0.383
- Shared strong signals: Microsoft 365
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day
  - affected_products: Microsoft 365
  - urgency_signals: zero_day, no_patch_yet
- Cluster IDs: f2e4056515, e90ffbb007
- Links:
  - https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/
  - https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-halo2shell

### AWS vulnerability activity
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 2
- Article count: 9
- Cohesion: 0.2
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS
- Cluster IDs: 767801114e, 2475445af1
- Links:
  - https://aws.amazon.com/security/security-bulletins/rss/2026-238-aws/
  - https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure
  - https://www.helpnetsecurity.com/2026/12/28/pathbreak-audit-aws-privilege-escalation/
  - https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm
  - https://socket.dev/blog/pyxcp-compromise?utm_medium=feed
  - https://thehackernews.com/2026/12/cryraster-hides-64-mb-windows-installer.html

### Microsoft Windows vulnerability activity
- Anchor signal: Microsoft Windows
- Theme key: microsoft-windows
- Cluster count: 2
- Article count: 49
- Cohesion: 0.2
- Shared strong signals: Microsoft Windows
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft Windows
- Cluster IDs: ddab2a575f, e90ffbb007
- Links:
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122920
  - https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html
  - https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-halo2shell

### PyPI vulnerability activity
- Anchor signal: PyPI
- Theme key: pypi
- Cluster count: 2
- Article count: 9
- Cohesion: 0.273
- Shared strong signals: PyPI
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: GitHub, PyPI
- Cluster IDs: 2475445af1, 28f407dc04
- Links:
  - https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm
  - https://socket.dev/blog/pyxcp-compromise?utm_medium=feed
  - https://thehackernews.com/2026/12/cryraster-hides-64-mb-windows-installer.html
  - https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack
  - https://thehackernews.com/2026/12/nine-backdoored-adalflow-releases-on.html

### Palo Alto Networks vulnerability activity
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 2
- Article count: 5
- Cohesion: 0.2
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Palo Alto Networks
- Cluster IDs: 5bde746a0f, dbc68855af
- Links:
  - https://security.paloaltonetworks.com/CVE-2026-109618
  - https://cyberscoop.com/palo-alto-networks-to-acquire-terra-security-agentic-offensive-ai/
  - https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/
  - https://brandefense.io/security-news/rmm-abuse-campaigns-digger-anydesk/

### CVE-2026-138442 exploitation activity
- Anchor signal: CVE-2026-138442
- Theme key: cve-2026-138442
- Cluster count: 2
- Article count: 2
- Cohesion: 0.227
- Shared strong signals: CVE-2026-138442
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-138442
- Cluster IDs: e434a3a1ed, c8bdc82636
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285

### Apple iOS/macOS vulnerability activity
- Anchor signal: Apple iOS/macOS
- Theme key: apple-ios-macos
- Cluster count: 2
- Article count: 2
- Cohesion: 0.2
- Shared strong signals: Apple iOS/macOS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Apple iOS/macOS
- Cluster IDs: b7e79ea5ed, e434a3a1ed
- Links:
  - https://www.openwall.com/lists/oss-security/2026/12/24/12#new_tab
  - https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog

### Linux kernel vulnerability activity
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 2
- Article count: 2
- Cohesion: 0.2
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Linux kernel
- Cluster IDs: b7e79ea5ed, 714ee08086
- Links:
  - https://www.openwall.com/lists/oss-security/2026/12/24/12#new_tab
  - https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html

## Forward signals

### Novelty
- Novel cves: 2
  - CVE-2026-139968 (first seen via CISA Advisories at 2026-12-28T12:00:00+00:00, cluster a52d8b18c0)
  - CVE-2026-155261 (first seen via CISA Advisories at 2026-12-28T12:00:00+00:00, cluster a52d8b18c0)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (0)

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-143945 + Microsoft Defender (cluster a2f847710e, first observation: True)
- Pair: CVE-2026-125615 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-139968 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-144980 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-152654 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-155261 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-156441 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-156442 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: Lazarus + OpenAI/ChatGPT (cluster d7e33e5409, first observation: True)
- Pair: CVE-2026-111294 + Microsoft Windows (cluster 4175f40ce9, first observation: True)
- Pair: CVE-2026-69266 + Microsoft Windows (cluster 4175f40ce9, first observation: True)
- Pair: CVE-2026-69510 + Microsoft Windows (cluster 4175f40ce9, first observation: True)
- Pair: CVE-2026-69620 + Microsoft Windows (cluster 4175f40ce9, first observation: True)
- Pair: CVE-2026-70127 + Microsoft Windows (cluster 4175f40ce9, first observation: True)
- Pair: CVE-2026-70167 + Microsoft Windows (cluster 4175f40ce9, first observation: True)

### Drift (0)

### Persistence (6)
- cve_ids: CVE-2026-109618 (weeks observed: 7, cluster 5bde746a0f)
- cve_ids: CVE-2026-109619 (weeks observed: 7, cluster 5bde746a0f)
- cve_ids: CVE-2026-111497 (weeks observed: 7, cluster 5bde746a0f)
- actor_attribution: Lazarus (weeks observed: 4, cluster d7e33e5409)
- cve_ids: CVE-2026-142748 (weeks observed: 3, cluster 71ea9c5178)
- cve_ids: CVE-2026-90436 (weeks observed: 3, cluster fd65644d22)

### Tier inversion (10)
- **CVE-2026-70127 Windows Domain Name Service Remote Code Execution Vulnerability**
  - Cluster: 4175f40ce9
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-111294, CVE-2026-69266, CVE-2026-69510, CVE-2026-69620, CVE-2026-70127, CVE-2026-70167, CVE-2026-71336, CVE-2026-71352, CVE-2026-72940, CVE-2026-72982, CVE-2026-85809, CVE-2026-85814, CVE-2026-88115
- **CVE-2026-122920 Windows Kernel Elevation of Privilege Vulnerability**
  - Cluster: ddab2a575f
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-108403, CVE-2026-119829, CVE-2026-122920, CVE-2026-50333, CVE-2026-50451, CVE-2026-54115, CVE-2026-56172, CVE-2026-59127, CVE-2026-61359, CVE-2026-61939, CVE-2026-62688, CVE-2026-62695, CVE-2026-62748, CVE-2026-62783, CVE-2026-65787, CVE-2026-69270, CVE-2026-69283, CVE-2026-69301, CVE-2026-69314, CVE-2026-69331, CVE-2026-69368, CVE-2026-69447, CVE-2026-69470, CVE-2026-69532, CVE-2026-69582, CVE-2026-69619, CVE-2026-69625, CVE-2026-69841, CVE-2026-69875, CVE-2026-69896, CVE-2026-69918, CVE-2026-70054, CVE-2026-70583, CVE-2026-70584, CVE-2026-71334, CVE-2026-72934, CVE-2026-83634, CVE-2026-83650, CVE-2026-83895, CVE-2026-84018, CVE-2026-85318, CVE-2026-85365, CVE-2026-85829, CVE-2026-85834, CVE-2026-88134, CVE-2026-96016, CVE-2026-96912
- **CVE-2026-158040 - Code execution via loading of bundled precompiled classes in Amazon Deep Java Library**
  - Cluster: 767801114e
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-158040
- **CVE-2026-70252 Virtual Hard Disk (VHD) Miniport Driver Elevation of Privilege Vulernability**
  - Cluster: 0a764470b3
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-70252
- **CVE-2026-96921 Windows Message Queuing Queue Manager Information Disclosure Vulnerability**
  - Cluster: da64625564
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-69572, CVE-2026-69591, CVE-2026-69618, CVE-2026-69675, CVE-2026-70294, CVE-2026-96921
- **CVE-2026-69577 Microsoft Azure Attestation service and Device Health Attestation Service Information Disclosure Vulnerability**
  - Cluster: 17b9ae4fe8
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-69577
- **CVE-2026-83685 Windows Internet Key Exchange (IKE) Extension Denial of Service Vulnerability**
  - Cluster: 929cf2117b
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-69342, CVE-2026-83685
- **CVE-2026-83904 HID Parser Library Information Disclosure Vulnerability**
  - Cluster: 8cf1d82326
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-105537, CVE-2026-119825, CVE-2026-83904
- **CVE-2026-62801 Microsoft PowerShell Security Feature Bypass Vulnerability**
  - Cluster: a2151886bf
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-62801
- **CVE-2026-69372 Windows Network File System Denial of Service Vulnerability**
  - Cluster: 99008c9a3f
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-50485, CVE-2026-69372

## Clusters

### Cluster 04280dec9e — score 41

- Title: Critical Apache ActiveMQ Classic vulnerability allows unauthenticated remote code execution on brokers with reachable WebSocket connectors.
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-29T02:07:34+00:00
- Link: https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html#new_tab
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-149118

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-137445, CVE-2026-149118, CVE-2026-149146
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-149118, CVE-2026-149146, CVE-2026-137445
- urgency_signals: actively_exploited, preauth_unauth, no_patch_yet
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability in Apache ActiveMQ Classic (CVE-2026-149118) allows unauthenticated remote code execution on brokers with reachable WebSocket connectors, with patches available and no reported exploitation in the wild. The post Critical Apache ActiveMQ Classic vulnerability allows unauthenticated remote code execution on brokers with reachable WebSocket connectors. appeared first on Security Risk Advisors .
```

#### Full body

```
Critical Apache ActiveMQ Flaw Allows Unauthenticated RCE on Brokers with WebSockets Enabled  Swati Khandelwal  Dec 28, 2026 Vulnerability / Software Security A critical flaw in the Apache ActiveMQ Classic message broker can allow an attacker to run code without logging in on any installation that keeps a WebSocket connector enabled and reachable. The fixed releases, 5.19.13 and 6.4.1, were already out when Apache disclosed the flaw over the weekend, alongside 11 advisories for Apache Airflow provider packages. The vulnerability, tracked as CVE-2026-149118 , affects versions 5.14.0 through 5.19.12 and 6.0.0 through 6.4.0. The project rates it critical, and the CVE record carries no CVSS score yet. A crafted connection request can make the broker load configuration the attacker controls, and the broker processes that request before it checks who is connecting. Passwords and access rules do not stop an attack, and any resulting code would run with the privileges of the broker process. In its security advisory , the project said a WS or WSS connector must be enabled and reachable for an attack to work, and that WebSocket transport is "disabled by default in the standard broker configuration." It credits security researcher Kimheng Lim, under the handle scarface, with the find. The shipped defaults have not always had the connector off. The 5.19.6 and 6.2.5 configurations define the connector as active and listening on port 61614 across all interfaces. In 5.19.7 and 6.2.6 the same line is commented out, under a note that the extra transports are off by default to reduce the attack surface, and the files shipped with 5.19.12 and 6.4.0 keep it off. An administrator who kept a configuration file from those releases through later upgrades can still have the connector enabled, regardless of which version the broker runs now. The version number alone does not say whether a broker can be attacked. The effective configuration and who can access the connector's port determine that. A broker on 5.19.13 or 6.4.1 is fixed, whichever configuration it carries, so the check matters most for brokers that are not patched yet and whose operators assume WebSockets are off. Both fixed versions shipped late last week, according to the project's release announcements . The advisory names no workaround. But an attack needs a reachable connector, so disabling an unneeded WS or WSS connector, or restricting which clients can reach it, closes that path until the update is in place. Searches by The Hacker News found no public reports of attacks exploiting the flaw, and CISA's Known Exploited Vulnerabilities catalog had no entry for it as of today. ActiveMQ has been a target before. An earlier ActiveMQ flaw was added to that catalog on April 17, amid active exploitation. The flaw is one of 17 CVE records Apache published for ActiveMQ Classic over the same weekend. One of them, CVE-2026-149146, rated important, allows an authenticated subscriber to receive messages from topics it has no permission to read via wildcard durable subscriptions. The new releases check the subscriber's permissions when a newly created topic attaches to its subscription. For reactivated subscriptions, a separate advisory calls for enabling the opt-in WildcardAuthorizationPlugin, which the upgrade does not enable by default. Airflow Provider Fixes The Apache Airflow project published 11 advisories for nine of its provider packages over the weekend, all listed in its advisory index . Providers are separately versioned add-on packages, so a deployment is affected only where it uses one, and each fix is a separate package update. In the Keycloak provider, default roles let a Viewer read the audit log, Variable values and Connection details (CVE-2026-137445). The flaw affects versions 0.7.2 through 0.14.0, and only single-team deployments that set up permissions with the provider's command line tool under its AFFIRMATIVE decision strategy. Version 0.15.0 narrows the roles, and existing
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: Critical Apache ActiveMQ Classic vulnerability allows unauthenticated remote code execution on brokers with reachable WebSocket connectors.
  - Published: 2026-12-29T02:07:34+00:00
  - Link: https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html#new_tab
  - Summary: A critical vulnerability in Apache ActiveMQ Classic (CVE-2026-149118) allows unauthenticated remote code execution on brokers with reachable WebSocket connectors, with patches available and no reported exploitation in the wild. The post Critical Apache ActiveMQ Classic vulnerability allows unauthenticated remote code execution on brokers with reachable WebSocket connectors. appeared first on Security Risk Advisors .

### Cluster cd4ff681b1 — score 30

- Title: CVE-2026-113805, CVE-2026-113806, CVE-2026-113807: Cloud Inventory / ScanWorkX / Multiple CVEs
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-22T17:17:56+00:00
- Link: https://www.rapid7.com/blog/post/ve-cve-2026-113805-cve-2026-113806-cve-2026-113807-cloud-inventory-scanworkx
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-113805, CVE-2026-113806, CVE-2026-113807

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-113805, CVE-2026-113806, CVE-2026-113807
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-113805, CVE-2026-113806, CVE-2026-113807
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Summary

```
Overview While performing continuous red-teaming exercises through Vector Command , Rapid7 Intelligence discovered three vulnerabilities in the ScanWorkX software: an unauthenticated deserialization leading to RCE, an unauthenticated arbitrary file write, and an unauthenticated directory read. Product description ScanWorkX is a barcode-driven warehouse solution to help facilitate production picking operations. Impact The main deserialization vulnerability allows for an unauthenticated attacker to submit a crafted packet to the ScanWorkX service running on port 20001 to trigger code execution in the context of the service account running the ScanWorkX service on the host. Additionally, the file write vulnerability allows an unauthenticated attacker to write any arbitrary file type to the server. The directory read also allows unauthenticated attackers to list directory contents on the server. Credit This vulnerability was discovered by Jared Carpenter, Security Consultant at Rapid7, and
```

#### Full body

```
Vulnerability Disclosure CVE-2026-113805, CVE-2026-113806, CVE-2026-113807: Cloud Inventory / ScanWorkX / Multiple CVEs Jared Carpenter Dec 22, 2026 | Last updated on Dec 22, 2026 | 7 min read DISCOVER RAPID7 MDR CVE-2026-113805, CVE-2026-113806, CVE-2026-113807: Cloud Inventory / ScanWorkX / Multiple CVEs Table of contents CVE-2026-113805, CVE-2026-113806, CVE-2026-113807: Cloud Inventory / ScanWorkX / Multiple CVEs DISCOVER RAPID7 MDR Table of contents Overview While performing continuous red-teaming exercises through Vector Command , Rapid7 Intelligence discovered three vulnerabilities in the ScanWorkX software: an unauthenticated deserialization leading to RCE, an unauthenticated arbitrary file write, and an unauthenticated directory read. Product description ScanWorkX is a barcode-driven warehouse solution to help facilitate production picking operations. Impact The main deserialization vulnerability allows for an unauthenticated attacker to submit a crafted packet to the ScanWorkX service running on port 20001 to trigger code execution in the context of the service account running the ScanWorkX service on the host. Additionally, the file write vulnerability allows an unauthenticated attacker to write any arbitrary file type to the server. The directory read also allows unauthenticated attackers to list directory contents on the server. Credit This vulnerability was discovered by Jared Carpenter, Security Consultant at Rapid7, and is being disclosed in accordance with Rapid7's vulnerability disclosure policy . Technical analysis CVE-2026-113805: Deserialization via ‘GetLabelArchive’ function leading to potential RCE Root cause: The <LabelArchive> handler deserializes attacker-controlled bytes with BinaryFormatter , an inherently unsafe serializer, with no type restriction and no authentication. The dispatcher routes to it by element name alone, so the sink is pre-authentication. Relevant decompiled code A crafted XML document structure can be submitted to the ScanWorkX service running on port 20001. A user can include a serialized payload in the XML document’s body targeting the label archive loading functionality. The submitted XML document containing the serialized payload flows through three functions across two assemblies: the network dispatcher in Listener.dll , and the archive loader plus its deserialization helper in AXInterface.dll . Each is shown separately below. 1. Listener.dll — NetworkListener.Listener.GetLabelArchive(XmlDocument) private XmlDocument GetLabelArchive(XmlDocument requestDoc) { XmlElement xmlElement = requestDoc.GetElementsByTagName("LabelArchive")[0] as XmlElement; // [1] SerializeLabelData serializeLabelData = LabelArchive.Load(xmlElement.InnerText); // [2] return requestDoc; } At [1], the handler pulls the attacker-supplied inner text of the <LabelArchive> element straight out of the request. At [2], it passes that text into LabelArchive.Load . 2. AXInterface.dll — AXInterface.LabelArchive.Load(string) public static SerializeLabelData Load(string serializedData) // [3] { return (SerializeLabelData)StringToObject(serializedData); } At [3], Load is a thin pass-through. It forwards the attacker string directly to StringToObject and casts the result, adding no validation of its own. 3. AXInterface.dll — AXInterface.LabelArchive.StringToObject(string) public static object StringToObject(string base64EncodedValue) { byte[] array = Convert.FromBase64String(base64EncodedValue); // [4] using MemoryStream memoryStream = new MemoryStream(array, 0, array.Length); memoryStream.Write(array, 0, array.Length); memoryStream.Position = 0L; return new BinaryFormatter().Deserialize(memoryStream); // [5] <-- SINK } At [4], StringToObject base64-decodes the attacker string into a byte array and wraps it in a MemoryStream . At [5], those attacker-controlled bytes are handed to BinaryFormatter().Deserialize with no SerializationBinder or type restriction. The object graph is instantiated from attacker data, triggeri
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: CVE-2026-113805, CVE-2026-113806, CVE-2026-113807: Cloud Inventory / ScanWorkX / Multiple CVEs
  - Published: 2026-12-22T17:17:56+00:00
  - Link: https://www.rapid7.com/blog/post/ve-cve-2026-113805-cve-2026-113806-cve-2026-113807-cloud-inventory-scanworkx
  - Summary: Overview While performing continuous red-teaming exercises through Vector Command , Rapid7 Intelligence discovered three vulnerabilities in the ScanWorkX software: an unauthenticated deserialization leading to RCE, an unauthenticated arbitrary file write, and an unauthenticated directory read. Product description ScanWorkX is a barcode-driven warehouse solution to help facilitate production picking operations. Impact The main deserialization vulnerability allows for an unauthenticated attacker to submit a crafted packet to the ScanWorkX service running on port 20001 to trigger code execution in the context of the service account running the ScanWorkX service on the host. Additionally, the file write vulnerability allows an unauthenticated attacker to write any arbitrary file type to the server. The directory read also allows unauthenticated attackers to list directory contents on the server. Credit This vulnerability was discovered by Jared Carpenter, Security Consultant at Rapid7, and

### Cluster 71ea9c5178 — score 26

- Title: Attacks Using AI Agents to Exploit a .NET Framework Vulnerability (CVE-2026-142748)
- Source: JPCERT/CC Blog (government_authoritative)
- Published: 2026-12-22T06:57:00+00:00
- Link: https://blogs.jpcert.or.jp/en/2026/12/ai_using_nemesiis.html
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-142748
- urgency_signals: poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government, tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-142748
- urgency_signals: poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
As noted in our advisory on the remote code execution vulnerability in .NET Framework (CVE-2026-142748), published on December 10, 2026, exploitation of this vulnerability has been observed since shortly after its disclosure. Organizations in Japan have already been affected, and...
```

#### Full body

```
朝長 秀誠 (Shusei Tomonaga) December 22, 2026 Attacks Using AI Agents to Exploit a .NET Framework Vulnerability (CVE-2026-142748) AI Email As noted in our advisory on the remote code execution vulnerability in .NET Framework (CVE-2026-142748) , published on December 10, 2026, exploitation of this vulnerability has been observed since shortly after its disclosure. Organizations in Japan have already been affected, and JPCERT/CC has also observed attacks involving the use of agentic offensive frameworks (AOFs), which leverage AI agents to discover and exploit vulnerabilities and perform post-compromise activities. Attacks using AOFs can be carried out rapidly and are likely to be conducted at scale, making immediate action essential. In this article, we report on observed attacks in which AI has been used to exploit this vulnerability. Attacks Targeting Organizations in Japan On several of the servers we investigated, we found prompts and lists of targets for attacks against organizations in Japan. Figure 1 shows an excerpt from a prompt intended to exploit this vulnerability against organizations in Japan. Figure 1: Prompt targeting organizations in Japan through exploitation of the vulnerability The prompt instructed the AI agent to use FOFA, a search engine for Internet-connected devices, to identify servers running IIS in Japan and install backdoors on the identified servers. A list of IP addresses for 10,000 targeted servers had been generated on the server, and we found evidence of successful attacks against three of them. On another server, we found that ZoomEye, another search engine for Internet-connected devices, had been used to identify servers running IIS in Japan. Figure 2 shows an excerpt from a script stored on the server. In this case, the search results were grouped by prefecture and saved to files. Based on the artifacts remaining on the server, we identified 145 targeted servers, although the actual number may have been higher. We also found evidence of successful attacks against two of them. Figure 2: Script using ZoomEye to identify servers running IIS in Japan In all of these cases, a file named [random number].aspx was created on the compromised servers. Case Study: Internal Network Compromise Through Exploitation of the Vulnerability How quickly do such attacks unfold, and what activities do attackers carry out? Let us look at a specific case. In this case, the following activities took place in less than five hours, from the start of reconnaissance at 15:14 to the end of the attack at 19:56. Gaining initial access to a server by exploiting CVE-2026-142748 Collecting Windows network credentials Cracking password hashes Identifying network-attached storage (NAS) servers on the network Discovering database backup files Searching for database servers Exfiltrating data from databases Removing traces of the attack Strix, an AI-powered penetration testing tool, was running on the server from which the attack originated, using DeepSeek V4 Pro as its large language model (LLM). Table 1 presents a timeline of the attack reconstructed from the timestamps of files stored on the attacker’s server. It is unclear whether these files were actually used in the attack. The attackers used well-known tools such as Mimikatz and Rubeus for lateral movement. The attack might therefore have been detected at an early stage if endpoint detection and response (EDR) products or similar solutions had been running. Table 1: Timeline of an attack exploiting the vulnerability (December 10, 2026) Time (UTC+0) File or directory name Details 14:53:17–14:53:18 poc-nemesiis Downloading exploit code for CVE-2026-142748 15:14:13–15:21:13 eb.tmp / eh.tmp / eb2 / eh2, etc. Reconnaissance targeting the organization (files containing reconnaissance results) 15:27:08 PrintSpoofer64.exe, chunk_00–06, ps.b64 Preparing a privilege escalation tool (file splitting and encoding) 15:29:56 gchunk_00–02, ps.exe.gz, ps.gz.b64 Preparing PsExec (file splitting a
```

#### Corroborating sources (2)

- **JPCERT/CC Blog** (government_authoritative)
  - Title: Attacks Using AI Agents to Exploit a .NET Framework Vulnerability (CVE-2026-142748)
  - Published: 2026-12-22T06:57:00+00:00
  - Link: https://blogs.jpcert.or.jp/en/2026/12/ai_using_nemesiis.html
  - Summary: As noted in our advisory on the remote code execution vulnerability in .NET Framework (CVE-2026-142748), published on December 10, 2026, exploitation of this vulnerability has been observed since shortly after its disclosure. Organizations in Japan have already been affected, and...
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-142748 .NET Framework Remote Code Execution Vulnerability
  - Published: 2026-12-23T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - Summary: Microsoft has corrected an issue that prevented the December 2026 security updates from being offered to Hyper-V systems by updating the update offering metadata. Customers who have already installed the December 2026 security updates do not need to take any further action. Customers who have not yet installed the December 2026 security updates should install them as part of their regular security update process.

### Cluster a2f847710e — score 23

- Title: Defending against a critical JSON.parse vulnerability in Node.js
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-23T02:43:08+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/22/defending-against-critical-json-parse-vulnerability-node-js/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-143945

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- affected_products: Microsoft Defender
- cve_ids: CVE-2026-143945
- urgency_signals: actively_exploited, poc_available, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ddos, active_exploitation
- affected_products: Microsoft Defender
- cve_ids: CVE-2026-143945
- urgency_signals: actively_exploited, preauth_unauth, poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_primary_research

#### Summary

```
CVE-2026-143945 lets unauthenticated attackers crash Node.js apps and, under specific conditions, run code. Learn how to find, patch, and protect affected apps. The post Defending against a critical JSON.parse vulnerability in Node.js appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags CVE-2026-143945 Node.js Remote code execution Vulnerability Threats intelligence Vulnerabilities and exploits Content types Research Products and services Cloud Security Endpoint Security Microsoft Defender Microsoft Defender Vulnerability Management Microsoft Defender XDR Topics Actionable threat insights Defending against advanced tactics Endpoint security Threat intelligence On December 17, 2026, the Node.js project disclosed CVE-2026-143945 , a critical memory corruption vulnerability affecting the JSON.parse() function in Node.js 26. The vulnerability allows unauthenticated attackers to crash affected applications and, under specific conditions, execute code on the server. Attackers need only the ability to send JSON to an affected application to trigger the vulnerability. The OpenJS Foundation, which assigned the CVE, rates it 9.8 (Critical) under CVSS 3.0. Exploitation requires neither privileges nor user interaction. Microsoft has not observed exploitation of this vulnerability or any related compromise in customer environments, and the Node.js project has not reported exploitation in the wild. Public proof-of-concept code demonstrates that attackers can crash a vulnerable application with a single request. The Node.js security team also reproduced a privately reported remote code execution (RCE) exploit that requires specific application and deployment conditions. Attackers would need to modify that exploit to target other Node.js builds. Given the public availability of denial-of-service exploit code and the more restrictive requirements of the demonstrated RCE exploit, we assess that denial-of-service attacks likely present a more immediate threat. The threat of RCE could increase if attackers develop more reliable exploits that work across different Node.js builds and application configurations. Organizations should prioritize internet-facing Node.js applications that accept JSON from unauthenticated users, particularly those supporting business-critical services. Upgrading is the only fix. Upgrade Node.js 26 to version 26.15.1 or later and Node.js 27 alpha builds to 27.0.0-alpha.0.4.0 or later, restart every Node.js process, and rebuild containers that use a vulnerable base image. Until every process runs a fixed version, Microsoft Defender helps you find vulnerable runtimes, prioritize internet-facing workloads, and detect attack activity. Customers who use Microsoft Perception can run the Protect against a threat playbook on the threat analytics report for this vulnerability to check their exposure and detection coverage and get a prioritized list of fixes. In this blog, we explain how the vulnerability works, what we’re seeing, and what an attack could look like. We also share protection, detection, and hunting guidance. How the exploit works CVE-2026-143945 is a use-after-free vulnerability (CWE-416) in the JSON parser of V8 14.6, the JavaScript engine that ships with Node.js 26. When JSON.parse() rejects certain deeply nested, malformed JSON documents, it throws the expected SyntaxError , but the process keeps running with corrupted memory. Catching the error doesn’t stop the corruption, and neither does a web framework’s built-in JSON body parser. Any unauthenticated attacker who can send JSON to an affected application can trigger the vulnerability. Depending on the application and its deployment configuration, exploitation can result in denial of service or remote code execution. Denial of service. The Node.js process can crash, even when the application sits behind a reverse proxy such as nginx. Remote code execution. An exploit reported to the Node.js project achieved code execution against a minimal HTTP application running an official Node.js 26.15.0 build. The project’s security team successfully reproduced the exploit and found that it required all three of the following conditions: Attacker-controlled response size. The application must return the parsed JSON in
```

#### Corroborating sources (2)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Defending against a critical JSON.parse vulnerability in Node.js
  - Published: 2026-12-23T02:43:08+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/22/defending-against-critical-json-parse-vulnerability-node-js/
  - Summary: CVE-2026-143945 lets unauthenticated attackers crash Node.js apps and, under specific conditions, run code. Learn how to find, patch, and protect affected apps. The post Defending against a critical JSON.parse vulnerability in Node.js appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: Defending against a critical JSON.parse vulnerability in Node.js
  - Published: 2026-12-23T02:43:08+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/22/defending-against-critical-json-parse-vulnerability-node-js/
  - Summary: CVE-2026-143945 lets unauthenticated attackers crash Node.js apps and, under specific conditions, run code. Learn how to find, patch, and protect affected apps. The post Defending against a critical JSON.parse vulnerability in Node.js appeared first on Microsoft Security Blog .

### Cluster cda4684df0 — score 22

- Title: Critical Keycloak authentication bypass vulnerability allows account takeover without passwords or MFA, with suspected exploitation reported.
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-22T05:36:13+00:00
- Link: https://www.bleepingcomputer.com/news/security/critical-keycloak-flaw-reportedly-exploited-to-hijack-accounts/#new_tab
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-127227

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-127227
- urgency_signals: actively_exploited, poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-127227
- urgency_signals: actively_exploited, poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
Critical Keycloak vulnerability CVE-2026-127227 allows attackers to bypass authentication and MFA to hijack user and administrator accounts, with public exploit code available and suspected exploitation under investigation. The post Critical Keycloak authentication bypass vulnerability allows account takeover without passwords or MFA, with suspected exploitation reported. appeared first on Security Risk Advisors .
```

#### Full body

```
Critical Keycloak flaw reportedly exploited to hijack accounts By Lawrence Abrams December 20, 2026 10:53 PM 0 A critical Keycloak authentication bypass vulnerability is reportedly being exploited in attacks, allowing threat actors to take over user accounts, including administrators' accounts, without knowing their passwords or completing multi-factor authentication (MFA). Keycloak is an open-source identity and access management (IAM) platform that provides centralized authentication, single sign-on (SSO), and user management for applications and services. The application also lets users sign in with accounts from other services, such as Google, GitHub, and Microsoft Entra ID, through a feature known as identity brokering. The vulnerability, tracked as CVE-2026-127227 and assigned a critical severity score of 9.6, was reported to Red Hat on November 12. It was publicly disclosed on December 15, when security updates were released . The vulnerability is caused by how Keycloak handles logins through external identity providers. When a user signs in successfully, Keycloak records that authentication was completed but fails to track which user was authenticated. This allows attackers to sign in using their own accounts and then trick Keycloak into logging them in as another user, including an administrator. Exploiting the vulnerability does not require the targeted user to interact with the attacker, nor does it require the attacker to know the victim's password or have access to their MFA device. While attackers need a valid account with an external identity provider configured in Keycloak, these can be easy to obtain in setups that allow users to log in using publicly available identity providers or offer self-service registration. A proof-of-concept (PoC) exploit has already been publicly released that demonstrates an account takeover, while a separate exploitation guide notes that differences in authentication workflows, identity providers, account linking, and custom authentication settings make reliable automated exploitation across deployments more challenging. Because Keycloak provides centralized authentication, compromising an account could let attackers access multiple connected applications and services with the victim's privileges. Compromising a realm administrator could have significantly more consequences, potentially allowing attackers to modify authentication settings, manage users, and change access permissions within the affected realm. On December 17, a post on Y Combinator's Hacker News claimed that the vulnerability was being actively exploited but provided no evidence of attacks. The post's title was subsequently changed to remove the claim of active exploitation. BleepingComputer has since learned that incident responders are investigating cyberattacks where the Keycloak vulnerability is suspected to have provided initial access. However, limitations in Keycloak's logging have made it difficult for investigators to conclusively determine whether the flaw was used to breach the organizations. On December 17, the Computer Emergency Response Team for the European Union (CERT-EU) issued an advisory warning that the flaw affects deployments using external identity brokering, including Red Hat builds of Keycloak 26.4 and 26.6 and Red Hat Single Sign-On 7.6. The flaw is fixed in upstream Keycloak 26.8.3, although the full range of affected upstream versions has not been established. Given the release of a public exploit code and reports of suspected attacks, administrators should install the security updates as soon as possible. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: CISA warns of Mi
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: Critical Keycloak authentication bypass vulnerability allows account takeover without passwords or MFA, with suspected exploitation reported.
  - Published: 2026-12-22T05:36:13+00:00
  - Link: https://www.bleepingcomputer.com/news/security/critical-keycloak-flaw-reportedly-exploited-to-hijack-accounts/#new_tab
  - Summary: Critical Keycloak vulnerability CVE-2026-127227 allows attackers to bypass authentication and MFA to hijack user and administrator accounts, with public exploit code available and suspected exploitation under investigation. The post Critical Keycloak authentication bypass vulnerability allows account takeover without passwords or MFA, with suspected exploitation reported. appeared first on Security Risk Advisors .

### Cluster a52d8b18c0 — score 22

- Title: CISA Adds Three Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-28T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-139968, CVE-2026-152654, CVE-2026-155261, SonicWall

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: SonicWall
- cve_ids: CVE-2026-125615, CVE-2026-139968, CVE-2026-144980, CVE-2026-152654, CVE-2026-155261, CVE-2026-156441, CVE-2026-156442
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: government
- affected_products: SonicWall
- cve_ids: CVE-2026-139968, CVE-2026-152654, CVE-2026-155261
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-139968 Six Apart Movable Type Code Injection Vulnerability CVE-2026-152654 SonicWall SMA1000 Appliances Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-155261 Rocket Software Rocket Terminal Emulator Missing Authentication for Critical Function Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) liste
```

#### Full body

```
Alert CISA Adds Three Known Exploited Vulnerabilities to Catalog Release Date December 28, 2026 CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-139968 Six Apart Movable Type Code Injection Vulnerability CVE-2026-152654 SonicWall SMA1000 Appliances Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-155261 Rocket Software Rocket Terminal Emulator Missing Authentication for Critical Function Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Three Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-28T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-139968 Six Apart Movable Type Code Injection Vulnerability CVE-2026-152654 SonicWall SMA1000 Appliances Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-155261 Rocket Software Rocket Terminal Emulator Missing Authentication for Critical Function Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) liste

### Cluster d7e33e5409 — score 20

- Title: An almost complete Lazarus attack chain: new Sideloading, rewritten BLINDINGCAN, & Plugins
- Source: Gen Digital (threat_research_primary)
- Published: 2026-12-23T15:36:01+00:00
- Link: https://www.gendigital.com/blog/insights/research/lazarus-blindingcan-attack-chain
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Lazarus

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor
- actor_attribution: Lazarus
- affected_products: OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_4_news

#### Primary article taxonomy
- threat_categories: web_shell_backdoor
- actor_attribution: Lazarus
- affected_products: OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
A service-hosted stager, a new generation of BLINDINGCAN, three new sideloading loaders and the collection tools deployed through them, observed on a single machine in Japan
```

#### Full body

```
Research An almost complete Lazarus attack chain: new Sideloading, rewritten BLINDINGCAN, & Plugins A service-hosted stager, a new generation of BLINDINGCAN, three new sideloading loaders and the collection tools deployed through them, observed on a single machine in Japan Alexandru-Cristian Bardaș Threat Analysis Engineer Published December 23, 2026 Read time 34 Minutes Written by Alexandru-Cristian Bardaș Threat Analysis Engineer Published December 23, 2026 Read time 34 Minutes Related article Reservation Hijack Scam evolves: Hundreds of accommodations targeted worldwide Share this article By Alexandru-Cristian Bardaș Key Points In November 2026, Gen Threat Labs observed a Lazarus intrusion on a machine in Japan and captured almost the entire toolchain: a service-hosted stager, the backdoor it loads, and the loaders, plugins and tools the backdoor deployed. The final payload is a new generation of BLINDINGCAN . It keeps the command set and response formats of earlier builds, but its code is rewritten from scratch and now uses X25519 key agreement, ChaCha20 encryption, LZMA compression, libcurl for transport and indirect system calls. The backdoor runs inside a svchost.exe service, where it is downloaded and loaded into memory by a service-hosted stager . The stager keeps its configuration in files disguised as Windows code-page tables ( C_27098.NLS – C_27102.NLS ) and moves itself out of lsass.exe into the WMI service host when installed as an LSA package. From the service, the backdoor wrote three new proxy-DLL loaders to disk, each next to a signed Microsoft executable in a folder named OpenAI , DnsCache or LINE . The loaders decrypt a payload file and run it inside the signed process; two use ChaCha20, the third AES-256-CBC through statically linked OpenSSL. The DnsCache foothold was most likely used to run ChromElevator. Through the backdoor, the operators deployed a keylogger and clipboard plugin (three builds), a custom tool pair that retrieves the browser's App-Bound Encryption key through the browser's own elevation service, and the public credential stealer ChromElevator . A detection built on the new loaders found the same loader family on two more machines, in Japan (December 2026) and in the Philippines (September 2026). Introduction In November 2026, our telemetry flagged unknown code running inside a svchost.exe service on a machine in Japan. The service was already persistent, and over the following two weeks the code running in it wrote a series of new files to disk: sideloading loaders, keylogger builds and browser credential tools. Public reporting on Lazarus usually covers one or two stages of an attack. In this case, telemetry captured the stager in the service, three memory snapshots of the backdoor it loaded, the loaders and plugins the backdoor wrote to disk, and the tools those loaders ran. Because the memory scans record which code created each file, the role of every component can be tied to the one that deployed it. Only the initial access vector is missing; it predates the earliest artifact we observed on November 9. The final payload is a new generation of BLINDINGCAN, the Lazarus backdoor we covered in our October 2025 analysis . Its operators still send it the same commands and receive the same output, but nearly everything underneath has changed. After analyzing the loaders, we created a detection for them, which found the same loader family on two other machines. On a second machine in Japan, proxy sspicli.dll and wininet.dll loaders appeared in %LOCALAPPDATA%\Programs\Cache\ and %LOCALAPPDATA%\VirtualStore\Cache\ in mid-December. They are identical to the ChaCha20 loaders on the main machine, except that they read their payload from a file named eutil.inf instead of dotnet.dll . On a machine in the Philippines, a proxy WTSAPI32.dll appeared in %APPDATA%\ngroks\ on September 2, which is the earliest sighting of this toolset so far. The Attack Chain at a Glance Figure 1: The attack chain obser
```

#### Corroborating sources (2)

- **Gen Digital** (threat_research_primary)
  - Title: An almost complete Lazarus attack chain: new Sideloading, rewritten BLINDINGCAN, & Plugins
  - Published: 2026-12-23T15:36:01+00:00
  - Link: https://www.gendigital.com/blog/insights/research/lazarus-blindingcan-attack-chain
  - Summary: A service-hosted stager, a new generation of BLINDINGCAN, three new sideloading loaders and the collection tools deployed through them, observed on a single machine in Japan
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Lazarus Deploys Rewritten BLINDINGCAN With Tools to Decrypt Chrome and Edge Passwords
  - Published: 2026-12-25T10:01:01+00:00
  - Link: https://thehackernews.com/2026/12/lazarus-deploys-rewritten-blindingcan.html
  - Summary: Cybersecurity researchers have identified a new generation of a backdoor called BLINDINGCAN that has been put to use by the North Korea-linked Lazarus Group (aka Hidden Cobra), targeting a machine in Japan in November 2026. "It keeps the command set and response formats of earlier builds, but its code is rewritten from scratch and now uses X25519 key agreement, ChaCha20 encryption, LZMA

### Cluster 9b67ba4798 — score 19

- Title: Vulnerability in Wing FTP Server software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-28T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-149663/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-149663

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-149663
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-149663
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
Improper Control of Generation of Code vulnerability (CVE-2026-149663) has been found in Wing FTP Server software.
```

#### Full body

```
Vulnerability in Wing FTP Server software 28 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-149663 Publication date 28 December 2026 Vendor Wing Soft Technology Product Wing FTP Server Vulnerable versions All before 8.2.7 Vulnerability type (CWE) Improper Control of Generation of Code ( CWE-94 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerability in Wing FTP Server software and participated in coordination of its disclosure. The vulnerability CVE-2026-149663 : Wing FTP Server is vulnerable to Privilege Escalation. The web panel stores its session files in Lua format and loads them with the loadfile() function without escaping their contents, so any data written into a session file is executed as code. In addition, the session folders can be renamed and replaced by local, unprivileged users. An attacker with a regular (non-admin) service account can replace a session folder and inject a command into a session file. The injected command is executed with root privileges when a logged-in user or an administrator reloads the web panel, which allows the attacker to run arbitrary commands as root on the system. This issue was fixed in version 8.2.7. Credits We thank Olek Malinowski for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerability in Wing FTP Server software
  - Published: 2026-12-28T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-149663/
  - Summary: Improper Control of Generation of Code vulnerability (CVE-2026-149663) has been found in Wing FTP Server software.

### Cluster 4175f40ce9 — score 18

- Title: CVE-2026-70127 Windows Domain Name Service Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70127
- Fetch status: ok
- Member count: 13
- Corroborating source count: 1
- Strong signals: CVE-2026-70127

#### Cluster taxonomy (union across members)
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-111294, CVE-2026-69266, CVE-2026-69510, CVE-2026-69620, CVE-2026-70127, CVE-2026-70167, CVE-2026-71336, CVE-2026-71352, CVE-2026-72940, CVE-2026-72982, CVE-2026-85809, CVE-2026-85814, CVE-2026-88115
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-70127
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-70127 Windows Domain Name Service Remote Code Execution Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70127
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster ddab2a575f — score 18

- Title: CVE-2026-122920 Windows Kernel Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122920
- Fetch status: ok
- Member count: 48
- Corroborating source count: 2
- Strong signals: CVE-2026-122920, Microsoft Windows

#### Cluster taxonomy (union across members)
- affected_products: Microsoft BitLocker, Microsoft Windows
- cve_ids: CVE-2026-108403, CVE-2026-119829, CVE-2026-122920, CVE-2026-50333, CVE-2026-50451, CVE-2026-54115, CVE-2026-56172, CVE-2026-59127, CVE-2026-61359, CVE-2026-61939, CVE-2026-62688, CVE-2026-62695, CVE-2026-62748, CVE-2026-62783, CVE-2026-65787, CVE-2026-69270, CVE-2026-69283, CVE-2026-69301, CVE-2026-69314, CVE-2026-69331, CVE-2026-69368, CVE-2026-69447, CVE-2026-69470, CVE-2026-69532, CVE-2026-69582, CVE-2026-69619, CVE-2026-69625, CVE-2026-69841, CVE-2026-69875, CVE-2026-69896, CVE-2026-69918, CVE-2026-70054, CVE-2026-70583, CVE-2026-70584, CVE-2026-71334, CVE-2026-72934, CVE-2026-83634, CVE-2026-83650, CVE-2026-83895, CVE-2026-84018, CVE-2026-85318, CVE-2026-85365, CVE-2026-85829, CVE-2026-85834, CVE-2026-88134, CVE-2026-96016, CVE-2026-96912
- urgency_signals: no_patch_yet
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-122920
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (2)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-122920 Windows Kernel Elevation of Privilege Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122920
  - Summary: Updated an acknowledgement. This is an informational change only.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Microsoft Warns of Unpatched SMB Flaw That Defeats Signing in Windows 11 and Windows Server
  - Published: 2026-12-24T06:32:03+00:00
  - Link: https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html
  - Summary: Windows 11 and Windows Server carry an unpatched flaw in SMB signing, the protection meant to stop file-sharing traffic from being tampered with in transit, Microsoft warned yesterday. An attacker who can intercept a session signed with the AES-GMAC algorithm could forge session traffic and read, change, or delete any files the signed-in user can access, without having an account on the server.

### Cluster 767801114e — score 18

- Title: CVE-2026-158040 - Code execution via loading of bundled precompiled classes in Amazon Deep Java Library
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-22T20:08:42+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-238-aws/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: AWS, CVE-2026-158040

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-158040
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-158040
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-238-AWS Publication Date: 12/22/2026 12:00 PM PST Description: Deep Java Library (DJL) is an open-source Java framework from AWS for loading and running machine learning models. We identified CVE-2026-158040, an issue in the model loading component of Deep Java Library (DJL) versions 0.7.0 through 0.38.0. When DJL loads a model package that bundles precompiled Java classes or JAR files, it loads and initializes those classes, which might allow an actor who can supply a model package to execute arbitrary code in the process that loads the model. Impacted versions: >= 0.7.0 AND < 0.39.0 Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-158040 - Code execution via loading of bundled precompiled classes in Amazon Deep Java Library Bulletin ID: 2026-238-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/22/2026 12:00 PM PST Description: Deep Java Library (DJL) is an open-source Java framework from AWS for loading and running machine learning models. We identified CVE-2026-158040 , an issue in the model loading component of Deep Java Library (DJL) versions 0.7.0 through 0.38.0. When DJL loads a model package that bundles precompiled Java classes or JAR files, it loads and initializes those classes, which might allow an actor who can supply a model package to execute arbitrary code in the process that loads the model. Impacted versions: >= 0.7.0 AND < 0.39.0 Resolution: This issue has been addressed in ai.djl:api version 0.39.0 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. Users should enable DJL_LOAD_BUNDLED_CLASSES or -Dai.djl.load_bundled_classes only for models from trusted sources, since it restores the earlier behavior. Workarounds: If you cannot upgrade immediately, load models only from trusted sources, or reject model packages that contain .class or .jar files anywhere in the model directory after any archive is extracted, including archives inside the package, matching extensions case-insensitively. On versions before 0.37.0, also reject .java files. References: CVE-2026-158040 GHSA-22vv-96cp-pw5j Acknowledgement We would like to thank Matheus de Paula Gutierre for collaborating on this issue through the coordinated vulnerability disclosure process. Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (3)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-158040 - Code execution via loading of bundled precompiled classes in Amazon Deep Java Library
  - Published: 2026-12-22T20:08:42+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-238-aws/
  - Summary: Bulletin ID: 2026-238-AWS Publication Date: 12/22/2026 12:00 PM PST Description: Deep Java Library (DJL) is an open-source Java framework from AWS for loading and running machine learning models. We identified CVE-2026-158040, an issue in the model loading component of Deep Java Library (DJL) versions 0.7.0 through 0.38.0. When DJL loads a model package that bundles precompiled Java classes or JAR files, it loads and initializes those classes, which might allow an actor who can supply a model package to execute arbitrary code in the process that loads the model. Impacted versions: >= 0.7.0 AND < 0.39.0 Refer to the article for the most up-to-date and complete information.
- **Elastic Security Labs** (detection_response_operations)
  - Title: How we traced an AWS intrusion to three CyberStrikeAI hosts
  - Published: 2026-12-28T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure
  - Summary: One IP reported for EC2 user-data enumeration led us to three Hong Kong hosts running CyberStrikeAI, ARTEX, and PentAGI. See how SSH keys, HTML hashes, and passive DNS linked them once we set aside framework defaults.
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Free open-source scanner finds AWS roles that can make themselves admin
  - Published: 2026-12-28T06:30:17+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/28/pathbreak-audit-aws-privilege-escalation/
  - Summary: Pathbreak has published pathbreak-audit, a free and open-source tool that finds the AWS IAM roles and users holding permissions an attacker could use to escalate privileges. The tool reads an account’s IAM policies, ranks each risky grant by severity, and pairs every finding with the least-privilege change that would remove it. A role or user allowed to edit IAM policies can often grant itself administrator access. The tool flags single permissions that are dangerous alone … More → The post Free open-source scanner finds AWS roles that can make themselves admin appeared first on Help Net Security .

### Cluster 0a764470b3 — score 16

- Title: CVE-2026-70252 Virtual Hard Disk (VHD) Miniport Driver Elevation of Privilege Vulernability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70252
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-70252

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-70252
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-70252
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-70252 Virtual Hard Disk (VHD) Miniport Driver Elevation of Privilege Vulernability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70252
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster da64625564 — score 16

- Title: CVE-2026-96921 Windows Message Queuing Queue Manager Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-96921
- Fetch status: ok
- Member count: 6
- Corroborating source count: 1
- Strong signals: CVE-2026-96921

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-69572, CVE-2026-69591, CVE-2026-69618, CVE-2026-69675, CVE-2026-70294, CVE-2026-96921
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-96921
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-96921 Windows Message Queuing Queue Manager Information Disclosure Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-96921
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 17b9ae4fe8 — score 16

- Title: CVE-2026-69577 Microsoft Azure Attestation service and Device Health Attestation Service Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69577
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Azure, CVE-2026-69577

#### Cluster taxonomy (union across members)
- affected_products: Azure
- cve_ids: CVE-2026-69577
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Azure
- cve_ids: CVE-2026-69577
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-69577 Microsoft Azure Attestation service and Device Health Attestation Service Information Disclosure Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69577
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 929cf2117b — score 16

- Title: CVE-2026-83685 Windows Internet Key Exchange (IKE) Extension Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-83685
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-83685

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-69342, CVE-2026-83685
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-83685
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-83685 Windows Internet Key Exchange (IKE) Extension Denial of Service Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-83685
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 8cf1d82326 — score 16

- Title: CVE-2026-83904 HID Parser Library Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-83904
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-83904

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-105537, CVE-2026-119825, CVE-2026-83904
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-83904
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-83904 HID Parser Library Information Disclosure Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-83904
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster a2151886bf — score 16

- Title: CVE-2026-62801 Microsoft PowerShell Security Feature Bypass Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-62801
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-62801

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-62801
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-62801
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-62801 Microsoft PowerShell Security Feature Bypass Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-62801
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 99008c9a3f — score 16

- Title: CVE-2026-69372 Windows Network File System Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69372
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-69372

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-50485, CVE-2026-69372
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-69372
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-69372 Windows Network File System Denial of Service Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69372
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster d3dce677ce — score 16

- Title: CVE-2026-50453 Windows USB Audio Class Driver Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-50453
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-50453

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-50453, CVE-2026-96321
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-50453
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Updated an acknowledgement. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-50453 Windows USB Audio Class Driver Information Disclosure Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-50453
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster f2e4056515 — score 16

- Title: HaloPSA urges self-hosted users to go offline amid zero-day attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-28T19:59:35+00:00
- Link: https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: Microsoft 365
- urgency_signals: no_patch_yet, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day
- affected_products: Microsoft 365
- urgency_signals: zero_day, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Hackers are exploiting a critical vulnerability in unpatched, self-hosted HaloPSA platforms used by IT service providers, after the exploit code became publicly available. [...]
```

#### Full body

```
HaloPSA urges self-hosted users to go offline amid zero-day attacks By Bill Toulas December 28, 2026 02:59 PM 0 Hackers are exploiting a critical vulnerability in unpatched, self-hosted HaloPSA platforms used by IT service providers, after the exploit code became publicly available. The exploit requires no authentication and can lead to remote code execution with SYSTEM privileges. Vendor Halo is urging customers with self-hosted instances to take them offline and apply the fix. The company shut down its hosted platform Sunday to protect customers while it investigated and patched multiple critical vulnerabilities, restoring service Monday. CVE identifiers have not been released for the fixed flaws. On December 27, a working exploit chain was published by Sean Bales , the same security researcher who disclosed the 4EverAble2Shell zero-day vulnerability in N-able N-central. Researchers at managed detection and response (MDR) provider Huntress refer to the vulnerability as Halo2Shell and say that the exploit allows bypassing authentication, creating admin API keys, resetting an admin's password, and elevating permissions to SYSTEM level. HaloPSA is a professional services automation platform used by managed service providers (MSPs) and internal IT teams for ticketing, billing, service desk operations, and client communications. A successful attack on a HaloPSA server could expose customer data, passwords, API keys, and credentials for integrated platforms, including Microsoft 365 and remote monitoring and management (RMM) tools. “One compromised server in a managed service provider (MSP) could give an attacker a path into downstream client environments,” Huntress warns . Earlier today, the MDR provider started to see active exploitation attempts of the vulnerability from three IP addresses, which made more than 220 exploit requests. "After the attack, attackers requested an administrator settings page nine times, and the server denied each request," the cybersecurity company notes. Vendor’s response The exploit was published on December 27 at 20:35 UTC, and Halo confirmed the vulnerability as a zero-day and deployed web application firewall WAF mitigations an hour later. Impact was initially confirmed on the ‘/api/tickets’ endpoint, where the WAF rules applied, but the vendor soon identified a second endpoint, ‘/api/kbarticle/vote,’ affected by the same vulnerability. At 22:37 UTC, the same day, Halo took all clients offline as a precaution, while it launched an investigation on additional potential vulnerabilities disclosed by the researcher. The disruption affected services across six hosting regions: the UK, European Union, Canada, USA, APAC, and South Africa. On December 28, 00:03 UTC, Halo confirmed that it had validated a fix for the original zero-day flaw, but kept clients offline pending further assessment. By 01:34 UTC, the company had developed patches for the additional critical vulnerabilities reported and was working to address the remaining high-severity issues. The company’s review of WAF logs revealed no evidence of a security breach. Halo announced that anonymous access and unauthenticated functions would have to be temporarily disabled during the restoration of the services to allow additional security testing of exposed endpoints. At 6:25AM UTC, Halo said that all hosted instances, trial and non-production environments, had been patched and brought back online. In the afternoon today, the company confirmed that hackers are exploiting the vulnerability in unpatched instances of self-hosted HaloPSA servers. "We strongly recommend all self-hosted customers to take their instance offline and apply the patch that has been published through our standard channels," Halo says in the latest update today. The number of vulnerabilities, exploited and patched, and their CVE identifiers remain unclear. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Hea
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: HaloPSA urges self-hosted users to go offline amid zero-day attacks
  - Published: 2026-12-28T19:59:35+00:00
  - Link: https://www.bleepingcomputer.com/news/security/halopsa-urges-self-hosted-users-to-go-offline-amid-zero-day-attacks/
  - Summary: Hackers are exploiting a critical vulnerability in unpatched, self-hosted HaloPSA platforms used by IT service providers, after the exploit code became publicly available. [...]

### Cluster 5239d804a4 — score 16

- Title: Critical Apache ActiveMQ Flaw Allows Unauthenticated RCE on Brokers with WebSockets Enabled
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-28T04:16:20+00:00
- Link: https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-137445, CVE-2026-149118, CVE-2026-149146
- urgency_signals: no_patch_yet, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- cve_ids: CVE-2026-149118, CVE-2026-149146, CVE-2026-137445
- urgency_signals: preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A critical flaw in the Apache ActiveMQ Classic message broker can allow an attacker to run code without logging in on any installation that keeps a WebSocket connector enabled and reachable. The fixed releases, 5.19.13 and 6.4.1, were already out when Apache disclosed the flaw over the weekend, alongside 11 advisories for Apache Airflow provider packages. The vulnerability, tracked as
```

#### Full body

```
Critical Apache ActiveMQ Flaw Allows Unauthenticated RCE on Brokers with WebSockets Enabled  Swati Khandelwal  Dec 28, 2026 Vulnerability / Software Security A critical flaw in the Apache ActiveMQ Classic message broker can allow an attacker to run code without logging in on any installation that keeps a WebSocket connector enabled and reachable. The fixed releases, 5.19.13 and 6.4.1, were already out when Apache disclosed the flaw over the weekend, alongside 11 advisories for Apache Airflow provider packages. The vulnerability, tracked as CVE-2026-149118 , affects versions 5.14.0 through 5.19.12 and 6.0.0 through 6.4.0. The project rates it critical, and the CVE record carries no CVSS score yet. A crafted connection request can make the broker load configuration the attacker controls, and the broker processes that request before it checks who is connecting. Passwords and access rules do not stop an attack, and any resulting code would run with the privileges of the broker process. In its security advisory , the project said a WS or WSS connector must be enabled and reachable for an attack to work, and that WebSocket transport is "disabled by default in the standard broker configuration." It credits security researcher Kimheng Lim, under the handle scarface, with the find. The shipped defaults have not always had the connector off. The 5.19.6 and 6.2.5 configurations define the connector as active and listening on port 61614 across all interfaces. In 5.19.7 and 6.2.6 the same line is commented out, under a note that the extra transports are off by default to reduce the attack surface, and the files shipped with 5.19.12 and 6.4.0 keep it off. An administrator who kept a configuration file from those releases through later upgrades can still have the connector enabled, regardless of which version the broker runs now. The version number alone does not say whether a broker can be attacked. The effective configuration and who can access the connector's port determine that. A broker on 5.19.13 or 6.4.1 is fixed, whichever configuration it carries, so the check matters most for brokers that are not patched yet and whose operators assume WebSockets are off. Both fixed versions shipped late last week, according to the project's release announcements . The advisory names no workaround. But an attack needs a reachable connector, so disabling an unneeded WS or WSS connector, or restricting which clients can reach it, closes that path until the update is in place. Searches by The Hacker News found no public reports of attacks exploiting the flaw, and CISA's Known Exploited Vulnerabilities catalog had no entry for it as of today. ActiveMQ has been a target before. An earlier ActiveMQ flaw was added to that catalog on April 17, amid active exploitation. The flaw is one of 17 CVE records Apache published for ActiveMQ Classic over the same weekend. One of them, CVE-2026-149146, rated important, allows an authenticated subscriber to receive messages from topics it has no permission to read via wildcard durable subscriptions. The new releases check the subscriber's permissions when a newly created topic attaches to its subscription. For reactivated subscriptions, a separate advisory calls for enabling the opt-in WildcardAuthorizationPlugin, which the upgrade does not enable by default. Airflow Provider Fixes The Apache Airflow project published 11 advisories for nine of its provider packages over the weekend, all listed in its advisory index . Providers are separately versioned add-on packages, so a deployment is affected only where it uses one, and each fix is a separate package update. In the Keycloak provider, default roles let a Viewer read the audit log, Variable values and Connection details (CVE-2026-137445). The flaw affects versions 0.7.2 through 0.14.0, and only single-team deployments that set up permissions with the provider's command line tool under its AFFIRMATIVE decision strategy. Version 0.15.0 narrows the roles, and existing
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical Apache ActiveMQ Flaw Allows Unauthenticated RCE on Brokers with WebSockets Enabled
  - Published: 2026-12-28T04:16:20+00:00
  - Link: https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html
  - Summary: A critical flaw in the Apache ActiveMQ Classic message broker can allow an attacker to run code without logging in on any installation that keeps a WebSocket connector enabled and reachable. The fixed releases, 5.19.13 and 6.4.1, were already out when Apache disclosed the flaw over the weekend, alongside 11 advisories for Apache Airflow provider packages. The vulnerability, tracked as

### Cluster 5bde746a0f — score 16

- Title: CVE-2026-109618 Impact of Critical Vulnerabilities in PHP (CVE-2026-109618, CVE-2026-109619) on Palo Alto Networks Products (Severity: CRITICAL)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-23T00:00:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-109618
- Fetch status: ok
- Member count: 3
- Corroborating source count: 2
- Strong signals: CVE-2026-109618, CVE-2026-109619, Palo Alto Networks

#### Cluster taxonomy (union across members)
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-109618, CVE-2026-109619, CVE-2026-111497
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-109618, CVE-2026-109619
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-109618 CVE-2026-109618 Impact of Critical Vulnerabilities in PHP (CVE-2026-109618, CVE-2026-109619) on Palo Alto Networks Products Urgency HIGHEST 0 4 7 9 10 Severity 9.2 · CRITICAL Exploit Maturity ATTACKED Response Effort MODERATE Recovery USER Value Density DIFFUSE Attack Vector NETWORK Attack Complexity HIGH Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required NONE Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-10-21 Updated 2026-12-23 Discovered internally Description Palo Alto Networks is aware of two critical vulnerabilities in PHP: CVE-2026-109618 and CVE-2026-109619. CVE-2026-109618 involves a remote code execution vulnerability where handling out-of-memory errors via longjmp() leaves request memory uninitialized due to improper control flow management, allowing attackers to reliably achieve RCE using out-of-memory (OOM) triggers. CVE-2026-109619 describes a remote code execution vulnerability where longjmp() fatal error handling leaves global memory pointing to freed memory regions. These regions can later be read or branched on during subsequent requests, enabling attackers to execute arbitrary code. Palo Alto Networks has conducted an evaluation of our product portfolio regarding this issue; a summary of the status across products is provided in the table below. Product Status Versions Affected Unaffected Bridgecrew None All Cloud NGFW None All Cortex Cloud None All Cortex XCORE (SaaS) None * All * Cortex XDR Agent None All Cortex XDR Broker VM None All Cortex XSIAM None All Cortex XSOAR None All Cortex Xpanse None All GlobalProtect App None All Idira None All Koi None All Next Generation Trust Security None All PAN-OS 12.2 < 12.2.4-h1 >= 12.2.4-h1 PAN-OS 12.1 < 12.1.4-h13 < 12.1.7-h11 < 12.1.10-h3 >= 12.1.4-h13 >= 12.1.7-h11 >= 12.1.10-h3 PAN-OS 11.2 < 11.2.4-h23 < 11.2.7-h23 < 11.2.10-h16 < 11.2.13-h4 < 11.2.16-h1 >= 11.2.4-h23 >= 11.2.7-h23 >= 11.2.10-h16 >= 11.2.13-h4 >= 11.2.16-h1 PAN-OS 11.1 < 11.1.4-h38 < 11.1.6-h40 < 11.1.7-h12 < 11.1.10-h36 < 11.1.13-h16 < 11.1.16-h4 >= 11.1.4-h38 >= 11.1.6-h40 >= 11.1.7-h12 >= 11.1.10-h36 >= 11.1.13-h16 >= 11.1.16-h4 PAN-OS 10.2 < 10.2.7-h39 < 10.2.10-h42 < 10.2.13-h27 < 10.2.16-h12 < 10.2.18-h13 >= 10.2.7-h39 >= 10.2.10-h42 >= 10.2.13-h27 >= 10.2.16-h12 >= 10.2.18-h13 Prisma Access Agent None All Prisma AIRS AI Gateway None All Prisma Cloud None All Prisma Access None All Prisma SD-WAN Controller None All Prisma SD-WAN ION None All Prisma SD-WAN On-Prem Controller None All Strata Cloud Manager None All Trust Protection Foundation None All WildFire Appliance WF-500 and WF-500-B None All WildFire Cloud None ** All ** * Although Cortex XCORE (SaaS) was previously impacted, a remediation patch was deployed on October 21, 2026. ** Although WildFire Cloud was previously impacted, a remediation patch was deployed on October 22, 2026. Note : This issue is applicable to PAN-OS software on PA-Series and VM-Series firewalls and on Panorama (virtual and M-Series). Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: CRITICAL, Suggested Urgency: HIGHEST The risk is highest on PAN-OS when you allow access to the management interface from external IP addresses on the internet. Based on our assessment the CVSS score of this issue in our product is CRITICAL - CVSS-BT: 9.2 / CVSS-B: 9.2 ( CVSS:4.0/AV:N/AC:H/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:A/AU:N/R:U/V:D/RE:M/U:Red ) You can reduce the risk of exploitation by restricting access to a jump box that is the only system allowed to access the management interface. MEDIUM - CVSS-BT: 5.2 / CVSS-B: 7.7 ( CVSS:4.0/AV:A/AC:H/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) Vendor CRITICAL - CVSS-BT: 9.2 / CVSS-B: 9.2 ( CVSS:4.0
```

#### Corroborating sources (2)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-109618 Impact of Critical Vulnerabilities in PHP (CVE-2026-109618, CVE-2026-109619) on Palo Alto Networks Products (Severity: CRITICAL)
  - Published: 2026-12-23T00:00:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-109618
- **CyberScoop** (cyber_news_breach_reporting)
  - Title: Palo Alto Networks to buy offensive AI security startup Terra Security
  - Published: 2026-12-23T16:55:31+00:00
  - Link: https://cyberscoop.com/palo-alto-networks-to-acquire-terra-security-agentic-offensive-ai/
  - Summary: The deal would add software that attacks like a real adversary, testing for flaws faster than human teams can fix them. The post Palo Alto Networks to buy offensive AI security startup Terra Security appeared first on CyberScoop .

### Cluster 1762208305 — score 16

- Title: PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-24T16:02:30+00:00
- Link: https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html
- Fetch status: ok
- Member count: 6
- Corroborating source count: 4
- Strong signals: Anthropic/Claude

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: Anthropic/Claude, Google/Gemini, OpenAI/ChatGPT
- cve_ids: CVE-2026-81578, CVE-2026-82078
- urgency_signals: no_patch_yet, zero_day
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day
- affected_products: Anthropic/Claude
- cve_ids: CVE-2026-81578, CVE-2026-82078
- urgency_signals: zero_day, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
PaperCut has warned that threat actors are actively exploiting multiple zero-day vulnerabilities in internet-facing instances of its NG/MF print management software through what it describes as artificial intelligence (AI)-generated, multi-step attacks. The software company said it has received confidential briefings from security intelligence groups and Anthropic's security research lab about
```

#### Full body

```
PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers  Ravie Lakshmanan  Dec 24, 2026 Cyber Attacks / Vulnerability PaperCut has warned that threat actors are actively exploiting multiple zero-day vulnerabilities in internet-facing instances of its NG/MF print management software through what it describes as artificial intelligence (AI)-generated, multi-step attacks. The software company said it has received confidential briefings from security intelligence groups and Anthropic's security research lab about the attacks, adding that it is aware of "targeted exploitation" of internet-facing servers. "We have developed fixes for the complex exploit chains found by both Anthropic's security research lab and external security experts," PaperCut said. "We continue to harden our systems by looking at attack paths, adjacencies and perimeters, working in conjunction with external security experts using AI assisted exploration." According to PaperCut, Anthropic's security researchers detected suspicious activity and used its Claude AI model to identify potential exploits and reproduce them in a lab environment. PaperCut said the attack chain involves multiple vulnerabilities, but has yet to disclose their CVE identifiers or technical details. The company has not identified the attackers or disclosed how many servers have been compromised. To that end, fixes for these vulnerabilities are expected to be released in PaperCut NG/MF 26.0.8 and 25.0.15 on December 28, 2026, at 11 p.m. UTC. Customers running versions 26.0.7 and 25.0.14 will also need to upgrade. Until then, customers are being asked to take the following steps - Block public internet access to affected servers, including access through reverse proxies, until the fixes are applied. Check for signs of compromise. Prepare to upgrade as soon as the security updates become available. The indicators of compromise shared by PaperCut are below - Unknown administrators or user accounts Unexpected changes to administrator rights Log entries suggesting accounts were created and subsequently deleted Suspicious Scan actions, Site Servers, or configuration changes Unexpected plugins in [install dir]/server/lib-ext/ Missing, truncated, or edited server.log files Unexplained service restarts Outbound network connections from the Application Server to unfamiliar addresses Alerts from endpoint protection or network monitoring tools involving the PaperCut Application Server PaperCut also said the attacks were likely timed to take advantage of reduced staffing during the year-end holiday period, adding that attackers across the industry are using AI techniques to reverse engineer security patches. "The industry is finding that within 24 to 48 hours automated bots are reverse engineering and weaponizing fixes," it said. "Ensuring customers are prepared is becoming increasingly important." PaperCut noted that it's not "technically feasible" to backport the fixes to version 24 or earlier. It has advised users running those versions to upgrade to version 26 as soon as possible and then apply the new release once it's available. Other products, including PaperCut Hive, PaperCut Pocket, Mobility Print, and Print Deploy, are not affected by the flaws. PaperCut said this is the second significant AI-assisted attack targeting its software in recent months. In September 2026, GreyNoise disclosed that a suspected Russian-speaking threat actor had used hundreds of AI agents to exploit CVE-2026-81578 and CVE-2026-82078 and compromise at least 440 PaperCut NG/MF instances across 48 countries in a campaign that began on August 31. It remains unclear whether the two campaigns are linked. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  artificial intelligence , cyber attacks , enterprise security , Patch Management , Software Security , Threat
```

#### Corroborating sources (4)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers
  - Published: 2026-12-24T16:02:30+00:00
  - Link: https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html
  - Summary: PaperCut has warned that threat actors are actively exploiting multiple zero-day vulnerabilities in internet-facing instances of its NG/MF print management software through what it describes as artificial intelligence (AI)-generated, multi-step attacks. The software company said it has received confidential briefings from security intelligence groups and Anthropic's security research lab about
- **Simon Willison** (ai_security_agentic_risk)
  - Title: Quoting Boris Cherny
  - Published: 2026-12-23T10:29:47+00:00
  - Link: https://simonwillison.net/2026/Dec/23/boris-cherny/
  - Summary: When Claude Code launched in February 2025, Claude wrote a low single-digit percentage of the code merged at Anthropic. Fifteen months later, it wrote more than 80%. Today it’s nearly 100% , and I haven’t written a line by hand in over a year. [...] When I started the Claude Code team, we built six-month roadmaps to plot the course for where the product is going. Our first roadmap took 4-6 months to complete; the one after took 2-3 months; then one month; we have since given up on long-term roadmapping, and instead focus on improving our process for iterating and figuring out what to build next. — Boris Cherny , We are entering the software singularity Tags: coding-agents , anthropic , claude , generative-ai , boris-cherny , ai , llms , ai-assisted-programming
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Claude Desktop Secretly Collected 136 Device Data Fields, Researchers Find
  - Published: 2026-12-28T19:18:30+00:00
  - Link: https://securityaffairs.com/206760/ai/claude-desktop-secretly-collected-136-device-data-fields-researchers-find.html
  - Summary: Anthropic removed a hidden Claude Desktop scanner that collected 136 device data fields after researchers exposed the undisclosed feature. Anthropic included a hidden scanner in Claude Desktop, and outside researchers had to examine the app’s code to discover how much information it collected. The company has now removed the feature from its latest releases, but […]
- **WIRED - Security** (cyber_news_breach_reporting)
  - Title: There’s Good News and Bad News in Anthropic’s New Open-Source Patch Report
  - Published: 2026-12-22T18:00:43+00:00
  - Link: https://www.wired.com/story/theres-good-news-and-bad-news-in-anthropics-new-open-source-patch-report/
  - Summary: Anthropic’s Claude is getting better at writing decent patches for software vulnerabilities, not just finding bugs. But the latest numbers show defenders are still overwhelmed by flaws.

### Cluster 4e638fcdb2 — score 15

- Title: Vulnerabilities in Invoice Ninja software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-28T13:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-153756/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-153756, CVE-2026-153758

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-123821, CVE-2026-123823, CVE-2026-144751, CVE-2026-151211, CVE-2026-151215, CVE-2026-153756, CVE-2026-153757, CVE-2026-153758
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-153756, CVE-2026-153758, CVE-2026-153757
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 3 vulnerabilities (from CVE-2026-153756 to CVE-2026-153758) found in Invoice Ninja software.
```

#### Full body

```
Vulnerabilities in Invoice Ninja software 28 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-153756 Publication date 28 December 2026 Vendor Invoice Ninja Product invoiceninja Vulnerable versions 5.13.43 Vulnerability type (CWE) Authorization bypass through User-Controlled key ( CWE-639 ) Report source Report to CERT Polska CVE ID CVE-2026-153757 Publication date 28 December 2026 Vendor Invoice Ninja Product invoiceninja Vulnerable versions 5.13.43 Vulnerability type (CWE) Authorization Bypass Through User-Controlled Key ( CWE-639 ) Report source Report to CERT Polska CVE ID CVE-2026-153758 Publication date 28 December 2026 Vendor Invoice Ninja Product invoiceninja Vulnerable versions 5.13.43 Vulnerability type (CWE) Incorrect privilege assignment ( CWE-266 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in Invoice Ninja software and participated in coordination of their disclosure. The vulnerability CVE-2026-153756 : Invoice Ninja is vulnerable to Cross-User Document Overwrite in its import functionality. It uses an attacker-controlled destination path from an uploaded backup archive without checking ownership. An authenticated company administrator who knows another company's document path can upload a crafted archive to overwrite that document on a shared disk, causing loss of integrity for another company's documents. The vulnerability CVE-2026-153757 : Invoice Ninja is vulnerable to Unauthorized Document Access in its document download route. It checks only the user's token and retrieves documents by hash without verifying the document's company or view permissions. An authenticated user who knows the full document hash can download another company's or user's non-public document, leaking its contents. The vulnerability CVE-2026-153758 : Invoice Ninja is vulnerable to privilege escalation in its company user update endpoint. It allows any company administrator to update the owner flag for user accounts. An attacker with administrator privileges can set themselves as owner and remove the current owner's owner status, gaining owner-only permissions and revoking the legitimate owner's permissions. The vulnerabilities were found and verified in version 5.13.43; other versions may also be affected. The vendor has neither confirmed nor denied that the vulnerabilities exist, and has not provided an affected version range. Invoice Ninja disputes the proposed vulnerabilities determination and researcher attribution, and has not confirmed the security impact, affected versions or remediation status. The vendor declined to share any technical information, stating that the issues had already been reported to them by another party. Credits We thank Wojciech Ciemski (https://github.com/WojciechCiemski) for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in Invoice Ninja software
  - Published: 2026-12-28T13:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-153756/
  - Summary: CERT Polska has received a report about 3 vulnerabilities (from CVE-2026-153756 to CVE-2026-153758) found in Invoice Ninja software.

### Cluster 9b9e225f01 — score 15

- Title: Adminer Fixes Critical Pre-Auth RCE Flaw, But Official Docker Image Still Ships Vulnerable Version
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-25T15:53:47+00:00
- Link: https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Docker

#### Cluster taxonomy (union across members)
- affected_products: Docker
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_products: Docker
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Adminer has released version 6.3.4 to close a critical flaw that allowed a visitor without an account to run code on the web server via the login page. The attack goes through the database management tool's PostgreSQL connection code. Its maintainer rates the flaw 9.8 out of 10 in a security advisory published today and says the official Docker image is affected as it ships. Updating the usual
```

#### Full body

```
Adminer Fixes Critical Pre-Auth RCE Flaw, But Official Docker Image Still Ships Vulnerable Version  Swati Khandelwal  Dec 25, 2026 Vulnerability / Container Security Adminer has released version 6.3.4 to close a critical flaw that allowed a visitor without an account to run code on the web server via the login page. The attack goes through the database management tool's PostgreSQL connection code. Its maintainer rates the flaw 9.8 out of 10 in a security advisory published today and says the official Docker image is affected as it ships. Updating the usual way is not yet enough for Docker users. Shortly after 3:30 p.m. UTC today, the image's latest tag still pointed at 6.3.2, an affected release whose standard build installs the driver the attack needs. The current tags were pushed last week, before the fix existed. Docker Hub counts more than 100 million pulls of the image, a figure for downloads rather than running copies. No attacks on real installations had been publicly reported by publication time, though the advisory includes a working proof of concept. The flaw lies in the order in which Adminer does its work. It opens a connection to the database server that a visitor names before checking the login, and the password is checked only afterward, so a strong password does not block the attack. A NUL byte, a character that marks the end of a text string, placed in the database name does the rest. PHP cuts the connection string at that byte and a closing quote is lost, so the user name the visitor typed is read as connection options, according to the security advisory . One of those options makes OpenSSL load a file as a program library, and the visitor sends that file in the same request. In the published test, the uploaded file ran a test command as the adminer account inside the official image. Version 6.3.1 added a NUL check to the plain pgsql driver, but the PDO variant had none. A request parameter lets a visitor pick the PDO path even where both are installed. Version 6.3.4 puts the check in the shared PDO code, which the advisory says covers every PDO driver. Every Adminer release through 6.3.3 is in the affected range. The published attack needs four things to be true: the pdo_pgsql driver is present, the web server can open a connection out to a host the attacker controls, the temporary directory allows programs to run, and OpenSSL 3.x with engine support is in use. Both official 6.x Docker builds install that driver. The advisory reports the attack shown on the 6.3.3, 6.3.2, 5.4.2, and 5.0.6 images and, with 6.3.3, on Debian 13 under Apache with mod_php and under nginx with PHP-FPM. An organization that uses Adminer only for MySQL can still have the PostgreSQL driver installed. Whether the driver is present depends on the PHP runtime, not on which database the team uses. Code run this way runs as the web server's account, not as root. In the Docker image, that account owns the web directory, so an attacker could change Adminer itself and collect the database logins entered into it, the advisory says. No escape to the Docker host has been demonstrated. The flaw had no CVE number as of publication time. It is tracked as GHSA-ppcf-545x-q33p and, on the Packagist registry, as PKSA-spqx-vywz-bqz9 , and it was reported by a researcher credited as thecasual. The same release separately fixes GHSA-g58q-jvwr-x3pg , a flaw in which importing a database dump could execute text from a table row as the administrator's own SQL on MySQL and MariaDB. What to do depends on how Adminer runs: Replace the deployed PHP file with the 6.3.4 release or later, and look for any old copies kept under other filenames. The 5.x line is inside the affected range, and the project listed no fixed 5.x release at publication time. Until the update is in place, limit who can access the login page at the network or web server level. "The login-ip plugin does not stop it," the advisory says, and it lists HTTP authentication in front of Adminer and
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Adminer Fixes Critical Pre-Auth RCE Flaw, But Official Docker Image Still Ships Vulnerable Version
  - Published: 2026-12-25T15:53:47+00:00
  - Link: https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html
  - Summary: Adminer has released version 6.3.4 to close a critical flaw that allowed a visitor without an account to run code on the web server via the login page. The attack goes through the database management tool's PostgreSQL connection code. Its maintainer rates the flaw 9.8 out of 10 in a security advisory published today and says the official Docker image is affected as it ships. Updating the usual

### Cluster a7b0b07d0c — score 14

- Title: Vulnerabilities in yii2-grid software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-22T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-150101/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-150101, CVE-2026-150102, CVE-2026-151466

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-150101, CVE-2026-150102, CVE-2026-151466
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-150101, CVE-2026-150102, CVE-2026-151466
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 3 vulnerabilities (CVE-2026-150101, CVE-2026-150102 and CVE-2026-151466) found in yii2-grid software.
```

#### Full body

```
Vulnerabilities in yii2-grid software 22 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-150101 Publication date 22 December 2026 Vendor yii2-grid Product yii2-grid Vulnerable versions 3.5.3 Vulnerability type (CWE) Generation of error message containing sensitive information ( CWE-209 ) Report source Report to CERT Polska CVE ID CVE-2026-150102 Publication date 22 December 2026 Vendor yii2-grid Product yii2-grid Vulnerable versions 3.5.3 Vulnerability type (CWE) Use of weak hash ( CWE-328 ) Report source Report to CERT Polska CVE ID CVE-2026-151466 Publication date 22 December 2026 Vendor yii2-grid Product yii2-grid Vulnerable versions 3.1.8 3.3.5 3.5.3 Vulnerability type (CWE) Unrestricted upload of file with dangerous type ( CWE-434 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in yii2-grid software and participated in coordination of their disclosure. The vulnerability CVE-2026-150101 : yii2-grid places value of the valid integrity token in logs and error messages. An attacker who obtains the application logs or can reach the export action and read the error message, can replay the token to pass the export integrity check without knowing the signing key, bypassing the integrity protection of export parameters. The vulnerability CVE-2026-150102 : yii2-grid uses a weak algorithm with a default salt to generate the token hash. This allows an attacker who obtains token hash to decode the token value. Maintainers of this project were notified early about these vulnerabilities, but did not respond with the details of the vulnerability or vulnerable version range. Only version 3.5.3 was tested and confirmed as vulnerable, other versions were not tested but might also be vulnerable. The vulnerability CVE-2026-151466 : yii2-grid is vulnerable to an unrestricted file upload in its export download endpoint. The endpoint has no access control, and its only integrity check is an HMAC signature that can be easily obtained: key defaults to a hard-coded value in the library; the request itself controls whether the export settings are covered by the signature; a failed signature check returns an error message containing the correct signature. An unauthenticated remote attacker can submit a crafted export request that causes the PDF renderer to write a file to a chosen path. Writing a PHP file into the web root can lead to remote code execution. Maintainers of this project were notified early about this vulnerability, but did not respond with the details of the vulnerability or vulnerable version range. Only versions 3.1.8, 3.3.5 and 3.5.3 were tested and confirmed as vulnerable, other versions were not tested but might also be vulnerable. Credits We thank Dawid WesoÅek from softiq.pl for the responsible vulnerability report of the CVE-2026-150101. We thank Dawid WesoÅek and JarosÅaw Jankun from softiq.pl for the responsible vulnerability report of the CVE-2026-150102. We thank Eric Seastrand and Riley Sisson from BubbleUp for the responsible vulnerability report of the CVE-2026-151466. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in yii2-grid software
  - Published: 2026-12-22T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-150101/
  - Summary: CERT Polska has received a report about 3 vulnerabilities (CVE-2026-150101, CVE-2026-150102 and CVE-2026-151466) found in yii2-grid software.

### Cluster b7e79ea5ed — score 14

- Title: 🚩 Year-Old Backdoor Found in Multiple Linux Versions
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-29T02:05:38+00:00
- Link: https://www.openwall.com/lists/oss-security/2026/12/24/12#new_tab
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-159651

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor
- affected_products: Apple iOS/macOS, GitHub, Linux kernel
- cve_ids: CVE-2026-159651
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: web_shell_backdoor
- affected_products: GitHub, Linux kernel, Apple iOS/macOS
- cve_ids: CVE-2026-159651
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
#CVE-2026-159651 found in multiple #Linux distros allowing for root access The post 🚩 Year-Old Backdoor Found in Multiple Linux Versions appeared first on Security Risk Advisors .
```

#### Full body

```
Products Openwall GNU/*/Linux server OS Linux Kernel Runtime Guard John the Ripper password cracker Free & Open Source for any platform in the cloud Pro for Linux Pro for macOS Wordlists for password cracking passwdqc policy enforcement Free & Open Source for Unix Pro for Windows (Active Directory) yescrypt KDF & password hashing yespower Proof-of-Work (PoW) crypt_blowfish password hashing phpass ditto in PHP tcb better password shadowing Pluggable Authentication Modules scanlogd port scan detector popa3d tiny POP3 daemon blists web interface to mailing lists msulogin single user mode login php_mt_seed mt_rand() cracker Services Publications Articles Presentations Resources Mailing lists Community wiki Source code repositories (GitHub) File archive & mirrors How to verify digital signatures OVE IDs What's new Follow @Openwall on Twitter for new release announcements and other news [<prev] [next>] [thread-next>] [day] [month] [year] [list] Message-ID: <CAHe7fjLt4GbuJA3_iifaV3HcXJ7fZVisknayqD_0VQ5Doa+E_A@mail.gmail.com> Date: Wed, 23 Dec 2026 23:59:00 -0800 From: Charlie Schaezlein <cschaez@...gle.com> To: oss-security@...ts.openwall.com Cc: Joshua Graham <jpginc@...gle.com>, Anthony Weems <amlw@...gle.com>, Drew Monroe <drewmonroe@...gle.com> Subject: backdoor in upstream anacron since Dec 2025 Hello, During an audit of Debian packages, we discovered a backdoor in anacron affecting versions 2.3-46 through 2.3-53. This backdoor allows an attacker to run a 4KB payload matching a specific sha256 hash as root. The specific payload is unknown, but presumably is a stager that runs additional code. This backdoor was added in https://salsa.debian.org/debian/anacron/-/commit/2ae4c0027845700e4ac8a9031c1804a0b318c8eb to fix https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1120956 , a bug reported by the author of the commit. The bug fix adds support for checking the hashes of anacron files, but hides a backdoor in the new code. Specifically, in readtab.c, the following error message list was added: static const char * err_msgs[] = { "No error", "%s: number out of range on line %d, skipping", "%s: invalid hash information on line %d, skipping. Use -H to generate:\n" "$ anacron -H /usr/sbin/anacron\n" "Hash for anacrontab:\n" "AAAAAAABKCDX8ts7Ik86X-Q2VTTTxku_iT9TKb6r1pjTxl-5OWTQHS91c3Ivc2Jpbi9hbmFjcm9u", "%s: Unknown named period on line %d, skipping", "Invalid syntax in %s on line %d - skipping this line", }; The backdoor adds code to read_tab that checks if a specific /tmp/anacron-XXXXXXX file exists and is exactly 4KB. If this check passes, the backdoor loads a hidden hash from the error message in env_hash_line and calls the new parse_line function to base64 decode the error into a sha256 hash. // in this snippet, line == data if ((r = parse_line(line, &assign, hash)) == -1 && err_val > 0) { snprintf(data, sizeof(data), err_msgs[err_val], anacrontab, line_num); xdebug("Invalid env %s", data); } The env_hash_line function then stores a backdoor job in sen_job_rec, which is later copied to first_job_rec in check_hash_env. A change elsewhere in main.c hides this job when printing log messages: @@ -406,7 +566,7 @@ fake_jobs() - while (j < njobs) + while (job_array[j] != &sen_job_rec) @@ -421,7 +581,7 @@ explain_intentions() - while (j < njobs) + while (job_array[j] != &sen_job_rec) In launch_job, the backdoor adds a new setup_mail function that calls a new message_id_header function that performs the actual hash checking. If the tmp file matches the hash embedded in the error message, a "mailer command" is created using the contents of this tmp file as the command. Next, run_job is forked and runs execl on this mailer command, running the attacker's payload as root. This only works for a single payload, which matches the SHA256 hash of d7f2db3b224f3a5fe4365534d3c64bbf893f5329beabd698d3c65fb93964d01d. We cannot say what this payload is, but it seems likely this is some stager that allows the attacker to run arbitrary code as root. We tested
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Year-Old Backdoor Found in Multiple Linux Versions
  - Published: 2026-12-29T02:05:38+00:00
  - Link: https://www.openwall.com/lists/oss-security/2026/12/24/12#new_tab
  - Summary: #CVE-2026-159651 found in multiple #Linux distros allowing for root access The post 🚩 Year-Old Backdoor Found in Multiple Linux Versions appeared first on Security Risk Advisors .

### Cluster e434a3a1ed — score 14

- Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-22T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Apple iOS/macOS, CVE-2026-138442, CVE-2026-145459

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: Apple iOS/macOS
- cve_ids: CVE-2026-138442, CVE-2026-145459
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: government
- affected_products: Apple iOS/macOS
- cve_ids: CVE-2026-138442, CVE-2026-145459
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-138442 ServiceNow AI Platform Unsafe Reflection Vulnerability CVE-2026-145459 Apple iOS and iPadOS SQL Injection Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD
```

#### Full body

```
Alert CISA Adds Two Known Exploited Vulnerabilities to Catalog Release Date December 22, 2026 CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-138442 ServiceNow AI Platform Unsafe Reflection Vulnerability CVE-2026-145459 Apple iOS and iPadOS SQL Injection Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-22T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-138442 ServiceNow AI Platform Unsafe Reflection Vulnerability CVE-2026-145459 Apple iOS and iPadOS SQL Injection Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD

### Cluster 0e3e0b936d — score 14

- Title: ADV260003 SMB AES-GMAC Signing Nonce Reuse (CVE-2026-126983)
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-23T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/ADV260003
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-126983

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-126983
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-126983
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Microsoft is aware of [CVE-2026-126983](https://www.cve.org/CVERecord?id=CVE-2026-126983), a nonce reuse weakness in SMB 3.1.1 that impacts many SMB implementations including Windows. An attacker who can intercept a victim's SMB traffic, on a session that negotiated the AES-GMAC signing algorithm, could forge validly signed SMB requests and responses for that session. The attacker could then read, modify or delete any files the signed-in user can access. No account on the server is required. Systems that do not negotiate AES-GMAC signing are not exposed to this issue. Microsoft is developing a security update. Until it is released, administrators can apply one of the three mitigations described in this advisory: enforce SMB encryption, remove AES-GMAC from the signing algorithm order, or disable SMB Multichannel. Each mitigation trades some performance or functionality for protection, so customers should choose the option that fits their environment, with particular care for systems us
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: ADV260003 SMB AES-GMAC Signing Nonce Reuse (CVE-2026-126983)
  - Published: 2026-12-23T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/ADV260003
  - Summary: Microsoft is aware of [CVE-2026-126983](https://www.cve.org/CVERecord?id=CVE-2026-126983), a nonce reuse weakness in SMB 3.1.1 that impacts many SMB implementations including Windows. An attacker who can intercept a victim's SMB traffic, on a session that negotiated the AES-GMAC signing algorithm, could forge validly signed SMB requests and responses for that session. The attacker could then read, modify or delete any files the signed-in user can access. No account on the server is required. Systems that do not negotiate AES-GMAC signing are not exposed to this issue. Microsoft is developing a security update. Until it is released, administrators can apply one of the three mitigations described in this advisory: enforce SMB encryption, remove AES-GMAC from the signing algorithm order, or disable SMB Multichannel. Each mitigation trades some performance or functionality for protection, so customers should choose the option that fits their environment, with particular care for systems us

### Cluster 0159692207 — score 14

- Title: Chromium CVE-2026-141687: Use after free in SVG in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T08:28:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141687
- Fetch status: ok
- Member count: 13
- Corroborating source count: 1
- Strong signals: CVE-2026-141687

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141687, CVE-2026-141701, CVE-2026-141714, CVE-2026-141766, CVE-2026-141774, CVE-2026-141782, CVE-2026-141843, CVE-2026-141859, CVE-2026-141879, CVE-2026-141881, CVE-2026-141882, CVE-2026-141884, CVE-2026-141889
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141687
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-141687: Use after free in SVG in Google Chrome
  - Published: 2026-12-22T08:28:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141687
  - Summary: Information published.

### Cluster 0059bc572f — score 14

- Title: Chromium CVE-2026-141726: Out of bounds read in FileSystem in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T08:28:19+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141726
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-141726

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141726, CVE-2026-141760, CVE-2026-141900, CVE-2026-141906
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141726
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-141726: Out of bounds read in FileSystem in Google Chrome
  - Published: 2026-12-22T08:28:19+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141726
  - Summary: Information published.

### Cluster 23afc70880 — score 14

- Title: Chromium CVE-2026-141849: Uninitialized resource in GPU in Google Chrome on on Windows
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T08:28:58+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141849
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-141849

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141849
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141849
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-141849: Uninitialized resource in GPU in Google Chrome on on Windows
  - Published: 2026-12-22T08:28:58+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141849
  - Summary: Information published.

### Cluster 18b9e3fc65 — score 14

- Title: Chromium CVE-2026-141891: Information leak in Input in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T08:29:46+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141891
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-141891

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141891
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141891
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-141891: Information leak in Input in Google Chrome
  - Published: 2026-12-22T08:29:46+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141891
  - Summary: Information published.

### Cluster 513d494b0b — score 14

- Title: Chromium CVE-2026-141872: Buffer overflow in V8 in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T08:29:10+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141872
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-141872

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141872
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141872
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: Chromium CVE-2026-141872: Buffer overflow in V8 in Google Chrome
  - Published: 2026-12-22T08:29:10+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141872
  - Summary: Information published.

### Cluster 2475445af1 — score 14

- Title: Open Mercato CI Incident: A Compromised Maintainer Account and a GitHub App Targeted Seven Repositories, Exposing npm and Signing Secrets
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-28T00:30:42+00:00
- Link: https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm
- Fetch status: ok
- Member count: 6
- Corroborating source count: 3
- Strong signals: GitHub, npm

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- affected_products: AWS, GitHub, PyPI, npm
- content_type: incident_report, news_report
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: GitHub, npm, AWS
- content_type: incident_report
- confidence_tier: tier_5_chatter

#### Summary

```
A compromised maintainer account and an Open Mercato GitHub App printed CI secrets, including npm tokens and signing keys, into public GitHub Actions logs across seven repositories. Who is exposed and what to do.
```

#### Full body

```
Back to Blog Threat Intel Open Mercato CI Incident: A Compromised Maintainer Account and a GitHub App Targeted Seven Repositories, Exposing npm and Signing Secrets A maintainer account, and a day later an Open Mercato GitHub App, ran short-lived workflows that printed stored CI secrets, including npm tokens, a release GitHub App key and code-signing material, into public job logs across seven repositories. Who is exposed, how to check, and what to do. Venkata Gopi Yamparala View LinkedIn December 27, 2026 Share on X Share on X Share on LinkedIn Share on Facebook Follow our RSS feed Table of Contents Loading nav... On 26 December 2026, a maintainer account with write access to the Open Mercato GitHub organization was used to open pull requests in six repositories between 15:24 and 19:45 UTC. Each pull request added or changed a GitHub Actions workflow written to print the repository's CI secrets (passwords, tokens and keys stored for its continuous integration, or CI, the automated build and test system) into the public job log, encoded so that GitHub's log masking would not hide every copy. The pull requests were then closed and their branches deleted. The job logs stayed. Across four of the repositories, we confirmed that 32 non-empty entries stored as GitHub Actions secrets were printed. They include npm publish tokens, the private key of the GitHub App that runs Open Mercato's releases, Apple, SignPath and Tauri code-signing material, and Cloudflare and GitHub Container Registry tokens, alongside identifiers such as account IDs and bucket names. In a fifth repository the workflow printed the SSH key of a deployment server. Separate workflows tried to log in to AWS through GitHub's OIDC identity tokens; we verified 17 attempts, and AWS denied every one. The attack did not stop there. Early on 27 December, open-mercato-builder-stage , a GitHub App owned by the Open Mercato organization, pushed the same kind of workflow to a seventh repository: a personal repository of another Open Mercato contributor where the App was installed. One workflow requested 114 secret names and printed any non-empty value in base64; a second requested 8 of those names and printed them in hex. Both ran jobs assigned to that repository's integration and production environments. These are names requested, not 122 confirmed credentials. Open Mercato is an open source, AI-assisted framework for building business applications such as customer management and order systems. Cezar is its AI coding workspace, shipped as npm packages and a desktop app. Loredesk is a related project published by the same maintainer. StepSecurity's CI incident detection flagged the activity at 18:58 UTC as secret exfiltration through short-lived CI workflows, and raised a second alert at 21:30 UTC for a late pull request in a sixth repository. This post was first published on 27 December and updated at 00:20 UTC on 28 December 2026 with the GitHub App activity and Open Mercato's response. As of the update, among the 99 npm packages the maintainer account can publish, the only versions published after the first attack pull request opened were three preview builds from the attacker's pull request and [email protected] . The Loredesk release came from its usual release workflow and its source changes look routine, but we have not audited the published files. Open Mercato's response. StepSecurity reported these findings privately to Open Mercato's security contact on 27 December and received an acknowledgement. The same day, Open Mercato merged workflow changes in open-mercato and cezar that switch npm publishing to trusted publishing (the job's short-lived identity instead of a stored token) and assign secret-using jobs to named environments. Those pull requests note that maintainers still have to move the secrets into the environments, delete the old copies and finish the npm setup; we have not confirmed those steps. open-mercato-evals and open-mercato-infra now return 404 to our
```

#### Corroborating sources (3)

- **StepSecurity** (software_supply_chain)
  - Title: Open Mercato CI Incident: A Compromised Maintainer Account and a GitHub App Targeted Seven Repositories, Exposing npm and Signing Secrets
  - Published: 2026-12-28T00:30:42+00:00
  - Link: https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm
  - Summary: A compromised maintainer account and an Open Mercato GitHub App printed CI secrets, including npm tokens and signing keys, into public GitHub Actions logs across seven repositories. Who is exposed and what to do.
- **Socket** (software_supply_chain)
  - Title: pyxcp Supply Chain Compromise Uncovers Widespread Malware Distribution Across GitHub
  - Published: 2026-12-23T21:14:55+00:00
  - Link: https://socket.dev/blog/pyxcp-compromise?utm_medium=feed
  - Summary: Compromised GitHub repositories were used to harvest CI/CD credentials, publish malicious PyPI packages, and distribute a custom Windows malware loader.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CryRaster Hides 64 MB Windows Installer for CryBound RAT in npm Package's SVG Logo
  - Published: 2026-12-28T16:04:50+00:00
  - Link: https://thehackernews.com/2026/12/cryraster-hides-64-mb-windows-installer.html
  - Summary: Cybersecurity researchers have disclosed details of a sophisticated malware campaign dubbed CryRaster that employs three seemingly harmless npm packages to distribute a Windows remote access trojan (RAT). The malware kit, according to SafeDep, is split across the three packages so that no single package detonates the attack. The packages in question, which have been taken down from npm, are

### Cluster 28f407dc04 — score 14

- Title: AdalFlow Compromised on PyPI: Versions 1.1.5 to 1.1.13 Ship a Credential Stealer That Runs on Import
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-25T00:26:55+00:00
- Link: https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack
- Fetch status: ok
- Member count: 3
- Corroborating source count: 2
- Strong signals: PyPI

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor
- affected_industries: financial_services
- affected_products: GitHub, PyPI
- content_type: incident_report, news_report
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: web_shell_backdoor
- affected_industries: financial_services
- affected_products: PyPI, GitHub
- content_type: incident_report
- confidence_tier: tier_5_chatter

#### Summary

```
StepSecurity detected a malicious release of AdalFlow, a Python framework for building LLM applications, within minutes of publication. The attacker went on to publish nine backdoored versions, 1.1.5 to 1.1.13. Importing any of them downloads and runs a credential stealer that targets AI API keys, cloud credentials, SSH keys and other developer secrets. Version 1.1.4 is the last clean release.
```

#### Full body

```
Back to Blog Threat Intel AdalFlow Compromised on PyPI: Versions 1.1.5 to 1.1.13 Ship a Credential Stealer That Runs on Import StepSecurity detected a malicious release of AdalFlow, a Python framework for building LLM applications, within minutes of publication. The attacker went on to publish nine backdoored versions, 1.1.5 to 1.1.13. Importing any of them downloads and runs a credential stealer that targets AI API keys, cloud credentials, SSH keys and other developer secrets. Version 1.1.4 is the last clean release. Ashish Kurmi View LinkedIn December 24, 2026 Share on X Share on X Share on LinkedIn Share on Facebook Follow our RSS feed Table of Contents Loading nav... On December 24, 2026, StepSecurity AI Package Analyst detected a malicious release of AdalFlow (version 1.1.5) on PyPI within minutes of its publication. StepSecurity was the first to notify the AdalFlow maintainers of the compromise. Our research team independently verified the backdoor, recovered the second-stage credential stealer, and opened GitHub issue #532 10 minutes after version 1.1.5 appeared on PyPI. We also contacted the maintainers through their security disclosure program. Overview The attacker did not stop at 1.1.5. Nine malicious versions of adalflow were published to PyPI in under two hours. adalflow is a Python framework for building LLM applications, so the environments that install it often hold model provider and cloud keys. The malicious code starts on import adalflow . It downloads a second-stage Python payload and executes it inside the importing process. The payload collects environment variables, cloud, Git, SSH and package registry credentials, browser data, and crypto wallets, and sends them to attacker-controlled servers. It can also run commands sent by the attacker and installs persistence that survives uninstalling the package. None of the nine versions exist in the AdalFlow GitHub repository . They were uploaded directly to PyPI. How the attacker obtained publishing access is not known. Update, December 25: PyPI removed adalflow , adalflow-runtime and adalflow-common at about 00:00 UTC on December 25. Removed packages can remain in package caches, internal mirrors, container images and lockfiles, so the steps below still apply. We also ran the malicious package under Harden-Runner and added the results in Runtime Analysis with Harden-Runner . Action Required If adalflow 1.1.5 to 1.1.13 was imported in any environment, treat that environment as compromised. Isolate the host and disable the persistence before running Python or pip on it. Rotate every credential the host or job could reach from a clean machine, rebuild the host, and pin adalflow==1.1.4 . Uninstalling the package does not remove the persistence. The Compromised Package Package Version and Artifact Status adalflow (PyPI) 1.1.5 , 1.1.6 , 1.1.7 , 1.1.8 , 1.1.9 , 1.1.10 , 1.1.11 , 1.1.12 , 1.1.13 , wheel and sdist Compromised. Removed from PyPI. adalflow-runtime (PyPI) All versions: 0.499485.0 , 0.499486.0 , 0.1798150875.0 , 0.1798153140.0 , 0.1798153224.0 , 0.1798153762.0 , 0.1798154024.0 Attacker-owned. Stores the payload for 1.1.5 to 1.1.12. Removed from PyPI. adalflow-common (PyPI) 0.1798155361.0 Attacker-owned. Stores the payload for 1.1.13. Removed from PyPI. adalflow (PyPI) 1.1.4 Clean. Last release that matches the repository. How we confirmed it The wheels differ from 1.1.4 only by the backdoor. We downloaded every wheel and sdist and compared them with 1.1.4 . Apart from the version number, the only changes are the loader file and the lines that call it. The wheel and the sdist of each version contain the same code. There is no matching source. The newest tag in the repository is v1.1.4 and the last commit is from November 1, 2026. The loader files are not in the repository. The build tool changed. The malicious wheels were built with poetry-core 2.5.0 . 1.1.4 was built with poetry-core 2.1.3 . We decoded the second stage. We recovered it from the attacker's
```

#### Corroborating sources (2)

- **StepSecurity** (software_supply_chain)
  - Title: AdalFlow Compromised on PyPI: Versions 1.1.5 to 1.1.13 Ship a Credential Stealer That Runs on Import
  - Published: 2026-12-25T00:26:55+00:00
  - Link: https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack
  - Summary: StepSecurity detected a malicious release of AdalFlow, a Python framework for building LLM applications, within minutes of publication. The attacker went on to publish nine backdoored versions, 1.1.5 to 1.1.13. Importing any of them downloads and runs a credential stealer that targets AI API keys, cloud credentials, SSH keys and other developer secrets. Version 1.1.4 is the last clean release.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Backdoor 9 AdalFlow Releases on PyPI With Stealer That Can Survive Uninstallation
  - Published: 2026-12-28T16:09:24+00:00
  - Link: https://thehackernews.com/2026/12/nine-backdoored-adalflow-releases-on.html
  - Summary: Unknown threat actors managed to push nine malicious versions of a Python library named adalflow over a span of two hours to push a credential stealer, according to findings from StepSecurity. The incident, which took place on December 24, 2026, involved backdoored versions 1.1.5 to 1.1.13 that run a credential stealer targeting artificial intelligence (AI) API keys, cloud credentials, SSH

### Cluster 963a7a36d6 — score 13

- Title: Grafana security advisory (AV26-1303)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-24T15:39:41+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/grafana-security-advisory-av26-1303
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
Grafana security advisory (AV26-1303) Serial Number: AV26-1303 Date: December 24, 2026 As of December 22, 2026, Grafana is affected by vulnerabilities in the following products: Grafana Enterprise Prior to 12.4.18 Prior to 13.0.16 Prior to 13.1.13 Prior to 13.2.9 Prior to 13.3.4 Prior to 13.4.1 Grafana OSS Prior to 12.4.18 Prior to 13.0.16 Prior to 13.1.13 Prior to 13.2.9 Prior to 13.3.4 Prior to 13.4.1 The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. RCE in SQL Expressions via Memory Corruption Grafana Security Advisories Date modified: 2026-12-24
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Grafana security advisory (AV26-1303)
  - Published: 2026-12-24T15:39:41+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/grafana-security-advisory-av26-1303

### Cluster 6448f88c4d — score 13

- Title: Tanium security advisory (AV26-1302)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-24T15:29:26+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/tanium-security-advisory-av26-1302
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
Tanium security advisory (AV26-1302) Serial Number: AV26-1302 Date: December 24, 2026 As of December 21, 2026, Tanium is affected by vulnerabilities in the following products: Cloud Workloads Prior to 1.0.791 Endpoint Configuration Toolset Solution Prior to 1.59.57 Prior to 1.71.25 Prior to 1.71.35 Prior to 1.83.17 Enforce Prior to 2.10.812 Prior to 3.0.414 Prior to 3.1.404 Patch Prior to 3.34.638 Reveal Prior to 2.5.179 Prior to 2.6.152 Tanium Server Prior to 7.8.2.1296 Prior to 7.8.4.1431 Prior to 7.9.3.5294 TanOS Prior to 1.8.6.0224 Prior to 1.9.0.0130 Prior to 1.9.1.0271 Threat Response Prior to 4.12.363 Prior to 4.17.344 Comply Prior to 2.24.175 Prior to 2.38.265 Prior to 2.40.337 Prior to 2.41.68 Enforce Client Extension (enforce-cx) Prior to 2.19.2340 Prior to 2.20.2124 Prior to 2.22.15 The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. All Advisories - Tanium Security Advisories Date modified: 2026-12-24
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Tanium security advisory (AV26-1302)
  - Published: 2026-12-24T15:29:26+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/tanium-security-advisory-av26-1302

### Cluster 8ac3205b8a — score 13

- Title: MongoDB security advisory (AV26-1301)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-23T19:33:12+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/mongodb-security-advisory-av26-1301
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-155101
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-155101
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
MongoDB security advisory (AV26-1301) Serial Number: AV26-1301 Date: December 23, 2026 As of December 22, 2026, MongoDB is affected by a vulnerability in the following product: Ops Manager Prior to or equal to 8.0.29 Prior to or equal to 9.0.3 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security Related: Common Vulnerabilities and Exposures (CVEs) CVE Record Information - CVE-2026-155101 Alerts | MongoDB Date modified: 2026-12-23
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: MongoDB security advisory (AV26-1301)
  - Published: 2026-12-23T19:33:12+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/mongodb-security-advisory-av26-1301

### Cluster f571b77ba9 — score 13

- Title: Adobe security advisory (AV26-1300)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-23T15:53:14+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/adobe-security-advisory-av26-1300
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
Adobe security advisory (AV26-1300) Serial Number: AV26-1300 Date: December 23, 2026 As of December 22, 2026, Adobe is affected by a vulnerability in the following products: Adobe Experience Manager 6.5 Prior to or equal to Service Pack 26 Hotfix for GRANITE -77606 Adobe Experience Manager 6.5 LTS Prior to or equal to Service Pack 3 Hotfix for GRANITE -77606 Prior to or equal to Service Pack 2 Hotfix for GRANITE -77606 Prior to or equal to Service Pack 1 Hotfix for GRANITE -77606 Adobe DNG Software Development Kit (SDK) Prior to or equal to 1.7.1 build 2835 AEM 6.5 LTS Forms OSGi Prior to or equal to LTS SP3 HF (AEMForms-6.1.298) AEM 6.5 Forms OSGi Prior to or equal to 6.5.26.0 AEM Forms Cloud Service Prior to or equal to 2026.10.0 Adobe Photoshop 2027 Prior to or equal to 28.1 Adobe Photoshop 2026 Prior to or equal to 27.11.2 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security update available for Adobe Experience Manager | APSB26-199 Adobe Security Bulletins and Advisories Date modified: 2026-12-23
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Adobe security advisory (AV26-1300)
  - Published: 2026-12-23T15:53:14+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/adobe-security-advisory-av26-1300

### Cluster 7cf682c2c7 — score 13

- Title: PHP Group security advisory (AV26-1299)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-23T15:40:47+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/php-group-security-advisory-av26-1299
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
PHP Group security advisory (AV26-1299) Serial Number: AV26-1299 Date: December 23, 2026 As of December 17, 2026, PHP Group is affected by a vulnerability in the following product: PHP Prior to 8.2.37 Prior to 8.3.38 Prior to 8.4.29 Prior to 8.5.14 Prior to 8.6.1 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. PHP Security Advisories PHP Security Releases Date modified: 2026-12-23
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: PHP Group security advisory (AV26-1299)
  - Published: 2026-12-23T15:40:47+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/php-group-security-advisory-av26-1299

### Cluster 26490152b0 — score 13

- Title: HPE security advisory (AV26-1298)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-23T15:30:27+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/hpe-security-advisory-av26-1298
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
HPE security advisory (AV26-1298) Serial Number: AV26-1298 Date: December 23, 2026 As of December 18, 2026, Hewlett Packard Enterprise (HPE) is affected by a vulnerability in the following product: HPE Integrated Lights-Out Prior to or equal to 1.25.02 Prior to or equal to 1.79 Prior to or equal to 3.22 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. HPESBHF05205 rev.1 - HPE Integrated Lights-Out 6 (iLO 6), and HPE Integrated Lights-Out 5 (iLO 5) Using IPMI, Authentication Bypass Vulnerability HPE Security Bulletin Library Date modified: 2026-12-23
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: HPE security advisory (AV26-1298)
  - Published: 2026-12-23T15:30:27+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/hpe-security-advisory-av26-1298

### Cluster e3a54fd3f0 — score 13

- Title: TeamViewer security advisory (AV26-1297)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-23T12:58:44+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/teamviewer-security-advisory-av26-1297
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
TeamViewer security advisory (AV26-1297) Serial Number: AV26-1297 Date: December 23, 2026 As of December 22, 2026, TeamViewer is affected by vulnerabilities in the following products: TeamViewer Full Client (Linux) Prior to 15.85.6 Prior to 14.7.48901 Prior to 13.2.154041 TeamViewer Host (Linux) Prior to 15.85.6 Prior to 14.7.48901 Prior to 13.2.154041 TeamViewer Full Client (Windows) Prior to 15.64.14 TeamViewer Host (Windows) Prior to 15.64.14 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security Update for Vulnerabilities in TeamViewer Clients Security bulletins | TeamViewer Date modified: 2026-12-23
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: TeamViewer security advisory (AV26-1297)
  - Published: 2026-12-23T12:58:44+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/teamviewer-security-advisory-av26-1297

### Cluster 234600ae3d — score 13

- Title: Webmin security advisory (AV26-1296)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-22T19:38:44+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/webmin-security-advisory-av26-1296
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
Webmin security advisory (AV26-1296) Serial Number: AV26-1296 Date: December 22, 2026 As of December 21, 2026, webmin is affected by a vulnerability in the following products: webmin Prior to or equal to 2.680 Usermin Prior to or equal to 2.580 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Webmin 2.680 and Usermin 2.580 released Webmin versions released Date modified: 2026-12-22
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Webmin security advisory (AV26-1296)
  - Published: 2026-12-22T19:38:44+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/webmin-security-advisory-av26-1296

### Cluster c8bdc82636 — score 13

- Title: ServiceNow security advisory (AV26-1285) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-22T19:30:48+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-138442
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-138442
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
ServiceNow security advisory (AV26-1285) – Update 1 Serial Number: AV26-1285 Date: December 18, 2026 Updated: December 22, 2026 As of December 17, 2026, ServiceNow is affected by vulnerabilities in the following product: ServiceNow AI Platform Prior to Australia Patch 5a W46 Prior to Australia Patch 5b W46 Prior to Australia Patch 5c Prior to Australia Patch 6 W46 Prior to Australia Patch 6m W46 Prior to Australia Patch 7 W46 Prior to Australia Patch 8 W46 Prior to Australia Patch 9 Prior to Brazil Patch 2m Prior to Brazil Patch 2 W46 Prior to Zurich Patch 12 W46 Prior to Zurich Patch 12a W46 Prior to Zurich Patch 12m W46 Prior to Zurich Patch 13 W46 Open-source reporting indicates that CVE-2026-138442 is being exploited in the wild. Update 1 On December 22, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-138442 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. [Security Advisory] December 2026 CVE Advisory Notification ServiceNow security advisories CISA KEV: CVE-2026-138442 Date modified: 2026-12-22
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: ServiceNow security advisory (AV26-1285) – Update 1
  - Published: 2026-12-22T19:30:48+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285

### Cluster 82e587a7b6 — score 13

- Title: Apple security advisory (AV26-1294) - Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-22T18:40:46+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1294
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-145459
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-145459
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Apple security advisory (AV26-1294) - Update 1 Serial Number: AV26-1294 Date: December 22, 2026 As of December 21, 2026, Apple is affected by vulnerabilities in the following products: IOS and iPadOS Prior to 27.3.1 iPadOS 2 Prior to 6.7.5 IOS and iPadOS Prior to 18.7.13 iPadOS Prior to 17.7.12 macOS Golden Gate Prior to 27.3.1 macOS Tahoe Prior to 26.7.5 macOS Sequoia Prior to 15.8.5 macOS Sonoma 1 Prior to 4.8.10 tvOS Prior to 27.3.1 watchOS Prior to 27.3.1 watchOS Prior to 26.6.2 visionOS Prior to 27.3.1 Safari Prior to 27.3.1 HomeView Software Prior to 27.3.1 HomePod Software Prior to 27.3.1 Apple indicates that CVE-2026-145459 is exploited in the wild. Update 1 On December 22, 2026, Cybersecurity and Infrastructure Security Agency (CISA) CVE-2026-145459 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Apple security releases CISA KEV: CVE-2026-145459 Date modified: 2026-12-22
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Apple security advisory (AV26-1294) - Update 1
  - Published: 2026-12-22T18:40:46+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1294

### Cluster 648d098220 — score 13

- Title: Samba security advisory (AV26-1295)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-22T16:30:17+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/samba-security-advisory-av26-1295
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-125632
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-125632
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Samba security advisory (AV26-1295) Serial Number: AV26-1295 Date: December 22, 2026 As of December 22, 2026, Samba is affected by a vulnerability in the following product: Samba Prior to 4.25.4 Prior to 4.24.11 Prior to 4.23.15 Prior to 4.22 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. CVE-2026-125632 - Red Hat Customer Portal Samba CVE-2026-125632.html Samba Security Releases Date modified: 2026-12-22
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Samba security advisory (AV26-1295)
  - Published: 2026-12-22T16:30:17+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/samba-security-advisory-av26-1295

### Cluster 8eb75913e1 — score 13

- Title: Trellix security advisory (AV26-1293)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-22T14:16:57+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/trellix-security-advisory-av26-1293
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Trellix security advisory (AV26-1293) Serial Number: AV26-1293 Date: December 22, 2026 As of December 14, 2026, Trellix is affected by vulnerabilities in the following products: Trellix HX Primary Prior to 10.0.5 Prior to 5.3.3 Trellix HX-DMZ Prior to 10.0.5 Trellix indicates that a vulnerability impacting Trellix HX is exploited in the wild. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security Update for Trellix HX Appliances Trellix Trust Center Date modified: 2026-12-22
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Trellix security advisory (AV26-1293)
  - Published: 2026-12-22T14:16:57+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/trellix-security-advisory-av26-1293

### Cluster 714ee08086 — score 13

- Title: Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-24T09:24:16+00:00
- Link: https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-107101

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_industries: financial_services
- affected_products: Linux kernel
- cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
- urgency_signals: critical_cvss, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day
- affected_industries: financial_services
- affected_products: Linux kernel
- cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
- urgency_signals: zero_day, preauth_unauth, critical_cvss
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Multiple security vulnerabilities impacting Trellix HX appliances have come under active exploitation, European cybersecurity agencies have warned. The three critical-severity security flaws are listed below - CVE-2026-107101 (CVSS score: 9.2) - An authentication bypass via host header injection vulnerability that could allow an attacker to gain access to protected information.
```

#### Full body

```
Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw  Ravie Lakshmanan  Dec 24, 2026 Zero-Day / Vulnerability Multiple security vulnerabilities impacting Trellix HX appliances have come under active exploitation, European cybersecurity agencies have warned. The three critical-severity security flaws are listed below - CVE-2026-107101 (CVSS score: 9.2) - An authentication bypass via host header injection vulnerability that could allow an attacker to gain access to protected information. CVE-2026-107105 (CVSS score: 9.2) - An authentication bypass vulnerability that could allow a remote attacker to send crafted data to the HX console to circumvent authorization controls and upload arbitrary files to the security content update directory with no restrictions. CVE-2026-13403 (CVSS core: 10.0) - A Server-Side Request Forgery (SSRF) vulnerability that could allow an unauthenticated attacker to execute arbitrary commands on the Trellix HX Console. "The vulnerabilities can be exploited without authentication," the Netherlands National Cyber Security Centre (NCSC-NL) said in an advisory. "It is known from reliable sources that these vulnerabilities were exploited." As of writing, all three vulnerabilities have been added to the European Union Known Exploited Vulnerabilities (KEV) catalog as of December 16, 2026 - CVE-2026-107101 - EUVD-2026-155652 CVE-2026-107105 - EUVD-2026-155651 CVE-2026-13403 - EUVD-2026-155649 Trellix, in its own advisory, said it has released updates to "remediate a zero-day vulnerability" for which it received reports of active exploitation from a "small number of HX customers." The vulnerability, it added, could allow an unauthenticated user to gain control of an internet-facing HX appliance. Zero-day exploitation was confirmed by Trellix on December 5, 2026. Besides urging customers to immediately apply the patches, the cybersecurity company is urging them to perform the following steps - Disconnect HX-DMZ appliances from the network and apply the latest patch, HX-DMZ HF1. Contact Trellix for indicators of compromise (IOCs) and check environments for signs of exploitation. Rotate PKI keys and redeploy agents if any evidence of compromise is detected. Limit direct internet access to the controller. Restrict WebUI and SSH access to trusted IP address ranges. Limit access to management port 3000. "Whether a system is actually vulnerable to access from the internet depends on the network architecture and the configured firewall rules," NCSC-NL said. "Shielding the management interface and the associated endpoints on a separate management network limits external accessibility and, consequently, exposure to exploitation." Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Cyber Attack , endpoint security , network security , Patch Management , Vulnerability , Zero-Day ⚡ Top Stories This Week Google Finds New Way to Trigger Critical Linux Kernel Flaw Without Multipath TCP Hackers Exploit Two Acronis Backup Plugin Flaws Threatening Linux Hosting Servers Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0 1Password Hack Began With a Fake Job Interview and Led to Customer Account Data Theft Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution Critical VMware Flaws Could Enable VM Escape and Arbitrary Code Execution on Hosts Critical Node.js 26 JSON.parse Flaw Could Allow Unauthenticated Remote Code Execution ThreatsDay: 18-Second Account Hijack, AI-Powered Bank Hacks, 100+ Critical Flaws and 17 More Stories PHP Patches 5 Critical Flaws, Including Decades-Old Command Execution Bugs in Its Apache Module Candiru-Linked
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Attackers Exploit 3 Critical Trellix HX Flaws, Including a CVSS 10.0 Command Execution Flaw
  - Published: 2026-12-24T09:24:16+00:00
  - Link: https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html
  - Summary: Multiple security vulnerabilities impacting Trellix HX appliances have come under active exploitation, European cybersecurity agencies have warned. The three critical-severity security flaws are listed below - CVE-2026-107101 (CVSS score: 9.2) - An authentication bypass via host header injection vulnerability that could allow an attacker to gain access to protected information.

### Cluster fd65644d22 — score 13

- Title: Citrix XenMobile Fixes Apache Axis CVE-2026-90436 Exposure
- Source: Brandefense (vendor_research_secondary)
- Published: 2026-12-29T00:49:07+00:00
- Link: https://brandefense.io/security-news/citrix-xenmobile-cve-2026-90436-fix/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-90436

#### Cluster taxonomy (union across members)
- affected_products: Atlassian Confluence, GitHub
- cve_ids: CVE-2026-90436
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Atlassian Confluence, GitHub
- cve_ids: CVE-2026-90436
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Citrix says XenMobile Server releases before 10.15 Rolling Patch 15 and 10.16 Rolling Patch 10 are affected. It reports exploitation on unmitigated instances and urges an update.
```

#### Full body

```
Security News Vulnerability Advisory Citrix XenMobile Fixes Apache Axis CVE-2026-90436 Exposure Citrix XenMobile CVE-2026-90436 affects older 10.15 and 10.16 rolling patches. Check your server version, apply Citrix's hotfix, and verify remediation. By Brandefense Research Team Reviewed by Brandefense Analyst Team Published 29 December 2026 Reading time 3 min read Citrix XenMobile CVE-2026-90436 affects self-managed XenMobile Server installations before 10.15 Rolling Patch 15 and 10.16 Rolling Patch 10. Citrix’s 28 December 2026 advisory urges affected customers to install the appropriate hotfix promptly. It also says exploitation has been observed on unmitigated instances. Administrators should identify their running branch and rolling patch, then schedule the corresponding update. A vulnerability intelligence platform can support the prioritization workflow. The Citrix advisory, rather than a generic Apache Axis version check, determines the XenMobile fix. Citrix XenMobile CVE-2026-90436: Which Versions Need the Hotfix? Citrix lists two affected XenMobile Server branches. Each branch has its own minimum fixed rolling patch, so compare the deployed version with the matching row. Citrix-managed Citrix Endpoint Management cloud services have already received the required remediation, according to the same advisory. XenMobile Server branch Affected releases Minimum fixed release 10.15 Before Rolling Patch 15 10.15 Rolling Patch 15 Hotfix or later 10.15 release 10.16 Before Rolling Patch 10 10.16 Rolling Patch 10 Hotfix or later 10.16 release Citrix says customers using its managed cloud service need no action to remediate this CVE . That statement does not apply to a customer-managed XenMobile Server. Inventory the hosting model before deciding whether an installation needs a patch. Why Does the Apache Axis Flaw Matter Here? Apache’s CVE record describes unsafe reflection during deserialization of an inbound SOAP fault in Axis 1.x. A remote unauthenticated actor can cause class loading and instantiation before a service’s authentication handlers run. Apache says a suitable class on the application classpath can make remote code execution possible. Apache rates the underlying flaw critical and says Axis 1.x through 1.4 is affected. Its record carries a CISA ADP CVSS 3.1 base score of 9.8 Critical, with no CVSS 4.0 score. That library scope is broader than Citrix’s product-specific XenMobile version table. Our Apache Axis CVE-2026-90436 profile covers the separate Confluence Data Center impact. What Should XenMobile Administrators Do Now? Citrix reports observed exploitation on unmitigated XenMobile Server instances. CISA added CVE-2026-90436 to its Known Exploited Vulnerabilities catalog on 18 November 2026. Together, these sources support prioritizing an exposed, affected installation for immediate remediation. XenMobile remediation checklist Identify the deployment Record whether it is customer-managed XenMobile Server or the Citrix-managed cloud service. Check the branch Compare the installed 10.15 or 10.16 rolling patch against Citrix’s affected-version table. Apply the relevant hotfix Install 10.15 Rolling Patch 15 Hotfix or 10.16 Rolling Patch 10 Hotfix, as appropriate. Verify completion Confirm the running branch and patch level after the change, and review access and security monitoring. Citrix also says NetScaler has updated integrated Web App Firewall signatures to help mitigate this CVE. Treat those signatures as a supporting control while installing the XenMobile fix. Record the patch result in the vulnerability management process and confirm it with the running version. Brandefense Blackhole counted 21 dark-chat posts mentioning CVE-2026-90436 from 30 September to 29 December 2026. Separately, a Brandefense GitHub search on 29 December 2026 counted seven public repositories naming the CVE. These are counts of mentions and named repositories, respectively; neither number measures XenMobile compromises. Frequently Asked
```

#### Corroborating sources (1)

- **Brandefense** (vendor_research_secondary)
  - Title: Citrix XenMobile Fixes Apache Axis CVE-2026-90436 Exposure
  - Published: 2026-12-29T00:49:07+00:00
  - Link: https://brandefense.io/security-news/citrix-xenmobile-cve-2026-90436-fix/
  - Summary: Citrix says XenMobile Server releases before 10.15 Rolling Patch 15 and 10.16 Rolling Patch 10 are affected. It reports exploitation on unmitigated instances and urges an update.

### Cluster 25f6cbe200 — score 13

- Title: Proxmox VE CVE-2026-157312: Console Flaw Lets Container Users Run Commands as Root on the Host
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-25T17:52:36+00:00
- Link: https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-157312

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-157312
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-157312
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
spiceterm 3.4.3 fixes a Proxmox VE console flaw that lets a user with access to one container run commands as root on the host. See what we reproduced, what the fix changes, and how to find, patch and hunt for it.
```

#### Full body

```
Back to Blog Threat Intel Proxmox VE CVE-2026-157312: Console Flaw Lets Container Users Run Commands as Root on the Host spiceterm 3.4.3 fixes a Proxmox VE console flaw that lets a user with access to one container run commands as root on the host. See what we reproduced, what the fix changes, and how to find, patch and hunt for it. Owais Shaikh View LinkedIn December 24, 2026 Share on X Share on X Share on LinkedIn Share on Facebook Follow our RSS feed Table of Contents Loading nav... On December 22, 2026, Proxmox released spiceterm 3.4.3 and vncterm 1.9.3 to fix five vulnerabilities in the programs behind the SPICE and noVNC consoles of Proxmox VE. This post covers CVE-2026-157312 , an integer overflow in spiceterm , the terminal emulator that the host starts for a SPICE console. spiceterm runs as root on the host. A user who can open the console of a single container can send it an oversized screen size, corrupt its memory, and run commands as root on the host. John Jean of Wargan found the flaw and reported it to Proxmox on December 17. The advisory describes running a command as root on two Proxmox VE 9.3 hosts, from an account limited to the console of one container. The researcher has not published the exploit. We compiled the spiceterm source from before and after the fix, reproduced the memory corruption, and confirmed that the fix stops it. We did not attempt code execution. At a glance CVE: CVE-2026-157312, one of five fixed by Proxmox advisory PSA-2026-00144-1 Severity: CVSS 3.1 9.9, Critical (CVSS 4.0: 9.4, Critical). Both scores come from VulnCheck, which assigned the CVE. Proxmox's advisory gives no score. Component: spiceterm , which serves the SPICE console of containers and of the node shell Impact: code execution as root on the Proxmox VE host, from an account that can open one container's console Affected: spiceterm before 3.4.3 Fixed: spiceterm 3.4.3, for Proxmox VE 9. Proxmox VE 8 reached end of support in August 2026, and we found no fixed package for it in the pve-no-subscription repository as of December 24, 2026. What the attacker needs: an account with VM.Console on a container, a shell in that container, and network access to the Proxmox VE API (port 8006) and the SPICE proxy (port 3128) Exploited in the wild: We found no reports as of December 25, 2026. CVE-2026-157312 is not in CISA's Known Exploited Vulnerabilities catalog. How the Bug Works Containers and the node shell have no graphical screen. When a user opens one of them over SPICE, the host starts spiceterm to draw the terminal, with one root process per console. The attack path. Steps 2 and 3 are the ones that corrupt memory in spiceterm . View full size . A SPICE client tells the server how large its window is with a VD_AGENT_MONITORS_CONFIG message. spiceterm passes the width and height from that message to spiceterm_resize() without checking them. That function rounds the values and hands them to two places: void spiceterm_resize(spiceTerm *vt, uint32_t width, uint32_t height) { width = (width / 8) * 8; height = (height / 16) * 16; ... spice_screen_resize(vt->screen, width, height); init_spiceterm(vt, width, height); The screen code limits the size to 2560 by 1440 pixels. The terminal code, init_spiceterm() , does not. It converts pixels to character cells, keeps 20 screens of scrollback, and allocates a buffer for all of it: vt->width = width / 8; vt->height = height / 16; vt->total_height = vt->height * 20; ... vt->cells = (TextCell *)calloc(sizeof(TextCell), vt->width * vt->total_height); vt->width and vt->total_height are 32-bit integers, so a large enough size makes their product wrap around. The advisory's example is 563714472 by 1024 pixels: The terminal becomes 70,464,309 columns wide and 1,280 lines long. That is 90,194,315,520 cells, a number that needs 37 bits. Cut to 32 bits, it becomes 2,304. calloc() allocates 2,304 cells, but the terminal still believes it has 70 million columns. Every later bounds check compares against
```

#### Corroborating sources (1)

- **StepSecurity** (software_supply_chain)
  - Title: Proxmox VE CVE-2026-157312: Console Flaw Lets Container Users Run Commands as Root on the Host
  - Published: 2026-12-25T17:52:36+00:00
  - Link: https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root
  - Summary: spiceterm 3.4.3 fixes a Proxmox VE console flaw that lets a user with access to one container run commands as root on the host. See what we reproduced, what the fix changes, and how to find, patch and hunt for it.

### Cluster e90ffbb007 — score 13

- Title: Red Cell Alert: Halo2Shell
- Source: WatchGuard - Secplicity (vendor_research_secondary)
- Published: 2026-12-28T18:03:10+00:00
- Link: https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-halo2shell
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- affected_products: GitHub, Microsoft 365, Microsoft Windows
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, poc_available, zero_day
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_products: Microsoft 365, GitHub, Microsoft Windows
- urgency_signals: actively_exploited, zero_day, no_patch_yet, poc_available, critical_cvss
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Summary

```
Summary Severity: Critical (researcher-rated CVSS 9.8; no CVE assigned). Public proof-of-concept code is released. Halo reported at 15:58 UTC on December 28 that exploitation has now been observed in some unpatched self-hosted instances. Action: If you self-host HaloPSA, treat the server as exposed. Take it off the internet, preserve evidence, install Halo’s fixed build (stable 2.250.115 or beta 2.264.9, per Huntress), then hunt for compromise. If Halo hosts your instance, Halo says it is patched and back online. On December 27, a researcher who goes by MSPNightmare (Sean Bales) published a
```

#### Full body

```
The Red Cell Blog Cybersecurity Headlines & Trends Explained Go to Summary Severity: Critical (researcher-rated CVSS 9.8; no CVE assigned). Public proof-of-concept code is released. Halo reported at 15:58 UTC on December 28 that exploitation has now been observed in some unpatched self-hosted instances. Action: If you self-host HaloPSA, treat the server as exposed. Take it off the internet, preserve evidence, install Halo’s fixed build (stable 2.250.115 or beta 2.264.9, per Huntress), then hunt for compromise. If Halo hosts your instance, Halo says it is patched and back online. On December 27, a researcher who goes by MSPNightmare (Sean Bales) published a working, no-login exploit chain for HaloPSA, which he named Halo2Shell. It starts with one anonymous web request to the ticket API and ends with remote code execution as SYSTEM on the Windows server. Halo’s own incident log calls it a zero-day. Within about two hours, Halo took every hosted instance worldwide offline as a precaution. It restored them, patched, at 06:25 UTC on December 28. This matters well beyond Halo’s customers. A PSA holds client documentation, integration credentials, and API keys for RMM, Microsoft 365, and more. One compromised PSA can hand an attacker a path into every client an MSP manages. Take three steps today: Self-hosted: take the server offline now, as Halo strongly recommends. If you truly can’t, block POST requests to /api/tickets and /api/kbarticle/vote at a WAF. Don’t treat the WAF as a fix. Before you patch or reboot: snapshot the server and copy the IIS logs. The exploit deletes its own staged files. Then: install Halo’s fixed build, check for the indicators below, and rotate every credential stored in HaloPSA if you find anything. This is a developing issue. As we learn more about exploitation in the wild, additional Halo information or version details, or IoC/IoAs, we may update this post with those additional details. Timeline All times are UTC. Halo entries come from its status-page incident log as of 15:58 UTC on December 28. The incident is titled “Zero day vulnerability found in the /api/tickets endpoint.” When (UTC) Source What was new Dec 27, ~20:35 Sean Bales, GitHub (MSPNightmare) and X post Full disclosure and working PoC published. The X post summarizes the chain: anonymous POST to the ticket API, SQL as the app-pool DB login, temporary admin API key, HTML-to-image tool abuse, SYSTEM. Rated 9.8 against HaloPSA 2.250.112. Dec 27, ~21:00 r/msp PSA post First MSP warning, written at 4 PM ET before any Halo statement. Self-hosters told to go VPN-only, snapshot the server and copy IIS logs, and audit API applications. Untested by the poster. Dec 27, 21:39 Halo status page Incident opened (investigating). Firewall rules applied across the hosted platform; ticket access briefly unavailable 21:04 to 21:10; Slack ticket creation unavailable. Two on-prem WAF rules published: block POST to /api/tickets and POST to /api/kbarticle/vote. No WAF: take the instance down until a fixed version is public. Dec 27, later r/msp, Halo rep u/halotim (edit to the PSA post; also cited by Huntress ) Hosted clients protected by WAF rules. On-prem customers should take instances down until further notice. Dec 27, 22:06 Halo status page Permanent fix built, tested and rolling out on the hosted platform. Firewall rules stay in place until it finishes. Dec 27, 22:19 Halo status page Second endpoint with the same vulnerability found. Another build started. Endpoint and WAF rules updated. Dec 27, 22:37 Halo status page All instances taken offline as a precaution (UK, EU, Canada, US, APAC, South Africa). WAF logs reviewed repeatedly; no evidence of breach. Dec 27, 22:56 Sean Bales (as referenced by Halo) Further findings published about potential additional vulnerabilities. Dec 27, 23:38 Halo status page New findings not yet validated. Instances stay offline. Dec 28, 00:03 Halo status page Original vulnerability patched and fix validated. Instances stay offlin
```

#### Corroborating sources (1)

- **WatchGuard - Secplicity** (vendor_research_secondary)
  - Title: Red Cell Alert: Halo2Shell
  - Published: 2026-12-28T18:03:10+00:00
  - Link: https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-halo2shell
  - Summary: Summary Severity: Critical (researcher-rated CVSS 9.8; no CVE assigned). Public proof-of-concept code is released. Halo reported at 15:58 UTC on December 28 that exploitation has now been observed in some unpatched self-hosted instances. Action: If you self-host HaloPSA, treat the server as exposed. Take it off the internet, preserve evidence, install Halo’s fixed build (stable 2.250.115 or beta 2.264.9, per Huntress), then hunt for compromise. If Halo hosts your instance, Halo says it is patched and back online. On December 27, a researcher who goes by MSPNightmare (Sean Bales) published a

### Cluster dbc68855af — score 13

- Title: Abuse With RMMs: The Needle in a Haystack
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-28T15:00:14+00:00
- Link: https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: ScreenConnect

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage
- affected_industries: government
- affected_products: Palo Alto Networks, ScreenConnect
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_5_chatter

#### Primary article taxonomy
- threat_categories: apt_espionage
- affected_industries: government
- affected_products: ScreenConnect, Palo Alto Networks
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Discover how attackers exploit legitimate RMM tools like ScreenConnect and AnyDesk to deploy malware, and how defenders can hunt malicious RMM abuse. The post Abuse With RMMs: The Needle in a Haystack appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Threat Research Malware Malware Abuse With RMMs: The Needle in a Haystack 21 min read Related Products Advanced DNS Security Advanced IP Defense Advanced URL Filtering Advanced WildFire Cloud-Delivered Security Services Cortex Cortex Agentic Endpoint Security Cortex XDR Cortex XSIAM Idira Prisma Browser Prisma SASE Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Rem Dudas Sun Obziler Published: December 28, 2026 Categories: Malware Threat Research Tags: Cryptominers Cyber espionage DLL Sideloading Lure PowerShell Share Executive Summary Across campaigns ranging from financially motivated cybercrime to espionage, we have observed attackers deploying remote monitoring and management (RMM) clients to obtain the same control as a remote access Trojan (RAT). An RMM tool is legitimate for authorized use. It is signed by a reputable vendor, its traffic is typically allowed by organizations, and it behaves the same way whether operated by an IT team or an attacker. This makes abuse with RMMs difficult to detect in practice, but a consistent analytical method we have developed allows defenders to tell the two apart. To demonstrate our analytical framework in practice, we examined two intrusion sets from our 2026 telemetry that exemplify how different attackers exploit RMM tools. First, we investigated an active, financially motivated campaign, tracked as CL-CRI-1313. The attackers behind this cluster of activity distribute trojanized downloads of popular software that silently install a rogue RMM client. The attackers used a rogue RMM client to deploy Digger, a previously unknown RAT that manages cryptominers and steals credentials. In a second intrusion, we identified an activity cluster tracked as CL-UNK-1332 where attackers compromised a government web server in Southeast Asia and installed an RMM client as a fallback channel into the network. Distinguishing legitimate use from misuse depends entirely on operational circumstances. Individual RMM artifacts are rarely malicious in isolation, so we evaluated both intrusions against a four-layer hunting model, focusing on context, delivery, hiding and impact. We provide practical hunting guidance for each layer, describing the artifacts that indicate misuse rather than routine administration. In both of these cases, we found no evidence of a new vulnerability or weakness in the various legitimate RMM products detailed in this article. Palo Alto Networks customers are better protected from the threats discussed above through the following products and services: Advanced WildFire Advanced URL Filtering , Advanced DNS Security and Advanced IP Defense Prisma Browser Cortex Agentic Endpoint Security Cortex XDR and XSIAM Idira Endpoint Privilege Manager (EPM) Idira Privileged Access Management (PAM) Idira Secrets Manager Unit 42 Threat Intel Services are designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics Remote Access Tools (RATs) , Cybercrime, RMM Abuse Abuse with RMMs — A Guide for the Uninitiated RMM tools, such as AnyDesk and ScreenConnect, allow administrators to monitor and operate computers remotely. Most of these products share a common design. A lightweight client runs on the managed endpoint, usually as a service so that it starts with each system restart. The client connects to a remote server, and the administrator reaches the endpoint through that relay. This architecture is intentional for legitimate administrative workflows. It allows any help desk technician to reach a laptop on a home network. However, for an attacker, the same design solves several operational challenges at once. Attackers need a method to run commands and move files, a way to return after a reboot or a
```

#### Corroborating sources (2)

- **Unit 42** (threat_research_primary)
  - Title: Abuse With RMMs: The Needle in a Haystack
  - Published: 2026-12-28T15:00:14+00:00
  - Link: https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/
  - Summary: Discover how attackers exploit legitimate RMM tools like ScreenConnect and AnyDesk to deploy malware, and how defenders can hunt malicious RMM abuse. The post Abuse With RMMs: The Needle in a Haystack appeared first on Unit 42 .
- **Brandefense** (vendor_research_secondary)
  - Title: RMM Abuse Campaigns: Digger and a Government Network Intrusion
  - Published: 2026-12-28T16:43:07+00:00
  - Link: https://brandefense.io/security-news/rmm-abuse-campaigns-digger-anydesk/
  - Summary: Unit 42 describes separate ScreenConnect and AnyDesk intrusions. Follow the attack chains and a four-layer RMM abuse triage workflow.

### Cluster 8d4d480155 — score 12

- Title: n0n Ransomware
- Source: Intel 471 (ransomware_ecrime_financial_crime)
- Published: 2026-12-23T17:15:42+00:00
- Link: https://www.intel471.com/blog/emerging-threat-n0n-ransomware
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, ransomware_extortion, supply_chain
- affected_industries: financial_services, healthcare, manufacturing_industrial, telecommunications
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: ransomware_extortion, supply_chain, apt_espionage
- affected_industries: healthcare, financial_services, manufacturing_industrial, telecommunications
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
n0n Ransomware is a financially motivated ransomware and data extortion operation that first emerged in September 2026. It primarily relies on compromised credentials, cloud infrastructure abuse, and third-party supply chain compromises to facilitate data theft and extortion.
```

#### Full body

```
n0n Ransomware Dec 23, 2026 Threat Overview - n0n Ransomware n0n Ransomware is a financially motivated ransomware and data extortion operation that first emerged in September 2026, targeting organizations across North America, South America, Europe, and Asia, including the United States, Canada, South Korea, Germany, Brazil, and the United Kingdom. The group's reported targeting spans financial services, maritime shipping, logistics, telecommunications, healthcare, manufacturing, technology, and retail. Unlike traditional ransomware operations, n0n primarily relies on compromised credentials, cloud infrastructure abuse, and third-party supply chain compromises to facilitate data theft and extortion. Furthermore, the group frequently prioritizes data theft and destruction over conventional file encryption, and the compromise of analytics provider Qubole exposed customer information associated with JPMorgan Chase, Visa, and Mastercard. Download the Emerging Threat Report Related Articles Emerging Threats // Dec 17, 2026 ARTEX Update Six new Azure-focused hunts, developed through the analysis of observed ARTEX activity, have been added, and three hunts have been newly tagged to ARTEX. Emerging Threats // Dec 17, 2026 NemesIIS NemesIIS is a critical unauthenticated remote code execution vulnerability affecting Microsoft ASP.NET on .NET Framework running under Internet Information Services (IIS), publicly disclosed on December 8, 2026, with a CVSS score of 9.8. The vulnerability stems from improper handling of attacker-controlled input within the ASP.NET dynamic compilation pipeline, allowing malicious actors to execute arbitrary code through a specially crafted HTTP request without authentication or user interaction. Emerging Threats // Nov 16, 2026 ARTEX ARTEX is an open-source, AI-driven offensive framework originally observed in July 2026 that has been increasingly weaponized by financially motivated and espionage-oriented threat actors.
```

#### Corroborating sources (1)

- **Intel 471** (ransomware_ecrime_financial_crime)
  - Title: n0n Ransomware
  - Published: 2026-12-23T17:15:42+00:00
  - Link: https://www.intel471.com/blog/emerging-threat-n0n-ransomware
  - Summary: n0n Ransomware is a financially motivated ransomware and data extortion operation that first emerged in September 2026. It primarily relies on compromised credentials, cloud infrastructure abuse, and third-party supply chain compromises to facilitate data theft and extortion.

### Cluster 533b59a821 — score 12

- Title: Backdoor in Debian Linux
- Source: Schneier on Security (practitioner_analysis)
- Published: 2026-12-28T12:03:41+00:00
- Link: https://www.schneier.com/blog/archives/2026/12/backdoor-in-debian-linux.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor
- content_type: threat_research
- confidence_tier: tier_3_analysis

#### Primary article taxonomy
- threat_categories: web_shell_backdoor
- content_type: threat_research
- confidence_tier: tier_3_analysis

#### Summary

```
Google just discovered a backdoor in Debian Linux: During an audit of Debian packages, we discovered a backdoor in anacron affecting versions 2.3-46 through 2.3-53. This backdoor allows an attacker to run a 4KB payload matching a specific sha256 hash as root. The specific payload is unknown, but presumably is a stager that runs additional code. This backdoor was added in https://salsa.debian.org/debian/anacron/-/commit/2ae4c0027845700e4ac8a9031c1804a0b318c8eb to fix https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1120956 , a bug reported by the author of the commit. The bug fix adds support for checking the hashes of anacron files, but hides a backdoor in the new code...
```

#### Full body

```
Clive Robinson • December 28, 2026 7:13 PM @ Bruce, ALL, With regards, “One of my hopes for automatic AI vulnerability finding is that it will become a lot harder to slip backdoors into software.” That’s the wrong “New Year Wish” to solve the actual real problem of, “Vulnerable systems reachable by attackers.” As I’ve indicated before a question to ask is, “Why does this computer have external connectivity?” And mostly the answer is actually, “No real reason!” Now consider the issue that Consumer and Commercial OS’s now have many more lines of code than any one human can read let alone fully understand. The economic cost of using Current AI LLM and ML Systems is to be honest “excessive for the benefit. Further there is the issue of, “Known Instances and Known Classes” Of vulnerabilities, if they were not in the ML training data, then they won’t be in the LLM weights then the probability that a “New Instance” of vulnerability is found is quite low and if in a “New Class” even lower still. I could go through why yet again but it will still be as dull a read.
```

#### Corroborating sources (1)

- **Schneier on Security** (practitioner_analysis)
  - Title: Backdoor in Debian Linux
  - Published: 2026-12-28T12:03:41+00:00
  - Link: https://www.schneier.com/blog/archives/2026/12/backdoor-in-debian-linux.html
  - Summary: Google just discovered a backdoor in Debian Linux: During an audit of Debian packages, we discovered a backdoor in anacron affecting versions 2.3-46 through 2.3-53. This backdoor allows an attacker to run a 4KB payload matching a specific sha256 hash as root. The specific payload is unknown, but presumably is a stager that runs additional code. This backdoor was added in https://salsa.debian.org/debian/anacron/-/commit/2ae4c0027845700e4ac8a9031c1804a0b318c8eb to fix https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1120956 , a bug reported by the author of the commit. The bug fix adds support for checking the hashes of anacron files, but hides a backdoor in the new code...

### Cluster 050ed25cc0 — score 11

- Title: 28th December– Threat Intelligence Report
- Source: Check Point Research (threat_research_primary)
- Published: 2026-12-28T14:50:18+00:00
- Link: https://research.checkpoint.com/2026/28th-december-threat-intelligence-report-2/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: aviation_defense, financial_services, government, healthcare
- affected_products: Ivanti
- cve_ids: CVE-2026-121278, CVE-2026-125351, CVE-2026-145459, CVE-2026-149407
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_industries: healthcare, financial_services, government, aviation_defense
- affected_products: Ivanti
- cve_ids: CVE-2026-125351, CVE-2026-145459, CVE-2026-121278, CVE-2026-149407
- urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
For the latest discoveries in cyber research for the week of 28th December, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES Cryptocurrency exchange Coinbase confirmed that attackers exploited a platform bug to steal corporate funds. The theft was estimated at $85.6 million across 40 wallets. Coinbase did not confirm that figure but said […] The post 28th December– Threat Intelligence Report appeared first on Check Point Research .
```

#### Full body

```
FILTER BY YEAR 2026 2025 2024 2023 2022 2021 2020 2019 2018 2017 2016 28th December– Threat Intelligence Report December 28, 2026 https://research.checkpoint.com/2026/28th-december-threat-intelligence-report-2/ For the latest discoveries in cyber research for the week of 28th December, please download our Threat Intelligence Bulletin . TOP ATTACKS AND BREACHES Cryptocurrency exchange Coinbase confirmed that attackers exploited a platform bug to steal corporate funds. The theft was estimated at $85.6 million across 40 wallets. Coinbase did not confirm that figure but said it had patched the flaw and that customer accounts and funds were unaffected. Japan’s Digital Agency disclosed a breach affecting two application systems connected to Mynaportal, Japan’s online government services portal. The incident potentially exposed personal information belonging to approximately 300,000 individuals, including national identification numbers for 9,000 people and bank account numbers for 11,000 others. American healthcare provider Orlando Health disclosed a cyberattack involving the AI-powered hacking tool ARTEX, prompting the organization to take several IT systems offline. The incident disrupted electronic systems and telephone services across its hospital network, forcing medical personnel to adopt alternative procedures while recovery efforts continued. Ivanti suspended all cloud environments for its IT Service Management platform after attackers used the ARTEX AI tool to abuse legitimate platform functions. Hundreds of customers reported attempted exploitation. Ivanti advised commercial customers to treat credentials they had shared with the company as compromised. AI THREATS Researchers identified AI agents targeting more than 130 defense, aerospace and research organizations in the US and Europe. Records on exposed servers showed agents selecting targets and testing vulnerabilities under human supervision. The researchers also reported that attackers gained administrative access to 138 Artifactory servers. Researchers analyzed conversations and files from publicly accessible attacker-controlled servers. In one case, they estimated that a CyberStrikeAI operation targeting 25 hostnames belonging to financial institutions incurred about $30 in AI model costs over five days. In a separate ARTEX case, a recovered task summary indicated that attackers exported approximately 19.25 million database records in nine minutes from what researchers believe was a single financial institution. PaperCut warned that attackers are using AI to develop and execute multistage attacks against publicly accessible PaperCut NG and MF print servers. The company urged customers to disconnect exposed servers and check for signs of compromise ahead of security updates scheduled for December 29. VULNERABILITIES AND PATCHES IBM disclosed CVE-2026-125351 (CVSS 9.8), a critical vulnerability affecting its Security Verify Access and Verify Identity Access enterprise authentication platforms. The flaw allows unauthenticated remote attackers to execute arbitrary system commands. IBM released versions 10.0.9.5 and 11.0.4 to address the vulnerability. Apple patched CVE-2026-145459 (CVSS 7.0), a MobileBackup vulnerability affecting iPhones and iPads that could allow arbitrary code execution through malicious SQLite databases. The flaw may have been exploited in sophisticated attacks against specific individuals. Apple released iOS 27.3.1 and iPadOS 27.3.1 to address the vulnerability. Adobe released security updates addressing CVE-2026-121278 (CVSS 9.9), a critical path traversal vulnerability affecting Adobe Experience Manager 6.5 and 6.5 LTS. The flaw could allow authenticated attackers with limited privileges to execute arbitrary code. Adobe reported no evidence of exploitation in the wild. The Apache Software Foundation disclosed CVE-2026-149407, a remote code execution vulnerability in its Syncope identity management platform. Attackers exploited the flaw through a
```

#### Corroborating sources (1)

- **Check Point Research** (threat_research_primary)
  - Title: 28th December– Threat Intelligence Report
  - Published: 2026-12-28T14:50:18+00:00
  - Link: https://research.checkpoint.com/2026/28th-december-threat-intelligence-report-2/
  - Summary: For the latest discoveries in cyber research for the week of 28th December, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES Cryptocurrency exchange Coinbase confirmed that attackers exploited a platform bug to steal corporate funds. The theft was estimated at $85.6 million across 40 wallets. Coinbase did not confirm that figure but said […] The post 28th December– Threat Intelligence Report appeared first on Check Point Research .

### Cluster 06a43ac2d5 — score 11

- Title: What happens after infection? A look at common C2 communication methods
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-12-28T11:00:16+00:00
- Link: https://securelist.com/tr/how-malware-communicates-with-c2-servers/122579/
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
Kaspersky experts looked at how malware talks to C2 servers, from common methods to rare ones: proxies, beaconing, LOLC2, and dead drop resolvers. We explain how these methods are used in real attacks and how to detect them with KATA.
```

#### Full body

```
Content menu Close Subscribe Threat Response Threat Response Table of Contents Introduction Reverse connection Framework examples Attack examples Bind connection Framework examples Attack examples Beaconing Framework examples Attack examples Living-off-the-land C2 Framework examples Attack examples Dead drop resolver Framework examples Attack examples Peer-to-peer connection Framework examples Attack examples Traffic proxying Domain fronting SOCKS Attack examples Conclusion Introduction A command-and-control (C2) server is a key part of almost every attack. It lets attackers communicate with the malware, advance the attack, and control the infected host. Attackers use a range of techniques to make C2 traffic harder to detect. In this article, we look at how C2 servers and infected endpoints communicate, from the most common methods to rare and unusual ones. We also give examples of tools that implement each method and show how those methods are used in real-world attacks. Reverse connection A reverse connection is one of the most common ways malware communicates with a C2 server during initial infection. In this setup, the client initiates the connection to the C2 server and keeps it open during long sessions. Attackers use this method because it’s easy to implement. It also helps attackers bypass network restrictions. Because the reverse connection is outbound, it can slip past some security controls, such as firewalls that allow outbound traffic on common ports. Reverse connection flow As the diagram shows, the infected client initiates communication with the C2 server. The connection can start as soon as the malware runs or after a delay. Framework examples Let’s look at the network traffic a reverse connection generates. For this example, we’ll use a staged reverse TCP payload from the Metasploit C2 framework. Sample network traffic from a reverse connection A telltale sign of a reverse connection is that the traffic specifies which shell will be used for communication. You can use this information to write detection rules that spot this kind of activity on the network. Here’s what that looks like in the Kaspersky Anti Targeted Attack (KATA) interface: Reverse connection detection in KATA Attack examples As noted earlier, attackers commonly use this method to communicate with C2 servers. The Hacking Cat group’s attacks are one example (article in Russian). In its campaigns, the group used a classic reverse shell written in Go. The attackers used the shell to connect to the C2 server over WebSocket. The group later developed this basic reverse shell into a more advanced tool called Gorilla RAT, which kept the same C2 address. The Gorilla RAT agent multiplexes TCP tunnels over a single WebSocket session, forwarding the operator’s connections to services on the victim’s internal network, such as RDP. The same channel transfers files as Base64-encoded payloads in JSON messages and carries commands for controlling the infected system through VNC. In effect, this behaves like a bind connection (covered next): the outbound channel is just the transport the operator uses to reach services running and maintained on the target host. Bind connection A bind connection, where the malware binds to a socket, is a less common way to communicate with a C2 server because of certain limitations. Here, the malware sets up everything needed to communicate with the server: it opens ports, creates sockets, and keeps them active. The attacker then initiates a connection to the victim’s system. Attackers rarely use this method because it often requires configuration changes on the victim’s system, which makes the activity easier for security tools to detect. NAT is another limitation because it can block inbound connections from outside the network. Bind connection flow As the diagram shows, once the malware starts, it runs the server side of the connection on the target host. The attacker then connects, establishing a session. Framework examples
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: What happens after infection? A look at common C2 communication methods
  - Published: 2026-12-28T11:00:16+00:00
  - Link: https://securelist.com/tr/how-malware-communicates-with-c2-servers/122579/
  - Summary: Kaspersky experts looked at how malware talks to C2 servers, from common methods to rare ones: proxies, beaconing, LOLC2, and dead drop resolvers. We explain how these methods are used in real attacks and how to detect them with KATA.

### Cluster 27a269f369 — score 11

- Title: 2026: The year cybercriminals hired an AI workforce
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-28T11:46:11+00:00
- Link: https://www.malwarebytes.com/blog/ai/2026/12/2026-the-year-cybercriminals-hired-an-ai-workforce
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, credential_theft, phishing_social_eng, supply_chain
- affected_industries: financial_services
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: supply_chain, phishing_social_eng, credential_theft, apt_espionage
- affected_industries: financial_services
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
AI agents can now carry out complex cyberattacks with little human help. Here's how the new speed and scale of attacks will impact you.
```

#### Full body

```
AI , Data breaches , Scams 2026: The year cybercriminals hired an AI workforce by Pieter Arntz | December 28, 2026 In this article Cybercriminals are using AI to carry out complex cyberattacks with little human intervention AI can find and exploit overlooked security weaknesses at unprecedented speed and scale Stolen customer data could fuel more convincing scams, fraud, and attempts to break into your online accounts For years, security experts have warned that AI would change cybercrime. In 2026, those changes came faster and had a bigger effect than many of us expected. Attackers are now using AI to carry out cyberattacks themselves, rather than simply to write more convincing phishing emails. On December 16, CERT-EU, the cybersecurity service for EU institutions, said that since October it has been responding to a growing number of incidents in which attackers used AI to drive the attack. It called this a fundamental shift. AI is carrying out much of the hacking operation, with human operators likely overseeing the process. Consumers may never see one of these attacks taking place. But the data stolen in these attacks could fuel the next scam email you receive, the next fraudulent phone call, or the next attempt to break into your bank account. Here’s what changed and what it means for you. The techniques aren’t new, but the speed is The attacks aren’t magic. CERT-EU says the techniques aren’t new, but the speed and scale are. The way in is usually mundane: a default password, a forgotten internet-facing application, an unused account that still works, or an access token left where it shouldn’t be. What this means is that no weakness is too small, obscure, or tedious for it to be found and tried. These tools can chain several low-severity problems into one serious breach. The tools are called agentic offensive frameworks. Given a target and an objective, they can plan the attack, assess their progress, and adapt when one route fails. Names include ARTEX, CyberStrikeAI, Cairn, PentAGI, and HexStrike. The original ARTEX code repository was taken down in October, but copies and modified versions remain freely available. That makes the use of such powerful tools no longer limited to state-sponsored attackers. Capabilities that once required a highly skilled team are now accessible to a much wider range of attackers, including cybercriminals motivated purely by financial gain. When an AI agent breaks into a company, it doesn’t stop at one server. CERT-EU describes the tools stealing passwords, keys, and tokens, reusing them across systems, and planting backdoors to regain access later. The supply chain is a particular worry. Suppliers, contractors, and IT service providers with access to a company’s systems can also provide a way in for attackers. CERT-EU expects AI-driven supply chain attacks to increase. How this affects consumers For you, the fallout may be familiar, but the speed and scale of these attacks are cause for concern: Stolen customer data , such as names, email addresses, phone numbers, and order histories, from retailers, airlines, or other service providers. Targeted scams built using that stolen data. A message that quotes your real order number, your real account manager, or your recent purchase is much more convincing. Credential stuffing , where attackers try stolen usernames and passwords on your other accounts. Supply chain attacks can also make it harder to know whether your personal information has been compromised. A single attack can span multiple devices, accounts, cloud services, and code repositories, making it difficult for a company to establish the full extent of the breach. It may take time for a company to determine what was taken, so you may not hear immediately. And you may receive a breach notification from a company you’ve never heard of, let alone knew they had your personal information. CERT-EU expects AI-driven attacks to keep increasing in the coming weeks and says reduced staffing and
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: 2026: The year cybercriminals hired an AI workforce
  - Published: 2026-12-28T11:46:11+00:00
  - Link: https://www.malwarebytes.com/blog/ai/2026/12/2026-the-year-cybercriminals-hired-an-ai-workforce
  - Summary: AI agents can now carry out complex cyberattacks with little human help. Here's how the new speed and scale of attacks will impact you.

### Cluster 96ecfebf2a — score 11

- Title: A week in security (December 21 – December 27)
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-28T08:01:00+00:00
- Link: https://www.malwarebytes.com/blog/news/2026/12/a-week-in-security-december-21-december-27-2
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
Last week on Malwarebytes Labs: Stay safe!
```

#### Full body

```
News A week in security (December 21 – December 27) by Malwarebytes Labs | December 28, 2026 Last week on Malwarebytes Labs: How to set up your new phone safely this Christmas Malwarebytes earns top certification in all 6 MRG Effitas tests of 2026 Apple fixes exploited iPhone flaw in latest security update Coinbase customers’ stolen ID details could fuel identity fraud Yazio breach exposes deeply personal data of millions of users How we learned to ship Android updates every two weeks Fake Muse apps stole Facebook accounts, even with 2FA switched on Quest Diagnostics breach: 2.45 million patients notified Stay safe! Scammers know more about you than you think. Malwarebytes Mobile Security protects you from phishing, scam texts, malicious sites, and more. With real-time AI-powered Scam Guard built right in. Try it now SHARE THIS ARTICLE About the author Malwarebytes Labs LATEST ARTICLES AI 2026: The year cybercriminals hired an AI workforce December 28, 2026 AI agents can now carry out complex cyberattacks with little human help. Here's how the new speed and scale of attacks will impact you. News A week in security (December 21 – December 27) December 28, 2026 Last week on Malwarebytes Labs: Stay safe! Bugs Apple fixes exploited iPhone flaw in latest security update December 23, 2026 Update now: Apple has released security fixes for iPhone, iPad, Mac, and other devices, including a flaw used in targeted attacks. Related articles Coinbase customers’ stolen ID details could fuel identity fraud December 22, 2026 Yazio breach exposes deeply personal data of millions of users December 22, 2026 Fake Muse apps stole Facebook accounts, even with 2FA switched on December 21, 2026 Thank you for signing up! Keep an eye on your email inbox for the latest newsletter Sign up for our newsletter to get the latest cybersecurity news to your inbox Sign Up By submitting this form, you consent to Malwarebytes contacting you regarding products and services and using your personal data as described in our Terms of Service and Privacy Policy . Contributors Threat Center Podcast Glossary Scams
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: A week in security (December 21 – December 27)
  - Published: 2026-12-28T08:01:00+00:00
  - Link: https://www.malwarebytes.com/blog/news/2026/12/a-week-in-security-december-21-december-27-2
  - Summary: Last week on Malwarebytes Labs: Stay safe!

### Cluster 7228687d47 — score 11

- Title: An Unauthenticated ZTP Server, a Hash Hashcat Couldn't Crack, and an LLM
- Source: TrustedSec (detection_response_operations)
- Published: 2026-12-22T05:00:00+00:00
- Link: https://trustedsec.com/blog/an-unauthenticated-ztp-server-a-hash-hashcat-couldnt-crack-and-an-llm
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
<p>One unfamiliar hash. After about an hour, a new Hashcat mode. In this blog, we detail how an LLM helped him turn a Cisco $14$ hash into a GPU-accelerated Hashcat module, now part of the official project.</p>
```

#### Full body

```
Blog An Unauthenticated ZTP Server, a Hash Hashcat Couldn't Crack, and an LLM December 22, 2026 An Unauthenticated ZTP Server, a Hash Hashcat Couldn't Crack, and an LLM Written by Larry Spohn Password Audits Artificial Intelligence (AI) Penetration Testing Research Table of contents A Hash That Wasn't $9$ Why I Didn't Just Write a Script Bringing in Claude From Engagement to Upstream What This Changes About Pentesting During a recent internal engagement, I found a Cisco Zero-Touch Provisioning (ZTP) web service that answered to anyone who asked. No authentication. I had found it through my normal methodology of active reconnaissance scans via SpooNMAP , then piping those results to gowitness . ZTP exists so a new switch can pull its configuration on first boot without anyone touching it. That is convenient, and it means the server holds configuration files for real devices. After downloading config.cfg , I found something we all hope for in a config file: a secret. enable secret 9 $14$AbCd$ScryptSalt1234$6ANdbAfckKgvBODdwJlBHwrj.yQxwFJNWU1VFhlQ1LY That $14$ prefix is not one I had seen before. Hashcat's example page showed no matches. A Hash That Wasn't $9$ Further searching turned up what the format is. Cisco's IOS XE 16.12 documentation calls it a "convoluted" Type 9 secret. When a device running an older release is upgraded, its legacy Type 5 (MD5-crypt) secrets are converted to Type 9 the next time the config is written. The conversion has a problem: the plaintext password is not available at that point. Only the Type 5 hash is. So, Cisco does the only thing it can. It runs scrypt over the existing Type 5 hash string. Cisco's own documented example: Type 5: $1$dNmW$7jWhqdtZ2qBVz2R4CSZZC0 Type 9: $14$dNmW$QykGZEEGmiEGrE$C9D/fD0czicOtgaZAa1CTa2sgygi0Leyw3/cLqPY426 The password is never scrypted directly; the MD5-crypt output is. Recovering it means running MD5-crypt, then scrypt, for every candidate. Why I Didn't Just Write a Script The scope was only a few days, and a Python script running md5_crypt and then scrypt on every candidate would crawl compared to a GPU. A one-off script would have recovered a handful of weak passwords. A Hashcat module would give me GPU speed, rules, masks and the rest of the tooling I already use on every engagement, and it would help the next person who finds one of these. (Shameless plug for hate_crack ) Bringing in Claude Mid-engagement, I gave Claude the task of reversing this mysterious "convoluted" Type 9 format and help build a Hashcat module for it. This is what came back: The wire format. $14$<type5 salt, 4>$<type9 salt, 14>$<digest, 43> , with field lengths and alphabets checked against the sample and Cisco's example. The algorithm. scrypt(md5_crypt(password, type5_salt), type9_salt, N=16384, r=1, p=1) , cross-checked against Cisco's documentation and a public proof-of-concept password recovery tool. A design that reused Hashcat's own parts. Stage One is mode 500's MD5-crypt, Stage Two is mode 9300's scrypt, and the glue between them follows the two-stage kernel pattern mode 14800 already uses. The only new code is what turns Stage One's digest into the 30-byte string scrypt takes as its password. A test vector made from scratch. Cisco does not publish the plaintext for its example, so it can't serve as a self-test. The vector was generated from the algorithm using independent implementations ( passlib for MD5-crypt, the scrypt package for Stage Two), so the module is checked against something other than itself. Within the hour, I had a fully functional module that was able to successfully recover the plaintext password. From Engagement to Upstream The module was merged into Hashcat on October 08, 2026 as mode 38200 ( PR #4957 ). It started life as 9301 and was renumbered before the merge. I don't know how Jens Steube keeps up with these pull requests, but it was live in less than a day. What This Changes About Pentesting I've been working in IT for over 30 years and pentesting for mor
```

#### Corroborating sources (1)

- **TrustedSec** (detection_response_operations)
  - Title: An Unauthenticated ZTP Server, a Hash Hashcat Couldn't Crack, and an LLM
  - Published: 2026-12-22T05:00:00+00:00
  - Link: https://trustedsec.com/blog/an-unauthenticated-ztp-server-a-hash-hashcat-couldnt-crack-and-an-llm
  - Summary: <p>One unfamiliar hash. After about an hour, a new Hashcat mode. In this blog, we detail how an LLM helped him turn a Cisco $14$ hash into a GPU-accelerated Hashcat module, now part of the official project.</p>

### Cluster d2ca49aa7e — score 11

- Title: Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers
- Source: Huntress (detection_response_operations)
- Published: 2026-12-28T00:00:00+00:00
- Link: https://www.huntress.com/blog/halo2shell-halopsa
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Public exploit code lets an unauthenticated attacker take full control of a self-hosted HaloPSA server, then use the credentials it stores to reach the MSP's clients. On-premises customers should take HaloPSA offline now.
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers
  - Published: 2026-12-28T00:00:00+00:00
  - Link: https://www.huntress.com/blog/halo2shell-halopsa
  - Summary: Public exploit code lets an unauthenticated attacker take full control of a self-hosted HaloPSA server, then use the credentials it stores to reach the MSP's clients. On-premises customers should take HaloPSA offline now.

### Cluster 2be89f6355 — score 11

- Title: Cargo Hijack: Three-Pronged Attack on European Logistics
- Source: Cyble (ransomware_ecrime_financial_crime)
- Published: 2026-12-23T04:10:19+00:00
- Link: https://cyble.com/blog/cargo-hijack-attack-on-european-logistics/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Summary

```
CRIL uncovers an active campaign targeting European freight firms with call-diverting Android spyware, a Windows loader, and live MFA phishing. Executive Summary Cyble Research & Intelligence Labs (CRIL) identified an active campaign targeting the European freight and logistics sector through three parallel attack paths spanning Android, Windows, and the web, all sharing a single operator infrastructure. A logistics-themed website distributed a new build of the CorpMDM Android spyware, a fake fleet-tracking site delivered a Windows payload consistent with PavinLoader, and a cluster of carrier- and registration-themed domains hosted GGOL. This operator-driven phishing console intercepts credentials and multi-factor authentication (MFA) codes in real time. CorpMDM can remotely enable unconditional call forwarding at the carrier level, silently diverting a victim's incoming calls, including voice one-time passcodes and the call-back checks brokers use to verify a carrier, to an attacker-c
```

#### Corroborating sources (1)

- **Cyble** (ransomware_ecrime_financial_crime)
  - Title: Cargo Hijack: Three-Pronged Attack on European Logistics
  - Published: 2026-12-23T04:10:19+00:00
  - Link: https://cyble.com/blog/cargo-hijack-attack-on-european-logistics/
  - Summary: CRIL uncovers an active campaign targeting European freight firms with call-diverting Android spyware, a Windows loader, and live MFA phishing. Executive Summary Cyble Research & Intelligence Labs (CRIL) identified an active campaign targeting the European freight and logistics sector through three parallel attack paths spanning Android, Windows, and the web, all sharing a single operator infrastructure. A logistics-themed website distributed a new build of the CorpMDM Android spyware, a fake fleet-tracking site delivered a Windows payload consistent with PavinLoader, and a cluster of carrier- and registration-themed domains hosted GGOL. This operator-driven phishing console intercepts credentials and multi-factor authentication (MFA) codes in real time. CorpMDM can remotely enable unconditional call forwarding at the carrier level, silently diverting a victim's incoming calls, including voice one-time passcodes and the call-back checks brokers use to verify a carrier, to an attacker-c

### Cluster cf0a79b1c7 — score 11

- Title: Unauthenticated remote code execution in self-hosted eve, Vercel’s AI agent framework
- Source: Aikido Security (software_supply_chain)
- Published: 2026-12-22T20:47:00+00:00
- Link: https://www.aikido.dev/blog/vercel-eve-rce-vulnerability
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Summary

```
Self-hosted eve 0.7.0 to 0.82.0 lets unauthenticated attackers forge workflow messages that can lead to RCE. See who is affected and how to fix it. Category: Vulnerabilities & Threats
```

#### Corroborating sources (1)

- **Aikido Security** (software_supply_chain)
  - Title: Unauthenticated remote code execution in self-hosted eve, Vercel’s AI agent framework
  - Published: 2026-12-22T20:47:00+00:00
  - Link: https://www.aikido.dev/blog/vercel-eve-rce-vulnerability
  - Summary: Self-hosted eve 0.7.0 to 0.82.0 lets unauthenticated attackers forge workflow messages that can lead to RCE. See who is affected and how to fix it. Category: Vulnerabilities & Threats

### Cluster 3d5b24817f — score 10

- Title: A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-22T23:00:48+00:00
- Link: https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/
- Fetch status: not_attempted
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
Analyzing DNSSEC RFCs together reveals hidden cache flaws that let attackers forge validated DNS answers, prompting fixes across major resolvers. The post A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127 appeared first on Unit 42 .
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127
  - Published: 2026-12-22T23:00:48+00:00
  - Link: https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/
  - Summary: Analyzing DNSSEC RFCs together reveals hidden cache flaws that let attackers forge validated DNS answers, prompting fixes across major resolvers. The post A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127 appeared first on Unit 42 .

### Cluster e30773a76a — score 10

- Title: Behind the prompts: What agentic attackers’ own conversations reveal
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-23T22:22:29+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 2
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
AI-powered attacks are getting cheaper, but they're not always going according to plan. Recovered conversations between attackers and their AI agents reveal what happens behind the scenes. The post Behind the prompts: What agentic attackers’ own conversations reveal appeared first on Microsoft Security Blog .
```

#### Corroborating sources (2)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Behind the prompts: What agentic attackers’ own conversations reveal
  - Published: 2026-12-23T22:22:29+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/
  - Summary: AI-powered attacks are getting cheaper, but they're not always going according to plan. Recovered conversations between attackers and their AI agents reveal what happens behind the scenes. The post Behind the prompts: What agentic attackers’ own conversations reveal appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: Behind the prompts: What agentic attackers’ own conversations reveal
  - Published: 2026-12-23T22:22:29+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/
  - Summary: AI-powered attacks are getting cheaper, but they're not always going according to plan. Recovered conversations between attackers and their AI agents reveal what happens behind the scenes. The post Behind the prompts: What agentic attackers’ own conversations reveal appeared first on Microsoft Security Blog .

### Cluster dc588d826e — score 10

- Title: What is attack surface management (ASM)?
- Source: ESET WeLiveSecurity (threat_research_primary)
- Published: 2026-12-22T09:51:35+00:00
- Link: https://www.eset.com/blog/en/business-topics/threat-landscape/attack-surface-management/
- Fetch status: not_attempted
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
Your attack surface never stands still, and neither should your defenses.
```

#### Corroborating sources (1)

- **ESET WeLiveSecurity** (threat_research_primary)
  - Title: What is attack surface management (ASM)?
  - Published: 2026-12-22T09:51:35+00:00
  - Link: https://www.eset.com/blog/en/business-topics/threat-landscape/attack-surface-management/
  - Summary: Your attack surface never stands still, and neither should your defenses.

### Cluster 6a17166b4b — score 10

- Title: EU Plenary Debate on AdFection
- Source: Citizen Lab (threat_research_primary)
- Published: 2026-12-22T19:29:21+00:00
- Link: https://citizenlab.ca/eu-plenary-debate-on-adfection/
- Fetch status: not_attempted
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
The European Parliament held a debate on the findings from our October report on zero-click mercenary spyware attacks delivered via targeted advertising. The post EU Plenary Debate on AdFection appeared first on The Citizen Lab .
```

#### Corroborating sources (1)

- **Citizen Lab** (threat_research_primary)
  - Title: EU Plenary Debate on AdFection
  - Published: 2026-12-22T19:29:21+00:00
  - Link: https://citizenlab.ca/eu-plenary-debate-on-adfection/
  - Summary: The European Parliament held a debate on the findings from our October report on zero-click mercenary spyware attacks delivered via targeted advertising. The post EU Plenary Debate on AdFection appeared first on The Citizen Lab .

### Cluster 1d52f78b48 — score 10

- Title: Detecting OS vulnerabilities: the problems we faced and how we solved them in Kaspersky VM
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-12-24T08:00:08+00:00
- Link: https://securelist.com/operation-system-vulnerability-management/122477/
- Fetch status: not_attempted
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
Here's how we built the logic that lets Kaspersky Vulnerability Management detect Windows and Linux vulnerabilities, and the challenges we ran into.
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: Detecting OS vulnerabilities: the problems we faced and how we solved them in Kaspersky VM
  - Published: 2026-12-24T08:00:08+00:00
  - Link: https://securelist.com/operation-system-vulnerability-management/122477/
  - Summary: Here's how we built the logic that lets Kaspersky Vulnerability Management detect Windows and Linux vulnerabilities, and the challenges we ran into.

### Cluster e793f812c5 — score 10

- Title: How I taught a fly to detect vishing emails
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-12-22T08:00:17+00:00
- Link: https://securelist.com/fruit-fly-connectome-versus-vishing-emails/122441/
- Fetch status: not_attempted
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
A Kaspersky expert has built an algorithm that detects TOAD attacks using the Drosophila connectome. We're testing whether a neural map of a fly's brain can spot vishing.
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: How I taught a fly to detect vishing emails
  - Published: 2026-12-22T08:00:17+00:00
  - Link: https://securelist.com/fruit-fly-connectome-versus-vishing-emails/122441/
  - Summary: A Kaspersky expert has built an algorithm that detects TOAD attacks using the Drosophila connectome. We're testing whether a neural map of a fly's brain can spot vishing.

### Cluster c788ce62f3 — score 10

- Title: Cyber Resilience Becomes the Key Measure of Success | 2027 Predictions: Part 3
- Source: LevelBlue (threat_research_primary)
- Published: 2026-12-22T15:00:02+00:00
- Link: https://www.levelblue.com/blogs/levelblue-blog/cyber-resilience-becomes-the-key-measure-of-success-2027-predictions-part-3
- Fetch status: not_attempted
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
In the first two installments of our 2027 predictions series ( part 1 , part 2 ), our experts examined how AI is reshaping cybersecurity and how the threat landscape is evolving in response. One theme surfaced repeatedly across those predictions: attacks are accelerating, trust is becoming harder to verify, and operational disruption is emerging as a primary business risk.
```

#### Corroborating sources (1)

- **LevelBlue** (threat_research_primary)
  - Title: Cyber Resilience Becomes the Key Measure of Success | 2027 Predictions: Part 3
  - Published: 2026-12-22T15:00:02+00:00
  - Link: https://www.levelblue.com/blogs/levelblue-blog/cyber-resilience-becomes-the-key-measure-of-success-2027-predictions-part-3
  - Summary: In the first two installments of our 2027 predictions series ( part 1 , part 2 ), our experts examined how AI is reshaping cybersecurity and how the threat landscape is evolving in response. One theme surfaced repeatedly across those predictions: attacks are accelerating, trust is becoming harder to verify, and operational disruption is emerging as a primary business risk.

### Cluster 889251ec9a — score 10

- Title: 5 Questions That Catch an AI-Written Phishing Email
- Source: Cofense Blog (threat_research_primary)
- Published: 2026-12-22T06:00:00+00:00
- Link: https://cofense.com/blog/5-questions-that-catch-an-ai-written-phishing-email
- Fetch status: not_attempted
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
AI-generated phishing emails are increasingly polished and convincing, making traditional warning signs like poor grammar and formatting unreliable. Cofense Intelligence outlines five key questions employees can ask to identify phishing attempts by evaluating sender authenticity, business context, plausible offers, information requests, and the misuse of legitimate services. The analysis highlights the importance of combining trained human judgment with automated security technologies to detect and respond to modern phishing threats.
```

#### Corroborating sources (1)

- **Cofense Blog** (threat_research_primary)
  - Title: 5 Questions That Catch an AI-Written Phishing Email
  - Published: 2026-12-22T06:00:00+00:00
  - Link: https://cofense.com/blog/5-questions-that-catch-an-ai-written-phishing-email
  - Summary: AI-generated phishing emails are increasingly polished and convincing, making traditional warning signs like poor grammar and formatting unreliable. Cofense Intelligence outlines five key questions employees can ask to identify phishing attempts by evaluating sender authenticity, business context, plausible offers, information requests, and the misuse of legitimate services. The analysis highlights the importance of combining trained human judgment with automated security technologies to detect and respond to modern phishing threats.

### Cluster 9f20250e33 — score 10

- Title: Malwarebytes earns top certification in all 6 MRG Effitas tests of 2026
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-24T09:06:11+00:00
- Link: https://www.malwarebytes.com/blog/product/2026/12/malwarebytes-earns-top-certification-in-all-6-mrg-effitas-tests-of-2026
- Fetch status: not_attempted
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
Malwarebytes Premium Security was the only product to earn Level 1 Certification in every MRG Effitas consumer security assessment this year.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Malwarebytes earns top certification in all 6 MRG Effitas tests of 2026
  - Published: 2026-12-24T09:06:11+00:00
  - Link: https://www.malwarebytes.com/blog/product/2026/12/malwarebytes-earns-top-certification-in-all-6-mrg-effitas-tests-of-2026
  - Summary: Malwarebytes Premium Security was the only product to earn Level 1 Certification in every MRG Effitas consumer security assessment this year.

### Cluster de9289a87d — score 10

- Title: Apple fixes exploited iPhone flaw in latest security update
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-23T12:05:48+00:00
- Link: https://www.malwarebytes.com/blog/bugs/2026/12/apple-fixes-exploited-iphone-flaw-in-latest-security-update
- Fetch status: not_attempted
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
Update now: Apple has released security fixes for iPhone, iPad, Mac, and other devices, including a flaw used in targeted attacks.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Apple fixes exploited iPhone flaw in latest security update
  - Published: 2026-12-23T12:05:48+00:00
  - Link: https://www.malwarebytes.com/blog/bugs/2026/12/apple-fixes-exploited-iphone-flaw-in-latest-security-update
  - Summary: Update now: Apple has released security fixes for iPhone, iPad, Mac, and other devices, including a flaw used in targeted attacks.

### Cluster 2646a2eb11 — score 10

- Title: Coinbase customers’ stolen ID details could fuel identity fraud
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-22T13:57:23+00:00
- Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/coinbase-customers-stolen-id-details-could-fuel-identity-fraud
- Fetch status: not_attempted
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
A breach at identity verification provider AU10TIX exposed sensitive ID data belonging to Coinbase customers.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Coinbase customers’ stolen ID details could fuel identity fraud
  - Published: 2026-12-22T13:57:23+00:00
  - Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/coinbase-customers-stolen-id-details-could-fuel-identity-fraud
  - Summary: A breach at identity verification provider AU10TIX exposed sensitive ID data belonging to Coinbase customers.

### Cluster 5d4618e5b8 — score 10

- Title: Yazio breach exposes deeply personal data of millions of users
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-22T13:24:18+00:00
- Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/yazio-breach-exposes-deeply-personal-data-of-millions-of-users
- Fetch status: not_attempted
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
A breach at calorie-tracking app Yazio may have exposed users’ weight, height, dietary goals, and other personal information.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Yazio breach exposes deeply personal data of millions of users
  - Published: 2026-12-22T13:24:18+00:00
  - Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/yazio-breach-exposes-deeply-personal-data-of-millions-of-users
  - Summary: A breach at calorie-tracking app Yazio may have exposed users’ weight, height, dietary goals, and other personal information.

### Cluster c1b20928a4 — score 10

- Title: Cloverworm: North Korean APT uses AI to Help Compromise More Than 1,900 Crypto and Financial Victims
- Source: Symantec Threat Intelligence (Broadcom) (threat_research_primary)
- Published: 2026-12-22T18:34:39+00:00
- Link: https://www.security.com/threat-intelligence/cloverworm-crypto-north-korea-ai
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage
- affected_industries: financial_services
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: apt_espionage
- affected_industries: financial_services
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Victims targeted in campaign that used fake Teams and Zoom invites included senior executives at crypto and finance firms and employees of cryptocurrency exchanges, with nearly two terabytes of data stolen. Legitimate, commercial AI tools were used extensively by the attackers to assist their operations and to profile victims for follow-up attacks.
```

#### Corroborating sources (1)

- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - Title: Cloverworm: North Korean APT uses AI to Help Compromise More Than 1,900 Crypto and Financial Victims
  - Published: 2026-12-22T18:34:39+00:00
  - Link: https://www.security.com/threat-intelligence/cloverworm-crypto-north-korea-ai
  - Summary: Victims targeted in campaign that used fake Teams and Zoom invites included senior executives at crypto and finance firms and employees of cryptocurrency exchanges, with nearly two terabytes of data stolen. Legitimate, commercial AI tools were used extensively by the attackers to assist their operations and to profile victims for follow-up attacks.

### Cluster f5e6fb4040 — score 10

- Title: 72 Exposed Servers, AI Attack Frameworks and a Focus on Southeast Asian Finance
- Source: Silent Push (threat_research_primary)
- Published: 2026-12-23T18:20:54+00:00
- Link: https://www.silentpush.com/blog/ai-offensive-frameworks-southeast-asia-payments-recon/
- Fetch status: not_attempted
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
Key takeaways Organizations in these sectors should review web and API logs for methodical per-host … The post 72 Exposed Servers, AI Attack Frameworks and a Focus on Southeast Asian Finance appeared first on Silent Push .
```

#### Corroborating sources (1)

- **Silent Push** (threat_research_primary)
  - Title: 72 Exposed Servers, AI Attack Frameworks and a Focus on Southeast Asian Finance
  - Published: 2026-12-23T18:20:54+00:00
  - Link: https://www.silentpush.com/blog/ai-offensive-frameworks-southeast-asia-payments-recon/
  - Summary: Key takeaways Organizations in these sectors should review web and API logs for methodical per-host … The post 72 Exposed Servers, AI Attack Frameworks and a Focus on Southeast Asian Finance appeared first on Silent Push .

### Cluster 356ad9daf1 — score 10

- Title: AI Is Changing Attack Methods; Damage Is Spreading to the Cloud
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-27T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/97374/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: credential_theft
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Summary As AI-powered cyberattacks become more prevalent, there has been an increase in cases of cyberattack damage exacerbated by credential theft. In the identified cases, threat actors stole the system’s cloud credentials through externally exposed services. They then used legitimate APIs provided by CSPs to explore and manipulate the infrastructure, ultimately leading to the exfiltration […]
```

#### Corroborating sources (1)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: AI Is Changing Attack Methods; Damage Is Spreading to the Cloud
  - Published: 2026-12-27T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97374/
  - Summary: Summary As AI-powered cyberattacks become more prevalent, there has been an increase in cases of cyberattack damage exacerbated by credential theft. In the identified cases, threat actors stole the system’s cloud credentials through externally exposed services. They then used legitimate APIs provided by CSPs to explore and manipulate the infrastructure, ultimately leading to the exfiltration […]

### Cluster ae523c65cb — score 10

- Title: ANY.RUN in 2026: Key Milestones in Building More Efficient SOC Workflows
- Source: ANY.RUN (threat_research_primary)
- Published: 2026-12-23T09:02:20+00:00
- Link: https://any.run/cybersecurity-blog/anyrun-2026-year-in-review/
- Fetch status: not_attempted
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
ANY.RUN turned 10 this year, and what a year it has been! 2026 was packed with exciting product releases, new partnerships, large-scale events, and groundbreaking research. It was also a year of bringing malware analysis and threat intelligence closer together to support security teams across more stages of their daily operations. Let’s look back at […] The post ANY.RUN in 2026: Key Milestones in Building More Efficient SOC Workflows appeared first on ANY.RUN's Cybersecurity Blog .
```

#### Corroborating sources (1)

- **ANY.RUN** (threat_research_primary)
  - Title: ANY.RUN in 2026: Key Milestones in Building More Efficient SOC Workflows
  - Published: 2026-12-23T09:02:20+00:00
  - Link: https://any.run/cybersecurity-blog/anyrun-2026-year-in-review/
  - Summary: ANY.RUN turned 10 this year, and what a year it has been! 2026 was packed with exciting product releases, new partnerships, large-scale events, and groundbreaking research. It was also a year of bringing malware analysis and threat intelligence closer together to support security teams across more stages of their daily operations. Let’s look back at […] The post ANY.RUN in 2026: Key Milestones in Building More Efficient SOC Workflows appeared first on ANY.RUN's Cybersecurity Blog .

### Cluster 0bb83bf77f — score 10

- Title: 5 Cybersecurity Challenges That Could Hold Your SOC Back in 2027
- Source: ANY.RUN (threat_research_primary)
- Published: 2026-12-22T10:48:31+00:00
- Link: https://any.run/cybersecurity-blog/5-cybersecurity-challenges-2027/
- Fetch status: not_attempted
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
Your SOC may enter 2027 with broader detection capabilities, more advanced security tools, and greater access to threat intelligence. But will your team actually be able to handle more threats? As AI accelerates malicious operations and malware and phishing campaigns grow more complex, existing operational limitations could become increasingly costly. Slow investigations, unnecessary escalations, and […] The post 5 Cybersecurity Challenges That Could Hold Your SOC Back in 2027 appeared first on ANY.RUN's Cybersecurity Blog .
```

#### Corroborating sources (1)

- **ANY.RUN** (threat_research_primary)
  - Title: 5 Cybersecurity Challenges That Could Hold Your SOC Back in 2027
  - Published: 2026-12-22T10:48:31+00:00
  - Link: https://any.run/cybersecurity-blog/5-cybersecurity-challenges-2027/
  - Summary: Your SOC may enter 2027 with broader detection capabilities, more advanced security tools, and greater access to threat intelligence. But will your team actually be able to handle more threats? As AI accelerates malicious operations and malware and phishing campaigns grow more complex, existing operational limitations could become increasingly costly. Slow investigations, unnecessary escalations, and […] The post 5 Cybersecurity Challenges That Could Hold Your SOC Back in 2027 appeared first on ANY.RUN's Cybersecurity Blog .
