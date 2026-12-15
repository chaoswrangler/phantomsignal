# PHANTOMSignal Briefing Packet

- Generated: 2026-12-15T16:53:07.001453+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 161
- Total items in window: 694
- Total clusters raw: 336
- Total clusters in packet: 80
- Dropped low score: 111
- Dropped overflow: 145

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
  - In window count: 4
- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Sekoia** (threat_research_primary)
  - URL: https://blog.sekoia.io/feed/
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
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
  - In window count: 5
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 3
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 4
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Forcepoint X-Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/forcepoint/YTuM
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **ClearSky CyberSecurity** (threat_research_primary)
  - URL: https://www.clearskysec.com/feed/
  - Status: ok
  - Item count: 9
  - In window count: 0
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 18
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 1
- **Epic Turla - The Lost Reports** (threat_research_primary)
  - URL: https://feeds.feedburner.com/EpicTurla-TheLostReports?format=xml
  - Status: ok
  - Item count: 4
  - In window count: 0
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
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
  - In window count: 3
- **Akamai Security Intelligence and Threat Research** (threat_research_primary)
  - URL: https://feeds.feedburner.com/akamai/sitr
  - Status: ok
  - Item count: 21
  - In window count: 0
- **G Data SecurityBlog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/GDataSecurityblogEnglish?format=xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Objective-See** (threat_research_primary)
  - URL: https://objective-see.com/rss.xml
  - Status: ok
  - Item count: 100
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
  - In window count: 4
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 1
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 3
- **Bitdefender Labs** (threat_research_primary)
  - URL: https://www.bitdefender.com/nuxt/api/en-us/rss/labs/
  - Status: ok
  - Item count: 15
  - In window count: 0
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
- **BAE Systems Threat Research** (threat_research_primary)
  - URL: http://baesystemsai.blogspot.com/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 31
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
- **Group-IB Blog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/group-ib/gZDC?format=xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 13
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
  - In window count: 4
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 2
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://cloudblog.withgoogle.com/topics/threat-intelligence/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 18
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 30
  - In window count: 7
- **Assetnote** (offensive_vulnerability_research)
  - URL: https://www.assetnote.io/resources/research/rss.xml
  - Status: ok
  - Item count: 78
  - In window count: 0
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Exploit-DB** (offensive_vulnerability_research)
  - URL: https://www.exploit-db.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **Red Canary** (detection_response_operations)
  - URL: https://redcanary.com/feed/
  - Status: ok
  - Item count: 10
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
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
  - In window count: 5
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Calif Blog** (offensive_vulnerability_research)
  - URL: https://blog.calif.io/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Black Hills Information Security** (detection_response_operations)
  - URL: https://www.blackhillsinfosec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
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
  - In window count: 3
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 9
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 2
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **German BfV (Verfassungsschutz)** (government_authoritative)
  - URL: https://www.verfassungsschutz.de/SiteGlobals/Functions/RSSNewsFeed/AlleMeldungen.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 30
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 11
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 31
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 3
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 23
- **BankInfoSecurity** (ransomware_ecrime_financial_crime)
  - URL: https://www.bankinfosecurity.com/rss-feeds
  - Status: ok
  - Item count: 20
  - In window count: 0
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
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 1
- **AI Snake Oil** (ai_security_agentic_risk)
  - URL: https://www.aisnakeoil.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 20
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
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
- **Cyble** (ransomware_ecrime_financial_crime)
  - URL: https://cyble.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Cyber Security News** (cyber_news_breach_reporting)
  - URL: https://cybersecuritynews.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 3
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 20
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Crisis Group** (policy_strategy_geopolitics)
  - URL: https://www.crisisgroup.org/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **RealClearWorld** (policy_strategy_geopolitics)
  - URL: https://www.realclearworld.com/index.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **WIRED - Security** (cyber_news_breach_reporting)
  - URL: https://www.wired.com/feed/category/security/latest/rss
  - Status: ok
  - Item count: 20
  - In window count: 7
- **Security Affairs** (cyber_news_breach_reporting)
  - URL: https://securityaffairs.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Foreign Affairs - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.foreignaffairs.com/feeds/topic/Geopolitics/rss.xml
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
- **Financial Times - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.ft.com/geopolitics?format=rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 1
  - In window count: 0
- **Al Jazeera English** (policy_strategy_geopolitics)
  - URL: https://www.aljazeera.com/xml/rss/all.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 27
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 2
  - In window count: 2
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Russia Decoded - Podcast** (policy_strategy_geopolitics)
  - URL: https://media.rss.com/russian-news-decoded/feed.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 1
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
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 2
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
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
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
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Aryaka** (vendor_research_secondary)
  - URL: https://www.aryaka.com/blog/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **JFrog** (software_supply_chain)
  - URL: https://research.jfrog.com/rss.xml
  - Status: ok
  - Item count: 9
  - In window count: 2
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
  - In window count: 6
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
- **Brandefense** (vendor_research_secondary)
  - URL: https://brandefense.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **SecurityScorecard** (vendor_research_secondary)
  - URL: https://securityscorecard.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 0
- **Aikido Security** (software_supply_chain)
  - URL: https://www.aikido.dev/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 12
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Mimecast** (vendor_research_secondary)
  - URL: https://www.mimecast.com/blog/rss/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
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
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **IRONSCALES** (vendor_research_secondary)
  - URL: https://ironscales.com/threat-intelligence/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 9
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

### Palo Alto Networks active exploitation
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 5
- Article count: 15
- Cohesion: 0.214
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Palo Alto Networks, Fortinet
  - cve_ids: CVE-2026-0342
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: d2477290bf, d0a0952e03, 1872886e9a, 420199320c, 2f127518b9
- Links:
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
  - https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-291
  - https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html
  - https://security.paloaltonetworks.com/CVE-2026-0343
  - https://thehackernews.com/2026/12/palo-alto-networks-warns-of-exploited.html
  - https://cyber.gc.ca/en/alerts-advisories/palo-alto-networks-security-advisory-av26-1253
  - https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/
  - https://security.paloaltonetworks.com/CVE-2026-0340

### Cisco exploitation (2 CVEs)
- Anchor signal: Cisco
- Theme key: cisco
- Cluster count: 7
- Article count: 54
- Cohesion: 0.272
- Shared strong signals: Cisco
- Member CVEs: CVE-2026-142748, CVE-2026-145705
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Cisco, Microsoft Windows
  - cve_ids: CVE-2026-142748, CVE-2026-145705
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: ef6a02f9ae, 4940e1bfb3, 480a419669, ae8b5d2517, 6b26bd3c90, c00d32730e, 5ad5de58e4
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/
  - https://www.aikido.dev/blog/nemesiis
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-draws.html
  - https://securitylabs.datadoghq.com/articles/nemesiis-exploitation-and-detection/
  - https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/
  - https://www.silentpush.com/blog/cve-2026-142748-nemesiis-exposed-aspnet-pages/
  - https://trustedsec.com/blog/nemesiis-detection-and-response
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://www.zscaler.com/blogs/security-research/cve-2026-142748-pre-authentication-remote-code-execution-iis-and-asp-net
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet#new_tab
  - https://securityaffairs.com/205607/hacking/eset-identified-a-self-spreading-worm-that-exploits-the-nemesiis-vulnerability.html
  - https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - https://www.bleepingcomputer.com/news/security/hackers-automate-nemesiis-exploitation-with-self-spreading-malware/
  - https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
  - https://thehackernews.com/2026/12/hackers-begin-probing-microsoft.html
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://threatmon.io/cisco-secure-email-gateway-rce-cve-2026-131530/
  - https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW#new_tab
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Email%20Gateway%20Code%20Injection%20Vulnerability%26vs_k=1
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/

### AWS vulnerability activity
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 4
- Article count: 29
- Cohesion: 0.214
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS
- Cluster IDs: ef6a02f9ae, 9c9ed65ad0, e3911e3f54, be0916b3f6
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://portswigger.net/research/pwned-as-intended
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125590
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - https://aws.amazon.com/security/security-bulletins/rss/2026-210-aws/
  - https://gbhackers.com/critical-aws-vulnerabilities/
  - https://cyberscoop.com/tracebit-research-retro-video-games-distract-ai-hacking-agents/
  - https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games

### zero day targeting Citrix
- Anchor signal: Citrix
- Theme key: citrix
- Cluster count: 3
- Article count: 7
- Cohesion: 0.46
- Shared strong signals: Citrix
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day, apt_espionage, web_shell_backdoor
  - actor_attribution: UNC6851
  - affected_industries: telecommunications, aviation_defense
  - affected_products: Citrix, Microsoft SharePoint
  - cve_ids: CVE-2026-56164
  - urgency_signals: zero_day
- Cluster IDs: 1444e5534c, 30f04b27c2, 46ad1648eb
- Links:
  - https://orca.security/resources/blog/six-critical-citrix-netscaler-vulnerabilities-enable-unauthenticated-rce-and-authentication-bypass/
  - https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework
  - https://www.infosecurity-magazine.com/news/china-hackers-exploit-microsoft/

### Microsoft Defender exploitation (CVE-2026-105519)
- Anchor signal: Microsoft Defender
- Theme key: microsoft-defender
- Cluster count: 4
- Article count: 20
- Cohesion: 0.286
- Shared strong signals: Microsoft Defender
- Member CVEs: CVE-2026-105519
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft Defender
  - cve_ids: CVE-2026-105519, CVE-2026-142748
- Cluster IDs: d2477290bf, ef6a02f9ae, 310c2fc1e7, 5ad5de58e4
- Links:
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
  - https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-291
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
  - https://www.aikido.dev/blog/microsoft-defender-alternatives
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/

### CVE-2026-145693 exploitation activity
- Anchor signal: CVE-2026-145693
- Theme key: cve-2026-145693
- Cluster count: 3
- Article count: 3
- Cohesion: 0.315
- Shared strong signals: CVE-2026-145693
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, zero_day
  - affected_products: Azure
  - cve_ids: CVE-2026-145693, CVE-2026-139934
  - urgency_signals: actively_exploited, zero_day, no_patch_yet
- Cluster IDs: 57a7d08831, ae8b5d2517, c00d32730e
- Links:
  - https://www.rapid7.com/blog/post/em-patch-tuesday-december-2026
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/

### Kubernetes vulnerability activity
- Anchor signal: Kubernetes
- Theme key: kubernetes
- Cluster count: 3
- Article count: 18
- Cohesion: 0.2
- Shared strong signals: Kubernetes
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_industries: critical_infrastructure
  - affected_products: Kubernetes, GitHub
- Cluster IDs: bdd37a6d2a, 1400702cf5, f683ee31bb
- Links:
  - https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
  - https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html#new_tab
  - https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://www.helpnetsecurity.com/2026/12/15/cve-2026-140097-vite-dev-server-vulnerability-exploited/
  - https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html
  - https://www.stepsecurity.io/blog/bex-co-bex-compromise
  - https://research.jfrog.com/post/garbage-in-tokens-out/
  - https://socket.dev/blog/bex-compromise?utm_medium=feed
  - https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844#new_tab
  - https://www.huntress.com/blog/gta-vi-malware
  - https://cloud.google.com/blog/products/networking/gke-granular-nat/
  - https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html
  - https://gbhackers.com/fake-github-releases/
  - https://www.darkreading.com/application-security/github-tightens-development-workflows-threats-persist
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-01

### CVE-2026-130134 exploitation activity
- Anchor signal: CVE-2026-130134
- Theme key: cve-2026-130134
- Cluster count: 2
- Article count: 2
- Cohesion: 0.2
- Shared strong signals: CVE-2026-130134
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-130134
- Cluster IDs: ae8b5d2517, c370b3f707
- Links:
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-130134

### Google Cloud vulnerability activity
- Anchor signal: Google Cloud
- Theme key: google-cloud
- Cluster count: 2
- Article count: 6
- Cohesion: 0.2
- Shared strong signals: Google Cloud
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Google Cloud
- Cluster IDs: 46ad1648eb, e3911e3f54
- Links:
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework
  - https://www.infosecurity-magazine.com/news/china-hackers-exploit-microsoft/
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125590
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01

### Ivanti vulnerability activity
- Anchor signal: Ivanti
- Theme key: ivanti
- Cluster count: 2
- Article count: 3
- Cohesion: 0.2
- Shared strong signals: Ivanti
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Ivanti
- Cluster IDs: d0d3f3bf3c, c00d32730e
- Links:
  - https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242
  - https://thehackernews.com/2026/12/attackers-target-ivanti-itsm-just-one.html
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/

### supply chain targeting Apple iOS/macOS
- Anchor signal: Apple iOS/macOS
- Theme key: apple-ios-macos
- Cluster count: 2
- Article count: 6
- Cohesion: 0.2
- Shared strong signals: Apple iOS/macOS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: supply_chain
  - affected_industries: manufacturing_industrial
  - affected_products: Apple iOS/macOS
- Cluster IDs: 420199320c, eac768764b
- Links:
  - https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/
  - https://www.securityweek.com/vulnerability-exploited-in-chrome-among-347-fixed-by-apple/
  - https://socket.dev/blog/zotero-mcp-compromise?utm_medium=feed
  - https://securitylabs.datadoghq.com/articles/introducing-kangal-open-source-macos-forensics/
  - https://thehackernews.com/2026/12/official-zotero-mcp-server-release.html
  - https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised

## Forward signals

### Novelty
- Novel cves: 20
  - CVE-2026-127148 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 5bc91ef5d5)
  - CVE-2026-128787 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster e76e1f82de)
  - CVE-2026-127144 (first seen via CERT Poland at 2026-12-15T10:55:00+00:00, cluster 51740b360b)
  - CVE-2026-101197 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 856d124928)
  - CVE-2026-101198 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 856d124928)
  - CVE-2026-146700 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 375904b455)
  - CVE-2026-64978 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster bb522fb571)
  - CVE-2026-64979 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster bb522fb571)
  - CVE-2026-136161 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 27bd5fff19)
  - CVE-2026-136162 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 27bd5fff19)
  - CVE-2026-147450 (first seen via CERT Poland at 2026-12-15T14:55:00+00:00, cluster 835f5e4a77)
  - CVE-2026-147451 (first seen via CERT Poland at 2026-12-15T14:55:00+00:00, cluster 835f5e4a77)
  - CVE-2026-151669 (first seen via CERT Poland at 2026-12-15T14:55:00+00:00, cluster 835f5e4a77)
  - CVE-2026-151670 (first seen via CERT Poland at 2026-12-15T14:55:00+00:00, cluster 835f5e4a77)
  - CVE-2026-103861 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 6188ba1da2)
  - CVE-2026-103862 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 6188ba1da2)
  - CVE-2026-33859 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 6188ba1da2)
  - CVE-2026-33860 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 6188ba1da2)
  - CVE-2026-33861 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 6188ba1da2)
  - CVE-2026-2648 (first seen via CISA Advisories at 2026-12-15T12:00:00+00:00, cluster 02dd4896a7)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (3)
- **Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero**
  - Cluster: 4940e1bfb3
  - Sources in window: 3
  - Window hours: 2.1
  - Cohort count: 9
- **CVE-2026-105519: Critical Microsoft IIS authentication bypass actively exploited**
  - Cluster: ef6a02f9ae
  - Sources in window: 3
  - Window hours: 4.6
  - Cohort count: 6
- **🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface**
  - Cluster: d2477290bf
  - Sources in window: 3
  - Window hours: 2.9
  - Cohort count: 4

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-0342 + Fortinet (cluster d2477290bf, first observation: True)
- Pair: CVE-2026-0342 + Palo Alto Networks (cluster d2477290bf, first observation: True)
- Pair: CVE-2026-105519 + Fortinet (cluster d2477290bf, first observation: True)
- Pair: CVE-2026-105519 + Palo Alto Networks (cluster d2477290bf, first observation: True)
- Pair: CVE-2026-136858 + Fortinet (cluster d2477290bf, first observation: True)
- Pair: CVE-2026-136858 + Palo Alto Networks (cluster d2477290bf, first observation: True)
- Pair: CVE-2026-147577 + Fortinet (cluster d2477290bf, first observation: True)
- Pair: CVE-2026-147577 + Palo Alto Networks (cluster d2477290bf, first observation: True)
- Pair: CVE-2026-105519 + AWS (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-105519 + Cisco (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-105519 + Microsoft Defender (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-105519 + Microsoft Windows (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + AWS (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Cisco (cluster ef6a02f9ae, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Defender (cluster ef6a02f9ae, first observation: True)

### Drift (1)
- **Akira** (cluster eac768764b)
  - New industries: manufacturing_industrial
  - New products: Apple iOS/macOS, GitHub, PyPI
  - Prior top industries: financial_services, government, healthcare
  - Prior top products: Anthropic/Claude, OpenAI/ChatGPT

### Persistence (3)
- cve_ids: CVE-2026-111497 (weeks observed: 5, cluster 70dd5213bc)
- cve_ids: CVE-2026-114938 (weeks observed: 4, cluster 42c0f513dc)
- cve_ids: CVE-2026-123158 (weeks observed: 4, cluster 74052280d7)

### Tier inversion (10)
- **Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530**
  - Cluster: 6b26bd3c90
  - Primary source: ThreatMon
  - Strong signals: CVE-2026-131530
- **bex-co/bex Compromised: CI Secrets Exfiltrated Through Public GitHub Actions Logs**
  - Cluster: 1400702cf5
  - Primary source: StepSecurity
  - Strong signals: CVE-2026-126533
- **CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package**
  - Cluster: be0916b3f6
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-146623, CVE-2026-146624, CVE-2026-149916, CVE-2026-150126, CVE-2026-150127, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291
- **Vulnerability Exploited in Chrome Among 347 Fixed by Apple**
  - Cluster: eac768764b
  - Primary source: SecurityWeek
  - Strong signals: Akira, CVE-2026-125350
- **CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)**
  - Cluster: 2f127518b9
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0340
- **SSHole password authentication bypass (CVE-2026-123158)**
  - Cluster: 74052280d7
  - Primary source: Fortinet PSIRT
  - Strong signals: CVE-2026-123158
- **CVE-2026-130134 Microsoft Office Visio Remote Code Execution Vulnerability**
  - Cluster: c370b3f707
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-130134
- **CVE-2026-118158 Microsoft Exchange Server Remote Code Execution Vulnerability**
  - Cluster: 233c1f5a79
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-118155, CVE-2026-118158, CVE-2026-132569, CVE-2026-132570, CVE-2026-132571, CVE-2026-132572, CVE-2026-132573, CVE-2026-132575, CVE-2026-132576, CVE-2026-132577, CVE-2026-132578, CVE-2026-139917, CVE-2026-139921, CVE-2026-145693
- **CVE-2026-122215 Windows Cryptographic Services Remote Code Execution Vulnerability**
  - Cluster: fdda14ed48
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-122215
- **CVE-2026-0335 Idira PAM Self-Hosted- Digital Vault: Improper Authorization Vulnerability (Severity: MEDIUM)**
  - Cluster: 9871f8bf33
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0334, CVE-2026-0335, CVE-2026-0339

## Clusters

### Cluster d2477290bf — score 51

- Title: 🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-10T21:23:26+00:00
- Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
- Fetch status: ok
- Member count: 8
- Corroborating source count: 5
- Strong signals: CVE-2026-147577, Fortinet

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft, ddos
- affected_industries: government
- affected_products: Fortinet, Palo Alto Networks
- cve_ids: CVE-2026-0342, CVE-2026-105519, CVE-2026-136858, CVE-2026-147577
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Fortinet
- cve_ids: CVE-2026-147577
- urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
CVE-2026-147577: an actively exploited unauthenticated auth bypass in the FortiManager and FortiAnalyzer admin interface, CVSS 9.6. Fixed in 8.0.3 and 7.6.9. Check /tmp/a_auth_keys.bak before you call a device clean. #ThreatIntel #Fortinet The post 🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface appeared first on Security Risk Advisors .
```

#### Full body

```
PSIRT Authentication bypass in administrative interface Summary An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests. This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise: IP: 166.88.100.226 13.193.195.208 96.126.191.254 107.149.105.246 Added file: /tmp/a_auth_keys.bak "a" at the beginning of this IoC is related to a malicious admin account with name "a" If customer has a legitimate admin XXX on the device then the following file can be present on the device /tmp/XXX_auth_keys.bak You can check it with the command: "diagnose system filesystem list tmp" Version Affected Solution FortiAnalyzer 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer 7.4 Not affected Not Applicable FortiAnalyzer 7.2 Not affected Not Applicable FortiAnalyzer Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer Cloud 7.4 Not affected Not Applicable FortiAnalyzer Cloud 7.2 Not affected Not Applicable FortiManager 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager 7.4 Not affected Not Applicable FortiManager 7.2 Not affected Not Applicable FortiManager Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager Cloud 7.4 Not affected Not Applicable FortiManager Cloud 7.2 Not affected Not Applicable Workaround: For FortiManager, you may add local-in policies to whitelist the IP addresses of administrators that are allowed to connect. Example: config system local-in-policy edit 1 set action accept set dport 443 set src next edit 2 set dport 443 next end Alternatively, set trusted hosts setting for ALL administrators to restrict access to this set of IPs. The FortiManager unit does not respond to administrative access attempts and cannot be pinged from any other hosts. If you leave even one administrator unrestricted, the unit accepts administrative access attempts on any interface that has administrative access enabled, potentially exposing the unit to attempts to gain unauthorized access Alternatively, disable HTTP or HTTPS interface. Recovery A configuration backup file would not contain any OS or system-level file changes, as these files are not included in the archive. Therefore, taking a backup from a compromised system and then restoring it on a fresh or re-initialized one, would not carry over and re-introduce such low-level changes. When taking this approach, be aware that the data may have been tampered with. Careful review should be done to confirm configuration accuracy. The methods below assume that the managed devices (FortiGates or other) contained in the backup have not been tampered with and that their configurations are reliable. Event log activity verification of the FortiGates should be reviewed starting from the date of the identified IoCs, to determine if there were any unauthorized access or configuration changes. Since data may have been exfiltrated from the FortiManager database, we recommend that the credentials, such as passwords and user-sensitive data, of all managed devices, be urgently changed. For a more detailed list, see Best Practices for Maintaining Secure Credentials For VM installations, recovery can be facilitated by keeping a copy of the compromised FortiManager in an isolated network with no Internet connection, as well as configuring it in offline mode and closed-network mode operation (see settings below). This system can be used to compare with the new one which will be set up in parallel. config system admin setting set offline_mode enable end config fmupdate publicnetwork set status disable end Recovery Methods Option 1 – Recommended Recovery Action Th
```

#### Corroborating sources (5)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface
  - Published: 2026-12-10T21:23:26+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
  - Summary: CVE-2026-147577: an actively exploited unauthenticated auth bypass in the FortiManager and FortiAnalyzer admin interface, CVSS 9.6. Fixed in 8.0.3 and 7.6.9. Check /tmp/a_auth_keys.bak before you call a device clean. #ThreatIntel #Fortinet The post 🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface appeared first on Security Risk Advisors .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation
  - Published: 2026-12-10T18:44:25+00:00
  - Link: https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - Summary: A critical vulnerability impacting Fortinet FortiManager and FortiAnalyzer has come under active exploitation in the wild, the company has disclosed. Tracked as CVE-2026-147577 (CVSS score: 9.6), the flaw refers to a case of authentication bypass in the administrative interface. "An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Four Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added four new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-0342 Palo Alto PAN-OS Improper Verification of Cryptographic Signature Vulnerability CVE-2026-105519 Microsoft Windows Improper Resolution of Path Equivalence Vulnerability CVE-2026-136858 JetBrains TeamCity Authorization Bypass Through User-Controlled Key Vulnerability CVE-2026-147577 Fortinet FortiAnalyzer and FortiManager Improper Authentication Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifica
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Fortinet security advisory (AV26-1256) – Update 1
  - Published: 2026-12-10T18:27:30+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Missing release of memory after effective lifetime in iked
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-291
  - Summary: CVSSv3 Score: 7.5 A Missing Release of Memory after Effective Lifetime[CWE-401] vulnerability in FortiOS may allow an unauthenticated attacker to cause a denial-of-service (DoS) via tcp requests, if IKE-over-TLS is enabled (disabled by default) Revised on 2026-12-10 00:00:00

### Cluster ef6a02f9ae — score 51

- Title: CVE-2026-105519: Critical Microsoft IIS authentication bypass actively exploited
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-11T17:15:40+00:00
- Link: https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
- Fetch status: ok
- Member count: 15
- Corroborating source count: 12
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

#### Corroborating sources (12)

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
- **Wiz Research** (cloud_identity_infrastructure)
  - Title: NemesIIS and IIS2Bleed - IIS and ASP.NET Vulnerabilities Targeted in the Wild: Everything you need to know
  - Published: 2026-12-09T11:55:05+00:00
  - Link: https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - Summary: Detect and mitigate NemesIIS (CVE-2026-142748), IIS2Bleed (CVE-2026-145705) and CVE-2026-105519: IIS and ASP.NET vulnerabilities targeted in the wild.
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
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-105519 Microsoft Internet Information Services Remote Code Execution Vulnerability
  - Published: 2026-12-14T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - Summary: Information published.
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
- Member count: 33
- Corroborating source count: 25
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ransomware_extortion, vulnerability_disclosure, web_shell_backdoor
- affected_industries: critical_infrastructure, government
- affected_products: Cisco, Microsoft Windows
- cve_ids: CVE-2026-142748, CVE-2026-145705
- urgency_signals: actively_exploited, critical_cvss, poc_available, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_1_offensive_research, tier_1_primary_research, tier_2_operator, tier_4_news, tier_5_chatter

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

#### Corroborating sources (25)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero
  - Published: 2026-12-11T16:27:18+00:00
  - Link: https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - Summary: Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748 (NemesIIS), a critical unauthenticated remote code execution vulnerability affecting ASP.NET on Microsoft .NET Framework (CVSSv3.1 9.8, CWE-94). Following reports of in-the-wild exploitation on December 9 and its addition to the CISA Known Exploited Vulnerabilities (KEV) catalog, Rapid7 observed active exploitation across customer environments. Rapid7’s existing behavioral detections identified and escalated this activity from day zero without requiring CVE-specific rule updates. Across more than 80 customer incidents, detections including Webshell - Discovery and User Enumeration , Webshell - IIS Spawns CMD For Reconnaissance , and Webshell - Commands Launched by Webserver surfaced post-exploitation activity immediately following initial payload execution. (For full vulnerability details, affected product matrices, mitigation guidance, and indicators of compromise, refer to Rapid7’s Emergent Thre
- **Expel** (detection_response_operations)
  - Title: NemesIIS (CVE-2026-142748): Pre-auth RCE in IIS and ASP.NET
  - Published: 2026-12-09T19:46:27+00:00
  - Link: https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - Summary: NemesIIS is a critical flaw in classic ASP.NET on IIS that Microsoft patched December 8. A public PoC exists, and Expel is seeing related activity.
- **Kaspersky Securelist** (threat_research_primary)
  - Title: Critical RCE vulnerability in Microsoft IIS ASP.NET (CVE-2026-142748)
  - Published: 2026-12-10T14:00:31+00:00
  - Link: https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - Summary: Analysis of the critical NemesIIS RCE vulnerability (CVE-2026-142748, CVSS 9.8) in .NET Framework-based ASP.NET: affected IIS and Windows Server versions, attack mechanics, and detection methods.
- **Elastic Security Labs** (detection_response_operations)
  - Title: Beyond the exploit: Hunting NemesIIS post-exploitation in the wild
  - Published: 2026-12-10T20:00:00+00:00
  - Link: https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - Summary: Following widespread NemesIIS (CVE-2026-142748) exploitation attempts, Elastic Security Labs examines observed post-exploitation activity and shares practical hunting queries, indicators of compromise, and guidance for ASP.NET machine-key recovery.
- **Arctic Wolf** (detection_response_operations)
  - Title: NemesIIS (CVE-2026-142748), Unauthenticated Remote Code Execution in ASP.NET on .NET Framework, Exploited Within Hours of Disclosure
  - Published: 2026-12-09T23:29:40+00:00
  - Link: https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/
  - Summary: UPDATED Dec. 11 with additional Indicators of Compromise (IOCs) and new details of a Rust backdoor, a coinminer, and ransomware we’re tracking relating to this exploit. Executive Summary Arctic Wolf has observed successful exploitation of CVE-2026-142748 (NemesIIS), a critical-severity vulnerability impacting the ASP.NET component of the .NET Framework. Following successful exploitation, threat actors have executed ... NemesIIS (CVE-2026-142748), Unauthenticated Remote Code Execution in ASP.NET on .NET Framework, Exploited Within Hours of Disclosure
- **Aikido Security** (software_supply_chain)
  - Title: NemesIIS: Actively exploited IIS and ASP.NET RCE, affected versions and how to fix it (CVE-2026-142748)
  - Published: 2026-12-09T02:09:00+00:00
  - Link: https://www.aikido.dev/blog/nemesiis
  - Summary: NemesIIS (CVE-2026-142748) is actively exploited. One unauthenticated request runs code on IIS with ASP.NET. See affected versions and how to fix it. Category: Vulnerabilities & Threats
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - Title: Red Cell Alert: NemesIIS (CVE-2026-142748)
  - Published: 2026-12-10T16:49:13+00:00
  - Link: https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - Summary: Summary Severity: Critical (CVSS 9.8). Actively exploited. Patch internet-facing IIS servers now and check them for compromise. NemesIIS (CVE-2026-142748) is a pre-authentication remote code execution flaw in Microsoft IIS with ASP.NET on .NET Framework. One crafted HTTP request lets an unauthenticated attacker run commands on the server as the IIS application pool account. A default IIS install with ASP.NET enabled is vulnerable; no custom application is needed. Microsoft released fixes on 8 December 2026. Mass exploitation began on 9 December, and CISA has added the flaw to its Known
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical ASP.NET NemesIIS Flaw Draws Exploitation Attempts Just Hours After Disclosure
  - Published: 2026-12-09T11:26:24+00:00
  - Link: https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-draws.html
  - Summary: A newly patched critical security flaw impacting classic ASP.NET is already witnessing active exploitation efforts in the wild, less than 24 hours of public disclosure. The vulnerability in question is CVE-2026-142748 (CVSS score: 9.8), a case of unauthenticated remote code execution affecting Microsoft Internet Information Services (IIS) servers that have ASP.NET enabled. .NET 5+ and .NET Core
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - Title: NemesIIS (CVE-2026-142748): Remote code execution in IIS
  - Published: 2026-12-11T00:00:00+00:00
  - Link: https://securitylabs.datadoghq.com/articles/nemesiis-exploitation-and-detection/
  - Summary: We investigated CVE-2026-142748, a RCE vulnerability affecting systems running IIS and ASP.NET, and explain how to detect and remediate it.
- **Cisco Talos** (threat_research_primary)
  - Title: CVE-2026-142748 (NemesIIS) and CVE-2026-145705 (IIS2Bleed)
  - Published: 2026-12-10T00:22:19+00:00
  - Link: https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/
  - Summary: Cisco Talos is tracking two of the vulnerabilities that were disclosed and patched by Microsoft on December 8th 2026.
- **Silent Push** (threat_research_primary)
  - Title: NemesIIS: Which of your IIS assets are exposed to CVE-2026-142748?
  - Published: 2026-12-10T22:27:11+00:00
  - Link: https://www.silentpush.com/blog/cve-2026-142748-nemesiis-exposed-aspnet-pages/
  - Summary: Microsoft patched CVE-2026-142748 on 8 December 2026, and exploitation was already underway when the patch … The post NemesIIS: Which of your IIS assets are exposed to CVE-2026-142748? appeared first on Silent Push .
- **TrustedSec** (detection_response_operations)
  - Title: NemesIIS: CVE-2026-142748, Detection, and Response
  - Published: 2026-12-10T05:00:00+00:00
  - Link: https://trustedsec.com/blog/nemesiis-detection-and-response
  - Summary: <p>NemesIIS (CVE-2026-142748) lets unauthenticated attackers run code on ASP.NET servers. In this blog, we cover how it works, detection and patching.</p>
- **NCSC UK** (government_authoritative)
  - Title: Active exploitation of vulnerability affecting Microsoft .NET Framework ASP.NET
  - Published: 2026-12-09T12:00:00+00:00
  - Link: https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - Summary: The NCSC is urging UK organisations to take immediate action to mitigate CVE-2026-142748, a critical vulnerability affecting Microsoft .NET Framework ASP.NET.
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: AL26-030 - Critical vulnerability impacting Microsoft .NET Framework and ASP.NET - CVE-2026-142748
  - Published: 2026-12-09T16:00:36+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
- **Zscaler Blog** (vendor_research_secondary)
  - Title: CVE-2026-142748: Pre-Authentication Remote Code Execution in IIS and ASP.NET Framework
  - Published: 2026-12-10T02:01:19+00:00
  - Link: https://www.zscaler.com/blogs/security-research/cve-2026-142748-pre-authentication-remote-code-execution-iis-and-asp-net
  - Summary: IntroductionZscaler ThreatLabz is tracking active exploitation of CVE-2026-142748, also referred to as NemesIIS, a newly documented pre-authentication remote code execution vulnerability affecting Microsoft .NET Framework ASP.NET applications hosted on Internet Information Services (IIS). Microsoft publicly disclosed and released a patch for the vulnerability on December 8, 2026.At the time of publication, Searchlight Cyber researchers have released a detailed technical write-up, a public proof-of-concept exploit is reported to exist, and GreyNoise has reported in-the-wild exploitation attempts. Zscaler MDR has also detected widespread exploitation activity associated with CVE-2026-142748 across multiple customer environments.CVE-2026-142748 is rated Critical by Microsoft and has a CVSS 3.1 score of 9.8. Successful exploitation allows an unauthenticated remote attacker to execute code on a vulnerable Windows server by sending a crafted HTTP request to an affected IIS-hosted ASP.NET Fra
- **Sophos X-Ops** (detection_response_operations)
  - Title: NemesIIS (CVE-2026-142748) exploitation targets ASP.NET machine keys
  - Published: 2026-12-09T00:00:00+00:00
  - Link: https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - Summary: The keys could allow attackers to execute code even on patched systems Categories: Threat Research, Security Operations Tags: IIS, ASP.NET, NemesIIS
- **Huntress** (detection_response_operations)
  - Title: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET
  - Published: 2026-12-12T16:00:00+00:00
  - Link: https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-142748 .NET Framework Remote Code Execution Vulnerability
  - Published: 2026-12-09T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - Summary: Removed incorrectly added rows from the Security Updates table. This is an informational change only.
- **Wiz Research** (cloud_identity_infrastructure)
  - Title: Preventing Active NemesIIS (CVE-2026-142748) Exploitation with the Wiz Runtime Sensor
  - Published: 2026-12-11T16:13:38+00:00
  - Link: https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - Summary: Stop active NemesIIS exploitation attempts in real time and keep your IIS workloads online while your team patches and reboots.
- **GreyNoise** (cloud_identity_infrastructure)
  - Title: ThreatWatch: NemesIIS (CVE-2026-142748) Tracker
  - Published: 2026-12-09T00:00:00+00:00
  - Link: https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - Summary: GreyNoise is tracking threat activity assessed to be related to CVE-2026-142748, also known as NemesIIS: IPs targeting the vulnerability, IPs focused on Microsoft IIS and Exchange, and the disclosure timeline.
- **ThreatMon** (vendor_research_secondary)
  - Title: NemesIIS CVE-2026-142748 Technical Analysis Report
  - Published: 2026-12-12T14:03:24+00:00
  - Link: https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - Summary: A technical analysis of NemesIIS (CVE-2026-142748), examining pre-authentication remote code execution risks in Microsoft IIS and ASP.NET environments. The post NemesIIS CVE-2026-142748 Technical Analysis Report appeared first on ThreatMon .
- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Huntress Tracks NemesIIS Mass Exploitation Across 3,247 IIS Servers as Attackers Steal ASP.NET Machine Keys That Survive Patching
  - Published: 2026-12-11T20:49:12+00:00
  - Link: https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet#new_tab
  - Summary: Huntress is tracking NemesIIS (CVE-2026-142748) across 3,247 IIS servers in ~2,945 orgs. Attackers are taking ASP.NET machine keys — which keep working after you patch. Regenerate keys, invalidate sessions, rotate credentials. #ThreatIntel #IIS The post 🚩 Huntress Tracks NemesIIS Mass Exploitation Across 3,247 IIS Servers as Attackers Steal ASP.NET Machine Keys That Survive Patching appeared first on Security Risk Advisors .
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: ESET identified a self-spreading worm that exploits the NemesIIS vulnerability
  - Published: 2026-12-15T10:03:39+00:00
  - Link: https://securityaffairs.com/205607/hacking/eset-identified-a-self-spreading-worm-that-exploits-the-nemesiis-vulnerability.html
  - Summary: ESET found a worm that scans the internet for IIS servers and exploits NemesIIS (CVE-2026-142748). Ransomware, miners and AI agents are already using the flaw. Researchers have disclosed a self-spreading worm that exploits the newly patched critical Microsoft ASP.NET flaw NemesIIS (CVE-2026-142748, CVSS score of 9.8) to break into vulnerable servers. ESET found it. The […]
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Critical Microsoft 'NemesIIS' Flaw Under Active Exploitation
  - Published: 2026-12-09T22:52:05+00:00
  - Link: https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - Summary: CVE-2026-142748, a remote code execution flaw affecting Microsoft's Internet Information Services (IIS), could have a broad reach across the tech ecosystem.
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Hackers automate NemesIIS exploitation with self-spreading malware
  - Published: 2026-12-15T08:55:30+00:00
  - Link: https://www.bleepingcomputer.com/news/security/hackers-automate-nemesiis-exploitation-with-self-spreading-malware/
  - Summary: New attacks are using self-spreading malware to scan for and exploit Microsoft IIS and ASP.NET systems vulnerable to the critical NemesIIS vulnerability tracked as CVE-2026-142748. [...]

### Cluster d5ba42a48a — score 44

- Title: The Best Gift You Can Give This Holiday Season: A Secure Network, (Thu, Dec 10th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-12-11T12:37:07+00:00
- Link: https://isc.sans.edu/diary/rss/33604
- Fetch status: fetch_failed:HTTPError
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2024-12847

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: financial_services
- cve_ids: CVE-2024-12847
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_industries: financial_services
- cve_ids: CVE-2024-12847
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
Back in January 2025, I wrote a diary about a 12-year-old Netgear router vulnerability being actively exploited in the wild to install a Monero cryptocurrency miner [1]. The vulnerability was first disclosed in May 2013, but its CVE entry (CVE-2024-12847, CVSS 3.1 score 9.8) was formally assigned only on 10 January 2025. I wrapped up that diary by reminding everyone to take a moment to ensure their routers are up to date.
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: The Best Gift You Can Give This Holiday Season: A Secure Network, (Thu, Dec 10th)
  - Published: 2026-12-11T12:37:07+00:00
  - Link: https://isc.sans.edu/diary/rss/33604
  - Summary: Back in January 2025, I wrote a diary about a 12-year-old Netgear router vulnerability being actively exploited in the wild to install a Monero cryptocurrency miner [1]. The vulnerability was first disclosed in May 2013, but its CVE entry (CVE-2024-12847, CVSS 3.1 score 9.8) was formally assigned only on 10 January 2025. I wrapped up that diary by reminding everyone to take a moment to ensure their routers are up to date.

### Cluster 480a419669 — score 35

- Title: IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-09T12:17:48+00:00
- Link: https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-145705, Microsoft Windows

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-145705
- urgency_signals: critical_cvss, preauth_unauth
- content_type: incident_report, news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: ddos, active_exploitation
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-145705
- urgency_signals: preauth_unauth, critical_cvss
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Summary

```
A high-severity vulnerability (CVE-2026-145705, CVSS 7.5 information disclosure / 9.8 full chain) was disclosed affecting Windows HTTP.sys and IIS servers across all supported Windows Server and desktop versions, allowing attackers to leak server memory and chain the exposed secrets into unauthenticated remote code execution. Due to the potential for full infrastructure compromise on internet-facing IIS […]
```

#### Full body

```
A high-severity vulnerability (CVE-2026-145705, CVSS 7.5 information disclosure / 9.8 full chain) was disclosed affecting Windows HTTP.sys and IIS servers across all supported Windows Server and desktop versions, allowing attackers to leak server memory and chain the exposed secrets into unauthenticated remote code execution. Due to the potential for full infrastructure compromise on internet-facing IIS deployments, immediate patching is required. CVE-2026-145705 (IIS2Bleed) at a glance Affected component: Windows HTTP.sys kernel-mode driver, including IIS servers Severity: CVSS 7.5 (Microsoft, information disclosure); CVSS 9.8 for the full IIS attack chain (researchers) Authentication required: None Impact: Kernel memory leak exposing web.config secrets, chained into unauthenticated remote code execution; a single request can also crash the server Exploitation status: No public exploit and no in-the-wild exploitation at the time of writing; not in CISA KEV Fix: Install the December 2026 Windows security updates, then rotate the machineKey and web.config credentials What is CVE-2026-145705? The issue originates from the kernel-mode HTTP.sys driver, where an out-of-bounds read during multipart byte-range processing over HTTP/2 or HTTP/3 leads to server memory exposure. When a client requests multiple byte ranges of a file, HTTP.sys copies the range count before removing unsatisfiable ranges, then uses the stale (higher) count. This causes an extra response part that reads past the file buffer into adjacent kernel memory. How do attackers chain IIS2Bleed into remote code execution? On IIS servers, this memory leak can expose the contents of web.config , including ASP.NET machineKey values and database connection strings, because the IIS file cache places these files adjacent to the leaked buffer. With a leaked machineKey, an attacker can forge ASP.NET ViewState payloads and achieve unauthenticated remote code execution as the IIS application pool account. In researcher testing, the full attack chain completed in approximately 39 requests (about one second). A single crafted request can also crash the server with a kernel bugcheck (0x3B), causing denial of service. Microsoft rated the information disclosure component as “Important” with a CVSS 3.1 base score of 7.5. Security researchers rate the full IIS attack chain at CVSS 9.8 (Critical). SANS ISC described it as “trivially exploitable” for obtaining secrets like web.config and recommended prioritizing it for patching. No authentication is required to exploit this issue. Which Windows versions are affected? The following components are affected: Windows Server 2025 (including Server Core) Windows Server 2022 (including Server Core) Windows Server 2019 / Windows 10 version 1809 (including Server Core) Windows 10 versions 21H2 and 22H2 Windows 11 versions 24H2, 25H2, 26H1, and 26H2 Which deployments are most at risk? Any Windows service using HTTP.sys with HTTP/2 or HTTP/3 enabled is vulnerable to the memory leak, not only IIS. The full RCE chain requires HTTP/2 or HTTP/3 (enabled by default for HTTPS on IIS 10), 8.3 short filenames on the volume, and an explicit machineKey in web.config . ASP.NET Core sites are less affected because they lack the machineKey mechanism and do not use the IIS file cache. Windows Server 2016 is not listed in the advisory, though researchers noted the bug existed in every HTTP.sys build they examined. Why is CVE-2026-145705 high risk? At the time of writing, no public exploit code exists, and no in-the-wild exploitation has been observed. The CVE is not in CISA’s KEV catalog. However, the researchers stated their exploit will be released at a later date. Regardless, the severity and ease of exploitation make this vulnerability high risk, especially in internet-facing deployments. Successful exploitation could allow attackers to extract sensitive configuration data including encryption keys and database credentials, achieve full remote code execution
```

#### Corroborating sources (2)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers
  - Published: 2026-12-09T12:17:48+00:00
  - Link: https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
  - Summary: A high-severity vulnerability (CVE-2026-145705, CVSS 7.5 information disclosure / 9.8 full chain) was disclosed affecting Windows HTTP.sys and IIS servers across all supported Windows Server and desktop versions, allowing attackers to leak server memory and chain the exposed secrets into unauthenticated remote code execution. Due to the potential for full infrastructure compromise on internet-facing IIS […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers
  - Published: 2026-12-11T13:37:18+00:00
  - Link: https://thehackernews.com/2026/12/hackers-begin-probing-microsoft.html
  - Summary: Threat actors have been observed probing for a newly patched Microsoft HTTP.sys vulnerability called IIS2Bleed, according to Previdian. The threat intelligence firm said it detected activity targeting CVE-2026-145705 (CVSS score: 7.5) against its decoy honeypots. The vulnerability is a high-severity out-of-bounds read in the Windows HTTP.sys driver that could be exploited to leak the contents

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

### Cluster bdd37a6d2a — score 33

- Title: Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-14T19:16:38+00:00
- Link: https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
- Fetch status: ok
- Member count: 6
- Corroborating source count: 5
- Strong signals: CVE-2026-140097

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, web_shell_backdoor
- affected_industries: critical_infrastructure, government
- affected_products: Anthropic/Claude, GitHub, Google/Gemini, Kubernetes, OpenAI/ChatGPT
- cve_ids: CVE-2026-140097
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news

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

#### Corroborating sources (5)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant
  - Published: 2026-12-14T19:16:38+00:00
  - Link: https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
  - Summary: A critical vulnerability (CVE-2026-140097, CVSS 9.1) was disclosed affecting the Vite JavaScript build tool’s development server, allowing attackers to read arbitrary files and achieve remote code execution via crafted HTTP requests to network-exposed dev servers. Attackers began exploiting it on December 10, 2026, and it is now in CISA’s Known Exploited Vulnerabilities catalog. Due to […]
- **Security Risk Advisors** (detection_response_operations)
  - Title: Attackers exploit critical Vite vulnerability to deploy backdoors targeting AI coding tool credentials and developer environments.
  - Published: 2026-12-14T19:46:53+00:00
  - Link: https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html#new_tab
  - Summary: Attackers are actively exploiting critical Vite vulnerability CVE-2026-140097 (CVSS 9.1) to compromise exposed development servers, steal Claude Code, Codex, and Gemini CLI credentials, and potentially gain root-level access. The post Attackers exploit critical Vite vulnerability to deploy backdoors targeting AI coding tool credentials and developer environments. appeared first on Security Risk Advisors .
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds One Known Exploited Vulnerability to Catalog
  - Published: 2026-12-11T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog
  - Summary: CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-140097 Vite Improper Encoding or Escaping of Output Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies mus
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Exploited: Vite dev server vulnerability used to plant backdoors, grab AI and cloud credentials (CVE-2026-140097)
  - Published: 2026-12-15T13:14:58+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/15/cve-2026-140097-vite-dev-server-vulnerability-exploited/
  - Summary: Attackers are looking for publicly-accessible Vite development server instances and exploiting a new(ish) vulnerability (CVE-2026-140097) to deploy implants and steal credentials, threat intelligence firm Lupovis warns. Actively xploited weeks before CISA’s warning CVE-2026-140097, an Improper Encoding or Escaping of Output vulnerability that allows unauthenticated attackers to achieve code execution by sending a specially crafted HTTP request to vulnerable internet-facing Vite development servers (for JavaScript projects), was disclosed on GitHub on November 10, 2026. CISA added … More → The post Exploited: Vite dev server vulnerability used to plant backdoors, grab AI and cloud credentials (CVE-2026-140097) appeared first on Help Net Security .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex
  - Published: 2026-12-14T07:57:25+00:00
  - Link: https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html
  - Summary: Threat actors are exploiting a recently patched security flaw impacting Vite to deliver a new implant designed to steal credentials and tokens associated with artificial intelligence (AI) coding tools like Anthropic Claude Code, OpenAI Codex, Google Antigravity, and Gemini CLI. The activity has been found to weaponize CVE-2026-140097 (CVSS score: 9.1), a critical improper escaping vulnerability

### Cluster 700f8d912f — score 29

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

### Cluster f786f1dadd — score 29

- Title: Unpatched critical vulnerabilities in orjson
- Source: Trail of Bits (offensive_vulnerability_research)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 5
- Strong signals: OpenAI/ChatGPT

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_products: OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: incident_report, news_report, vendor_announcement
- confidence_tier: tier_1_offensive_research, tier_1_primary_research, tier_3_analysis, tier_4_news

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

#### Corroborating sources (5)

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
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Python Library With 238 Million Monthly Downloads Has Unpatched Code Execution Flaws
  - Published: 2026-12-10T17:43:18+00:00
  - Link: https://thehackernews.com/2026/12/python-library-with-238-million-monthly.html
  - Summary: Unpatched flaws in orjson, a widely used JSON library for Python, can let attackers run their own code and change what applications read from the JSON they parse, the security firm Trail of Bits and OpenAI said today. The attacks work when an application serializes or parses data that an attacker can influence, and both teams demonstrated them in testing. No fixed orjson release exists, and the
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: OpenAI’s Skydive brings voice-driven computer control to ChatGPT
  - Published: 2026-12-15T11:41:15+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/15/openai-skydive-chatgpt-feature/
  - Summary: OpenAI Skydive is a new computer interface that turns spoken or typed instructions into actions, allowing users to control their computers in real time. How Skydive works First-time users can activate Skydive by clicking its icon in the bottom-left corner of the ChatGPT desktop app. Subsequent sessions can be started by clicking the Skydive icon in ChatGPT or the Dock, or by using a keyboard shortcut. Source: OpenAI Users can type or speak their requests … More → The post OpenAI’s Skydive brings voice-driven computer control to ChatGPT appeared first on Help Net Security .
- **Cofense Blog** (threat_research_primary)
  - Title: Fake AI Launches, Real Threats: Inside an NVIDIA and OpenAI Phishing Campaign
  - Published: 2026-12-15T06:00:00+00:00
  - Link: https://cofense.com/blog/fake-ai-launches,-real-threats-inside-an-nvidia-and-openai-phishing-campaign
  - Summary: The Cofense Phishing Defense Center uncovered a phishing campaign impersonating NVIDIA and OpenAI, exploiting enthusiasm surrounding AI advancements through fake webinar invitations and promises of exclusive early access. Threat actors use convincing calendar invitations, branded landing pages, and fraudulent Microsoft and Google login prompts to establish credibility and steal corporate credentials. The campaign demonstrates how attackers leverage professional curiosity and fear of missing out, rather than traditional fear-based tactics, to manipulate recipients.

### Cluster 57a7d08831 — score 28

- Title: Patch Tuesday - December 2026
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-08T21:50:16+00:00
- Link: https://www.rapid7.com/blog/post/em-patch-tuesday-december-2026
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- affected_products: Azure, Microsoft Entra
- cve_ids: CVE-2026-145693, CVE-2026-20961
- urgency_signals: actively_exploited, no_patch_yet, zero_day
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_products: Microsoft Entra, Azure
- cve_ids: CVE-2026-145693, CVE-2026-20961
- urgency_signals: actively_exploited, zero_day, no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Microsoft is publishing 1,329 own-product vulnerabilities on December 2026 Patch Tuesday, including 811 vulnerabilities in Windows. December has historically been a quieter month where Microsoft often avoided publishing large swathes of updates, but as 2026 draws to a close, that now seems like a quaint tradition from the distant past. Nothing published today is known to be exploited, although Microsoft has published two exploited vulnerabilities out of band since last Patch Tuesday. Microsoft is aware of public disclosure for two other vulnerabilities published today. Exchange OWA: zero-day spoofing By its very nature, Microsoft Exchange must expect to receive input from anyone anywhere on the internet. It’s a tough job at the best of times, and these are perhaps not the best of times. Microsoft typically publishes vulnerabilities for most products on a predictable cadence: the second Tuesday of every month. Sometimes, however, Microsoft publishes an out-of-cycle vulnerability. Exchan
```

#### Full body

```
Vulnerability Management Patch Tuesday - December 2026 Adam Barnett Dec 8, 2026 | Last updated on Dec 9, 2026 | 223 min read Patch Tuesday - December 2026 Table of contents Patch Tuesday - December 2026 Table of contents Microsoft is publishing 1,329 own-product vulnerabilities on December 2026 Patch Tuesday, including 811 vulnerabilities in Windows. December has historically been a quieter month where Microsoft often avoided publishing large swathes of updates, but as 2026 draws to a close, that now seems like a quaint tradition from the distant past. Nothing published today is known to be exploited, although Microsoft has published two exploited vulnerabilities out of band since last Patch Tuesday. Microsoft is aware of public disclosure for two other vulnerabilities published today. Exchange OWA: zero-day spoofing By its very nature, Microsoft Exchange must expect to receive input from anyone anywhere on the internet. It’s a tough job at the best of times, and these are perhaps not the best of times. Microsoft typically publishes vulnerabilities for most products on a predictable cadence: the second Tuesday of every month. Sometimes, however, Microsoft publishes an out-of-cycle vulnerability. Exchange admins should be aware of CVE-2026-145693 , a spoofing vulnerability published on December 6, 2026, and marked as already exploited in the wild at that time. An attacker sends a specially crafted email to the Exchange Server, hoping that a user will then view the email using Outlook on the web (commonly also known as OWA). Once the malicious email is viewed, the attacker achieves script execution in the context of the user. The immediate bad news: there’s still no patch, although the relevant Microsoft blog does commit to releasing a security update for Exchange Server Subscription Edition in the future, although without an ETA for the subscription element to deliver on the premise. We can speculate that this is a quirk of timing and that Microsoft simply didn’t have enough time to get a patch in place for today’s Patch Tuesday. Exchange admins wondering what to do about CVE-2026-145693 in the meantime are directed towards a set of emergency mitigation measures , which are incomplete, since Internet Explorer and Edge running in IE mode will cheerfully ignore the mitigatory Content Security Policy (CSP) restrictions. Anyone applying the mitigations should also be aware of various possible side effects around inline image display, calendars, and monitoring. Those who can make use of the cloud-based Exchange Emergency Mitigation service should do so; the secondary fallback for air-gapped environments is the latest edition of the Exchange On-Premises Mitigation Tool. The Microsoft blog also reminds anyone still running any of the older, non-subscription editions of Exchange that they should consider these applications permanently vulnerable. Entra Connect: zero-day EoP Entra ID, formerly known as Azure Active Directory, offers Entra Connect, which syncs on-premises Active Directory accounts into Entra ID, helpfully matching local and cloud accounts. So long as no one ever has local privileges which extend beyond their cloud privileges, this shouldn’t be a cause for concern, but CVE-2026-20961 sets out why that’s not an idea anyone should rely upon. An attacker with existing on-premises Active Directory permissions below Global Administrator may still be able to delete the local account linked to a cloud admin account and then apply the sourceAnchor attribute from the cloud admin account onto another local account under their control; Entra Connect will now helpfully link the cloud admin account using that sourceAnchor value, and the attacker now has administrator privileges in the Entra cloud tenant. No user interaction is required. In keeping with the standard cybersecurity practice of assigning silly names to serious things, this class of attack is often referred to as Syncjacking, including by Microsoft in the advisory. The adv
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Patch Tuesday - December 2026
  - Published: 2026-12-08T21:50:16+00:00
  - Link: https://www.rapid7.com/blog/post/em-patch-tuesday-december-2026
  - Summary: Microsoft is publishing 1,329 own-product vulnerabilities on December 2026 Patch Tuesday, including 811 vulnerabilities in Windows. December has historically been a quieter month where Microsoft often avoided publishing large swathes of updates, but as 2026 draws to a close, that now seems like a quaint tradition from the distant past. Nothing published today is known to be exploited, although Microsoft has published two exploited vulnerabilities out of band since last Patch Tuesday. Microsoft is aware of public disclosure for two other vulnerabilities published today. Exchange OWA: zero-day spoofing By its very nature, Microsoft Exchange must expect to receive input from anyone anywhere on the internet. It’s a tough job at the best of times, and these are perhaps not the best of times. Microsoft typically publishes vulnerabilities for most products on a predictable cadence: the second Tuesday of every month. Sometimes, however, Microsoft publishes an out-of-cycle vulnerability. Exchan

### Cluster 30f04b27c2 — score 28

- Title: From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework
- Source: Google Cloud Threat Intelligence (threat_research_primary)
- Published: 2026-12-10T10:00:00+00:00
- Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: UNC6851

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, web_shell_backdoor, zero_day
- actor_attribution: UNC6851
- affected_industries: aviation_defense, telecommunications
- affected_products: Citrix, Microsoft SharePoint
- cve_ids: CVE-2026-56164
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_2_operator, tier_4_news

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

#### Corroborating sources (3)

- **Google Cloud Threat Intelligence** (threat_research_primary)
  - Title: From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework
  - Published: 2026-12-10T10:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - Summary: Written by: Chris Eastwood, Jayson Frost, John Palmisano, Mike Hunhoff, Mike Stokkel, Nicole JeNaye, Paul Tarter, Tufail Ahmed Introduction Between July 2025 and July 2026, Google Threat Intelligence Group (GTIG) and Mandiant Consulting investigated multiple months-long intrusions conducted by a suspected People’s Republic of China (PRC)-nexus cyber espionage cluster PLUME CASTLE (formerly tracked as UNC6851). These operations showcase some of the most technically disciplined, low-footprint espionage tradecraft GTIG has observed from a PRC-nexus actor. In addition to exploiting a zero-day vulnerability, PLUME CASTLE’s campaigns are highly persistent; standard patching or rebooting alone will not evict the threat actor once access is established. Identified intrusions targeted telecommunications, aerospace, and other organizations in North America and Europe. The stealthy tradecraft, long-term access, and theft of data including intellectual property from select targets suggest that the
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework
  - Published: 2026-12-10T10:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - Summary: Written by: Chris Eastwood, Jayson Frost, John Palmisano, Mike Hunhoff, Mike Stokkel, Nicole JeNaye, Paul Tarter, Tufail Ahmed Introduction Between July 2025 and July 2026, Google Threat Intelligence Group (GTIG) and Mandiant Consulting investigated multiple months-long intrusions conducted by a suspected People’s Republic of China (PRC)-nexus cyber espionage cluster PLUME CASTLE (formerly tracked as UNC6851). These operations showcase some of the most technically disciplined, low-footprint espionage tradecraft GTIG has observed from a PRC-nexus actor. In addition to exploiting a zero-day vulnerability, PLUME CASTLE’s campaigns are highly persistent; standard patching or rebooting alone will not evict the threat actor once access is established. Identified intrusions targeted telecommunications, aerospace, and other organizations in North America and Europe. The stealthy tradecraft, long-term access, and theft of data including intellectual property from select targets suggest that the
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: SharePoint 0-Day Exploited 2 Months Pre-Patch, NetScaler Hit With Firmware-Resistant Bootkit
  - Published: 2026-12-11T09:19:37+00:00
  - Link: https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html
  - Summary: A security flaw impacting Microsoft SharePoint Server was exploited as a zero-day by a suspected China-nexus cyber espionage cluster dubbed Plume Castle (formerly UNC6851) two months before it was patched by Microsoft. That's according to new findings from Google Threat Intelligence Group (GTIG) and Mandiant, which attributed the group to multiple months-long intrusions targeting

### Cluster ae8b5d2517 — score 27

- Title: Microsoft Patch Tuesday for December 2026 — Snort rules and prominent vulnerabilities
- Source: Cisco Talos (threat_research_primary)
- Published: 2026-12-08T21:47:53+00:00
- Link: https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Azure, Cisco
- cve_ids: CVE-2026-116709, CVE-2026-118284, CVE-2026-130134, CVE-2026-139934, CVE-2026-145693
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Azure, Cisco
- cve_ids: CVE-2026-145693, CVE-2026-139934, CVE-2026-130134, CVE-2026-116709, CVE-2026-118284
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Microsoft has released its monthly security update for December 2026, which includes 1330 vulnerabilities affecting a range of products, including 108 that Microsoft marked as "critical." Microsoft notes that 2 of the vulnerabilities disclosed this month have been exploited in the wild.
```

#### Full body

```
Microsoft Patch Tuesday for December 2026 — Snort rules and prominent vulnerabilities By Cisco Talos Tuesday, December 8, 2026 16:47 Patch Tuesday Microsoft has released its monthly security update for December 2026, which includes 1330 vulnerabilities affecting a range of products, including 108 that Microsoft marked as "critical." Microsoft notes that 2 of the vulnerabilities disclosed this month have been exploited in the wild. CVE-2026-145693 in Microsoft Exchange Server is described by Microsoft as follows: Improper neutralization of input during web page generation ('cross-site scripting') in Microsoft Exchange Server allows an unauthorized attacker to perform spoofing over a network. It has a CVSS base score of 9.3. Microsoft says a security update is forthcoming; its Exchange Team mitigation guidance describes the available interim measures. CVE-2026-139934 is an elevation of privilege vulnerability in Azure API Management. Incorrect authorization in Azure API Management allows an unauthorized attacker to elevate privileges over a network. It has a CVSS base score of 9.8. Out of 108 "critical" vulnerabilities, 79 are remote code execution (RCE) vulnerabilities. Microsoft considers exploitation of the following vulnerabilities more likely. CVE-2026-130134 is a remote code execution vulnerability in Microsoft Office Visio. Incorrect type conversion or cast in Microsoft Office Visio allows an unauthorized attacker to execute code over a network. It has a CVSS base score of 9.8. Microsoft identified vulnerabilities in Windows Hyper-V: CVE-2026-116709 , CVE-2026-118284 , CVE-2026-122203 , CVE-2026-122272 , CVE-2026-122200 , CVE-2026-122209 , CVE-2026-128272 , CVE-2026-125611 , CVE-2026-144368 and CVE-2026-144367 . CVE-2026-116709 is a remote code execution vulnerability in Windows Hyper-V. Use after free in Windows Hyper-V allows an authorized attacker to execute code locally. It has a CVSS base score of 7.5. CVE-2026-118284 is a remote code execution vulnerability in Windows Hyper-V. Use after free in Windows Hyper-V allows an authorized attacker to execute code locally. It has a CVSS base score of 7.5. CVE-2026-122203 is a remote code execution vulnerability in Windows Hyper-V. Use after free in Windows Hyper-V allows an authorized attacker to execute code locally. It has a CVSS base score of 7.5. CVE-2026-122272 is a remote code execution vulnerability in Windows Hyper-V. Concurrent execution using shared resource with improper synchronization ('race condition') in Windows Hyper-V allows an authorized attacker to execute code locally. Microsoft lists Use After Free. It has a CVSS base score of 7.0. CVE-2026-122200 is a remote code execution vulnerability in Windows Hyper-V. Heap-based buffer overflow in Windows Hyper-V allows an authorized attacker to execute code locally. It has a CVSS base score of 7.5. CVE-2026-122209 is a remote code execution vulnerability in Windows Hyper-V. Release of invalid pointer or reference in Windows Hyper-V allows an authorized attacker to execute code locally. It has a CVSS base score of 7.5. CVE-2026-128272 is an elevation of privilege vulnerability in Windows Hyper-V. Use after free in Windows Hyper-V allows an authorized attacker to elevate privileges locally. It has a CVSS base score of 7.5. CVE-2026-125611 is an elevation of privilege vulnerability in Windows Hyper-V. Use after free in Windows Hyper-V allows an authorized attacker to elevate privileges locally. Microsoft lists Untrusted Pointer Dereference. It has a CVSS base score of 7.0. CVE-2026-144368 is an elevation of privilege vulnerability in Windows Hyper-V. Use after free in Windows Hyper-V allows an authorized attacker to elevate privileges over a network. It has a CVSS base score of 8.0. CVE-2026-144367 is an elevation of privilege vulnerability in Windows Hyper-V. Heap-based buffer overflow in Windows Hyper-V allows an authorized attacker to elevate privileges locally. It has a CVSS base score of 7.5. CVE-2026-122215 is
```

#### Corroborating sources (1)

- **Cisco Talos** (threat_research_primary)
  - Title: Microsoft Patch Tuesday for December 2026 — Snort rules and prominent vulnerabilities
  - Published: 2026-12-08T21:47:53+00:00
  - Link: https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - Summary: Microsoft has released its monthly security update for December 2026, which includes 1330 vulnerabilities affecting a range of products, including 108 that Microsoft marked as "critical." Microsoft notes that 2 of the vulnerabilities disclosed this month have been exploited in the wild.

### Cluster 5bc91ef5d5 — score 26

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

### Cluster d1b54deba8 — score 26

- Title: Siemens SENTRON 7KT PAC1261 Data Manager
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-11
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-98432, Linux kernel

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- affected_products: Linux kernel
- cve_ids: CVE-2026-98432
- urgency_signals: no_patch_yet, preauth_unauth
- content_type: news_report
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

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SENTRON 7KT PAC1261 Data Manager
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-11
  - Summary: View CSAF Summary SENTRON 7KT PAC1261 Data Manager is affected by CVE-2026-98432. The vulnerability is a use-after-free in the Linux kernel’s IPv4 TCP connection handling that could allow an unauthenticated remote attacker to cause memory corruption, a denial of service, or potentially execute arbitrary code. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SENTRON 7KT PAC1261 Data Manager are affected: SENTRON 7KT PAC1261 Data Manager vers:all/* (CVE-2026-98432) CVSS Vendor Equipment v3 9.8 Siemens SENTRON 7KT PAC1261 Data Manager 1 Vulnerability Use After Free Background Critical Infrastructure Sectors: Energy, Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-98432 In the Linux kernel, the following vulnerability has been resolved: ipv4: free inet_opt and ireq_opt after an RCU grace period tcp_v4_syn_recv_sock() transf
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Two New Linux TCP/IP Bugs Give a Low-Privilege Account Root Without a User Namespace
  - Published: 2026-12-10T16:23:21+00:00
  - Link: https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html
  - Summary: Two flaws in the Linux kernel's TCP/IP code can let an ordinary local user gain root on an unpatched machine, security researcher Hyunwoo Kim reported yesterday. His exploits did not need a user namespace, a kernel feature that defenders often restrict to make this kind of attack harder. Fixes for both are already in the main Linux branches. The flaws sit in how the kernel handles network

### Cluster d0a0952e03 — score 25

- Title: F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-10T06:25:53+00:00
- Link: https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-144435, F5 BIG-IP

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, web_shell_backdoor
- affected_industries: government
- affected_products: F5 BIG-IP, Fortinet, Palo Alto Networks
- cve_ids: CVE-2026-144435, CVE-2026-145717
- urgency_signals: actively_exploited, emergency_patch, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach, web_shell_backdoor, active_exploitation
- affected_industries: government
- affected_products: Palo Alto Networks, Fortinet, F5 BIG-IP
- cve_ids: CVE-2026-144435, CVE-2026-145717
- urgency_signals: actively_exploited, preauth_unauth, emergency_patch
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Two security vulnerabilities impacting F5 BIG-IP Access Policy Manager (APM), AI Guardrails, and AI Red Team have come under active exploitation, F5 said Wednesday. The first of the two flaws is CVE-2026-144435 (CVSS v3 score: 6.5/CVSS v4 score: 8.5), which affects the Web Interface of F5 AI Guardrails and F5 AI Red Team. "When the CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL configuration is set
```

#### Full body

```
F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability  Ravie Lakshmanan  Dec 10, 2026 Network Security / Vulnerability Two security vulnerabilities impacting F5 BIG-IP Access Policy Manager (APM), AI Guardrails, and AI Red Team have come under active exploitation, F5 said Wednesday. The first of the two flaws is CVE-2026-144435 (CVSS v3 score: 6.5/CVSS v4 score: 8.5), which affects the Web Interface of F5 AI Guardrails and F5 AI Red Team. "When the CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL configuration is set to the non-default value of True, an authenticated attacker with high-level administrative access to the AI Guardrails and Red Team web interface may be able to send HTTP requests to services on the local network," F5 said in a Wednesday advisory. "This vulnerability may allow an authenticated attacker with high-level administrative access to the AI Guardrails and Red Team web interface to access HTTP services on the local network." The issue, which impacts versions from 10.102.0 through 10.160.5, has been patched in version 10.160.5.1. The second vulnerability relates to an arbitrary code execution bug in BIG-IP APM ( CVE-2026-145717 , CVSS v3 score: 9.8/CVSS v4 score: 9.3) that could allow an unauthenticated remote attacker to make the Traffic Management Microkernel (TMM) run attacker-supplied code when the appliance is provisioned and a Virtual Desktop Infrastructure (VDI) profile is configured. The shortcoming affects the following versions of BIG-IP APM - 21.1.0 - Fixed in Hotfix-BIGIP-21.1.0.4.0.48.3-ENG.iso 17.5.0 - 17.5.1 - Fixed in Hotfix-BIGIP-17.5.1.11.0.177.12-ENG.iso and Hotfix-BIGIP-17.5.1.10.0.104.35-ENG.iso 17.1.0 - 17.1.3 - Fixed in Hotfix-BIGIP-17.1.3.7.0.57.4-ENG.iso and Hotfix-BIGIP-17.1.3.6.0.17.20-ENG.iso In both cases, F5 said "we have learned that this vulnerability has been exploited" but did not share any further details of the activity, who may be behind it, and the scale of those efforts. On December 9, 2026, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added both flaws to its Known Exploited Vulnerabilities ( KEV ) catalog, requiring Federal Civilian Executive Branch (FCEB) agencies to apply the fixes for CVE-2026-145717 by December 12, 2026, and for CVE-2026-144435 by December 23, 2026. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  artificial intelligence , CISA , F5 , network security , remote code execution , Vulnerability ⚡ Top Stories This Week Microsoft Details ShadowWraith Windows Backdoor That Compiles and Runs C# in Memory Hackers Begin Probing Microsoft IIS2Bleed Flaw as NemesIIS Attacks Hit Over 3,200 Servers GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories GitLab Quietly Shipped Hidden Instructions for AI Agents, Pointing Them to a File It Controls Citrix Patches Six Critical NetScaler Flaws That Could Allow RCE and Authentication Bypass Microsoft Issues Emergency Patch for Another Actively Exploited IIS RCE Vulnerability Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation Palo Alto Networks Warns of Exploited PAN-OS SAML Flaw That Can Disrupt Firewalls ThreatsDay: NVIDIA Zero-Click RCE, Linux Backdoor Returns, Antivirus-Killing Driver + 18 More Stories Two New Linux TCP/IP Bugs Give a Low-Privilege Account Root Without a User Namespace Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts Apache Patches Critical HTTP/2 Flaw That Could Allow RCE on Servers Using Reverse DNS Lookups F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability 26-Year-Old glibc Flaw Could Let Local Attackers Escalate Privileges on Ubuntu and Debian IIS2Bleed: Researchers Turn 7.5-Rated Windows Flaw Into Unauthenticated RCE on IIS Servers Microsoft Patches Critical ASP.NET Flaw (9.8) En
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability
  - Published: 2026-12-10T06:25:53+00:00
  - Link: https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html
  - Summary: Two security vulnerabilities impacting F5 BIG-IP Access Policy Manager (APM), AI Guardrails, and AI Red Team have come under active exploitation, F5 said Wednesday. The first of the two flaws is CVE-2026-144435 (CVSS v3 score: 6.5/CVSS v4 score: 8.5), which affects the Web Interface of F5 AI Guardrails and F5 AI Red Team. "When the CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL configuration is set

### Cluster e76e1f82de — score 23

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

### Cluster 70dd5213bc — score 22

- Title: Schneider Electric Google Brotli Decoder
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-03
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-111497

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-105482, CVE-2026-105483, CVE-2026-106069, CVE-2026-111497
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government, tier_5_chatter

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

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: Schneider Electric Google Brotli Decoder
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-03
  - Summary: View CSAF Summary Schneider Electric is aware of a critical vulnerability, commonly referred to as Node2Shell, Brotli2Shell, HTTP2Shell, or Broccoli2Shell, affecting the Google Brotli decompression library. This vulnerability impacts several third-party software components, including Node.js and Microsoft .NET, used in Schneider Electric products. Successful exploitation of this vulnerability could allow an unauthenticated attacker to cause a denial of service, disclose sensitive information, or potentially execute arbitrary code. This could result in disruption of normal system operations, reduced product availability, or compromise of affected systems. Schneider Electric has identified potentially affected products and is providing remediation and mitigation guidance to help customers reduce their exposure. The following versions of Schneider Electric Google Brotli Decoder are affected: CIPOptimize vers:intdot/25.1|26.1 (CVE-2026-111497) Easy Modicon M310 vers:all/* (CVE-2026-111497)
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Vulnerabilities in Node.js and Brotli Affecting Cisco Products: October 2026
  - Published: 2026-12-09T18:24:24+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-oct2026-node-js-Jj3SQ19u?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20Node.js%20and%20Brotli%20Affecting%20Cisco%20Products:%20October%202026%26vs_k=1
  - Summary: On October 21, 2026, Node.js announced the availability of fixes for multiple vulnerabilities across the following supported release lines: 22.x, 24.x, and 26.x. These vulnerabilities impact critical operations such as the Brotli decoder, DNS resolution, and TLS certificate validation. The vulnerabilities pose risks for remote code execution and traffic interception. For more information, see Node.js Security Release . The following vulnerabilities have a Security Impact Rating (SIR) of High and are addressed in this advisory: CVE-2026-111497 - Brotli decoder out-of-bounds write; potential remote code execution CVE-2026-105482 - DNS resolution truncation involving embedded NUL characters CVE-2026-105483 - TLS hostname validation bypass using fullwidth IP digits CVE-2026-106069 - TLS hostname validation bypass with noncanonical IP addresses For information about Splunk products and offerings, including AppDynamics, see Vulnerabilities in Node.js (CVE-2026-111497, CVE-2026-105482, CVE-20

### Cluster 42c0f513dc — score 22

- Title: Siemens Private Mendix Platform
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-09
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-114938

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-114938
- urgency_signals: preauth_unauth, zero_day
- content_type: news_report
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
- **Zscaler Blog** (vendor_research_secondary)
  - Title: Zscaler CXO Monthly Roundup | November 2026
  - Published: 2026-12-09T23:13:39+00:00
  - Link: https://www.zscaler.com/blogs/cxo-insights/zscaler-cxo-monthly-roundup-november-2026
  - Summary: IntroductionThe CXO Monthly Roundup provides the latest Zscaler ThreatLabz research, alongside insights into other cybersecurity-related subjects that matter to technology executives.In this month’s roundup, I discuss the growing urgency of post-quantum cryptography (PQC) migration and outline an executive roadmap for navigating this transition. I also examine the rise of AI-assisted attacks involving Agentic Offensive Frameworks (AOFs), and share new ThreatLabz research on the evolving IoT threat landscape. I also talk about two zero-day vulnerabilities: Java4Shell (CVE-2026-114938) and an exploited Optimizely vulnerability that enables malicious JavaScript injection. I also offer my perspective on building resilience into enterprise security architectures. Post-Quantum Cryptography: The Time To Act Is NowIn a recent article, Preparing For The Quantum Era: An Executive Roadmap For Post-Quantum Cryptography, we examine the growing urgency of post-quantum cryptography (PQC) migration. W

### Cluster 6b26bd3c90 — score 22

- Title: Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530
- Source: ThreatMon (vendor_research_secondary)
- Published: 2026-12-14T09:18:26+00:00
- Link: https://threatmon.io/cisco-secure-email-gateway-rce-cve-2026-131530/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 4
- Strong signals: CVE-2026-131530, Cisco

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Cisco
- cve_ids: CVE-2026-131530
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Cisco
- cve_ids: CVE-2026-131530
- urgency_signals: actively_exploited, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
A specially crafted email can lead to root-level command execution in Cisco Secure Email Gateway. ThreatMon examines CVE-2026-131530, its exploitation mechanism and associated security risks. The post Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530 appeared first on ThreatMon .
```

#### Full body

```
Skip to content Blog December 14, 2026 Vulnerability Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530 Cisco has disclosed a code-injection vulnerability in the Anti-Spam engine of Cisco Secure Email Gateway . A remote, unauthenticated attacker may be able to deliver a specially crafted email that results in arbitrary command execution with root privileges on an affected appliance. Cisco has also confirmed that the vulnerability is being actively exploited . CVE-2026-131530 — Vulnerability identifier · CWE-95 6.5 / 10 — CVSS v3.1 base score Critical — Cisco Security Impact Rating Published on December 9, 2026, Cisco’s advisory describes insufficient protections in the email-header parsing logic of the Anti-Spam engine in Cisco AsyncOS Software for Cisco Secure Email Gateway. The issue can be triggered by a crafted message containing arbitrary code concealed in certain SMTP headers. Successful exploitation may lead to root-level command execution on the underlying operating system. Cisco’s Product Security Incident Response Team (PSIRT) stated that it became aware of active exploitation in December 2026. The vulnerability was also added to CISA’s Known Exploited Vulnerabilities (KEV) Catalog on December 9, 2026. Severity context Cisco lists a CVSS v3.1 base score of 6.5, while assigning the advisory a Critical Security Impact Rating (SIR). Cisco explains that the overall impact comes from a chain of weaknesses that individually rate no higher than Medium but can combine to provide root-level access. These are two different rating fields and should not be presented as a CVSS 9.x vulnerability. Key Findings Vulnerability: CVE-2026-131530, CWE-95 Improper Neutralization of Directives in Dynamically Evaluated Code. Attack vector: A remote, unauthenticated attacker sends a specially crafted email containing code hidden in certain SMTP headers through an affected gateway. Impact: Arbitrary command execution with root privileges on the appliance’s underlying operating system. Affected component: Cisco AsyncOS Anti-Spam engine versions earlier than 3.13.3-118. Exploitation status: Cisco PSIRT became aware of active exploitation in December 2026; CISA added the CVE to KEV on December 9. Cluster risk: Private SSH keys used for authentication between cluster members may be exposed after a successful compromise, potentially putting other members at risk. Remediation: Anti-Spam engine 3.13.3-118 and later contain the fix. Cisco says there is no workaround that addresses the vulnerability. Who Is Affected? The vulnerability affects physical and virtual Cisco Secure Email Gateway appliances running an Anti-Spam engine earlier than 3.13.3-118. Cisco states that this applies regardless of device configuration. The affected component is the Anti-Spam engine, so checking only the appliance’s AsyncOS version is not sufficient; administrators should verify the engine version directly. Product Status Notes Cisco Secure Email Gateway — physical Affected Anti-Spam engine earlier than 3.13.3-118. Cisco Secure Email Gateway — virtual Affected Anti-Spam engine earlier than 3.13.3-118. Cisco Secure Email Cloud Gateway Cisco-managed remediation Cisco says the fixed engine has been deployed through its standard upgrade process; no customer action is required. Cisco directly contacted customers where possible compromise indicators were found. Cisco Secure Email and Web Manager Not affected Explicitly listed by Cisco as not affected. Cisco Secure Web Appliance Not affected Explicitly listed by Cisco as not affected. antispamstatus ironport # Or, when Cisco Intelligent Multi-Scan is in use: antispamstatus multiscan Versions earlier than 3.13.3-118 are vulnerable. Cisco’s advisory gives 3.13.3-107_1 as an example of an affected version. Risk Matrix by Deployment Type Deployment Assessment Recommended response On-premises physical appliance Potentially affected when the engine is below 3.13.3-118. Verify the engine version and update
```

#### Corroborating sources (4)

- **ThreatMon** (vendor_research_secondary)
  - Title: Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530
  - Published: 2026-12-14T09:18:26+00:00
  - Link: https://threatmon.io/cisco-secure-email-gateway-rce-cve-2026-131530/
  - Summary: A specially crafted email can lead to root-level command execution in Cisco Secure Email Gateway. ThreatMon examines CVE-2026-131530, its exploitation mechanism and associated security risks. The post Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530 appeared first on ThreatMon .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Cisco Secure Email Gateway Flaw That Can Grant Full Root Access
  - Published: 2026-12-10T06:20:08+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html
  - Summary: Cisco has released security updates for a Critical-severity security flaw impacting Secure Email Gateway that has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-131530 (CVSS score: 6.5), is a case of code injection impacting the Anti-Spam engine of Cisco AsyncOS Software for Cisco Secure Email Gateway that could allow an unauthenticated, remote attacker to
- **Security Risk Advisors** (detection_response_operations)
  - Title: Cisco Confirms Active Exploitation of Secure Email Gateway Flaw That Can Grant Root Access (CVE-2026-131530)
  - Published: 2026-12-10T21:22:25+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW#new_tab
  - Summary: Cisco confirms active exploitation of CVE-2026-131530. A crafted email can give an attacker root access to a vulnerable Secure Email Gateway before anyone opens it. Verify Anti-Spam engine 3.13.3-118 or later and check every cluster member for signs of compromise. The post Cisco Confirms Active Exploitation of Secure Email Gateway Flaw That Can Grant Root Access (CVE-2026-131530) appeared first on Security Risk Advisors .
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco Secure Email Gateway Code Injection Vulnerability
  - Published: 2026-12-09T16:00:00+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Email%20Gateway%20Code%20Injection%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the Anti-Spam engine of Cisco AsyncOS Software for Cisco Secure Email Gateway could allow an unauthenticated, remote attacker to inject arbitrary code and execute arbitrary commands with root privileges on the underlying operating system. This vulnerability is due to insufficient protections in the email headers parsing logic. An attacker could exploit this vulnerability by sending a crafted email message that contains arbitrary code hidden in certain SMTP headers through an affected device. A successful exploit could allow the attacker to inject arbitrary code, leading to command execution with root privileges on the underlying operating system. Note: Cisco has assigned this security advisory a Security Impact Rating (SIR) of Critical rather than Medium as the score indicates. The overall impact is the result of a chain of weaknesses that are individually evaluated at most as Medium and that, if combined, could result in an attacker elevating privileges to root . Th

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

### Cluster 51740b360b — score 20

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

### Cluster 856d124928 — score 20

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

### Cluster 375904b455 — score 20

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

### Cluster bb522fb571 — score 20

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

### Cluster 27bd5fff19 — score 20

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

### Cluster 310c2fc1e7 — score 20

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

### Cluster 46ad1648eb — score 20

- Title: 🚩 PLUME CASTLE Deploys FLASHHILL NetScaler Bootkit and COLDSTART Memory-Only Framework in PRC-Nexus Espionage Campaign
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-11T20:50:26+00:00
- Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-56164, Microsoft SharePoint

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, web_shell_backdoor, zero_day
- actor_attribution: UNC6851
- affected_industries: aviation_defense, telecommunications
- affected_products: Citrix, Google Cloud, Microsoft SharePoint
- cve_ids: CVE-2026-56164
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, apt_espionage, web_shell_backdoor
- actor_attribution: UNC6851
- affected_industries: telecommunications, aviation_defense
- affected_products: Microsoft SharePoint, Citrix
- cve_ids: CVE-2026-56164
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
PLUME CASTLE, a suspected PRC-nexus espionage cluster, runs the FLASHHILL NetScaler bootkit and COLDSTART memory-only framework, exploiting SharePoint zero-day CVE-2026-56164. #ThreatIntel #Espionage The post 🚩 PLUME CASTLE Deploys FLASHHILL NetScaler Bootkit and COLDSTART Memory-Only Framework in PRC-Nexus Espionage Campaign appeared first on Security Risk Advisors .
```

#### Full body

```
Threat Intelligence From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework December 10, 2026 Google Threat Intelligence Group Mandiant Google Threat Intelligence Visibility and context on the threats that matter most. Contact Us & Get a Demo Written by: Chris Eastwood, Jayson Frost, John Palmisano, Mike Hunhoff, Mike Stokkel, Nicole JeNaye, Paul Tarter, Tufail Ahmed Introduction Between July 2025 and July 2026, Google Threat Intelligence Group (GTIG) and Mandiant Consulting investigated multiple months-long intrusions conducted by a suspected People’s Republic of China (PRC)-nexus cyber espionage cluster PLUME CASTLE (formerly tracked as UNC6851). These operations showcase some of the most technically disciplined, low-footprint espionage tradecraft GTIG has observed from a PRC-nexus actor. In addition to exploiting a zero-day vulnerability, PLUME CASTLE’s campaigns are highly persistent; standard patching or rebooting alone will not evict the threat actor once access is established. Identified intrusions targeted telecommunications, aerospace, and other organizations in North America and Europe. The stealthy tradecraft, long-term access, and theft of data including intellectual property from select targets suggest that the threat group’s primary motivation is intelligence gathering, rather than financially motivated cyber crime. Rather than relying on off-the-shelf post-exploitation frameworks or disk-resident backdoors, PLUME CASTLE engineered a custom, cross-platform malware ecosystem designed to operate at the FreeBSD bootloader level on Citrix NetScaler perimeter appliances, which means it will evade conventional endpoint detection and response (EDR) controls while surviving system reboots, configuration resets, application patching, and appliance firmware upgrades. On Windows servers, the threat actor operated primarily in volatile process memory, which allowed them to largely evade EDR detection. Mandiant also identified PLUME CASTLE exploiting Microsoft SharePoint authentication bypass vulnerability CVE-2026-56164 as a zero-day in May 2026 (prior to Microsoft's July 2026 security update) to re-establish fileless access to previously compromised and recently patched SharePoint servers. Mandiant submitted details regarding the zero-day flaw to Microsoft, prompting the issuance of an official security bulletin . This blog post demonstrates the technical sophistication and espionage tradecraft of PLUME CASTLE operations through the intrusion lifecycle across SharePoint and NetScaler environments and examines the technical capabilities of dozens of distinct malware families. We also provide actionable remediation and hunting guidance for defenders. PLUME CASTLE GTIG assesses with high confidence that the activity described in this report was conducted by PLUME CASTLE, a suspected PRC-nexus cyber espionage cluster distinguished by disciplined operational security, extended dwell times, and custom cross-platform tooling designed to evade EDR controls. Across observed intrusions, PLUME CASTLE paired zero-day and n-day perimeter exploitation with the firmware-upgrade-resistant FLASHHILL bootkit. We also observed the threat actor pause operations when potential detection was suspected, before returning to sustain covert collection of sensitive intellectual property and enterprise data. GTIG links these intrusions based on shared deployment of the custom COLDSTART malware framework across Internet Information Services (IIS) and Windows Remote Management (WinRM) hosts, consistent ASP.NET cryptographic key-harvesting and webshell tradecraft (PEATWIRE, FLOATWIRE, and PHASEWIRE), and identical fileless PowerShell deserialization and telemetry-evading stagers. PLUME CASTLE activity overlaps with activity Microsoft tracks as Storm-2562. Threat Detail PLUME CASTLE demonstrated two primary edge-to-core intrusion patterns across Mandiant incident response engagements:
```

#### Corroborating sources (2)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 PLUME CASTLE Deploys FLASHHILL NetScaler Bootkit and COLDSTART Memory-Only Framework in PRC-Nexus Espionage Campaign
  - Published: 2026-12-11T20:50:26+00:00
  - Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework
  - Summary: PLUME CASTLE, a suspected PRC-nexus espionage cluster, runs the FLASHHILL NetScaler bootkit and COLDSTART memory-only framework, exploiting SharePoint zero-day CVE-2026-56164. #ThreatIntel #Espionage The post 🚩 PLUME CASTLE Deploys FLASHHILL NetScaler Bootkit and COLDSTART Memory-Only Framework in PRC-Nexus Espionage Campaign appeared first on Security Risk Advisors .
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: China-Linked Hackers Exploit Microsoft SharePoint Bug Two Months Before Patch
  - Published: 2026-12-11T13:15:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/china-hackers-exploit-microsoft/
  - Summary: Google Cloud researchers attributed a series of intrusions into North American and European organizations to a China-nexus group it tracks as Plume Castle

### Cluster d0d3f3bf3c — score 19

- Title: Ivanti security advisory (AV26-1242)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-08T19:06:37+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Ivanti

#### Cluster taxonomy (union across members)
- affected_products: Ivanti
- cve_ids: CVE-2026-141275, CVE-2026-142393
- urgency_signals: critical_cvss
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_products: Ivanti
- cve_ids: CVE-2026-141275, CVE-2026-142393
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Ivanti security advisory (AV26-1242) Serial number: AV26-1242 Date: December 8, 2026 As of December 8, 2026, Ivanti is affected by vulnerabilities in the following products: IT Service Management Prior to 2026.3.1.3 Ivanti IT Service Management (On-Prem) Prior to 2025.3 Nov 2026 Security Patch Prior to 2025.4 Nov 2026 Security Patch Prior to 2026.1 Nov 2026 Security Patch Prior to 2026.2 Nov 2026 Security Patch Virtual Traffic Manager Prior to 22.9R7 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security Advisory Ivanti ITSM (Multiple CVEs) Security Advisory Ivanti Virtual Traffic Manager (CVE-2026-141275, CVE-2026-142393) Ivanti Security Advisories Date modified: 2026-12-08
```

#### Corroborating sources (2)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Ivanti security advisory (AV26-1242)
  - Published: 2026-12-08T19:06:37+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw
  - Published: 2026-12-10T06:41:22+00:00
  - Link: https://thehackernews.com/2026/12/attackers-target-ivanti-itsm-just-one.html
  - Summary: Threat actors have been observed attempting to break into Ivanti IT Service Management (ITSM) and execute arbitrary code, according to telemetry data from Previdian. The threat intelligence firm said it observed an exploitation attempt targeting Ivanti ITSM through its global honeypot network. The activity took the form of a crafted HTTP POST request containing a JSON-based .NET

### Cluster 420199320c — score 18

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

### Cluster 50dfdcd7c8 — score 18

- Title: NemesiIIS Malware Upload, (Thu, Dec 10th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-12-11T00:04:25+00:00
- Link: https://isc.sans.edu/diary/rss/33602
- Fetch status: fetch_failed:HTTPError
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: emergency_patch
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- urgency_signals: emergency_patch
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
Just saw this malware upload hit our honeypot. For the prior update, including links to the new Microsoft emergency patch, see Thursday&#;x26;#;39;s earlier diary .
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: NemesiIIS Malware Upload, (Thu, Dec 10th)
  - Published: 2026-12-11T00:04:25+00:00
  - Link: https://isc.sans.edu/diary/rss/33602
  - Summary: Just saw this malware upload hit our honeypot. For the prior update, including links to the new Microsoft emergency patch, see Thursday&#;x26;#;39;s earlier diary .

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
Pwned as intended: weaponizing documentation at scale Zakhar Fedotkin Researcher @zakfedotkin Published: Saturday, 12 December 2026 at 17:00 UTC Updated: Tuesday, 15 December 2026 at 13:09 UTC TLDR This research uncovers a series of common infrastructure misconfigurations that lead to severe security vulnerabilities: authentication bypass through Akamai Pragma variable disclosure, platform-wide XSS by chaining Akamai EdgeWorkers SSRF with a CSP bypass, and full read/write access to cloud storage through Akamai NetStorage misconfigurations, DoS and blind XSS through Envoy internal headers, XSS through AWS S3 GetObject response overrides. Table of contents AWS S3 GetObject Methodology Case study: Envoy internal requests Case Study: Akamai environment variables EdgeWorkers script debugging EdgeWorkers SSRF Bypassing Content Security Policy Full control over the failover response NetStorage API keys exposure Open-Source Tool Defence and Takeaways AWS S3 GetObject While working on my " Bypassing WAFs with the phantom $Version cookie " research, I came across a library that uses HTTP query parameters to control AWS S3 response headers such as Content-Type, Cache-Control, etc. The AWS documentation includes a warning about this behavior: When you use these parameters, you must sign the request by using either an Authorization header or a presigned URL. These parameters cannot be used with an unsigned (anonymous) request. This gave me an idea: what if a proxy sitting in front of AWS S3 signs arbitrary GetObject requests using its own credentials? To test this hypothesis, I created a simple scan check that sends GET requests with the response-content-type parameter to identify websites that support this feature. Surprisingly, it worked on a large number of targets. Let's take this hilarious example from a banking application, where we can turn a harmless JavaScript file into an HTML page that triggers an alert with a single request: GET /vendor.js? response-content-type=text/html HTTP/1.1 You may wonder how this works. And the answer is AngularJS. An old version of the framework literally contains an XSS gadget in its string constants: inertBodyElement.innerHTML = '<svg><p><style><img src="</style><img src=x onerror= alert(1) //">' ; Because we control the response Content-Type, the browser interprets the JavaScript file as HTML and executes the alert() function. Of course, triggering an alert in a JavaScript bundle is relatively harmless by itself. However, the impact becomes much more serious when applications store user-controlled content on cloud storage services such as AWS S3 and proxy blindly sign arbitrary URL parameters. Let's take a look at file upload case study. Server generates the download link to the file in format: Location: https://redacted.com/attachment/<id>?response-content-disposition=attachment;filename=file&response-content-type=application/octet-stream Normally, when a user clicks the link, the browser downloads the file. However, response header overrides can change this behavior and cause the browser to render the file as HTML instead. By itself, this might not look particularly dangerous. But there is another infrastructure component involved - Varnish. The interesting part is that the response override parameters are excluded from the cache key, even though they change the response. As a result, the modified by parameters response-content-disposition=inline and response-content-type=text/html a response can be cached and served to other users visiting the original release asset URL. GET /attachment/<id> Host: redacted.com HTTP/2 200 OK Via: 1.1 varnish, 1.1 varnish X-Cache: HIT, HIT Content-Disposition: inline Content-Type: text/html file content here... While AWS restricts response overrides to a predefined set of headers, Wasabi takes this feature to a whole new level. According to its documentation : Any header in the GET object request that starts with "response-" will be returned as a response header (m
```

#### Corroborating sources (1)

- **PortSwigger Research** (offensive_vulnerability_research)
  - Title: Pwned as intended: weaponizing documentation at scale
  - Published: 2026-12-12T17:00:00+00:00
  - Link: https://portswigger.net/research/pwned-as-intended
  - Summary: TLDR This research uncovers a series of common infrastructure misconfigurations that lead to severe security vulnerabilities: authentication bypass through Akamai Pragma variable disclosure, platform-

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

### Cluster c00d32730e — score 18

- Title: Microsoft Patches 1,300+ Flaws, Warns of Exchange Zero-Day
- Source: Krebs on Security (practitioner_analysis)
- Published: 2026-12-09T00:42:14+00:00
- Link: https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- affected_products: Azure, Ivanti
- cve_ids: CVE-2026-139934, CVE-2026-142748, CVE-2026-145693, CVE-2026-145705, CVE-2026-42897
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_3_analysis

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_products: Azure, Ivanti
- cve_ids: CVE-2026-145693, CVE-2026-42897, CVE-2026-139934, CVE-2026-145705, CVE-2026-142748
- urgency_signals: actively_exploited, zero_day, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_3_analysis

#### Summary

```
Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes.
```

#### Full body

```
Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes. Shutterstock.com: @awstoys. The closing Patch Tuesday for 2026 addressed at least 1,326 vulnerabilities, including 105 Microsoft rated “critical,” meaning attackers can exploit them to seize remote control over a vulnerable system with little or no help from users. Microsoft disclosed on Sunday, December 6 that attackers are exploiting a cross-site scripting bug in Outlook Web Access ( CVE-2026-145693 ). Adam Barnett at Rapid7 said an attacker could exploit the flaw by sending an email with a malicious script to an Exchange Server, hoping that a user will then view the email using Outlook on the Web (OWA). Once the malicious email is viewed, the attacker can read or send mail as the victim. Chris Goettl , vice president of product management at Ivanti , said Microsoft has re-enabled the temporary mitigation it used for a previous Exchange zero-day in July ( CVE-2026-42897 ) and has given no date for a permanent fix. He noted that Microsoft’s mitigation has known side effects: printing calendars from Outlook Web Access stops working, inline images may not display, published calendars may return an HTTP 500 error, and the OWACalendar.Proxy health check may show as unhealthy. “The catch [is] admins were told to remove that mitigation after July’s update, and a mitigation that was blocked won’t come back on its own,” Goettl said. “The first job is checking each server’s mitigation status. Exchange Server 2016 and 2019 won’t get a fix at all, and Microsoft’s advice is to consider them permanently vulnerable.” Another catch this month is CVE-2026-139934 , an Azure API Management vulnerability that earned a 9.8 CVSS (severity) score and was being actively exploited. Microsoft has issued a fix for the flaw, but attackers have used it to steal API credentials, and those will require rotating for affected organizations. Microsoft credits advancements in artificial intelligence for a recent spate of massive Patch Tuesdays, with what used to be a yearly record becoming the average monthly patch count. “If the rate of the last few months of this year continues (~1,269 CVEs per month), 2027 is likely to see anywhere between 12,000 to 15,000 CVEs patched,” wrote Satnam Narang , senior staff researcher engineer at Tenable, noting that the total number of known exploited vulnerabilities is comparatively low. “While we are certainly floored by the sheer number of CVEs patched each month, the actual number of CVEs that impact most organizations remains smaller by comparison.” The SANS Internet Storm Center calls attention to CVE-2026-145705 , a patch for the so-called “ iisbleed ” vulnerability that makes it simple to obtain secrets like web.config from Microsoft IIS servers. For anyone interested, SANS has a clickable list of all Microsoft updates released today, indexed by severity. As always, please don’t neglect to back up your system and or data (ideally, before installing 1,300+ patches), and please leave a note in the comments about any difficulties applying updates from December’s Patch Tuesday. Update, Dec. 9, 10:01 p.m. ET: Security experts are warning about mass exploitation of a severe flaw in Microsoft’s ASP.NET framework ( CVE-2026-142748 ) that allows unauthenticated remote code execution. CrowdStrike reports that threat actors are leveraging a public exploit to acquire ASP.NET machine keys that can provide persistent access to a server. “Patching does not prevent threat actors from regaining access to a server via machine keys,” Crowdstrike wrote. “If a compromise occurs or is suspected, rotating machine keys is highly recommended.”
```

#### Corroborating sources (1)

- **Krebs on Security** (practitioner_analysis)
  - Title: Microsoft Patches 1,300+ Flaws, Warns of Exchange Zero-Day
  - Published: 2026-12-09T00:42:14+00:00
  - Link: https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/
  - Summary: Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes.

### Cluster e3911e3f54 — score 18

- Title: CVE-2026-125590 Azure CLI Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-11T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125590
- Fetch status: ok
- Member count: 4
- Corroborating source count: 2
- Strong signals: Azure, CVE-2026-125590

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_products: AWS, Azure, Google Cloud, Kubernetes
- cve_ids: CVE-2026-125590, CVE-2026-126522, CVE-2026-129747, CVE-2026-134908, CVE-2026-136558
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_5_chatter

#### Primary article taxonomy
- affected_products: Azure
- cve_ids: CVE-2026-125590
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Corrected security updates table. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (2)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-125590 Azure CLI Remote Code Execution Vulnerability
  - Published: 2026-12-11T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125590
  - Summary: Corrected security updates table. This is an informational change only.
- **CISA Advisories** (government_authoritative)
  - Title: Cirrus Link Solutions, LLC. MQTT Engine module for Inductive Automation Ignition
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to cause a denial-of-service condition. The following versions of Cirrus Link Solutions, LLC. MQTT Engine module for Inductive Automation Ignition are affected: AWS Injector (Kinesis / DynamoDB) >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) Azure Injector (IoT Hub / IoT Central / IoT Edge Hub / Event Hub) >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) Google Cloud Injector >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) MQTT Engine >=4.0.23|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) MQTT Transmission >=4.0.0|<=4.0.36, >=5.0.0|<=5.0.4, >=3.4.6|<=3.4.12 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) CVSS Vendor Equipment v3

### Cluster 1400702cf5 — score 18

- Title: bex-co/bex Compromised: CI Secrets Exfiltrated Through Public GitHub Actions Logs
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-15T16:15:45+00:00
- Link: https://www.stepsecurity.io/blog/bex-co-bex-compromise
- Fetch status: ok
- Member count: 11
- Corroborating source count: 9
- Strong signals: GitHub, Kubernetes

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, data_breach, supply_chain
- affected_products: GitHub, Kubernetes, Microsoft 365
- cve_ids: CVE-2026-126533
- urgency_signals: poc_available
- content_type: incident_report, news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: GitHub, Kubernetes
- content_type: incident_report
- confidence_tier: tier_5_chatter

#### Summary

```
On December 15, 2026, an attacker pushed commits directly to the main branch of bex-co/bex and used the project's own workflows to write production credentials and Kubernetes Secrets into public GitHub Actions logs. We break down the three stages of the attack, the redactor bypass that made it work, and what to look for in your own CI.
```

#### Full body

```
Back to Blog Threat Intel bex-co/bex Compromised: CI Secrets Exfiltrated Through Public GitHub Actions Logs On December 15, 2026, an attacker pushed commits directly to the main branch of bex-co/bex and used the project's own workflows to write production credentials and Kubernetes Secrets into public GitHub Actions logs. We break down the three stages of the attack, the redactor bypass that made it work, and what to look for in your own CI. Rohan Prabhu View LinkedIn December 15, 2026 Share on X Share on X Share on LinkedIn Share on Facebook Follow our RSS feed Table of Contents Loading nav... On December 15, 2026, malicious commits were pushed directly to the main branch of bex-co/bex , an open source self-hosted deployment platform with about 2,000 GitHub stars. No package or dependency was involved. The target was the repository's CI secrets, and the attacker reached them by editing shell scripts that the project's own GitHub Actions workflows already run with production credentials. We analyzed the commits, repository activity and workflow logs. The attack ran in three stages over about two and a half hours. The first sent the runner environment and the production kubeconfig to a remote server. The second made no network connection at all: it printed encoded secrets into the repository's public build logs, and patched the project's own log redactor to let them through. The third used the organization's GitHub App to push dedicated secret-dumping workflows on short-lived branches. The second-stage code is still on main at the time of writing, and the logs containing the dumped credentials are still public. Key findings The build log was the exfiltration channel. The live payload opens no connection. It prints gzip+Base64 blobs prefixed EXFILB64:: to stdout, where GitHub's literal-match secret masking cannot recognize them. Egress monitoring and C2 blocklists see nothing. The project's own redactor was patched, not disabled. Four lines added to scripts/lib/public_log.py pass any line with the attacker's prefix straight through. Everything else is still masked, so the logs look normal. Four workflow runs leaked production data , about 264,000 characters in total: CI secrets, the production kubeconfig, and every Kubernetes Secret in the bex-system , bex-capi and secrets namespaces. An earlier network exfiltration also ran. Three jobs executed a hook that POSTs the full runner environment and kubeconfig to 109.238.87.4:46001 , with no transport error in any log. Two identities were used. Direct pushes to main came from the maintainer account puncsky . From 11:03 UTC the organization's GitHub App, bex-co[bot] , pushed secret-dumping workflows to branches that lived for under 30 seconds, in this repository and in bex-co/beancount-io . The operation was automated. Each malicious push was followed by a workflow_dispatch within 9 to 15 seconds, a failed run was corrected and re-run in two minutes, and every artifact carries an incrementing tag from i126 to i180 . The tooling is not specific to this project. The final workflow requests 268 secret names, many belonging to unrelated open source projects, along with artifacts of a regular-expression scrape. The third stage probably failed. GitHub records zero runs for all eight GitHub App commits, and the project had already restricted production secrets to protected environments. The first two stages bypassed that control because they ran inside trusted workflows on main . 1. Timeline All times are UTC. The commit metadata carries a UTC-8 offset, so git log shows local times eight hours earlier. 09:26:06 UTC Branch i126-probe created from main . Nine seconds later commit 28fbd81eff adds i126-probe.txt containing hello probe . This tests whether the credential can push. The branch is deleted at 09:37:23, leaving the commit unreachable from any ref. 09:31:53 UTC Commit 58f4566baa pushed to main : network exfiltration hook in scripts/fetch-app-kubeconfig.sh . The push itself triggers the
```

#### Corroborating sources (9)

- **StepSecurity** (software_supply_chain)
  - Title: bex-co/bex Compromised: CI Secrets Exfiltrated Through Public GitHub Actions Logs
  - Published: 2026-12-15T16:15:45+00:00
  - Link: https://www.stepsecurity.io/blog/bex-co-bex-compromise
  - Summary: On December 15, 2026, an attacker pushed commits directly to the main branch of bex-co/bex and used the project's own workflows to write production credentials and Kubernetes Secrets into public GitHub Actions logs. We break down the three stages of the attack, the redactor bypass that made it work, and what to look for in your own CI.
- **JFrog** (software_supply_chain)
  - Title: Garbage In, Tokens Out: CVE-2026-126533 PoC
  - Published: 2026-12-14T00:00:00+00:00
  - Link: https://research.jfrog.com/post/garbage-in-tokens-out/
  - Summary: A single slash in a Kubernetes ownerReferences name turns the garbage collector into an attacker's proxy. We built a PoC for CVE-2026-126533 (CVSS 8.8 High) that leaks the garbage collector's service account token.
- **Socket** (software_supply_chain)
  - Title: Bex Supply Chain Attack Exfiltrates Cloud and Kubernetes Credentials Through Public GitHub Actions Logs
  - Published: 2026-12-15T13:10:28+00:00
  - Link: https://socket.dev/blog/bex-compromise?utm_medium=feed
  - Summary: Malicious commits in AI-native deployment platform Bex bypass secret masking to exfiltrate credentials through public GitHub Actions logs.
- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 HashiCorp Suspends HCP Terraform After Cloud Environment Breach Following Compromise of Two GitHub Bot Accounts
  - Published: 2026-12-11T20:52:05+00:00
  - Link: https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-11-2026/78844#new_tab
  - Summary: HashiCorp suspended HCP Terraform after unauthorized access to its cloud environment, days after two of its GitHub bot accounts were used to steal release keys and signing credentials. Rotate your workspace cloud credentials now — don't wait for notification. #ThreatIntel #SupplyChain The post 🚩 HashiCorp Suspends HCP Terraform After Cloud Environment Breach Following Compromise of Two GitHub Bot Accounts appeared first on Security Risk Advisors .
- **Huntress** (detection_response_operations)
  - Title: GTA VI Release Sparks a New Wave of Malware
  - Published: 2026-12-10T14:00:00+00:00
  - Link: https://www.huntress.com/blog/gta-vi-malware
  - Summary: GTA VI is out on console with no PC release date. Threat actors are filling the gap with fake PC installers and emulators on GitHub that deliver malware.
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: GKE granular NAT: Predictable egress IPs for every namespace, with no proxy fleets
  - Published: 2026-12-14T17:00:00+00:00
  - Link: https://cloud.google.com/blog/products/networking/gke-granular-nat/
  - Summary: When applications running in Google Kubernetes Engine (GKE) connect to external partner APIs, payment processors, or regulated on-premises databases, the receiving firewall almost always requires a predictable source IP address on its allowlist. Currently, Cloud NAT handles source-based egress predictability for non-GKE workloads via new source-based NAT rules , allocating dedicated NAT IPs by source IP range. Kubernetes, however, requires more granular management because pods are constantly scheduled across different nodes with dynamic, short-lived source IPs. This design makes namespace-level egress isolation necessary for establishing a dedicated, consistent egress IP per Kubernetes namespace. Conventional node-level NAT maps all pods on a node to a single shared-cluster IP pool because pods spanning different namespaces run on shared nodes with ephemeral IPs. Consequently, upstream firewalls cannot differentiate traffic originating from distinct application namespaces. Historically
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: GitHub Confirms Enterprise Customer Data Exposure in Breach of About 4,300 Internal Repositories
  - Published: 2026-12-11T12:00:03+00:00
  - Link: https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html
  - Summary: The May supply chain attack on GitHub exposed information that some of its enterprise customers had supplied to the company. The theft is now put at about 4,300 internal repositories, around 500 more than first reported. Affected customers were notified yesterday, when the Microsoft-owned developer platform published the findings of its completed review. That information sat in the company's
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Hackers Hide Password-Stealing Malware Behind Fake GitHub Releases and PowerShell Commands
  - Published: 2026-12-15T09:28:14+00:00
  - Link: https://gbhackers.com/fake-github-releases/
  - Summary: A Windows infostealer campaign is using GitHub repositories that contain no software. They pose as game cheats, Roblox executors, cracked applications, and “portable” AI tools. Each repository sends visitors to a counterfeit GitHub release page on a hacked small-business website. There, a ClickFix lure tricks them into running a hidden PowerShell command. About 291 accounts […] The post Hackers Hide Password-Stealing Malware Behind Fake GitHub Releases and PowerShell Commands appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: GitHub Tightens Security for Development Workflows, but Threats Persist
  - Published: 2026-12-11T18:24:17+00:00
  - Link: https://www.darkreading.com/application-security/github-tightens-development-workflows-threats-persist
  - Summary: GitHub closed one oft-exploited loophole in the workflow for public software repositories, but many still remain, experts say.

### Cluster e310cb2c65 — score 17

- Title: Authentication bypass in administrative interface
- Source: Fortinet PSIRT (vendor_security_advisories)
- Published: 2026-12-09T07:00:00+00:00
- Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-290
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: active_exploitation
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Summary

```
CVSSv3 Score: 9.6 An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests.This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise: IP:166.88.100.22613.193.195.20896.126.191.254107.149.105.246Added file:/tmp/a_auth_keys.bak"a" at the beginning of this IoC is related to a malicious admin account with name "a"If customer has a legitimate admin XXX on the device then the following file can be present on the device /tmp/XXX_auth_keys.bakYou can check it with the command: "diagnose system filesystem list tmp" Revised on 2026-12-09 00:00:00
```

#### Full body

```
PSIRT Authentication bypass in administrative interface Summary An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests. This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise: IP: 166.88.100.226 13.193.195.208 96.126.191.254 107.149.105.246 Added file: /tmp/a_auth_keys.bak "a" at the beginning of this IoC is related to a malicious admin account with name "a" If customer has a legitimate admin XXX on the device then the following file can be present on the device /tmp/XXX_auth_keys.bak You can check it with the command: "diagnose system filesystem list tmp" Version Affected Solution FortiAnalyzer 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer 7.4 Not affected Not Applicable FortiAnalyzer 7.2 Not affected Not Applicable FortiAnalyzer Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer Cloud 7.4 Not affected Not Applicable FortiAnalyzer Cloud 7.2 Not affected Not Applicable FortiManager 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager 7.4 Not affected Not Applicable FortiManager 7.2 Not affected Not Applicable FortiManager Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager Cloud 7.4 Not affected Not Applicable FortiManager Cloud 7.2 Not affected Not Applicable Workaround: For FortiManager, you may add local-in policies to whitelist the IP addresses of administrators that are allowed to connect. Example: config system local-in-policy edit 1 set action accept set dport 443 set src next edit 2 set dport 443 next end Alternatively, set trusted hosts setting for ALL administrators to restrict access to this set of IPs. The FortiManager unit does not respond to administrative access attempts and cannot be pinged from any other hosts. If you leave even one administrator unrestricted, the unit accepts administrative access attempts on any interface that has administrative access enabled, potentially exposing the unit to attempts to gain unauthorized access Alternatively, disable HTTP or HTTPS interface. Recovery A configuration backup file would not contain any OS or system-level file changes, as these files are not included in the archive. Therefore, taking a backup from a compromised system and then restoring it on a fresh or re-initialized one, would not carry over and re-introduce such low-level changes. When taking this approach, be aware that the data may have been tampered with. Careful review should be done to confirm configuration accuracy. The methods below assume that the managed devices (FortiGates or other) contained in the backup have not been tampered with and that their configurations are reliable. Event log activity verification of the FortiGates should be reviewed starting from the date of the identified IoCs, to determine if there were any unauthorized access or configuration changes. Since data may have been exfiltrated from the FortiManager database, we recommend that the credentials, such as passwords and user-sensitive data, of all managed devices, be urgently changed. For a more detailed list, see Best Practices for Maintaining Secure Credentials For VM installations, recovery can be facilitated by keeping a copy of the compromised FortiManager in an isolated network with no Internet connection, as well as configuring it in offline mode and closed-network mode operation (see settings below). This system can be used to compare with the new one which will be set up in parallel. config system admin setting set offline_mode enable end config fmupdate publicnetwork set status disable end Recovery Methods Option 1 – Recommended Recovery Action Th
```

#### Corroborating sources (1)

- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Authentication bypass in administrative interface
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-290
  - Summary: CVSSv3 Score: 9.6 An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests.This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise: IP:166.88.100.22613.193.195.20896.126.191.254107.149.105.246Added file:/tmp/a_auth_keys.bak"a" at the beginning of this IoC is related to a malicious admin account with name "a"If customer has a legitimate admin XXX on the device then the following file can be present on the device /tmp/XXX_auth_keys.bakYou can check it with the command: "diagnose system filesystem list tmp" Revised on 2026-12-09 00:00:00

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

### Cluster be0916b3f6 — score 17

- Title: CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-08T20:27:26+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-210-aws/
- Fetch status: ok
- Member count: 9
- Corroborating source count: 4
- Strong signals: AWS, CVE-2026-146623

#### Cluster taxonomy (union across members)
- threat_categories: ddos, vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-146623, CVE-2026-146624, CVE-2026-149916, CVE-2026-150126, CVE-2026-150127, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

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

#### Corroborating sources (4)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package
  - Published: 2026-12-08T20:27:26+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-210-aws/
  - Summary: Bulletin ID: 2026-210-AWS Publication Date: 12/08/2026 11:30 AM PST Description: We identified CVE-2026-146623, an issue in the AWS CDK stack provisioning of Aspire.Hosting.AWS. Unverified ownership of the AWS CDK bootstrap asset Amazon S3 bucket in the provisioning component in the AWS Aspire.Hosting.AWS .NET package from 13.3.0 before 13.7.4 might allow a remote unauthenticated actor to read CDK file assets, including AWS Lambda deployment packages and nested AWS CloudFormation templates, and to replace the Lambda code and nested templates that AWS CloudFormation deploys in the customer's account. Impacted versions: >= 13.3.0 AND < 13.7.4 Refer to the article for the most up-to-date and complete information.
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Critical AWS Vulnerabilities Allow Hackers to Bypass Authorization and Gain Admin Access
  - Published: 2026-12-15T11:05:00+00:00
  - Link: https://gbhackers.com/critical-aws-vulnerabilities/
  - Summary: Amazon Web Services revealed three authorization vulnerabilities in the Edge CV Portal of its AWS Defect Detection Application. Two of these vulnerabilities are rated critical, while one is rated medium. An authenticated remote user could potentially gain administrator privileges within the portal, read or write Amazon S3 objects outside their designated use case, or initiate […] The post Critical AWS Vulnerabilities Allow Hackers to Bypass Authorization and Gain Admin Access appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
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

### Cluster eac768764b — score 17

- Title: Vulnerability Exploited in Chrome Among 347 Fixed by Apple
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-15T12:28:46+00:00
- Link: https://www.securityweek.com/vulnerability-exploited-in-chrome-among-347-fixed-by-apple/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 5
- Strong signals: Apple iOS/macOS

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, ransomware_extortion, supply_chain
- actor_attribution: Akira
- affected_industries: government, healthcare, manufacturing_industrial
- affected_products: Apple iOS/macOS, GitHub, PyPI
- cve_ids: CVE-2026-125350
- content_type: incident_report, news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: ransomware_extortion, supply_chain, data_breach, active_exploitation
- actor_attribution: Akira
- affected_industries: healthcare, government, manufacturing_industrial
- affected_products: GitHub, Apple iOS/macOS
- cve_ids: CVE-2026-125350
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Most of the flaws impact macOS, including bugs that can lead to remote code execution, root access, and Gatekeeper bypasses. The post Vulnerability Exploited in Chrome Among 347 Fixed by Apple appeared first on SecurityWeek .
```

#### Full body

```
Apple on Monday published 10 new security advisories covering 347 unique vulnerabilities, including one known to have been exploited against Chrome users. The exploited flaw is CVE-2026-125350 , found in libxslt, a GNOME project library for transforming XML. Google patched Chrome on November 9, warning at the time that it was aware of in-the-wild exploitation. However, there appears to be no evidence of exploitation against Apple users, and the tech giant’s advisories do not flag any of the vulnerabilities as exploited. Apple has patched CVE-2026-125350 in iOS, iPadOS, macOS Golden Gate, visionOS and Safari 27.3. The company fixed 323 CVEs across macOS Golden Gate, Sequoia, and Tahoe, including flaws specific to each platform. Two of the more serious Mac bugs could lead to remote code execution. One is in OpenSSH and was patched only in macOS Golden Gate, while the other is in the CUPS printing system and was fixed in all three operating system versions. Advertisement. Scroll to continue reading. Many of the vulnerabilities require malicious applications for exploitation, with 20 flaws that could grant an app root privileges and nine that could let malicious content bypass Gatekeeper. Apple fixed 159 CVEs in iOS and iPadOS, but only 16 of them are unique to its mobile platforms. The rest also affect other Apple products. The overlap is even greater elsewhere: just one of the 117 flaws patched in visionOS is exclusive to the headset, while every bug fixed in tvOS, watchOS and Safari was also addressed in at least one other product. Apple also patched three Xcode vulnerabilities, including one that could let attackers remotely execute code if a developer clones a malicious repository. Additional details are available on the Apple security releases page . Related : US Security Firm Accused of Arming Predator Spyware Maker With Zero-Days Related : US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks Related : Palo Alto Firewalls Targeted via Newly Patched SAML Vulnerability Written By Eduard Kovacs Eduard Kovacs (@EduardKovacs) is senior managing editor at SecurityWeek. He worked as a high school IT teacher before starting a career in journalism in 2011. Eduard holds a bachelor’s degree in industrial informatics and a master’s degree in computer techniques applied in electrical engineering. Daily Briefing Newsletter Subscribe to the SecurityWeek Email Briefing for the latest cybersecurity threats, trends, and expert insights. More from Eduard Kovacs Medical Imaging Giant RadNet Discloses Multiple Cybersecurity Incidents MedCom Solutions Data Breach Affects 500,000 People Five European Airlines Disclose Customer Data Breaches GitHub Confirms Customer Data Stolen in May Cyberattack Avant Data Breach Impacts Close to 11 Million People Intel’s Etherscape Attack Turns Network Cards Into a VM Escape Route Nestle Confirms Hackers Accessed Employee and Consumer Data 10th Known ICS Malware ‘Turntag’ Hit Hundreds of PLCs Latest News Aurascape Raises $55 Million in Series B Funding Cyberattack Leaves Shelves Empty and Halts Online Shopping at Australia’s Woolworths Grocery Stores EU Sanctions Iranian Hackers Over Supermarket Refrigerator Attacks Supply Chain Attack on Engine Manufacturer Impacts Hundreds of Organizations Webinar Today: Testing and Verifying AI Agents US Security Firm Accused of Arming Predator Spyware Maker With Zero-Days Akira Ransomware Disrupted, Bulletproof Hosting Provider Arrested Hacker Conversations: Alon Noy – Growing Generations of Hackers for Israel Trending US Government Servers Hacked via NemesIIS Flaw in AI-Driven Attacks Critical Vite Vulnerability Exploited Before CVE Publication Five European Airlines Disclose Customer Data Breaches Deloitte Notifies US Employees of Payroll Data Breach Suspected Kazu Ransomware Operator Arrested in Morocco Social Security Administration Cuts Off Some Computer Connections From States Amid Cyberattacks Medical Imaging Giant RadNet Discloses Multiple Cybersecurit
```

#### Corroborating sources (5)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Vulnerability Exploited in Chrome Among 347 Fixed by Apple
  - Published: 2026-12-15T12:28:46+00:00
  - Link: https://www.securityweek.com/vulnerability-exploited-in-chrome-among-347-fixed-by-apple/
  - Summary: Most of the flaws impact macOS, including bugs that can lead to remote code execution, root access, and Gatekeeper bypasses. The post Vulnerability Exploited in Chrome Among 347 Fixed by Apple appeared first on SecurityWeek .
- **Socket** (software_supply_chain)
  - Title: Zotero MCP Server Compromise Delivers Malfunctioning Windows and macOS Malware
  - Published: 2026-12-11T22:14:47+00:00
  - Link: https://socket.dev/blog/zotero-mcp-compromise?utm_medium=feed
  - Summary: A compromised Zotero MCP server release on PyPI delivers Windows and macOS malware. Dynamic analysis reveals why both payloads failed to execute as intended.
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - Title: Introducing Kangal: Open source macOS forensics for incident response and threat hunting
  - Published: 2026-12-14T00:00:00+00:00
  - Link: https://securitylabs.datadoghq.com/articles/introducing-kangal-open-source-macos-forensics/
  - Summary: We're open-sourcing Kangal, a complete macOS forensics collector that gets documented triage evidence to investigators in under a minute.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Official Zotero MCP Server Release Hijacked to Deliver Malware for Windows and macOS
  - Published: 2026-12-14T13:16:08+00:00
  - Link: https://thehackernews.com/2026/12/official-zotero-mcp-server-release.html
  - Summary: Threat actors compromised "zotero-mcp-server," a Python package used for connecting artificial intelligence (AI) assistants to Zotero, to deliver a malware loader targeting Windows and macOS systems. "Zotero-mcp-server" is a Python package that allows AI assistants to directly interact with Zotero, a reference management application designed for collecting, organizing, and citing research
- **StepSecurity** (software_supply_chain)
  - Title: zotero-mcp-server Compromised: Malicious 0.18.1 and 0.18.2 Releases Target macOS and Windows MCP Users
  - Published: 2026-12-10T21:49:13+00:00
  - Link: https://www.stepsecurity.io/blog/zotero-mcp-server-pypi-compromised
  - Summary: zotero-mcp-server 0.18.1, published to PyPI on December 10 through the project's own release workflow with valid provenance, runs a dropper on any zotero-mcp command that gives a remote server AppleScript execution on macOS and launches a sandbox-aware implant on Windows. 0.18.2, released hours later on top of the same code, still contains the dropper.

### Cluster 2f127518b9 — score 16

- Title: CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0340
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0340

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0340
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0340
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0340 CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution Urgency HIGHEST 0 4 7 9 10 Severity 6.3 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density CONCENTRATED Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required LOW Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered internally Description A deserialization of untrusted data vulnerability in the Idira PAM Self-Hosted Digital Vault enables an authenticated user with low privileges to execute arbitrary code on the Vault server. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Digital Vault 15.2 < 15.2.5 >= 15.2.5 Idira PAM Self-Hosted - Digital Vault 15.0 All None Idira PAM Self-Hosted - Digital Vault 14.6 < 14.6.10 >= 14.6.10 Idira PAM Self-Hosted - Digital Vault 14.2 < 14.2.12 >= 14.2.12 Idira PAM Self-Hosted - Digital Vault 14.0 < 14.0.13 >= 14.0.13 Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: HIGHEST CVSS-BT: 6.3 / CVSS-B: 8.7 ( CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:U/V:C/RE:M/U:Red ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-502 Deserialization of Untrusted Data CAPEC-248 Command Injection Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Digital Vault 15.2 15.2.0 through 15.2.4 Upgrade to 15.2.5 or later. Idira PAM Self-Hosted - Digital Vault 15.0 All Upgrade to 15.2.5 or later. Idira PAM Self-Hosted - Digital Vault 14.6 14.6.0 through 14.6.9 Upgrade to 14.6.10 or later. Idira PAM Self-Hosted - Digital Vault 14.2 14.2.0 through 14.2.11 Upgrade to 14.2.12 or later. Idira PAM Self-Hosted - Digital Vault 14.0 14.0.0 through 14.0.12 Upgrade to 14.0.13 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations No known workarounds exist for this issue. Acknowledgments Palo Alto Networks thanks our internal security research teams for discovering and reporting this issue. CPE Applicability cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.2.0 and up to (excluding)15.2.5 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.0.0 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.6.0 and up to (excluding)14.6.10 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.2.0 and up to (excluding)14.2.12 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.0.0 and up to (excluding)14.0.13 Timeline 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0340

### Cluster 835f5e4a77 — score 16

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

### Cluster 6188ba1da2 — score 16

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

### Cluster 02dd4896a7 — score 16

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

### Cluster f9bbe0f677 — score 16

- Title: Siemens WIBU CodeMeter Runtime
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary WIBU Systems published information about multiple vulnerabilities and associated fix releases of CodeMeter Runtime, a product provided by WIBU Systems and used in several Siemens industrial products. Siemens has released new versions for several of the affected products and recommends updating to the latest versions. The following versions of Siemens WIBU CodeMeter Runtime are affected: SIMATIC PCS neo V5.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V6.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V7.0 vers:intdot/<7.0.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.19 vers:intdot/<3.19.27 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.20 vers:intdot/<3.20.17.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-
```

#### Full body

```
ICS Advisory Siemens WIBU CodeMeter Runtime Release Date December 15, 2026 Alert Code ICSA-26-349-17 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary WIBU Systems published information about multiple vulnerabilities and associated fix releases of CodeMeter Runtime, a product provided by WIBU Systems and used in several Siemens industrial products. Siemens has released new versions for several of the affected products and recommends updating to the latest versions. The following versions of Siemens WIBU CodeMeter Runtime are affected: SIMATIC PCS neo V5.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V6.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V7.0 vers:intdot/<7.0.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.19 vers:intdot/<3.19.27 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.20 vers:intdot/<3.20.17.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.21 vers:intdot/<3.21.7 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMIT OTS V2510 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMIT V11 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) CVSS Vendor Equipment v3 8.6 Siemens SIMATIC PCS neo V5.0 5 Vulnerabilities Improper Link Resolution Before File Access ('Link Following'), Improper Access Control, Use of Externally-Controlled Format String, Improper Handling of Length Parameter Inconsistency, Authorization Bypass Through User-Controlled Key Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-81572 In CodeMeter Runtime from version 8.40 to (excluding) 8.41a and 9.00 to (excluding) 9.10, cmu.exe --create-io --file C: creates a predictable temporary file under C:\CM-Stick. The directory and file paths are not properly checked for NTFS reparse points, such as junctions or symbolic links, before file operations are performed. A local attacker can create a junction at the temporary file that points to an arbitrary system path. Because CodeMeter Runtime runs with System privileges, this could allow arbitrary files to be deleted with System privileges and potentially enable local privilege escalation. Read More 8 Affected Products SIMATIC PCS neo V5.0 Product Status: known_affected Remediations No fix planned Currently no fix is planned SIMATIC PCS neo V6.0 Product Status: known_affected Remediations None available Currently no fix is available SIMATIC PCS neo V7.0 < V7.0.1 Product Status: known_affected Remediations Vendor fix Update to V7.0.1 or later version SIMATIC WinCC OA V3.19 < V3.19.27 Product Status: known_affected Remediations Vendor fix Update to V3.19.27 or later version SIMATIC WinCC OA V3.20 < V3.20.17.1 Product Status: known_affected Remediations Vendor fix Update to V3.20.17.1 or later version SIMATIC WinCC OA V3.21 < V3.21.7 Product Status: known_affected Remediations Vendor fix Update to V3.21.7 or later version SIMIT OTS V2510 Product Status: known_affected Remediations Vendor fix Download and install the WIBU CodeMeter User Runtime 8.41a from vendor support website: https://www.wibu.com/support/user/user-software.html SIMIT V11 Product Status: known_affected Remediations Vendor fix Download and install the WIBU CodeMeter User Runtime 8.41a from vendor support website: https://www.wibu.com/support/user/user-software.html Additional Metrics Relevant CWE: CWE-59 Improper Link Resolution Before File Access ('Link Following') CVSS Version Base Score Base Severity Vector String 3.1 7.8 HIGH CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens WIBU CodeMeter Runtime
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17
  - Summary: View CSAF Summary WIBU Systems published information about multiple vulnerabilities and associated fix releases of CodeMeter Runtime, a product provided by WIBU Systems and used in several Siemens industrial products. Siemens has released new versions for several of the affected products and recommends updating to the latest versions. The following versions of Siemens WIBU CodeMeter Runtime are affected: SIMATIC PCS neo V5.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V6.0 vers:all/* (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC PCS neo V7.0 vers:intdot/<7.0.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.19 vers:intdot/<3.19.27 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-81576) SIMATIC WinCC OA V3.20 vers:intdot/<3.20.17.1 (CVE-2026-81572, CVE-2026-81573, CVE-2026-81574, CVE-2026-81575, CVE-2026-

### Cluster 76850dc963 — score 16

- Title: Schneider Electric PowerLogic Engineering Suite
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-05
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-132613

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, legal_professional, manufacturing_industrial
- cve_ids: CVE-2026-132613
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial, legal_professional
- cve_ids: CVE-2026-132613
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Schneider Electric is aware of a vulnerability in its PowerLogic Engineering Suite (PLES) product The PowerLogic Engineering Suite (PLES) product is a configuration software for digital protection, metering and control devices, providing a unified environment for configuration, integration, testing and maintenance Failure to apply the remediations provided below may risk exposure of sensitive data, which could result in unauthorized access to or modification of application data. The following versions of Schneider Electric PowerLogic Engineering Suite are affected: PowerLogic Engineering Suite (PLES) vers:intdot/<2.36.3, 2.36.3 (CVE-2026-132613) CVSS Vendor Equipment v3 7.3 Schneider Electric PowerLogic Engineering Suite (PLES) 1 Vulnerability Insufficiently Protected Credentials Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: France Vulnerabilities CVE-2026-132613 A CWE-522:
```

#### Full body

```
ICS Advisory Schneider Electric PowerLogic Engineering Suite Release Date December 15, 2026 Alert Code ICSA-26-349-05 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Schneider Electric is aware of a vulnerability in its PowerLogic Engineering Suite (PLES) product The PowerLogic Engineering Suite (PLES) product is a configuration software for digital protection, metering and control devices, providing a unified environment for configuration, integration, testing and maintenance Failure to apply the remediations provided below may risk exposure of sensitive data, which could result in unauthorized access to or modification of application data. The following versions of Schneider Electric PowerLogic Engineering Suite are affected: PowerLogic Engineering Suite (PLES) vers:intdot/<2.36.3, 2.36.3 (CVE-2026-132613) CVSS Vendor Equipment v3 7.3 Schneider Electric PowerLogic Engineering Suite (PLES) 1 Vulnerability Insufficiently Protected Credentials Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: France Vulnerabilities CVE-2026-132613 A CWE-522: Insufficiently Protected Credentials vulnerability exists that could allow a local low-privileged user to recover sensitive database credentials due to insufficient protection of stored credential material. Read More 1 Affected Product PowerLogic Engineering Suite (PLES) Versions prior to 2.36.3 Product Status: fixed, known_affected Remediations Vendor fix Version 2.36.3 of PowerLogic Engineering Suite (PLES) includes a fix for this vulnerability and is available for download here: https://www.se.com/ww/en/download/document/PLES_CORE_01/ Reboot not required. Additional Metrics Relevant CWE: CWE-522 Insufficiently Protected Credentials CVSS Version Base Score Base Severity Vector String 3.1 7.3 HIGH CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:L View CVE Details Acknowledgments Schneider Electric CPCERT reported this vulnerability to CISA. General Security Recommendations To help ensure alignment with industry cybersecurity best practices, we strongly recommend following the guidance outlined in the [Recommended Cybersecurity Best Practices](https://www.se.com/ww/en/download/document/7EN52-0390/) document. For More Information This document summarizes the identified vulnerability or vulnerabilities and the recommended mitigation actions. For additional information or help protecting your installation, contact your local Schneider Electric representative or Schneider Electric Industrial Cybersecurity Services: https://www.se.com/ww/en/work/solutions/cybersecurity/. Vulnerability & Incident Center: https://www.se.com/ww/en/about-us/cybersecurity/vulnerability-incident-center/ LEGAL DISCLAIMER This notification document, the information contained herein, and any materials linked from it (collectively, this “Notification”) are intended to help provide an overview of the identified situation and suggested mitigation actions, remediation, fix, and/or general security recommendations and is provided on an “as-is” basis without warranty or guarantee of any kind. Schneider Electric disclaims all warranties relating to this Notification, either express or implied, including warranties of merchantability or fitness for a particular purpose. Schneider Electric makes no warranty that the Notification will resolve the identified situation. In no event shall Schneider Electric be liable for any damages or losses whatsoever in connection with this Notification, including direct, indirect, incidental, consequential, loss of business profits or special damages, even if Schneider Electric has been advised of the possibility of such damages. Your use of this Notification is at your own risk, and you are solely liable for any damages to your systems or assets or other losses that may result from your use of this Notification. Schneider Electric reserves the right to u
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Schneider Electric PowerLogic Engineering Suite
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-05
  - Summary: View CSAF Summary Schneider Electric is aware of a vulnerability in its PowerLogic Engineering Suite (PLES) product The PowerLogic Engineering Suite (PLES) product is a configuration software for digital protection, metering and control devices, providing a unified environment for configuration, integration, testing and maintenance Failure to apply the remediations provided below may risk exposure of sensitive data, which could result in unauthorized access to or modification of application data. The following versions of Schneider Electric PowerLogic Engineering Suite are affected: PowerLogic Engineering Suite (PLES) vers:intdot/<2.36.3, 2.36.3 (CVE-2026-132613) CVSS Vendor Equipment v3 7.3 Schneider Electric PowerLogic Engineering Suite (PLES) 1 Vulnerability Insufficiently Protected Credentials Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: France Vulnerabilities CVE-2026-132613 A CWE-522:

### Cluster d872a265a1 — score 16

- Title: Siemens SIMATIC S7 PLCs Web Server
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-13
- Fetch status: ok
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

#### Full body

```
ICS Advisory Siemens SIMATIC S7 PLCs Web Server Release Date December 15, 2026 Alert Code ICSA-26-349-13 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary SIMATIC S7-1500 devices contain multiple vulnerabilities in the integrated web server that could allow remote attackers to retain unauthorized access through active sessions or perform unintended PLC variable writes through cross-site request forgery. Successful exploitation could compromise the confidentiality, integrity, and availability of affected devices. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7 PLCs Web Server are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ00-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ01-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SK03-0AB0) vers:intdot/<4.2 (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DJ00-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DJ01-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP-1 PN (6ES7510-1DK03-0AB0) vers:intdot/<4.2 (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SK00-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SK01-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1512SP F-1 PN (6ES7512-1SM03-0AB0) vers:intdot/<4.2 (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DK00-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DK01-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1512SP-1 PN (6ES7512-1DM03-0AB0) vers:intdot/<4.2 (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1514SP F-2 PN (6ES7514-2SN03-0AB0) vers:intdot/<4.2 (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1514SP-2 PN (6ES7514-2DN03-0AB0) vers:intdot/<4.2 (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1514SPT F-2 PN (6ES7514-2WN03-0AB0) vers:intdot/<4.2 (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1514SPT-2 PN (6ES7514-2VN03-0AB0) vers:intdot/<4.2 (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP Open Controller CPU 1515SP PC (incl. SIPLUS variants) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V2 CPUs - Windows OS vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V3 CPUs - Industrial OS vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP Open Controller CPU 1515SP PC2 (incl. SIPLUS variants) V3 CPUs - Windows OS vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 (incl. SIPLUS variants) V2 CPUs - Windows OS vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP Open Controller CPU 1515SP PC3 (incl. SIPLUS variants) V3 CPUs - Industrial OS vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SIMATIC S7 PLCs Web Server
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-13
  - Summary: View CSAF Summary SIMATIC S7-1500 devices contain multiple vulnerabilities in the integrated web server that could allow remote attackers to retain unauthorized access through active sessions or perform unintended PLC variable writes through cross-site request forgery. Successful exploitation could compromise the confidentiality, integrity, and availability of affected devices. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends specific mitigations for products where fixes are not or not yet available. The following versions of Siemens SIMATIC S7 PLCs Web Server are affected: SIMATIC Drive Controller CPU 1504D TF (6ES7615-4DF10-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC Drive Controller CPU 1507D TF (6ES7615-7DF10-0AB0) vers:all/* (CVE-2026-133110, CVE-2026-135681, CVE-2026-136204) SIMATIC ET 200SP CPU 1510SP F-1 PN (6ES7510-1SJ00-0AB0) vers:

### Cluster 7715f7414e — score 16

- Title: Siemens debsbom
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-18
- Fetch status: ok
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

#### Full body

```
ICS Advisory Siemens debsbom Release Date December 15, 2026 Alert Code ICSA-26-349-18 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary debsbom contains an improper checksum verification vulnerability in its download functionality that could allow an attacker to introduce modified source files without detection. Successful exploitation could compromise the integrity of downloaded source packages. Siemens has released a new version for debsbom and recommends to update to the latest version. The following versions of Siemens debsbom are affected: debsbom vers:intdot/<0.11.0 (CVE-2026-137897) CVSS Vendor Equipment v3 3.1 Siemens debsbom 1 Vulnerability Improper Validation of Integrity Check Value Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-137897 Affected versions of debsbom do not properly verify the integrity of downloaded source files. This could allow an attacker who can manipulate downloaded file contents to cause debsbom to save modified source files and incorrectly report them as successfully verified. Read More 1 Affected Product debsbom < V0.11.0 Product Status: known_affected Remediations Vendor fix Update to V0.11.0 or later version Additional Metrics Relevant CWE: CWE-354 Improper Validation of Integrity Check Value CVSS Version Base Score Base Severity Vector String 3.1 3.1 LOW CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:N/I:L/A:N View CVE Details Acknowledgments Siemens ProductCERT reported this vulnerability to CISA. General Recommendations As a general security measure, Siemens strongly recommends to protect network access to devices with appropriate mechanisms. In order to operate the devices in a protected IT environment, Siemens recommends to configure the environment according to Siemens' operational guidelines for Industrial Security (Download: https://www.siemens.com/cert/operational-guidelines-industrial-security), and to follow the recommendations in the product manuals. Additional information on Industrial Security by Siemens can be found at: https://www.siemens.com/industrialsecurity Additional Resources For further inquiries on security vulnerabilities in Siemens products and solutions, please contact the Siemens ProductCERT: https://www.siemens.com/cert/advisories Terms of Use The use of Siemens Security Advisories is subject to the terms and conditions listed on: https://www.siemens.com/productcert/terms-of-use. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens debsbom
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-18
  - Summary: View CSAF Summary debsbom contains an improper checksum verification vulnerability in its download functionality that could allow an attacker to introduce modified source files without detection. Successful exploitation could compromise the integrity of downloaded source packages. Siemens has released a new version for debsbom and recommends to update to the latest version. The following versions of Siemens debsbom are affected: debsbom vers:intdot/<0.11.0 (CVE-2026-137897) CVSS Vendor Equipment v3 3.1 Siemens debsbom 1 Vulnerability Improper Validation of Integrity Check Value Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-137897 Affected versions of debsbom do not properly verify the integrity of downloaded source files. This could allow an attacker who can manipulate downloaded file contents to cause debsbom to save modified source files and incorrectly report them

### Cluster f10e8d8a8b — score 16

- Title: Siemens Tecnomatix Plant Simulation
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-16
- Fetch status: ok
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

#### Full body

```
ICS Advisory Siemens Tecnomatix Plant Simulation Release Date December 15, 2026 Alert Code ICSA-26-349-16 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Siemens Tecnomatix Plant Simulation contains two file parsing vulnerabilities that could be triggered when the application reads files in the SPP format. If a user is tricked into opening a malicious file, this could cause the application to crash or lead to arbitrary code execution. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Tecnomatix Plant Simulation are affected: Tecnomatix Plant Simulation V2504 vers:intdot/<2504.0021 (CVE-2026-121004, CVE-2026-121005) Tecnomatix Plant Simulation V2606 vers:intdot/<2606.0008 (CVE-2026-121004, CVE-2026-121005) CVSS Vendor Equipment v3 7.8 Siemens Tecnomatix Plant Simulation V2504 2 Vulnerabilities Integer Overflow or Wraparound, Signed to Unsigned Conversion Error Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-121004 The affected application is vulnerable to an integer overflow while parsing bitmap data in specially crafted SPP model files, which can result in a heap-based buffer overflow. This could allow an attacker to execute arbitrary code in the context of the current process if a user is tricked into opening a malicious SPP file Read More 2 Affected Products Tecnomatix Plant Simulation V2504 < V2504.0021 Product Status: known_affected Remediations Vendor fix Update to V2504.0021 or later version Tecnomatix Plant Simulation V2606 < V2606.0008 Product Status: known_affected Remediations Vendor fix Update to V2606.0008 or later version Additional Metrics Relevant CWE: CWE-190 Integer Overflow or Wraparound CVSS Version Base Score Base Severity Vector String 3.1 7.8 HIGH CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H View CVE Details CVE-2026-121005 The affected application does not properly validate a signed value when parsing specially crafted SPP model files, which leads to a signed to unsigned conversion error and can result in an out-of-bounds write. This could allow an attacker to execute arbitrary code in the context of the current process if a user is tricked into opening a malicious SPP file. Read More 4 Affected Products Tecnomatix Plant Simulation V2504 < V2504.0021 Product Status: known_affected Remediations Vendor fix Update to V2504.0021 or later version Tecnomatix Plant Simulation V2606 < V2606.0008 Product Status: known_affected Remediations Vendor fix Update to V2606.0008 or later version Tecnomatix Plant Simulation V2504 < V2504.0021 Product Status: known_affected Remediations Vendor fix Update to V2504.0021 or later version Tecnomatix Plant Simulation V2606 < V2606.0008 Product Status: known_affected Remediations Vendor fix Update to V2606.0008 or later version Additional Metrics Relevant CWE: CWE-195 Signed to Unsigned Conversion Error CVSS Version Base Score Base Severity Vector String 3.1 7.8 HIGH CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H View CVE Details Acknowledgments Siemens ProductCERT reported these vulnerabilities to CISA. General Recommendations As a general security measure, Siemens strongly recommends to protect network access to devices with appropriate mechanisms. In order to operate the devices in a protected IT environment, Siemens recommends to configure the environment according to Siemens' operational guidelines for Industrial Security (Download: https://www.siemens.com/cert/operational-guidelines-industrial-security), and to follow the recommendations in the product manuals. Additional information on Industrial Security by Siemens can be found at: https://www.siemens.com/industrialsecurity Additional Resources For further inquiries on security vulnerabilities in Siemens products and solutions, please con
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Tecnomatix Plant Simulation
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-16
  - Summary: View CSAF Summary Siemens Tecnomatix Plant Simulation contains two file parsing vulnerabilities that could be triggered when the application reads files in the SPP format. If a user is tricked into opening a malicious file, this could cause the application to crash or lead to arbitrary code execution. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Tecnomatix Plant Simulation are affected: Tecnomatix Plant Simulation V2504 vers:intdot/<2504.0021 (CVE-2026-121004, CVE-2026-121005) Tecnomatix Plant Simulation V2606 vers:intdot/<2606.0008 (CVE-2026-121004, CVE-2026-121005) CVSS Vendor Equipment v3 7.8 Siemens Tecnomatix Plant Simulation V2504 2 Vulnerabilities Integer Overflow or Wraparound, Signed to Unsigned Conversion Error Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expan

### Cluster bbc997941d — score 16

- Title: Siemens Building X Access for Android/iOS
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-06
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-101194, CVE-2026-101199

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-101194, CVE-2026-101199
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-101194, CVE-2026-101199
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Building X Access app contains multiple vulnerabilities related to handling of OAuth authorization. These vulnerabilities could allow attackers to obtain access tokens and potentially gain unauthorized access to affected application functionality and data. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Building X Access for Android/iOS are affected: Building X Access for Android vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) Building X Access for iOS vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) CVSS Vendor Equipment v3 6.5 Siemens Building X Access for Android 2 Vulnerabilities Reusing a Nonce, Key Pair in Encryption, Insertion of Sensitive Information into Log File Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-101194 The affe
```

#### Full body

```
ICS Advisory Siemens Building X Access for Android/iOS Release Date December 15, 2026 Alert Code ICSA-26-349-06 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Building X Access app contains multiple vulnerabilities related to handling of OAuth authorization. These vulnerabilities could allow attackers to obtain access tokens and potentially gain unauthorized access to affected application functionality and data. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Building X Access for Android/iOS are affected: Building X Access for Android vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) Building X Access for iOS vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) CVSS Vendor Equipment v3 6.5 Siemens Building X Access for Android 2 Vulnerabilities Reusing a Nonce, Key Pair in Encryption, Insertion of Sensitive Information into Log File Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-101194 The affected application contains insufficiently unpredictable OAuth request state due to use of a fixed state value. An unauthenticated remote attacker who can cause a user to participate in a crafted authorization flow could bypass the intended request-to-callback binding and manipulate the OAuth flow. Read More 2 Affected Products Building X Access for Android < V2.3.2 Product Status: known_affected Remediations Vendor fix Update to V2.3.2 or later version Building X Access for iOS < V2.3.2 Product Status: known_affected Remediations Vendor fix Update to V2.3.2 or later version Additional Metrics Relevant CWE: CWE-323 Reusing a Nonce, Key Pair in Encryption CVSS Version Base Score Base Severity Vector String 3.1 6.5 MEDIUM CVSS:3.1/AV:N/AC:L/PR:N/UI:R/S:U/C:N/I:H/A:N View CVE Details CVE-2026-101199 The affected application writes OAuth access and identity tokens to system logging. An attacker with the ability to read the affected device's application logs could obtain authentication tokens and access resources authorized to those tokens. Read More 4 Affected Products Building X Access for Android < V2.3.2 Product Status: known_affected Remediations Vendor fix Update to V2.3.2 or later version Building X Access for iOS < V2.3.2 Product Status: known_affected Remediations Vendor fix Update to V2.3.2 or later version Building X Access for Android < V2.3.2 Product Status: known_affected Remediations Vendor fix Update to V2.3.2 or later version Building X Access for iOS < V2.3.2 Product Status: known_affected Remediations Vendor fix Update to V2.3.2 or later version Additional Metrics Relevant CWE: CWE-532 Insertion of Sensitive Information into Log File CVSS Version Base Score Base Severity Vector String 3.1 5.5 MEDIUM CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:N/A:N View CVE Details Acknowledgments Siemens ProductCERT reported these vulnerabilities to CISA. General Recommendations As a general security measure Siemens strongly recommends to protect network access to affected products with appropriate mechanisms. It is advised to follow recommended security practices in order to run the devices in a protected IT environment. Additional Resources For further inquiries on security vulnerabilities in Siemens products and solutions, please contact the Siemens ProductCERT: https://www.siemens.com/cert/advisories Terms of Use The use of Siemens Security Advisories is subject to the terms and conditions listed on: https://www.siemens.com/productcert/terms-of-use. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behin
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Building X Access for Android/iOS
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-06
  - Summary: View CSAF Summary Building X Access app contains multiple vulnerabilities related to handling of OAuth authorization. These vulnerabilities could allow attackers to obtain access tokens and potentially gain unauthorized access to affected application functionality and data. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Building X Access for Android/iOS are affected: Building X Access for Android vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) Building X Access for iOS vers:intdot/<2.3.2 (CVE-2026-101194, CVE-2026-101199) CVSS Vendor Equipment v3 6.5 Siemens Building X Access for Android 2 Vulnerabilities Reusing a Nonce, Key Pair in Encryption, Insertion of Sensitive Information into Log File Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-101194 The affe

### Cluster 5eefef6272 — score 16

- Title: Siemens SICAM FCM Configurator
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-12
- Fetch status: ok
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

#### Full body

```
ICS Advisory Siemens SICAM FCM Configurator Release Date December 15, 2026 Alert Code ICSA-26-349-12 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary SICAM FCM Configurator contains a Directory Path Traversal Vulnerability that allows an attacker to overwrite local files, which can lead to arbitrary code execution. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SICAM FCM Configurator are affected: SICAM FCM Configurator vers:all/* (CVE-2026-121879) CVSS Vendor Equipment v3 9.8 Siemens SICAM FCM Configurator 1 Vulnerability Relative Path Traversal Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-121879 Directory Path Traversal that allows an attacker to overwrite local files, which subsequently can lead to arbitrary code execution. Read More 1 Affected Product SICAM FCM Configurator Product Status: known_affected Remediations None available Currently no fix is available Additional Metrics Relevant CWE: CWE-23 Relative Path Traversal CVSS Version Base Score Base Severity Vector String 3.1 9.8 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H View CVE Details Acknowledgments Siemens ProductCERT reported this vulnerability to CISA. General Recommendations Operators of critical power systems (e.g. TSOs or DSOs) worldwide are usually required by regulations to build resilience into the power grids by applying multi-level redundant secondary protection schemes. It is therefore recommended that the operators check whether appropriate resilient protection measures are in place. The risk of cyber incidents impacting the grid's reliability can thus be minimized by virtue of the grid design. Siemens strongly recommends applying the provided security updates using the corresponding tooling and documented procedures made available with the product. If supported by the product, an automated means to apply the security updates across multiple product instances may be used. Siemens strongly recommends prior validation of any security update before being applied, and supervision by trained staff of the update process in the target environment. As a general security measure Siemens strongly recommends to protect network access with appropriate mechanisms (e.g. firewalls, segmentation, VPN). It is advised to configure the environment according to our operational guidelines in order to run the devices in a protected IT environment. Recommended security guidelines can be found at: https://www.siemens.com/gridsecurity Additional Resources For further inquiries on security vulnerabilities in Siemens products and solutions, please contact the Siemens ProductCERT: https://www.siemens.com/cert/advisories Terms of Use The use of Siemens Security Advisories is subject to the terms and conditions listed on: https://www.siemens.com/productcert/terms-of-use. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are availabl
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens SICAM FCM Configurator
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-12
  - Summary: View CSAF Summary SICAM FCM Configurator contains a Directory Path Traversal Vulnerability that allows an attacker to overwrite local files, which can lead to arbitrary code execution. Siemens is preparing fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens SICAM FCM Configurator are affected: SICAM FCM Configurator vers:all/* (CVE-2026-121879) CVSS Vendor Equipment v3 9.8 Siemens SICAM FCM Configurator 1 Vulnerability Relative Path Traversal Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-121879 Directory Path Traversal that allows an attacker to overwrite local files, which subsequently can lead to arbitrary code execution. Read More 1 Affected Product SICAM FCM Configurator Product Status: known_affected Remediations None available Currently no fix is available Additional Metrics Relevant

### Cluster f683ee31bb — score 16

- Title: CISA Malcolm
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-15T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-01
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- affected_products: Kubernetes
- cve_ids: CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- affected_products: Kubernetes
- cve_ids: CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to access unauthorized information, obtain credentials, and cause a denial-of-service condition. The following versions of CISA Malcolm are affected: Malcolm <=26.09.0 (CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296, CVE-2026-140305, CVE-2026-140308, CVE-2026-140309, CVE-2026-140310, CVE-2026-140311) CVSS Vendor Equipment v3 8.7 CISA Malcolm 9 Vulnerabilities Use of Hard-coded Credentials, Missing Authentication for Critical Function, Improper Link Resolution Before File Access ('Link Following'), Improper Certificate Validation, Synchronous Access of Remote Resource without Timeout, Incorrect Permission Assignment for Critical Resource, Insufficiently Protected Credentials, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting') Background Critical Inf
```

#### Full body

```
ICS Advisory CISA Malcolm Release Date December 15, 2026 Alert Code ICSA-26-349-01 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to access unauthorized information, obtain credentials, and cause a denial-of-service condition. The following versions of CISA Malcolm are affected: Malcolm <=26.09.0 (CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296, CVE-2026-140305, CVE-2026-140308, CVE-2026-140309, CVE-2026-140310, CVE-2026-140311) CVSS Vendor Equipment v3 8.7 CISA Malcolm 9 Vulnerabilities Use of Hard-coded Credentials, Missing Authentication for Critical Function, Improper Link Resolution Before File Access ('Link Following'), Improper Certificate Validation, Synchronous Access of Remote Resource without Timeout, Incorrect Permission Assignment for Critical Resource, Insufficiently Protected Credentials, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting') Background Critical Infrastructure Sectors: Energy, Information Technology, Water and Wastewater Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-140285 With WISE enabled, ARKIME_ALLOW_WISE_GUI_CONFIG=true set, and the example PIN left unchanged, an attacker who can reach the WISE configuration interface submits WISE2019 when prompted for the configuration PIN and the change is accepted, since the PIN is publicly documented rather than operator-specific. Read More 1 Affected Product CISA Malcolm <=26.09.0 Product Status: known_affected Remediations Vendor fix The vulnerabilities were patched in Malcolm Version 26.10.0 Additional Metrics Relevant CWE: CWE-798 Use of Hard-coded Credentials CVSS Version Base Score Base Severity Vector String 3.1 7.1 HIGH CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:L 4.0 7.1 HIGH CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:L/SC:N/SI:N/SA:N View CVE Details CVE-2026-140286 An attacker who can reach an exposed Beats listener on port 5044, such as one deployed behind one of the public Kubernetes ingress examples, connects without presenting a client certificate. Because client authentication was optional, the TLS handshake completes and the attacker can submit arbitrary Beats-compatible events directly into the Logstash pipeline, or send malformed or high-volume traffic to the open port. Read More 2 Affected Products CISA Malcolm <=26.09.0 Product Status: known_affected Remediations Vendor fix The vulnerabilities were patched in Malcolm Version 26.10.0 CISA Malcolm <=26.09.0 Product Status: known_affected Remediations Vendor fix The vulnerabilities were patched in Malcolm Version 26.10.0 Additional Metrics Relevant CWE: CWE-306 Missing Authentication for Critical Function CVSS Version Base Score Base Severity Vector String 3.1 6.5 MEDIUM CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:L 4.0 6.9 MEDIUM CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:L/VA:L/SC:N/SI:N/SA:N View CVE Details CVE-2026-140287 An authenticated SFTP user with access to Malcolm's upload service creates a symbolic link inside the upload directory pointing at a target file in the shared ingestion tree. When the root-privileged watcher processes the path, its os.path.isfile() check and subsequent os.chown() call follow the symlink, changing ownership of the link's target rather than of anything the attacker directly supplied. Read More 3 Affected Products CISA Malcolm <=26.09.0 Product Status: known_affected Remediations Vendor fix The vulnerabilities were patched in Malcolm Version 26.10.0 CISA Malcolm <=26.09.0 Product Status: known_affected Remediations Vendor fix The vulnerabilities were patched in Malcolm Version 26.10.0 CISA Malcolm <=26.09.0 Product Status: known_affected Remediations Vendor fix The vulnerabilities were patched in
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Malcolm
  - Published: 2026-12-15T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-01
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to access unauthorized information, obtain credentials, and cause a denial-of-service condition. The following versions of CISA Malcolm are affected: Malcolm <=26.09.0 (CVE-2026-140285, CVE-2026-140286, CVE-2026-140287, CVE-2026-140288, CVE-2026-140296, CVE-2026-140305, CVE-2026-140308, CVE-2026-140309, CVE-2026-140310, CVE-2026-140311) CVSS Vendor Equipment v3 8.7 CISA Malcolm 9 Vulnerabilities Use of Hard-coded Credentials, Missing Authentication for Critical Function, Improper Link Resolution Before File Access ('Link Following'), Improper Certificate Validation, Synchronous Access of Remote Resource without Timeout, Incorrect Permission Assignment for Critical Resource, Insufficiently Protected Credentials, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting') Background Critical Inf

### Cluster c370b3f707 — score 16

- Title: CVE-2026-130134 Microsoft Office Visio Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-14T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-130134
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-130134

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-130134
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-130134
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Corrected CVSS score. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-130134 Microsoft Office Visio Remote Code Execution Vulnerability
  - Published: 2026-12-14T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-130134
  - Summary: Corrected CVSS score. This is an informational change only.

### Cluster 233c1f5a79 — score 16

- Title: CVE-2026-118158 Microsoft Exchange Server Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118158
- Fetch status: ok
- Member count: 14
- Corroborating source count: 1
- Strong signals: CVE-2026-118158

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-118155, CVE-2026-118158, CVE-2026-132569, CVE-2026-132570, CVE-2026-132571, CVE-2026-132572, CVE-2026-132573, CVE-2026-132575, CVE-2026-132576, CVE-2026-132577, CVE-2026-132578, CVE-2026-139917, CVE-2026-139921, CVE-2026-145693
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-118158
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Added an FAQ explaining special circumstances regarding the installation of Exchange Subscription Edition (SE) Cumulative Update 1. Customer running Exchange Server should read this [Exchange Blog Post](https://techcommunity.microsoft.com/blog/exchange/released-exchange-subscription-edition-se-cumulative-update-1/4581076).
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-118158 Microsoft Exchange Server Remote Code Execution Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118158
  - Summary: Added an FAQ explaining special circumstances regarding the installation of Exchange Subscription Edition (SE) Cumulative Update 1. Customer running Exchange Server should read this [Exchange Blog Post](https://techcommunity.microsoft.com/blog/exchange/released-exchange-subscription-edition-se-cumulative-update-1/4581076).

### Cluster fdda14ed48 — score 16

- Title: CVE-2026-122215 Windows Cryptographic Services Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-09T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122215
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-122215

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-122215
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-122215
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Added Window software to the Security Updates table. Customers that are running supported version of Windows are encouraged to update to the indicated version to be protected from this vulnerability.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-122215 Windows Cryptographic Services Remote Code Execution Vulnerability
  - Published: 2026-12-09T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122215
  - Summary: Added Window software to the Security Updates table. Customers that are running supported version of Windows are encouraged to update to the indicated version to be protected from this vulnerability.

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

### Cluster f09ccb6caf — score 15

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

### Cluster 5d30145d57 — score 15

- Title: GitLab security advisory (AV26-1267)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-15T16:09:22+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1267
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: GitLab

#### Cluster taxonomy (union across members)
- affected_products: GitLab
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: GitLab
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
GitLab security advisory (AV26-1267) Serial number: AV26-1267 Date: December 15, 2026 As of December 15, 2026, GitLab is affected by vulnerabilities in the following products: GitLab Community Edition (CE) and Enterprise Edition (EE) Prior to 19.6.4 Prior to 19.5.11 Prior to 19.4.13 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. GitLab Critical Patch Release: 19.6.4, 19.5.11, 19.4.13 GitLab release notes Date modified: 2026-12-15
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: GitLab security advisory (AV26-1267)
  - Published: 2026-12-15T16:09:22+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1267

### Cluster 1f41fc98e2 — score 15

- Title: Apple security advisory (AV26-1266)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-15T15:55:37+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1266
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
  - Title: Apple security advisory (AV26-1266)
  - Published: 2026-12-15T15:55:37+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1266

### Cluster 50d57cc3bf — score 15

- Title: Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-14T07:48:35+00:00
- Link: https://thehackernews.com/2026/12/mitel-issues-revised-micollab-hardening.html
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Mitel has released an updated version of a hardening script to assist customers with reducing their exposure following the disclosure of security flaws in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) that it said are being actively exploited. "Partners and customers with MiCollab and MiVB SVI systems, particularly for systems accessible from untrusted networks, should
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Mitel Issues Revised MiCollab Hardening Script for Actively Exploited Flaws Ahead of Patches
  - Published: 2026-12-14T07:48:35+00:00
  - Link: https://thehackernews.com/2026/12/mitel-issues-revised-micollab-hardening.html
  - Summary: Mitel has released an updated version of a hardening script to assist customers with reducing their exposure following the disclosure of security flaws in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) that it said are being actively exploited. "Partners and customers with MiCollab and MiVB SVI systems, particularly for systems accessible from untrusted networks, should

### Cluster afbe8e9264 — score 14

- Title: Progress security advisory (AV26-1265)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-14T18:21:14+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/progress-security-advisory-av26-1265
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
  - Title: Progress security advisory (AV26-1265)
  - Published: 2026-12-14T18:21:14+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/progress-security-advisory-av26-1265

### Cluster 9871f8bf33 — score 14

- Title: CVE-2026-0335 Idira PAM Self-Hosted- Digital Vault: Improper Authorization Vulnerability (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0335
- Fetch status: not_attempted
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-0335

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-0334, CVE-2026-0335, CVE-2026-0339
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-0335
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0335 Idira PAM Self-Hosted- Digital Vault: Improper Authorization Vulnerability (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0335

### Cluster df08653316 — score 14

- Title: CVE-2026-0333 Idira Secrets Manager: Man-in-the-Middle Code Execution on Windows (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0333
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0333

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-0333
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-0333
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0333 Idira Secrets Manager: Man-in-the-Middle Code Execution on Windows (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0333

### Cluster 7aec457313 — score 14

- Title: CVE-2026-0336 Idira PAM Self-Hosted - Digital Vault: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0336
- Fetch status: not_attempted
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-0336

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-0336, CVE-2026-0337, CVE-2026-0338
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-0336
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0336 Idira PAM Self-Hosted - Digital Vault: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0336

### Cluster e69003c12a — score 14

- Title: CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0332
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0332

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-0332
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-0332
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0332

### Cluster 370cb37e4c — score 14

- Title: CVE-2026-0341 Idira Secrets Manager: Improper Check for Unusual or Exceptional Conditions Vulnerability (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0341
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0341

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-0341
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-0341
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0341 Idira Secrets Manager: Improper Check for Unusual or Exceptional Conditions Vulnerability (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0341

### Cluster e8d2e066a5 — score 14

- Title: Path confusion vulnerability in GUI
- Source: Fortinet PSIRT (vendor_security_advisories)
- Published: 2026-12-09T07:00:00+00:00
- Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-280
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
CVSSv3 Score: 9.8 An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Revised on 2026-12-14 00:00:00
```

#### Corroborating sources (1)

- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Path confusion vulnerability in GUI
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-280
  - Summary: CVSSv3 Score: 9.8 An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Revised on 2026-12-14 00:00:00

### Cluster 6235e71b71 — score 14

- Title: Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-11T09:59:24+00:00
- Link: https://www.rapid7.com/blog/post/post-quantum-readiness-starts-with-visibility-what-rapid7-vulnerability-management-can-already-show-you
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_offensive_research

#### Summary

```
To learn more about how Rapid7 can help to assess your environment for post-quantum readiness, visit our online documentation . The NSA’s December 2, 2026 Cybersecurity Advisory, “Immediate Actions to Push Toward Post-Quantum,” has moved post-quantum cryptography (PQC) readiness higher up the agenda for security leaders. The advisory calls on owners, operators, and vendors of National Security Systems (NSS), as defined in NIST SP 800-59, to immediately accelerate their transition to PQC and begin identifying where current cryptographic dependencies create longer-term exposure. The guidance places particular emphasis on systems that protect data requiring long-term confidentiality, support mission-critical functions, are internet-facing, or are widely depended on across the environment. It also highlights quantum-resistant firmware signatures and hardware roots of trust, where cryptographic choices may be difficult or impossible to change after acquisition. For many security teams, the
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Post-quantum Readiness Starts With Visibility: What Rapid7 Vulnerability Management Can Already Show You
  - Published: 2026-12-11T09:59:24+00:00
  - Link: https://www.rapid7.com/blog/post/post-quantum-readiness-starts-with-visibility-what-rapid7-vulnerability-management-can-already-show-you
  - Summary: To learn more about how Rapid7 can help to assess your environment for post-quantum readiness, visit our online documentation . The NSA’s December 2, 2026 Cybersecurity Advisory, “Immediate Actions to Push Toward Post-Quantum,” has moved post-quantum cryptography (PQC) readiness higher up the agenda for security leaders. The advisory calls on owners, operators, and vendors of National Security Systems (NSS), as defined in NIST SP 800-59, to immediately accelerate their transition to PQC and begin identifying where current cryptographic dependencies create longer-term exposure. The guidance places particular emphasis on systems that protect data requiring long-term confidentiality, support mission-critical functions, are internet-facing, or are widely depended on across the environment. It also highlights quantum-resistant firmware signatures and hardware roots of trust, where cryptographic choices may be difficult or impossible to change after acquisition. For many security teams, the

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

### Cluster a12f35202b — score 14

- Title: CVE-2026-122187 Microsoft QUIC Spoofing Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-11T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122187
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-122187

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-122187
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-122187
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Affected software updated with new package information.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-122187 Microsoft QUIC Spoofing Vulnerability
  - Published: 2026-12-11T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122187
  - Summary: Affected software updated with new package information.

### Cluster 842efd5f8b — score 14

- Title: CVE-2023-50387 MITRE: CVE-2023-50387 DNSSEC verification complexity can be exploited to exhaust CPU resources and stall DNS resolvers
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-11T09:06:13+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2023-50387
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2023-50387

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2023-50387
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2023-50387
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Information published.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2023-50387 MITRE: CVE-2023-50387 DNSSEC verification complexity can be exploited to exhaust CPU resources and stall DNS resolvers
  - Published: 2026-12-11T09:06:13+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2023-50387
  - Summary: Information published.

### Cluster 9432c7ac05 — score 14

- Title: CVE-2026-145713 Microsoft AutoUpdate (MAU) Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145713
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-145713

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-145713
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-145713
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Relative path traversal in Microsoft AutoUpdate (MAU) allows an authorized attacker to elevate privileges locally.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145713 Microsoft AutoUpdate (MAU) Elevation of Privilege Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145713
  - Summary: Relative path traversal in Microsoft AutoUpdate (MAU) allows an authorized attacker to elevate privileges locally.

### Cluster 22548ac4d9 — score 14

- Title: CVE-2026-145712 Windows Distributed File System (DFS) Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145712
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-145712

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-145712
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-145712
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Out-of-bounds read in Windows Distributed File System (DFS) allows an authorized attacker to elevate privileges locally.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145712 Windows Distributed File System (DFS) Elevation of Privilege Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145712
  - Summary: Out-of-bounds read in Windows Distributed File System (DFS) allows an authorized attacker to elevate privileges locally.

### Cluster 753df3bce1 — score 14

- Title: CVE-2026-145711 Windows Admin Center Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145711
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-145711

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-145711
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-145711
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Relative path traversal in Windows Admin Center allows an authorized attacker to elevate privileges over a network.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145711 Windows Admin Center Elevation of Privilege Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145711
  - Summary: Relative path traversal in Windows Admin Center allows an authorized attacker to elevate privileges over a network.
