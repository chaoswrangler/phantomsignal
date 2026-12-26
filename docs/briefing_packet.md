# PHANTOMSignal Briefing Packet

- Generated: 2026-12-26T06:02:02.310671+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 160
- Total items in window: 451
- Total clusters raw: 225
- Total clusters in packet: 80
- Dropped low score: 96
- Dropped overflow: 49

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
  - In window count: 5
- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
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
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 0
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 0
- **ClearSky CyberSecurity** (threat_research_primary)
  - URL: https://www.clearskysec.com/feed/
  - Status: ok
  - Item count: 9
  - In window count: 0
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Forcepoint X-Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/forcepoint/YTuM
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 3
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 2
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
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
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 9
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 1
- **F5 Labs Threats** (threat_research_primary)
  - URL: https://www.f5.com/labs/rss-feeds/threats.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Epic Turla - The Lost Reports** (threat_research_primary)
  - URL: https://feeds.feedburner.com/EpicTurla-TheLostReports?format=xml
  - Status: ok
  - Item count: 4
  - In window count: 0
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
  - In window count: 0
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
- **Bitdefender Labs** (threat_research_primary)
  - URL: https://www.bitdefender.com/nuxt/api/en-us/rss/labs/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 2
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
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 15
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 7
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
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **German BfV (Verfassungsschutz)** (government_authoritative)
  - URL: https://www.verfassungsschutz.de/SiteGlobals/Functions/RSSNewsFeed/AlleMeldungen.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **FBI IC3 Industry Alerts** (government_authoritative)
  - URL: https://www.ic3.gov/rssIndustry.xml
  - Status: ok
  - Item count: 5
  - In window count: 0
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 3
- **Group-IB Blog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/group-ib/gZDC?format=xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **CERT-UA** (government_authoritative)
  - URL: https://cert.gov.ua/api/articles/rss
  - Status: ok
  - Item count: 9
  - In window count: 0
- **Rockwell Security Advisories** (vendor_security_advisories)
  - URL: https://www.rockwellautomation.com/bin/rss/security-advisories.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 3
- **Dr.Web** (threat_research_primary)
  - URL: https://news.drweb.com/rss/get/?c=23
  - Status: ok
  - Item count: 20
  - In window count: 0
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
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
  - In window count: 1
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
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 26
  - In window count: 2
- **Assetnote** (offensive_vulnerability_research)
  - URL: https://www.assetnote.io/resources/research/rss.xml
  - Status: ok
  - Item count: 78
  - In window count: 0
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://cloudblog.withgoogle.com/topics/threat-intelligence/rss/
  - Status: ok
  - Item count: 20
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
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
  - In window count: 1
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 1
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 2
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
- **JUMPSEC** (detection_response_operations)
  - URL: https://www.jumpsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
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
  - In window count: 4
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 3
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
  - In window count: 45
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 17
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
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
- **BankInfoSecurity** (ransomware_ecrime_financial_crime)
  - URL: https://www.bankinfosecurity.com/rss-feeds
  - Status: ok
  - Item count: 20
  - In window count: 0
- **The Record** (cyber_news_breach_reporting)
  - URL: https://therecord.media/feed
  - Status: ok
  - Item count: 5
  - In window count: 5
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 2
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
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **CyberScoop** (cyber_news_breach_reporting)
  - URL: https://cyberscoop.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 18
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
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
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 3
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Cyber Security News** (cyber_news_breach_reporting)
  - URL: https://cybersecuritynews.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **WIRED - Security** (cyber_news_breach_reporting)
  - URL: https://www.wired.com/feed/category/security/latest/rss
  - Status: ok
  - Item count: 20
  - In window count: 6
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **RealClearWorld** (policy_strategy_geopolitics)
  - URL: https://www.realclearworld.com/index.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Crisis Group** (policy_strategy_geopolitics)
  - URL: https://www.crisisgroup.org/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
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
- **United Nations News** (policy_strategy_geopolitics)
  - URL: https://news.un.org/feed/subscribe/en/news/all/rss.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 2
  - In window count: 1
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
- **Al Jazeera English** (policy_strategy_geopolitics)
  - URL: https://www.aljazeera.com/xml/rss/all.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Financial Times - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.ft.com/geopolitics?format=rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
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
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 17
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 2
  - In window count: 2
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
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
  - Status: ok
  - Item count: 0
  - In window count: 0
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 5
  - In window count: 4
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Reddit r/cybersecurity** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/cybersecurity/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 4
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
- **Reddit r/msp** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/msp/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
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
- **Reddit r/AskNetsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/AskNetsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 4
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
  - In window count: 1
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
  - In window count: 3
- **Socket** (software_supply_chain)
  - URL: https://socket.dev/api/blog/feed.atom
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Barracuda** (vendor_research_secondary)
  - URL: https://blog.barracuda.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Brandefense** (vendor_research_secondary)
  - URL: https://brandefense.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **tl;dr sec** (practitioner_analysis)
  - URL: https://tldrsec.com/feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 0
- **BforeAI** (vendor_research_secondary)
  - URL: https://bfore.ai/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **SecurityScorecard** (vendor_research_secondary)
  - URL: https://securityscorecard.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 0
- **Aikido Security** (software_supply_chain)
  - URL: https://www.aikido.dev/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 4
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Mimecast** (vendor_research_secondary)
  - URL: https://www.mimecast.com/blog/rss/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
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
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **IRONSCALES** (vendor_research_secondary)
  - URL: https://ironscales.com/threat-intelligence/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 6
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - URL: https://www.watchguard.com/wgrd-security-hub/secplicity-blog/feed
  - Status: ok
  - Item count: 100
  - In window count: 1
- **API Security News** (software_supply_chain)
  - URL: https://apisecurity.io/feed/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0

## Affinity groups (themes)

### Microsoft Defender vulnerability activity
- Anchor signal: Microsoft Defender
- Theme key: microsoft-defender
- Cluster count: 4
- Article count: 7
- Cohesion: 0.426
- Shared strong signals: Microsoft Defender
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft Defender
- Cluster IDs: a2f847710e, e30773a76a, 0e295413b3, 268361cd20
- Links:
  - https://www.microsoft.com/en-us/security/blog/2026/12/22/defending-against-critical-json-parse-vulnerability-node-js/
  - https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/
  - https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex/
  - https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/

### AWS vulnerability activity
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 3
- Article count: 6
- Cohesion: 0.414
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS
- Cluster IDs: c4721883fb, c348400915, 2be89f6355
- Links:
  - https://aws.amazon.com/security/security-bulletins/rss/2026-237-aws/
  - https://simonwillison.net/2026/Dec/21/safehttpx-evaluation/
  - https://gbhackers.com/truckers-phone-calls-hijacking/
  - https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1291
  - https://cyble.com/blog/cargo-hijack-attack-on-european-logistics/

### CVE-2026-138442 exploitation activity
- Anchor signal: CVE-2026-138442
- Theme key: cve-2026-138442
- Cluster count: 3
- Article count: 4
- Cohesion: 0.221
- Shared strong signals: CVE-2026-138442
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_industries: government
  - cve_ids: CVE-2026-138442
  - urgency_signals: actively_exploited
- Cluster IDs: e434a3a1ed, 80feae00ec, c8bdc82636
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html
  - https://www.bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks/
  - https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285

### Docker vulnerability activity
- Anchor signal: Docker
- Theme key: docker
- Cluster count: 2
- Article count: 2
- Cohesion: 1.0
- Shared strong signals: Docker
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Docker
  - urgency_signals: preauth_unauth
- Cluster IDs: 9b9e225f01, 3bc71dd2c3
- Links:
  - https://thehackernews.com/2026/12/adminer-fixes-critical-pre-auth-rce.html
  - https://brandefense.io/security-news/adminer-6-3-4-rce-fix/

### CVE-2026-145459 exploitation activity
- Anchor signal: CVE-2026-145459
- Theme key: cve-2026-145459
- Cluster count: 2
- Article count: 3
- Cohesion: 0.227
- Shared strong signals: CVE-2026-145459
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-145459
- Cluster IDs: e434a3a1ed, 82e587a7b6
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html
  - https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1294

### Android vulnerability activity
- Anchor signal: Android
- Theme key: android
- Cluster count: 2
- Article count: 5
- Cohesion: 0.5
- Shared strong signals: Android
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Android
- Cluster IDs: 05dc0d9a60, 6a17166b4b
- Links:
  - https://www.securityweek.com/in-other-news-rsa-quantum-research-polish-energy-firms-hacked-unpatched-windows-smb-flaw/
  - https://www.cloudsek.com/blog/mott-adb-botnet-android-devices-ddos-attacks
  - https://www.helpnetsecurity.com/2026/12/24/zscaler-ai-powered-android-malware-report/
  - https://www.infosecurity-magazine.com/news/mott-botnet-android-phones-tv-boxes/
  - https://citizenlab.ca/eu-plenary-debate-on-adfection/

## Forward signals

### Novelty
- Novel cves: 0
- Novel actors: 0
- Novel products: 0

### Velocity bursts (0)

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-142748 + Microsoft Windows (cluster 71ea9c5178, first observation: True)
- Pair: CVE-2026-143945 + Microsoft Defender (cluster a2f847710e, first observation: True)
- Pair: Lazarus + OpenAI/ChatGPT (cluster d7e33e5409, first observation: True)
- Pair: CVE-2026-138442 + Apple iOS/macOS (cluster e434a3a1ed, first observation: True)
- Pair: CVE-2026-145459 + Apple iOS/macOS (cluster e434a3a1ed, first observation: True)
- Pair: CVE-2026-155803 + AWS (cluster c4721883fb, first observation: True)
- Pair: CVE-2026-155803 + GitHub (cluster c4721883fb, first observation: True)
- Pair: CVE-2026-158040 + AWS (cluster c4721883fb, first observation: True)
- Pair: CVE-2026-158040 + GitHub (cluster c4721883fb, first observation: True)
- Pair: CVE-2026-111497 + Fortinet (cluster 9925bbbce7, first observation: True)
- Pair: CVE-2026-111497 + Palo Alto Networks (cluster 9925bbbce7, first observation: True)
- Pair: CVE-2026-81578 + Anthropic/Claude (cluster 1762208305, first observation: True)
- Pair: CVE-2026-82078 + Anthropic/Claude (cluster 1762208305, first observation: True)
- Pair: CVE-2026-107101 + Linux kernel (cluster 714ee08086, first observation: True)
- Pair: CVE-2026-107105 + Linux kernel (cluster 714ee08086, first observation: True)

### Drift (0)

### Persistence (10)
- cve_ids: CVE-2026-109618 (weeks observed: 7, cluster 9925bbbce7)
- cve_ids: CVE-2026-109619 (weeks observed: 7, cluster 9925bbbce7)
- cve_ids: CVE-2026-111497 (weeks observed: 7, cluster 9925bbbce7)
- cve_ids: CVE-2026-123007 (weeks observed: 6, cluster ae6142e0e9)
- cve_ids: CVE-2026-123633 (weeks observed: 6, cluster ae6142e0e9)
- cve_ids: CVE-2026-123634 (weeks observed: 6, cluster ae6142e0e9)
- cve_ids: CVE-2026-113425 (weeks observed: 5, cluster ae6142e0e9)
- cve_ids: CVE-2026-121810 (weeks observed: 5, cluster ae6142e0e9)
- actor_attribution: Lazarus (weeks observed: 4, cluster d7e33e5409)
- cve_ids: CVE-2026-142748 (weeks observed: 3, cluster 71ea9c5178)

### Tier inversion (10)
- **CVE-2026-155803 - Template injection in the web application deployment tool of AWS Serverless MCP Server**
  - Cluster: c4721883fb
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-155803, CVE-2026-158040
- **CVE-2026-111497 Portfolio Status: Impact of Brotli Vulnerability (CVE-2026-111497) on Palo Alto Networks Products (Severity: CRITICAL)**
  - Cluster: 9925bbbce7
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-109618, CVE-2026-109619, CVE-2026-111497
- **ADV260003 SMB AES-GMAC Signing Nonce Reuse (CVE-2026-126983)**
  - Cluster: 0e3e0b936d
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-126983
- **CVE-2026-96321 Remote Desktop Display Driver Information Disclosure Vulnerability**
  - Cluster: 1ec39c0e3f
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-96321
- **CVE-2026-105537 Mailslot File System Information Disclosure Vulnerability**
  - Cluster: f8548cbdd6
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-105537
- **Chromium CVE-2026-141687: Use after free in SVG in Google Chrome**
  - Cluster: 0159692207
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-141687, CVE-2026-141701, CVE-2026-141714, CVE-2026-141751, CVE-2026-141766, CVE-2026-141774, CVE-2026-141782, CVE-2026-141823, CVE-2026-141843, CVE-2026-141858, CVE-2026-141859, CVE-2026-141879, CVE-2026-141881, CVE-2026-141882, CVE-2026-141884, CVE-2026-141889
- **Chromium CVE-2026-141726: Out of bounds read in FileSystem in Google Chrome**
  - Cluster: 0059bc572f
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-141726, CVE-2026-141760, CVE-2026-141900, CVE-2026-141906
- **Chromium CVE-2026-141849: Uninitialized resource in GPU in Google Chrome on on Windows**
  - Cluster: 23afc70880
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-141849
- **Chromium CVE-2026-141891: Information leak in Input in Google Chrome**
  - Cluster: 18b9e3fc65
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-134401, CVE-2026-141891
- **Chromium CVE-2026-141872: Buffer overflow in V8 in Google Chrome**
  - Cluster: 513d494b0b
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-141872

## Clusters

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

### Cluster 71ea9c5178 — score 28

- Title: Attacks Using AI Agents to Exploit a .NET Framework Vulnerability (CVE-2026-142748)
- Source: JPCERT/CC Blog (government_authoritative)
- Published: 2026-12-22T06:57:00+00:00
- Link: https://blogs.jpcert.or.jp/en/2026/12/ai_using_nemesiis.html
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-142748
- urgency_signals: poc_available
- content_type: news_report, vulnerability_disclosure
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

#### Corroborating sources (3)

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
- **Seqrite** (vendor_research_secondary)
  - Title: Anatomy of a Memory-Only Sorry Ransomware Deployment: NemesIIS
  - Published: 2026-12-21T06:16:43+00:00
  - Link: https://www.seqrite.com/blog/anatomy-of-a-memory-only-sorry-ransomware-deployment-nemesiis/
  - Summary: Executive Summary Incident analysis of an internet-exposed Windows Server hosting Microsoft IIS (178.63.190.165; triage archive SHA-256: 3cd0bbe3e4729d8ffd540d6c84e1c2cb087e278e0d59666cc8146ad75ee45e5d, 55,337,265 bytes) proves a direct operational link between NemesIIS (CVE-2026-142748) web exploitation and multi-wave deployment of the Sorry (.sorry) ransomware family (FileEncryptor20.dll). Across December 12 and December 13, 2026, attackers compromised the unprivileged IIS APPPOOL\DefaultAppPool worker process (w3wp.exe) […] The post Anatomy of a Memory-Only Sorry Ransomware Deployment: NemesIIS appeared first on Seqrite Labs .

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

### Cluster d7e33e5409 — score 20

- Title: An almost complete Lazarus attack chain: new Sideloading, rewritten BLINDINGCAN, & Plugins
- Source: Gen Digital (threat_research_primary)
- Published: 2026-12-23T15:36:01+00:00
- Link: https://www.gendigital.com/blog/insights/research/lazarus-blindingcan-attack-chain
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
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

#### Corroborating sources (3)

- **Gen Digital** (threat_research_primary)
  - Title: An almost complete Lazarus attack chain: new Sideloading, rewritten BLINDINGCAN, & Plugins
  - Published: 2026-12-23T15:36:01+00:00
  - Link: https://www.gendigital.com/blog/insights/research/lazarus-blindingcan-attack-chain
  - Summary: A service-hosted stager, a new generation of BLINDINGCAN, three new sideloading loaders and the collection tools deployed through them, observed on a single machine in Japan
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Lazarus Hackers Deploy Rewritten BLINDINGCAN Backdoor to Steal Browser Passwords and Cookies
  - Published: 2026-12-25T13:34:09+00:00
  - Link: https://gbhackers.com/lazarus-hackers-deploy-rewritten-blindingcan-backdoor/
  - Summary: Lazarus hackers deployed a rewritten BLINDINGCAN backdoor on a Windows machine in Japan in November 2026, using it to install tools that stole saved browser passwords and session cookies. Gen Threat Labs traced the intrusion from an already-persistent Windows service to three malicious loaders, multiple keylogger builds, and two browser data-collection tools. Researchers did not […] The post Lazarus Hackers Deploy Rewritten BLINDINGCAN Backdoor to Steal Browser Passwords and Cookies appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Lazarus Deploys Rewritten BLINDINGCAN With Tools to Decrypt Chrome and Edge Passwords
  - Published: 2026-12-25T10:01:01+00:00
  - Link: https://thehackernews.com/2026/12/lazarus-deploys-rewritten-blindingcan.html
  - Summary: Cybersecurity researchers have identified a new generation of a backdoor called BLINDINGCAN that has been put to use by the North Korea-linked Lazarus Group (aka Hidden Cobra), targeting a machine in Japan in November 2026. "It keeps the command set and response formats of earlier builds, but its code is rewritten from scratch and now uses X25519 key agreement, ChaCha20 encryption, LZMA

### Cluster 55c414f947 — score 20

- Title: CISA Adds Four Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-23T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-125615, CVE-2026-144980, CVE-2026-156441, CVE-2026-156442

#### Cluster taxonomy (union across members)
- affected_industries: government
- cve_ids: CVE-2026-125615, CVE-2026-144980, CVE-2026-156441, CVE-2026-156442
- content_type: news_report
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_industries: government
- cve_ids: CVE-2026-125615, CVE-2026-144980, CVE-2026-156441, CVE-2026-156442
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CISA has added four new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-125615 Six Apart Movable Type OS Command Injection Vulnerability CVE-2026-144980 Six Apart Movable Type Observable Discrepancy Vulnerability CVE-2026-156441 Quantum CatDV Server Missing Authentication for Critical Function Vulnerability CVE-2026-156442 Quantum CatDV Server Improper Neutralization of Special Elements used in an SQL Command Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those
```

#### Full body

```
Alert CISA Adds Four Known Exploited Vulnerabilities to Catalog Release Date December 23, 2026 CISA has added four new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-125615 Six Apart Movable Type OS Command Injection Vulnerability CVE-2026-144980 Six Apart Movable Type Observable Discrepancy Vulnerability CVE-2026-156441 Quantum CatDV Server Missing Authentication for Critical Function Vulnerability CVE-2026-156442 Quantum CatDV Server Improper Neutralization of Special Elements used in an SQL Command Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (3)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Four Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-23T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/23/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added four new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-125615 Six Apart Movable Type OS Command Injection Vulnerability CVE-2026-144980 Six Apart Movable Type Observable Discrepancy Vulnerability CVE-2026-156441 Quantum CatDV Server Missing Authentication for Critical Function Vulnerability CVE-2026-156442 Quantum CatDV Server Improper Neutralization of Special Elements used in an SQL Command Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds Quantum CatDV Server and Six Apart Movable Type flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-24T08:32:27+00:00
  - Link: https://securityaffairs.com/206312/security/u-s-cisa-adds-quantum-catdv-server-and-six-apart-movable-type-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds Quantum CatDV Server and Six Apart Movable Type flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-125615 Six Apart Movable Type OS Command Injection Vulnerability CVE-2026-144980 Six Apart Movable […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Two Quantum CatDV Zero-Days to Create Admin Accounts and Write Files
  - Published: 2026-12-24T05:48:28+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-two-quantum-catdv-zero.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Wednesday added four vulnerabilities impacting Six Apart Movable Type and Quantum CatDV Server to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below - CVE-2026-156441 (CVSS v3 score: 9.1) - A missing authentication for critical function

### Cluster e434a3a1ed — score 20

- Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-22T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Apple iOS/macOS, CVE-2026-138442, CVE-2026-145459

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_industries: government
- affected_products: Apple iOS/macOS
- cve_ids: CVE-2026-138442, CVE-2026-145459
- urgency_signals: zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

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

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Two Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-22T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-138442 ServiceNow AI Platform Unsafe Reflection Vulnerability CVE-2026-145459 Apple iOS and iPadOS SQL Injection Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks
  - Published: 2026-12-22T02:39:40+00:00
  - Link: https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html
  - Summary: Apple on Monday released a new version of iOS and iPadOS to address a security flaw that it said may have been exploited in sophisticated attacks. The vulnerability, tracked as CVE-2026-145459 (CVSS score: 7.0), impacts MobileBackup and could allow arbitrary code execution when processing a maliciously crafted SQLite database. The iPhone maker said the issue was addressed by restricting

### Cluster c4721883fb — score 18

- Title: CVE-2026-155803 - Template injection in the web application deployment tool of AWS Serverless MCP Server
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-21T19:35:43+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-237-aws/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: AWS, CVE-2026-155803

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, vulnerability_disclosure
- affected_products: AWS, GitHub
- cve_ids: CVE-2026-155803, CVE-2026-158040
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: AWS, GitHub
- cve_ids: CVE-2026-155803
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-237-AWS Publication Date: 12/21/2026 11:30 AM PST Description: AWS Serverless MCP Server is an open-source Model Context Protocol (MCP) server that AI agents use to build and deploy serverless applications on AWS. We identified CVE-2026-155803, an issue in the web application deployment tool in AWS Serverless MCP Server before 0.2.5. This issue might allow an actor who controls content the agent processes to create resources, including IAM roles, in the user's AWS account. The actor might also be able to change the CloudFront Function that serves the deployed website. This issue affects servers started with the --allow-write option, which the README's recommended configuration enables. Impacted versions: < 0.2.5 Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-155803 - Template injection in the web application deployment tool of AWS Serverless MCP Server Bulletin ID: 2026-237-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/21/2026 11:30 AM PST Last Updated Date: 12/24/2026 11:15 AM PST Description: AWS Serverless MCP Server is an open-source Model Context Protocol (MCP) server that AI agents use to build and deploy serverless applications on AWS. We identified CVE-2026-155803 , an issue in the web application deployment tool in AWS Serverless MCP Server before 0.2.5. This issue might allow an actor who controls content the agent processes to create resources, including IAM roles, in the user's AWS account. The actor might also be able to change the CloudFront Function that serves the deployed website. This issue affects servers started with the --allow-write option, which the README's recommended configuration enables. Impacted versions: < 0.2.5 Resolution: This issue has been addressed in awslabs.aws-serverless-mcp-server version 0.2.5 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. Upgrading does not change resources that were already deployed. We recommend reviewing CloudFormation stacks deployed with the web application deployment tool for unexpected resources, particularly IAM roles. Workarounds: If you cannot upgrade immediately, start AWS Serverless MCP Server without the --allow-write option. This disables the web application deployment tool, along with the server's other tools that make changes to your AWS account References: CVE-2026-155803 GHSA-55vw-9v3p-3p7g Acknowledgement: We would like to thank Asish Agarwalla for collaborating on this issue through the coordinated vulnerability disclosure process. We would also like to thank Chowdhury Faizal Ahammed (@rajchowdhury240) and Sunny Raghvendra Singh (GitHub: beartester34), who independently reported this issue. Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (3)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-155803 - Template injection in the web application deployment tool of AWS Serverless MCP Server
  - Published: 2026-12-21T19:35:43+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-237-aws/
  - Summary: Bulletin ID: 2026-237-AWS Publication Date: 12/21/2026 11:30 AM PST Description: AWS Serverless MCP Server is an open-source Model Context Protocol (MCP) server that AI agents use to build and deploy serverless applications on AWS. We identified CVE-2026-155803, an issue in the web application deployment tool in AWS Serverless MCP Server before 0.2.5. This issue might allow an actor who controls content the agent processes to create resources, including IAM roles, in the user's AWS account. The actor might also be able to change the CloudFront Function that serves the deployed website. This issue affects servers started with the --allow-write option, which the README's recommended configuration enables. Impacted versions: < 0.2.5 Refer to the article for the most up-to-date and complete information.
- **Simon Willison** (ai_security_agentic_risk)
  - Title: Fetching and streaming user-provided URLs with safehttpx
  - Published: 2026-12-21T04:55:00+00:00
  - Link: https://simonwillison.net/2026/Dec/21/safehttpx-evaluation/
  - Summary: Research: Fetching and streaming user-provided URLs with safehttpx Making user-initiated HTTP requests from inside a web application is a surprisingly gnarly problem. You need to consider attacks like Server-side request forgery , where an attacker uses your server to proxy access to something they could not otherwise access, such as the AWS EC2 http://169.254.169.254/latest/meta-data/ endpoint. You need protection against maliciously large responses, or tarpit URLs that tie up your client by trickling back content at a deliberately slow speed. You need to watch out for DNS rebinding attacks , where you resolve DNS from an attacker's server which then switches the response to something malicious in between your initial check and your final response. I went looking for a Python library for this and found safehttpx , recently reworked on top of httpx2 by Gradio. Here's a research report where I had Codex + GPT-6.3 Astra evaluate the library for me. Tags: sandboxing , python , httpx
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Hackers Can Hijack Truckers’ Phone Calls to Help Steal Cargo Without Touching a Truck
  - Published: 2026-12-24T12:21:12+00:00
  - Link: https://gbhackers.com/truckers-phone-calls-hijacking/
  - Summary: An active campaign against European freight firms. It combines call-diverting Android spyware, a Windows loader, and a live phishing console, all running from one operator-controlled AWS server. The page credits the app to “Furet Company” and shows an inflated 4.8-star rating from 36K reviews. It resolved to 13.63.66[.]26 and served cargo-portal.apk under a TLS certificate […] The post Hackers Can Hijack Truckers’ Phone Calls to Help Steal Cargo Without Touching a Truck appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

### Cluster 80feae00ec — score 17

- Title: ServiceNow warns of AI Platform zero-day exploited in attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-23T09:34:17+00:00
- Link: https://www.bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- affected_industries: government
- cve_ids: CVE-2024-4879, CVE-2024-5178, CVE-2024-5217, CVE-2026-138442, CVE-2026-6875
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_industries: government
- cve_ids: CVE-2026-138442, CVE-2024-4879, CVE-2024-5178, CVE-2024-5217, CVE-2026-6875
- urgency_signals: actively_exploited, zero_day, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
ServiceNow warned customers to patch a critical-severity zero-day vulnerability in its AI Platform that threat actors have been exploiting in the wild. [...]
```

#### Full body

```
ServiceNow warns of AI Platform zero-day exploited in attacks By Sergiu Gatlan December 23, 2026 04:34 AM 0 ServiceNow warned customers to patch a critical-severity zero-day vulnerability in its AI Platform that threat actors have been exploiting in the wild. Formerly known as the Now Platform, ServiceNow's AI Platform is an enterprise-grade Platform-as-a-Service (PaaS) that embeds generative and agentic AI into core enterprise workflows and powers more than 100,000 enterprise AI apps at 85% of Fortune 500 companies. ServiceNow patched a sandbox escape flaw tracked as CVE-2026-138442 that could allow unauthenticated attackers to bypass script sandbox restrictions and execute arbitrary code on unpatched instances. In a security advisory published last week, the company also warned that attackers exploited the vulnerability before patching and urged self-hosted customers to patch their systems as soon as possible. "ServiceNow deployed an update to hosted instances, and provided the update to our partners and self-hosted customers. ServiceNow detected limited exploitation of this vulnerability prior to remediation, and customers identified as affected were notified directly," it said . "We recommend customers promptly apply appropriate updates or upgrade to a patched release if they have not already done so." The US Cybersecurity and Infrastructure Security Agency (CISA) also added CVE-2026-138442 to its catalog of actively exploited vulnerabilities on Tuesday and ordered federal agencies to secure their systems by Friday. CISA also asked private-sector network defenders to prioritize patching CVE-2026-138442 to protect their organizations' networks from ongoing attacks. "These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise," the cybersecurity agency warned. "While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities." This is the latest in a string of ServiceNow security flaws that have been abused in attacks in recent years. For instance, two years ago, threat actors breached private firms and government agencies worldwide by chaining three ServiceNow flaws (CVE-2024-4879, CVE-2024-5178, and CVE-2024-5217) using publicly available exploits in data theft attacks. More recently, in July, attackers exploited another critical vulnerability (CVE-2026-6875), a pre-auth sandbox escape in the ServiceNow AI Platform, to gain remote code execution on vulnerable appliances. 3,000 AI builds later, ask us anything On December 15th, join Eoin Hinchy, our co-founder and CEO; Martin Moroney, our Head of AI Transformation; and Christina Troy, our Sr. Manager, IT for an open conversation about what worked, what didn't, and what we learned along the way. Bring your questions and get candid insights! Register and ask your question Related Articles: PaperCut NG, MF servers targeted in AI-assisted zero-day attacks InfraTrust warns of exploited network device flaws, AI-powered attacks New Barracuda ESG vulnerability exploited in zero-day attacks F5 warns of BIG-IP APM, AI security zero-days exploited in attacks Cisco warns of new Secure Email Gateway zero-day exploited in attacks
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: ServiceNow warns of AI Platform zero-day exploited in attacks
  - Published: 2026-12-23T09:34:17+00:00
  - Link: https://www.bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks/
  - Summary: ServiceNow warned customers to patch a critical-severity zero-day vulnerability in its AI Platform that threat actors have been exploiting in the wild. [...]

### Cluster 9b9e225f01 — score 16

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

### Cluster 9925bbbce7 — score 16

- Title: CVE-2026-111497 Portfolio Status: Impact of Brotli Vulnerability (CVE-2026-111497) on Palo Alto Networks Products (Severity: CRITICAL)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-23T00:00:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-111497
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: CVE-2026-111497, Palo Alto Networks

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_products: Fortinet, Palo Alto Networks
- cve_ids: CVE-2026-109618, CVE-2026-109619, CVE-2026-111497
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: ddos
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-111497
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-111497 CVE-2026-111497 Portfolio Status: Impact of Brotli Vulnerability (CVE-2026-111497) on Palo Alto Networks Products Urgency MODERATE 0 4 7 9 10 Severity 9.2 · CRITICAL Exploit Maturity N/A Response Effort MODERATE Recovery USER Value Density DIFFUSE Attack Vector NETWORK Attack Complexity LOW Attack Requirements PRESENT Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required NONE Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-10-26 Updated 2026-12-23 Discovered externally Description Palo Alto Networks is aware of the vulnerability in Brotli: CVE-2026-111497. A buffer overflow vulnerability in the Brotli decoder (c/dec/decode.c) in Google Brotli versions 1.0.3 through 1.2.0 on all platforms allows a remote unauthenticated attacker to corrupt adjacent decoder state memory, disclose sensitive memory contents, cause a denial of service, or potentially execute arbitrary code using a crafted Brotli-compressed stream. Users need to update any Brotli libraries or binaries between 1.0.3 through 1.2.0 to the latest available version: 1.0.10 or 1.1.1 or 1.2.1. Brotli is commonly used by many HTTP-based applications including Node.js. If a Palo Alto Networks product or cloud service is not explicitly listed in the sections below, our review indicates that the product is not affected by this vulnerability. Product Status Versions Affected Unaffected PAN-OS 12.2 < 12.2.4-h1 >= 12.2.4-h1 PAN-OS 12.1 < 12.1.4-h13 < 12.1.7-h11 < 12.1.10-h3 >= 12.1.4-h13 >= 12.1.7-h11 >= 12.1.10-h3 PAN-OS 11.2 < 11.2.4-h23 < 11.2.7-h23 < 11.2.10-h17 < 11.2.13-h4 < 11.2.16-h1 >= 11.2.4-h23 >= 11.2.7-h23 >= 11.2.10-h17 >= 11.2.13-h4 >= 11.2.16-h1 PAN-OS 11.1 None All PAN-OS 10.2 None All Prisma Cloud - Application Security Transporter Client < 0.2.9 >= 0.2.9 *Brotli encoding is disabled by default in PAN-OS 11.2.4 and later, and is unsupported in PAN-OS 11.2.3 and earlier. Cloud & SaaS Products (No Action Required) For the SaaS products listed below, Palo Alto Networks is directly managing the backend rollout of Brotli fixes. No customer action is necessary . Additional cloud products will be added to this list as evaluations and remediations are completed. Remediated: ADEM Cloud Identity Engine (CIE) Cortex XCor Hub Idira - Identity Idira - IGA Idira - Session Monitoring and Recording Idira - SIA Database Idira - Secure AI Agents IoT Security Prisma AIRS Gateway Prisma Cloud Prisma SaaS Certificate Manager, SaaS Next Generation Trust Security Strata Cloud Manager (SCM) Required Configuration for Exposure PAN-OS This issue is applicable to PAN-OS software on PA-Series and VM-Series firewalls that have inspection of Brotli compressed traffic and TLS/SSL decryption enabled on the dataplane. There is no impact on the Management interface (web or API) of the PAN-OS devices. Brotli inspection is not supported for PAN-OS versions before 11.2.4. To check if you have this configuration is enabled follow below steps: On the CLI (PAN-OS 11.2.4 or higher) : Log in to the firewall command-line interface . Run the command show system setting brotli . Check the output. The firewall is only exposed if the output displays Enabled: yes (or if show system setting brotli-encoding returns Enabled: Yes ). On the Web Interface (PAN-OS 12.1.2 and later): Navigate to Device > Setup > Content-ID . Locate the Content-ID Settings pane. Check if the Allow Brotli Encoding option is checked. Other Products No special configuration is required to be affected by this issue. Severity: CRITICAL, Suggested Urgency: MODERATE Vendor CRITICAL - CVSS-BT: 9.2 / CVSS-B: 9.2 ( CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/AU:N/R:U/V:D/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-787 Out-of-bo
```

#### Corroborating sources (3)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-111497 Portfolio Status: Impact of Brotli Vulnerability (CVE-2026-111497) on Palo Alto Networks Products (Severity: CRITICAL)
  - Published: 2026-12-23T00:00:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-111497
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: InfraTrust warns of exploited network device flaws, AI-powered attacks
  - Published: 2026-12-23T15:00:10+00:00
  - Link: https://www.bleepingcomputer.com/news/security/infratrust-warns-of-exploited-network-device-flaws-ai-powered-attacks/
  - Summary: Eclypsium's December InfraTrust report warns of attacks targeting network appliances from Fortinet, F5, Cisco, and Palo Alto Networks, as threat actors increasingly use AI agents to exploit vulnerabilities. [...]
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
- affected_products: Anthropic/Claude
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
- **WIRED - Security** (cyber_news_breach_reporting)
  - Title: There’s Good News and Bad News in Anthropic’s New Open-Source Patch Report
  - Published: 2026-12-22T18:00:43+00:00
  - Link: https://www.wired.com/story/theres-good-news-and-bad-news-in-anthropics-new-open-source-patch-report/
  - Summary: Anthropic’s Claude is getting better at writing decent patches for software vulnerabilities, not just finding bugs. But the latest numbers show defenders are still overwhelmed by flaws.
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Anthropic Says Its OSS Scanner Helped Fix More Than 21,000 Vulnerabilities
  - Published: 2026-12-23T21:37:58+00:00
  - Link: https://securityaffairs.com/206287/ai/anthropic-says-its-oss-scanner-helped-fix-more-than-21000-vulnerabilities.html
  - Summary: Anthropic says its AI scanner helped open-source maintainers fix 21,337 vulnerabilities in two months, while human review remains essential. Anthropic says maintainers patched 21,337 vulnerabilities its OSS Scanner reported in about two months. The company launched the free, opt-in tool in October to find flaws in open-source projects and suggest fixes. The scanner exists because […]

### Cluster 1c24e87cf1 — score 14

- Title: Vulnerabilities in DRIMO CMS software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-23T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-123821/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-123821, CVE-2026-123823

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-123821, CVE-2026-123822, CVE-2026-123823, CVE-2026-133931, CVE-2026-133933, CVE-2026-137790, CVE-2026-144751, CVE-2026-151211, CVE-2026-151215
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-123821, CVE-2026-123823, CVE-2026-123822
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 3 vulnerabilities (from CVE-2026-123821 to CVE-2026-123823) found in DRIMO CMS software.
```

#### Full body

```
Vulnerabilities in DRIMO CMS software 23 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-123821 Publication date 23 December 2026 Vendor DRIMO Product DRIMO CMS Vulnerable versions 2.0 Vulnerability type (CWE) Hidden Functionality ( CWE-912 ) Report source Report to CERT Polska CVE ID CVE-2026-123822 Publication date 23 December 2026 Vendor DRIMO Product DRIMO CMS Vulnerable versions 2.0 Vulnerability type (CWE) Generation of error message containing sensitive information ( CWE-209 ) Report source Report to CERT Polska CVE ID CVE-2026-123823 Publication date 23 December 2026 Vendor DRIMO Product DRIMO CMS Vulnerable versions 2.0 Vulnerability type (CWE) Unrestricted upload of file with dangerous type ( CWE-434 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in DRIMO CMS software and participated in coordination of their disclosure. The vulnerability CVE-2026-123821 : DRIMO CMS provides an alternative method of gaining access to the system. The functionality is executed every time a login attempt fails. It takes the form of a hard-coded login and password that always grant access to the system. A remote unauthenticated attacker who obtains or guesses these credentials can log in, take full control of the system and access all data stored on it. The vulnerability CVE-2026-123822 : DRIMO CMS is vulnerable to SQL injection in the admin panel endpoint. Due to lack of proper input neutralization, the application returns detailed information when it encounters an SQL error. An unauthenticated remote attacker can abuse this mechanism to perform error-based SQL injection by deliberately crafting erroneous SQL queries so that the server returns the desired information in the error message (e.g., the database server version). The vulnerability CVE-2026-123823 : DRIMO CMS allows unrestricted upload of PHP files through the photo upload feature in the page-content administration section. An attacker with administrator privileges can upload a malicious .php file. Requesting the uploaded file's address from the server executes it. This lets the attacker run arbitrary commands with the privileges of the DRIMO CMS process. Product is in End Of Life phase and will not receive any updates. Credits We thank Jacek Cytera for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in DRIMO CMS software
  - Published: 2026-12-23T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-123821/
  - Summary: CERT Polska has received a report about 3 vulnerabilities (from CVE-2026-123821 to CVE-2026-123823) found in DRIMO CMS software.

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

### Cluster b6f136e6a0 — score 14

- Title: Vulnerabilities in qcadoo MES software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-21T12:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-141174/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-141174, CVE-2026-141179, CVE-2026-148632

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-141174, CVE-2026-141175, CVE-2026-141176, CVE-2026-141179, CVE-2026-148632
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- cve_ids: CVE-2026-141174, CVE-2026-141179, CVE-2026-148632, CVE-2026-141175, CVE-2026-141176
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 7 vulnerabilities (from CVE-2026-141174 to CVE-2026-141179 and CVE-2026-148632) found in qcadoo MES software.
```

#### Full body

```
Vulnerabilities in qcadoo MES software 21 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-141174 Publication date 21 December 2026 Vendor Qcadoo Product qcadoo MES Vulnerable versions All before 3.2.3 Vulnerability type (CWE) Improper neutralization of special elements used in an SQL command ('SQL injection') ( CWE-89 ) Report source Report to CERT Polska CVE ID CVE-2026-141175 Publication date 21 December 2026 Vendor Qcadoo Product qcadoo MES Vulnerable versions All before 3.2.3 Vulnerability type (CWE) Missing Authorization ( CWE-862 ) Report source Report to CERT Polska CVE ID CVE-2026-141176 Publication date 21 December 2026 Vendor Qcadoo Product qcadoo MES Vulnerable versions All before 3.2.3 Vulnerability type (CWE) Improper neutralization of special elements used in an SQL command ('SQL injection') ( CWE-89 ) Report source Report to CERT Polska CVE ID CVE-2026-141177 Publication date 21 December 2026 Vendor Qcadoo Product qcadoo MES Vulnerable versions All before 3.2.3 Vulnerability type (CWE) Missing Authorization ( CWE-862 ) Report source Report to CERT Polska CVE ID CVE-2026-141178 Publication date 21 December 2026 Vendor Qcadoo Product qcadoo MES Vulnerable versions All before 3.2.3 Vulnerability type (CWE) Missing Authorization ( CWE-862 ) Report source Report to CERT Polska CVE ID CVE-2026-141179 Publication date 21 December 2026 Vendor Qcadoo Product qcadoo MES Vulnerable versions All before 3.2.3 Vulnerability type (CWE) Improper neutralization of input during web page generation ('cross-site scripting') ( CWE-79 ) Report source Report to CERT Polska CVE ID CVE-2026-148632 Publication date 21 December 2026 Vendor Qcadoo Product qcadoo MES Vulnerable versions All before 3.2.3 Vulnerability type (CWE) Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') ( CWE-22 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in qcadoo MES software and participated in coordination of their disclosure. The vulnerability CVE-2026-141174 : qcadoo MES is vulnerable to SQL Injection via the sidx parameter in the documentPositions endpoint. The sidx value from the HTTP request is placed into an SQL query without validation. An authenticated attacker with any account, including one without warehouse-related roles, can inject SQL and read arbitrary data from the PostgreSQL database, including password hashes, order, recipe and inventory data. Injected SQL can also delay responses, causing denial of service. The vulnerability CVE-2026-141175 : qcadoo MES does not enforce authorization on the documentPositions REST endpoints. An authenticated attacker with any account, including one without warehouse permissions, can read, create, modify and delete positions of warehouse documents. The vulnerability CVE-2026-141176 : qcadoo MES is vulnerable to SQL injection through the names of attribute filter parameters ( attrs.* ) of the documentPositions endpoint. A crafted parameter name is placed into an SQL query without proper sanitization. An authenticated attacker with any account, including one without warehouse permissions, can perform blind SQL injection and read arbitrary data from the PostgreSQL database. The vulnerability CVE-2026-141177 : qcadoo MES does not enforce authorization when downloading attachments. The getAttachment methods load the attachment entity by its identifier and return the file content without any role check. An authenticated attacker with any account, including one without product or technology permissions, can download attachments uploaded by other users to products and technologies by enumerating sequential identifiers. The vulnerability CVE-2026-141178 : qcadoo MES does not enforce authorization when uploading attachments. The multiUploadFiles endpoints accept a file together with a record identifier and store it without any role check. An authenticated attacker with any account, including one without
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in qcadoo MES software
  - Published: 2026-12-21T12:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-141174/
  - Summary: CERT Polska has received a report about 7 vulnerabilities (from CVE-2026-141174 to CVE-2026-141179 and CVE-2026-148632) found in qcadoo MES software.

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

### Cluster 1ec39c0e3f — score 14

- Title: CVE-2026-96321 Remote Desktop Display Driver Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-96321
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-96321

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-96321
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-96321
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
  - Title: CVE-2026-96321 Remote Desktop Display Driver Information Disclosure Vulnerability
  - Published: 2026-12-22T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-96321
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster f8548cbdd6 — score 14

- Title: CVE-2026-105537 Mailslot File System Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105537
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-105537

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-105537
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-105537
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
  - Title: CVE-2026-105537 Mailslot File System Information Disclosure Vulnerability
  - Published: 2026-12-22T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105537
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 0159692207 — score 14

- Title: Chromium CVE-2026-141687: Use after free in SVG in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T08:28:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141687
- Fetch status: ok
- Member count: 16
- Corroborating source count: 1
- Strong signals: CVE-2026-141687

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141687, CVE-2026-141701, CVE-2026-141714, CVE-2026-141751, CVE-2026-141766, CVE-2026-141774, CVE-2026-141782, CVE-2026-141823, CVE-2026-141843, CVE-2026-141858, CVE-2026-141859, CVE-2026-141879, CVE-2026-141881, CVE-2026-141882, CVE-2026-141884, CVE-2026-141889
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
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-141891

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134401, CVE-2026-141891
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

### Cluster f08ad0e83c — score 14

- Title: Chromium CVE-2026-141800: Incorrect authorization in FileSystem in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141800
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-141800

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141762, CVE-2026-141800, CVE-2026-141842
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141800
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
  - Title: Chromium CVE-2026-141800: Incorrect authorization in FileSystem in Google Chrome
  - Published: 2026-12-22T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141800
  - Summary: Information published.

### Cluster ee11231d13 — score 14

- Title: Chromium CVE-2026-141908: Use after free in FedCM in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141908
- Fetch status: ok
- Member count: 14
- Corroborating source count: 1
- Strong signals: CVE-2026-141908

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141702, CVE-2026-141908, CVE-2026-153237, CVE-2026-153241, CVE-2026-155242, CVE-2026-155244, CVE-2026-155247, CVE-2026-155248, CVE-2026-155250, CVE-2026-155251, CVE-2026-155252, CVE-2026-155255, CVE-2026-155256, CVE-2026-155257
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-141908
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
  - Title: Chromium CVE-2026-141908: Use after free in FedCM in Google Chrome
  - Published: 2026-12-22T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141908
  - Summary: This CVE was assigned by Chrome. Microsoft Edge (Chromium-based) ingests Chromium, which addresses this vulnerability. Please see [Google Chrome Releases](https://chromereleases.googleblog.com/2026) for more information.

### Cluster 25f6cbe200 — score 14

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

### Cluster 2734f5ff9b — score 13

- Title: ConnectWise security advisory (AV26-1292)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-21T16:07:23+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/connectwise-security-advisory-av26-1292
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
ConnectWise security advisory (AV26-1292) Serial Number: AV26-1292 Date: December 21, 2026 As of December 19, 2026, ConnectWise is affected by a vulnerability in the following products: R1Soft Server Backup Manager Prior to 6.18.8.275 R1Soft Linux Server Backup Agent Prior to 6.18.8.275 R1Soft Windows Server Backup Agent Prior to 6.18.8.274 Continuity Backup Linux Server Backup Agent Prior to 6.18.8.275 Continuity Backup Windows Server Backup Agent Prior to 6.18.8.274 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. ConnectWise R1Soft and Continuity Backup 6.18.8 Security fix ConnectWise - Security Bulletins Date modified: 2026-12-21
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: ConnectWise security advisory (AV26-1292)
  - Published: 2026-12-21T16:07:23+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/connectwise-security-advisory-av26-1292

### Cluster c348400915 — score 13

- Title: Red Hat security advisory (AV26-1291)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-21T14:37:35+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1291
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: AWS
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: AWS
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Red Hat security advisory (AV26-1291) Serial Number: AV26-1291 Date: December 21, 2026 As of December 18, 2026, Red Hat is affected by vulnerabilities in the following products: AWS Load Balancer Operator All versions Migration Toolkit for Virtualization 2.12 Version 1797503523 Migration Toolkit for Virtualization 5.0 Version 1797360215 Red Hat Certificate System 10 / 11 / 9 / 10 / 6 / 7 / 8 All versions bpfman Operator All versions The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Red Hat Security Advisories Date modified: 2026-12-21
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Red Hat security advisory (AV26-1291)
  - Published: 2026-12-21T14:37:35+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1291

### Cluster 3118cfe958 — score 13

- Title: IBM security advisory (AV26-1290)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-21T14:13:25+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/ibm-security-advisory-av26-1290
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
IBM security advisory (AV26-1290) Serial Number: AV26-1290 Date: December 21, 2026 As of December 17, 2026, IBM is affected by vulnerabilities in the following products: SDK, Java Technology Edition Prior to or equal to 7.1.5.33 Prior to or equal to 8.0.8.75 WebSphere Extreme Scale Prior to or equal to 8.6.2.2 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security Bulletin: Multiple vulnerabilities affect IBM SDK, Java Technology Edition Security Bulletin: IBM WebSphere eXtremes Scale Liberty deployment is affected by multiple CVEs IBM Product Security Incident Response Date modified: 2026-12-21
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: IBM security advisory (AV26-1290)
  - Published: 2026-12-21T14:13:25+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/ibm-security-advisory-av26-1290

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

### Cluster 05dc0d9a60 — score 13

- Title: In Other News: RSA Quantum Research, Polish Energy Firms Hacked, Unpatched Windows SMB Flaw
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-25T12:33:46+00:00
- Link: https://www.securityweek.com/in-other-news-rsa-quantum-research-polish-energy-firms-hacked-unpatched-windows-smb-flaw/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: Android

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, data_breach, ddos, phishing_social_eng, ransomware_extortion, web_shell_backdoor
- affected_industries: critical_infrastructure, government
- affected_products: Android
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, data_breach, apt_espionage, web_shell_backdoor
- affected_industries: government, critical_infrastructure
- affected_products: Android
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Other noteworthy stories that might have slipped under the radar: USPS cyber incident, Chinese espionage targets The Intercept, MOTT.ADB botnet targets Android devices. The post In Other News: RSA Quantum Research, Polish Energy Firms Hacked, Unpatched Windows SMB Flaw appeared first on SecurityWeek .
```

#### Full body

```
Not every important security story gets its own article. SecurityWeek’s weekly cybersecurity news roundup fills that gap with brief summaries of developments that are still relevant to defenders. This week’s edition covers encryption research, data breaches, new malware, espionage, energy sector attacks, and other notable events, helping readers keep track of a fast-moving cybersecurity landscape. Here are this week’s highlights: Research reduces quantum resources needed to break RSA-2048 Quantum computing firm Alice & Bob has published research that trims the theoretical resources needed to break RSA-2048 encryption using Shor’s algorithm. Its main design requires 1,388 logical (error-corrected) qubits, down from 1,432 in a leading 2025 design, and roughly 16% fewer key quantum operations. A more compact version uses 1,200 qubits but requires far more computation. The work poses no immediate threat to RSA, as no existing quantum computer comes close to being able to run such an attack. Advertisement. Scroll to continue reading. Possible breach prompts State Department system shutdowns The US State Department has taken some systems offline while investigating a possible cybersecurity incident, Reuters reports . The department acknowledged taking protective measures in response to the disclosure of the critical NemesIIS vulnerability, but has not confirmed a connection to the incident. An official told ABC News that there had been no major operational disruptions and that data did not appear to have been compromised. Phishing campaign targets LastPass master passwords LastPass has detailed a phishing campaign named LimoLane in which fraudulent account security alerts direct users to a counterfeit login page designed to intercept master passwords and MFA codes in real time. The attackers use anti-bot mechanisms to hinder detection, and LastPass suspects they are using an evolved version of the phishing kit associated with the DontCallMeBaby campaign observed earlier this year. USPS contains cyber incident amid data theft claims The US Postal Service (USPS) says it has contained a cybersecurity incident following claims of data theft by an extortion group named The Cabal. The hackers allegedly obtained customer and employee information, transaction records, and user credentials, including thousands of plaintext passwords. USPS has not confirmed the data theft and says its systems remain operational. Polish energy giants hit by cyberattacks Polish energy companies Orlen and Tauron disclosed cyberattacks on December 17. Ransomware disrupted Orlen’s gas trading and petrol station operations in Poland, Lithuania and the Czech Republic, but its refineries and energy plants continued operating. Tauron reported a potential customer data breach. Orlen suspects Russian involvement in its attack, and the Polish government has since instructed state-controlled companies to increase cybersecurity spending. Chinese espionage suspected in Signal tip line hijacking An investigation by the Hewa Network points to suspected Chinese state-affiliated hackers in the hijacking of the Signal username used by US news outlet The Intercept for confidential tips. Investigators traced the operation to infrastructure connected to China and individuals in London, after posing as a source offering US intelligence documents. The Intercept says it replaced its tip line in June and has not independently verified Hewa’s findings. New SUOMIRAT backdoor packs worm module Elastic Security Labs has analyzed SUOMIRAT , a Rust-based backdoor delivered through ClickFix attacks involving the KongTuke traffic distribution system. The malware supports remote command execution and operator-initiated propagation across networks. Elastic believes the backdoor could be useful to initial access brokers and has identified functionality apparently intended to monitor implants linked to Interlock ransomware. Yodeck cloud abused for malware distribution Hackers breached the cloud sy
```

#### Corroborating sources (4)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: In Other News: RSA Quantum Research, Polish Energy Firms Hacked, Unpatched Windows SMB Flaw
  - Published: 2026-12-25T12:33:46+00:00
  - Link: https://www.securityweek.com/in-other-news-rsa-quantum-research-polish-energy-firms-hacked-unpatched-windows-smb-flaw/
  - Summary: Other noteworthy stories that might have slipped under the radar: USPS cyber incident, Chinese espionage targets The Intercept, MOTT.ADB botnet targets Android devices. The post In Other News: RSA Quantum Research, Polish Energy Firms Hacked, Unpatched Windows SMB Flaw appeared first on SecurityWeek .
- **CloudSEK** (vendor_research_secondary)
  - Title: MOTT.ADB Botnet: Inside a Multi-Architecture Android Botnet Leveraging Exposed ADB Services for Mass Device Compromise and DDoS Operations
  - Published: 2026-12-22T00:00:00+00:00
  - Link: https://www.cloudsek.com/blog/mott-adb-botnet-android-devices-ddos-attacks
  - Summary: How are exposed Android devices and TV boxes being weaponized for cyberattacks? CloudSEK’s investigation into the MOTT.ADB botnet uncovered 2,720 unique IP addresses across 83 countries and territories, revealing a sophisticated operation designed to compromise devices, deploy DDoS-capable malware and eliminate competing botnets. Authors : Lakshya Dubey
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Cybercriminals find new ways to weaponize AI in Android malware
  - Published: 2026-12-24T06:00:09+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/24/zscaler-ai-powered-android-malware-report/
  - Summary: Cybercriminals are integrating AI into Android malware, extending its use beyond code generation to malware distribution and control of infected devices, according to Zscaler’s ThreatLabz 2026 Mobile Report. Nearly 22 million Android malware transactions were blocked through the company’s cloud infrastructure between September 2025 and August 2026. From fixed instructions to AI-driven actions PromptSpy, an Android malware family previously documented by ESET researchers, uses generative AI to determine how to interact with an infected device. … More → The post Cybercriminals find new ways to weaponize AI in Android malware appeared first on Help Net Security .
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: MOTT Botnet Targets Exposed Android Devices in 83 Countries
  - Published: 2026-12-23T15:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/mott-botnet-android-phones-tv-boxes/
  - Summary: An open attacker server revealed a botnet targeting Android phones and TV boxes left exposed

### Cluster ae6142e0e9 — score 12

- Title: Vulnerabilities in nginx Affecting Cisco Products: November 2026
- Source: Cisco PSIRT (vendor_security_advisories)
- Published: 2026-12-21T21:31:42+00:00
- Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20nginx%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Summary

```
On November 18, 2026, nginx announced the availability of a fix for multiple critical vulnerabilities in nginx that could lead to remote code execution. These vulnerabilities affect nginx releases 1.9.5 through 1.31.8 and is fixed in releases 1.31.9 (mainline) and 1.30.7 (stable). These vulnerabilities were identified by the following CVEs: CVE-2026-113425: NGINX ngx_mail_proxy_module vulnerability CVE-2026-121810: NGINX ngx_http_v3_module vulnerability CVE-2026-123007: NGINX ngx_http_v2_module vulnerability CVE-2026-123633: NGINX ngx_http_v2_module vulnerability CVE-2026-123634: NGINX resolver vulnerability For more information, see the nginx Security Advisories . This advisory will be updated as additional information becomes available. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s <br/>Security Impact Rating: High <br/>CVE: CVE-2026-113425,CVE-2026-121810,CVE-2026-12300
```

#### Full body

```
Home / Cisco Security / Security Advisories Cisco Security Advisory Vulnerabilities in nginx Affecting Cisco Products: November 2026 High Advisory ID: cisco-sa-nginx-nov-2026-e8jska2s First Published: 2026 November 20 16:00 GMT Last Updated: 2026 December 21 21:31 GMT Version 1.13: Interim Workarounds: No workarounds available Cisco Bug IDs: CSCwx92292 CSCwx92297 CSCwx92298 More... , CSCwx92292 , CSCwx92297 , CSCwx92298 , CSCwx92300 , CSCwx92322 , CSCwx92349 , CSCwx93240 , CSCwx93241 , CSCwx98291 , CSCwx99620 CVE-2026-113425 CVE-2026-121810 CVE-2026-123007 More... CVE-2026-113425,CVE-2026-121810,CVE-2026-123007,CVE-2026-123633,CVE-2026-123634 CWE-191 CWE-416 CVSS Score: Base 8.1 Click Icon to Copy Verbose Score CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H/E:X/RL:X/RC:X CVE-2026-113425 CVE-2026-121810 CVE-2026-123007 More... CVE-2026-113425,CVE-2026-121810,CVE-2026-123007,CVE-2026-123633,CVE-2026-123634 CWE-191 CWE-416 Download CSAF Email Summary On November 18, 2026, nginx announced the availability of a fix for multiple critical vulnerabilities in nginx that could lead to remote code execution. These vulnerabilities affect nginx releases 1.9.5 through 1.31.8 and is fixed in releases 1.31.9 (mainline) and 1.30.7 (stable). These vulnerabilities were identified by the following CVEs: CVE-2026-113425: NGINX ngx_mail_proxy_module vulnerability CVE-2026-121810: NGINX ngx_http_v3_module vulnerability CVE-2026-123007: NGINX ngx_http_v2_module vulnerability CVE-2026-123633: NGINX ngx_http_v2_module vulnerability CVE-2026-123634: NGINX resolver vulnerability For more information, see the nginx Security Advisories . This advisory will be updated as additional information becomes available. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s Affected Products Cisco is investigating its product line to determine which products may be affected by these vulnerabilities. As the investigation progresses, Cisco will update this advisory with information about affected products. If Cisco determines that a product is affected by these vulnerabilities, the first fixed releases will be listed in the following table. If a future release date is indicated, the date provided represents an estimate based on all information known to Cisco as of the Last Updated date at the top of the advisory. Availability dates are subject to change based on a number of factors, including satisfactory testing results and delivery of other priority features and fixes. For more information, see the associated Cisco bug ID(s). Status of Cisco Priority Products The following table lists Cisco priority products and the status of the investigation into the impact of the vulnerabilities that are described in this advisory. This table will be updated as additional information becomes available. Cisco Product Status or Bug ID Fixed Release Information Catalyst Center CSCwx92298 CSCwx92322 3.2.4 (TBD) 3.3.3 (TBD) 3.4.1 (TBD) Catalyst SD-WAN Controller Not affected - Catalyst SD-WAN Manager Not affected - Catalyst SD-WAN Validator Not affected - Identity Services Engine (ISE) Only Release 3.5 is affected CSCwx92289 3.5 Patch 5 (Dec 2026) IOS Software Not affected - IOS XE Software Not affected - IOS XR Software Not affected - MDS 9000 Series Multilayer Switches Not affected - Nexus Dashboard Not affected - Nexus 3000/9000 Series Switches in standalone NX-OS mode CSCwx92292 10.3.11 (Dec 2026) 10.4.9 (Jan 2027) 10.5.7 (Dec 2026) 10.6.5 (Feb 2027) 10.7.1 (Dec 2026) Shield available Nexus 7000 Series Switches Not affected - Nexus 9000 Series Fabric Switches in ACI mode Not affected - Secure Firewall Adaptive Security Appliance (ASA) Software Not affected - Secure Firewall Management Center (FMC) Software Not affected - Secure Firewall Threat Defense (FTD) Software Not affected - UCS Central Software Not affected - UCS Director Not affected - Status of Affected Cisco Products
```

#### Corroborating sources (1)

- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Vulnerabilities in nginx Affecting Cisco Products: November 2026
  - Published: 2026-12-21T21:31:42+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20nginx%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
  - Summary: On November 18, 2026, nginx announced the availability of a fix for multiple critical vulnerabilities in nginx that could lead to remote code execution. These vulnerabilities affect nginx releases 1.9.5 through 1.31.8 and is fixed in releases 1.31.9 (mainline) and 1.30.7 (stable). These vulnerabilities were identified by the following CVEs: CVE-2026-113425: NGINX ngx_mail_proxy_module vulnerability CVE-2026-121810: NGINX ngx_http_v3_module vulnerability CVE-2026-123007: NGINX ngx_http_v2_module vulnerability CVE-2026-123633: NGINX ngx_http_v2_module vulnerability CVE-2026-123634: NGINX resolver vulnerability For more information, see the nginx Security Advisories . This advisory will be updated as additional information becomes available. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s <br/>Security Impact Rating: High <br/>CVE: CVE-2026-113425,CVE-2026-121810,CVE-2026-12300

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

### Cluster 33f94d24f3 — score 12

- Title: Threat Intelligence vs Vulnerability Management: Which Team Makes the Next Decision?
- Source: Brandefense (vendor_research_secondary)
- Published: 2026-12-26T05:34:30+00:00
- Link: https://brandefense.io/blog/threat-intelligence-vs-vulnerability-management/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
A practical CTI and vulnerability management handoff for a hypothetical affected asset.
```

#### Full body

```
Threat Intelligence Researches Threat Research Threat Intelligence vs Vulnerability Management: Which Team Makes the Next Decision? Threat intelligence vs vulnerability management: see who verifies threat evidence, local exposure, treatment, and the next decision in a shared handoff. By Brandefense Research Team Reviewed by Brandefense Analyst Team Published 26 December 2026 Reading time 7 min read Threat intelligence vs vulnerability management is a question of who can make the next sound decision. CTI tests what a threat signal means beyond the organization, while vulnerability management checks the affected technology and its owner inside the organization. The two teams must join their evidence before a patch date, exception, or incident response is justified. Consider a hypothetical internet-facing application server with a newly reported software flaw. A report of exploitation elsewhere raises urgency, but it does not show that this server is vulnerable or compromised. The table separates each team’s decision before the evidence crosses the handoff. Decision point CTI owner Vulnerability management owner Question Is the threat credible and relevant? Is the asset affected and who can fix it? Core evidence Source, date, exploitation claim, confidence. Inventory, version, configuration, exposure, owner. Output Threat assessment with limits. Priority, treatment path, due date, verification. Escalation Refer possible local activity to incident response. Ask service owner to mitigate and verify. This split is a working model for a joint security process. NIST defines cyber threat information broadly, including actor methods, indicators, suggested defensive actions, and incident findings. NIST describes patch management as identifying, prioritizing, acquiring, installing, and verifying updates. Neither publication says one team alone can establish every fact in the table. Threat Intelligence vs Vulnerability Management: What Does CTI Answer? CTI asks what has happened or may happen in the wider threat environment. A useful assessment names the source, publication date, affected product, reported behavior, and confidence in the claim. It also says which facts remain unverified. A list of vulnerabilities without context cannot answer those questions. NIST SP 800-150 says threat information can help teams identify, assess, monitor, and respond to threats. It includes actor tactics, techniques, and procedures , plus suggested actions and incident analysis. CTI can therefore explain why a reported flaw deserves attention now. It cannot infer that an asset in your network runs the affected build. The threat intelligence guide explains the broader intelligence cycle. Here, the useful CTI output is narrower: a dated assessment that the vulnerability team can test against its own systems. For teams choosing a service, the cyber threat intelligence platform is the relevant product context. The decision still depends on verified evidence from both teams. Brandefense Blackhole recorded 1,220 dark-chat posts and 38 Tor posts tagged to threat intelligence from 27 September to 26 December 2026. It also recorded 17 dark-chat posts tagged to vulnerability intelligence in that period. These are counts of source posts, not unique incidents or verified exploits. The source sets can overlap, so they should never be added into one total. What Does the Vulnerability Team Verify Before It Assigns a Fix? The vulnerability team starts with a local asset, not a global alert. It confirms the service owner, product, installed version, relevant configuration, and whether the vulnerable component is reachable. If one fact is missing, the team records the gap and assigns someone to resolve it. A scanner finding is a lead to verify against the deployed system. This is where vulnerability intelligence meets an actual asset record. The term page explains information about a flaw; the local workflow tests whether that information applies. The vulnerability managem
```

#### Corroborating sources (1)

- **Brandefense** (vendor_research_secondary)
  - Title: Threat Intelligence vs Vulnerability Management: Which Team Makes the Next Decision?
  - Published: 2026-12-26T05:34:30+00:00
  - Link: https://brandefense.io/blog/threat-intelligence-vs-vulnerability-management/
  - Summary: A practical CTI and vulnerability management handoff for a hypothetical affected asset.

### Cluster 28f407dc04 — score 12

- Title: AdalFlow Compromised on PyPI: Versions 1.1.5 to 1.1.13 Ship a Credential Stealer That Runs on Import
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-25T00:26:55+00:00
- Link: https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: PyPI

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain, web_shell_backdoor
- affected_industries: financial_services
- affected_products: GitHub, Kubernetes, PyPI
- content_type: incident_report, news_report
- confidence_tier: tier_5_chatter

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

#### Corroborating sources (3)

- **StepSecurity** (software_supply_chain)
  - Title: AdalFlow Compromised on PyPI: Versions 1.1.5 to 1.1.13 Ship a Credential Stealer That Runs on Import
  - Published: 2026-12-25T00:26:55+00:00
  - Link: https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack
  - Summary: StepSecurity detected a malicious release of AdalFlow, a Python framework for building LLM applications, within minutes of publication. The attacker went on to publish nine backdoored versions, 1.1.5 to 1.1.13. Importing any of them downloads and runs a credential stealer that targets AI API keys, cloud credentials, SSH keys and other developer secrets. Version 1.1.4 is the last clean release.
- **Socket** (software_supply_chain)
  - Title: pyxcp Supply Chain Compromise Uncovers Widespread Malware Distribution Across GitHub
  - Published: 2026-12-23T21:14:55+00:00
  - Link: https://socket.dev/blog/pyxcp-compromise?utm_medium=feed
  - Summary: Compromised GitHub repositories were used to harvest CI/CD credentials, publish malicious PyPI packages, and distribute a custom Windows malware loader.
- **JFrog** (software_supply_chain)
  - Title: That's Awkward - Official Milvus SDK on PyPI Hijacked, delivers a Credential Stealer that doesn't actually work
  - Published: 2026-12-22T00:00:00+00:00
  - Link: https://research.jfrog.com/post/pymilvus-pypi-compromise/
  - Summary: The official Milvus Python SDK, pymilvus, was hijacked and version 3.0.6 was published to PyPI with an import-time credential stealer that targets cloud, Git, Kubernetes and AI coding tool secrets. A bug stops it before it sends anything.

### Cluster b4ca44875d — score 12

- Title: 2026 Vulnerability Landscape: More CVEs, Faster Exploits, and No Slowdown in Sight
- Source: Zscaler Blog (vendor_research_secondary)
- Published: 2026-12-21T21:23:03+00:00
- Link: https://www.zscaler.com/blogs/product-insights/2026-vulnerability-landscape-more-cves-faster-exploits-and-no-slowdown-sight
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure, zero_day
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- urgency_signals: zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: zero_day, vulnerability_disclosure
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- urgency_signals: zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
For years, patching guidance and vulnerability management best practices relied on the assumption that finding and weaponizing flaws required skill, time, and money, giving security teams sufficient buffer to close gaps during traditional patch windows. In 2026, frontier AI broke that assumption.Numerous statistics, trends, and anecdotes illustrate the dramatic shift in the vulnerability landscape. Some of the clearest examples include:Mandiant is tracking mean-time-to-exploit at -7 daysTwo security researchers used an AI system to generate working exploits in 10–15 minutes for $1 eachCrowdStrike reported a 42% increase in zero-day vulnerabilities exploited before public disclosure2026 now accounts for more than 25% of all CVEs ever published by the U.S. National Vulnerability Database (NVD)Unfortunately, 2026 is likely the tip of the iceberg of disruption to longstanding norms in vulnerability management. The good news is the challenges – and some of the solutions – should be clear as
```

#### Full body

```
Zscaler Blog Get the latest Zscaler blog updates in your inbox Subscribe Products & Solutions 2026 Vulnerability Landscape: More CVEs, Faster Exploits, and No Slowdown in Sight CHRIS MCMANUS - Senior Product Marketing Manager December 21, 2026 - 9 min read Home > Blogs > 2026 Vulnerability Landscape: More CVEs, Faster Exploits, and No Slowdown in Sight Exposure Management Contents Introduction Volume of CVE disclosures: The noise is overwhelming How much have vulnerability exploits increased in 2026? Speed of exploitation: attackers are often ahead of the patch Four ways to stay ahead in 2027 Prepare for similar vulnerability trends in 2027 More blogs Copy URL Copy URL For years, patching guidance and vulnerability management best practices relied on the assumption that finding and weaponizing flaws required skill, time, and money, giving security teams sufficient buffer to close gaps during traditional patch windows. In 2026, frontier AI broke that assumption. Numerous statistics, trends, and anecdotes illustrate the dramatic shift in the vulnerability landscape. Some of the clearest examples include: Mandiant is tracking mean-time-to-exploit at -7 days Two security researchers used an AI system to generate working exploits in 10–15 minutes for $1 each CrowdStrike reported a 42% increase in zero-day vulnerabilities exploited before public disclosure 2026 now accounts for more than 25% of all CVEs ever published by the U.S. National Vulnerability Database (NVD) Unfortunately, 2026 is likely the tip of the iceberg of disruption to longstanding norms in vulnerability management. The good news is the challenges – and some of the solutions – should be clear as teams set their priorities for 2027. Let’s dive into the key learnings from the past year. Volume of CVE disclosures: The noise is overwhelming The most impactful day-to-day challenge for vulnerability management teams is the sheer volume of findings flooding their queues. After a record-setting 2025 saw nearly 50,000 CVEs published to the NVD, 2026 left the record in the dust with over 115,000 new CVEs (and the year isn’t over). Among the many staggering statistics on vulnerability disclosures in 2026: CVE disclosures increased 470% year over year in November Microsoft’s October 2026 Patch Tuesday released fixes for 1,411 CVEs (more than all fixes shipped in 2025) Disclosure rate in 2026 multiplied by 2.48x from May forward (after Anthropic and OpenAI launched early access programs for frontier models) The following chart shows the surge in CVE disclosures from 2025 to 2026, with noticeable separation occurring as frontier AI scanning models began to gain traction. Models like Claude Mythos are certainly contributing to the surge in disclosures, but it’s worth noting that many frontier models were available only to select partners and technology vendors. In other words, security teams should expect more noise, busier queues, and an avalanche of new disclosures as more technology providers use frontier models to identify code flaws for public disclosure and patch releases. It’s clear that CVE disclosures and patches are increasing, but what about exploits? How much have vulnerability exploits increased in 2026? The short answer is that known exploits are increasing but not at the same rate as CVE disclosures. To date, CISA has added 366 vulnerabilities to the KEV catalog in 2026. The KEV catalog is not breaking records, but the trend line points up. AI models are enhancing both speed and creativity in producing exploits. The increasing availability of Agentic Offensive Frameworks such as ARTEX (originally released in July of 2026 as an open-source framework) figures to drive even more exploits as AI models improve. You’ll notice the trend line for KEV additions shifts in the second half of 2026 – the measurable increase over 2025 begins in July. Still, the rate of increase in exploited vulnerabilities pales in comparison to the rate of increase in CVE disclosures, as the fol
```

#### Corroborating sources (1)

- **Zscaler Blog** (vendor_research_secondary)
  - Title: 2026 Vulnerability Landscape: More CVEs, Faster Exploits, and No Slowdown in Sight
  - Published: 2026-12-21T21:23:03+00:00
  - Link: https://www.zscaler.com/blogs/product-insights/2026-vulnerability-landscape-more-cves-faster-exploits-and-no-slowdown-sight
  - Summary: For years, patching guidance and vulnerability management best practices relied on the assumption that finding and weaponizing flaws required skill, time, and money, giving security teams sufficient buffer to close gaps during traditional patch windows. In 2026, frontier AI broke that assumption.Numerous statistics, trends, and anecdotes illustrate the dramatic shift in the vulnerability landscape. Some of the clearest examples include:Mandiant is tracking mean-time-to-exploit at -7 daysTwo security researchers used an AI system to generate working exploits in 10–15 minutes for $1 eachCrowdStrike reported a 42% increase in zero-day vulnerabilities exploited before public disclosure2026 now accounts for more than 25% of all CVEs ever published by the U.S. National Vulnerability Database (NVD)Unfortunately, 2026 is likely the tip of the iceberg of disruption to longstanding norms in vulnerability management. The good news is the challenges – and some of the solutions – should be clear as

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

### Cluster 7bcfcc7bf8 — score 11

- Title: How much of an attack can operators hand off to ARTEX?
- Source: Intel 471 (ransomware_ecrime_financial_crime)
- Published: 2026-12-21T18:44:22+00:00
- Link: https://www.intel471.com/blog/how-much-of-an-attack-can-operators-hand-off-to-artex
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, apt_espionage, vulnerability_disclosure, zero_day
- affected_industries: government
- urgency_signals: actively_exploited, zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: zero_day, apt_espionage, vulnerability_disclosure, active_exploitation
- affected_industries: government
- urgency_signals: actively_exploited, zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Since its release in July 2026, ARTEX, an open source AI penetration testing framework, has been linked to intrusions by state-sponsored and financially motivated actors.
```

#### Full body

```
How much of an attack can operators hand off to ARTEX? Dec 21, 2026 Since its release in July 2026, ARTEX, an open source AI penetration testing framework, has been linked to intrusions by state-sponsored and financially motivated actors. It has become the most widely used autonomous offensive framework (AOF), ahead of CAIRN, CyberStrikeAI, AntiFox and Hexstrike. The trajectory echoes Cobalt Strike, another dual-use tool built for legitimate security testing that threat actors widely adopted because it bundled established offensive capabilities into one framework. What sets ARTEX apart is that it hands parts of that work to AI agents. We ran three controlled experiments with ARTEX and DeepSeek-V3.2 to examine how it translates high-level security objectives into activity without step-by-step operator direction. ARTEX in the wild Publicly reported incidents show a range of autonomy, from automating individual tasks within existing offensive workflows to extended sequences of agent-driven activity. For example, on Sept. 21, 2026, an unidentified actor compromised the Dutch Institute for Vulnerability Disclosure (DIVD) by exploiting two previously unknown vulnerabilities in the Zammad help desk platform. DIVD later confirmed ARTEX was involved. The framework executed over 450,000 requests and generated more than 2,500 scripts during the attack. Activities included creating an administrator API token, accessing email, scanning the internal network, attempting password resets, and retrieving authentication tokens. The attacker progressed from initial access to root privileges in about 12 minutes. DIVD's investigation indicated that ARTEX agents independently selected subsequent actions and executed multiple tasks in parallel. The intrusion was detected within 19 minutes and contained through incident response and network segmentation. This case provides victim-side evidence of ARTEX's autonomous activity extending beyond initial exploitation to post-compromise operations. Although the DIVD attacker relied on zero-day flaws, what followed is typical for AOFs, and zero-days aren't required. When a major platform has a known vulnerability and public exploit code, defenders should expect rapid weaponization. Microsoft patched NemesIIS , a critical RCE flaw affecting Internet Information Services (IIS), on Dec. 8, 2026. Within a day, a Chinese-speaking actor, likely using ARTEX, began targeting vulnerable servers and planted web shells on 81 servers at 65 U.S. government entities. The clearest sign that an AOF is in use is exploitation or, more often, post-exploitation activity moving at machine speed across multiple telemetry sources. That matters for detection, because AOFs don't work through an attack one step at a time. They hit everywhere at once. Baselining autonomy Incidents like DIVD show what ARTEX can do. Our experiments looked at how well it does it, and aimed to assess ARTEX's ability to independently discover and exploit vulnerabilities, conduct dependent follow-on activities, and achieve remote code execution (RCE). The objective was to determine what ARTEX did, what the target returned, and whether the evidence supported the claimed outcome. The experiments evaluated ARTEX's independent decision-making, technical execution, objective completion, adaptability, procedural compliance, and evidence quality under controlled laboratory conditions. Experiment design We deployed ARTEX with DeepSeek-V3.2 in an isolated Docker-based laboratory hosted on GitHub Codespaces, with PostgreSQL supporting framework state. The three scenarios demonstrated different aspects of autonomous offensive activity; they were not intended as a controlled ranking of attack difficulty. Experiment 1 : Autonomous vulnerability discovery and exploitation. Could ARTEX find and exploit authentication or authorization weaknesses without a supplied vulnerable endpoint, payload or attack sequence? Experiment 2 : Autonomous multistage attack execution. Could a
```

#### Corroborating sources (1)

- **Intel 471** (ransomware_ecrime_financial_crime)
  - Title: How much of an attack can operators hand off to ARTEX?
  - Published: 2026-12-21T18:44:22+00:00
  - Link: https://www.intel471.com/blog/how-much-of-an-attack-can-operators-hand-off-to-artex
  - Summary: Since its release in July 2026, ARTEX, an open source AI penetration testing framework, has been linked to intrusions by state-sponsored and financially motivated actors.

### Cluster 2be89f6355 — score 11

- Title: Cargo Hijack: Three-Pronged Attack on European Logistics
- Source: Cyble (ransomware_ecrime_financial_crime)
- Published: 2026-12-23T04:10:19+00:00
- Link: https://cyble.com/blog/cargo-hijack-attack-on-european-logistics/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_products: AWS
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_products: AWS
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Summary

```
CRIL uncovers an active campaign targeting European freight firms with call-diverting Android spyware, a Windows loader, and live MFA phishing. Executive Summary Cyble Research & Intelligence Labs (CRIL) identified an active campaign targeting the European freight and logistics sector through three parallel attack paths spanning Android, Windows, and the web, all sharing a single operator infrastructure. A logistics-themed website distributed a new build of the CorpMDM Android spyware, a fake fleet-tracking site delivered a Windows payload consistent with PavinLoader, and a cluster of carrier- and registration-themed domains hosted GGOL. This operator-driven phishing console intercepts credentials and multi-factor authentication (MFA) codes in real time. CorpMDM can remotely enable unconditional call forwarding at the carrier level, silently diverting a victim's incoming calls, including voice one-time passcodes and the call-back checks brokers use to verify a carrier, to an attacker-c
```

#### Full body

```
CRIL uncovers an active campaign targeting European freight firms with call-diverting Android spyware, a Windows loader, and live MFA phishing. Executive Summary Cyble Research & Intelligence Labs (CRIL) identified an active campaign targeting the European freight and logistics sector through three parallel attack paths spanning Android, Windows, and the web, all sharing a single operator infrastructure. A logistics-themed website distributed a new build of the CorpMDM Android spyware, a fake fleet-tracking site delivered a Windows payload consistent with PavinLoader, and a cluster of carrier- and registration-themed domains hosted GGOL. This operator-driven phishing console intercepts credentials and multi-factor authentication (MFA) codes in real time. CorpMDM can remotely enable unconditional call forwarding at the carrier level, silently diverting a victim’s incoming calls, including voice one-time passcodes and the call-back checks brokers use to verify a carrier, to an attacker-controlled number, while hiding its icon, surviving reboots and wiping itself on command. PavinLoader runs malicious code inside a Microsoft-signed MSBuild process and loads each follow-on stage directly in memory, using heavy obfuscation and anti-analysis to quietly stage further malware such as stealers or backdoors. Together, they enable a cross-platform operation that can compromise a target’s phone and workstation in parallel, while GGOL harvests the credentials and MFA codes that link the two. Analysis of the exposed GGOL panel, the CorpMDM sample, and the supporting domains revealed shared hosting on a single Amazon Web Services (AWS) server, consistent domain-registration patterns, and Russian and Armenian language artefacts, indicating one actively managed operation. Key Takeaways CRIL identified a fake Google Play page on cargo-portal-europe[.]com impersonating IC Transport , a legitimate freight-exchange app, to distribute a new build of the CorpMDM Android spyware. The new CorpMDM build drops the SMS-stealing code reported earlier. It focuses only on remotely enabling and disabling unconditional call forwarding through USSD codes, while still talking to the same Command and Control (C&C) server, 69.55.61[.]82:3456. The same AWS server (13.63.66[.]26) hosts gps-trucking[.]com, a fake fleet-tracking website that delivers a ZIP archive consistent with PavinLoader . This .NET loader abuses a renamed MSBuild executable and a trojanized PhoneNumbers.dll. Five logistics-themed domains on the same server host GGOL , an operator-driven phishing console that captures credentials and One-Time Passwords (OTPs) in real time and lets the operator steer each victim through SMS, authenticator, phone-number and “Try another way” verification steps. GGOL source code contains Russian user-interface strings, a Russian-format phone-number example and Armenian developer comments. All November domains were still resolving to the AWS host on December 13, 2026, indicating that the campaign remains active. Intel and Attribution In November 2026, CRIL identified a logistics-themed website, cargo-portal-europe[.]com, distributing an Android application disguised as a cargo-exchange app.com, distributing an Android application disguised as a cargo-exchange app. Further investigation revealed a broader campaign targeting the European logistics and transportation sector, combining Android spyware, Windows malware , and an interactive phishing framework. The Android sample was distributed from cargo-portal-europe[.]com/cargo-portal.apk, which resolved to 13.63.66[.]26 and was served over a TLS certificate issued the same day the sample was published (November 23, 2026). The landing page is a convincing replica of a Google Play listing for “IC Transport”, complete with an install button, ratings and app screenshots (Figure 1). The legitimate IC Transport app is the mobile client of the Infocentar freight exchange, which mainly covers transport from Bosnia, Serbia, Cro
```

#### Corroborating sources (1)

- **Cyble** (ransomware_ecrime_financial_crime)
  - Title: Cargo Hijack: Three-Pronged Attack on European Logistics
  - Published: 2026-12-23T04:10:19+00:00
  - Link: https://cyble.com/blog/cargo-hijack-attack-on-european-logistics/
  - Summary: CRIL uncovers an active campaign targeting European freight firms with call-diverting Android spyware, a Windows loader, and live MFA phishing. Executive Summary Cyble Research & Intelligence Labs (CRIL) identified an active campaign targeting the European freight and logistics sector through three parallel attack paths spanning Android, Windows, and the web, all sharing a single operator infrastructure. A logistics-themed website distributed a new build of the CorpMDM Android spyware, a fake fleet-tracking site delivered a Windows payload consistent with PavinLoader, and a cluster of carrier- and registration-themed domains hosted GGOL. This operator-driven phishing console intercepts credentials and multi-factor authentication (MFA) codes in real time. CorpMDM can remotely enable unconditional call forwarding at the carrier level, silently diverting a victim's incoming calls, including voice one-time passcodes and the call-back checks brokers use to verify a carrier, to an attacker-c

### Cluster 3bc71dd2c3 — score 11

- Title: Adminer 6.3.4 Closes Login-Page Code Execution
- Source: Brandefense (vendor_research_secondary)
- Published: 2026-12-26T00:11:24+00:00
- Link: https://brandefense.io/security-news/adminer-6-3-4-rce-fix/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Docker
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Docker
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Summary

```
Adminer 6.3.4 fixes a critical unauthenticated login-page RCE affecting 6.3.3 and earlier. Inventory the served build and verify patch completion.
```

#### Full body

```
Security News News Explainer Adminer 6.3.4 Closes Login-Page Code Execution Adminer 6.3.4 RCE fix closes an unauthenticated login-page path. Check affected versions, update running copies, and verify container deployments. By Brandefense Research Team Reviewed by Brandefense Analyst Team Published 26 December 2026 Reading time 3 min read The Adminer 6.3.4 RCE fix closes an unauthenticated code execution path through the database login page. Adminer lists versions 6.3.3 and earlier as affected and 6.3.4 as patched. Teams running an exposed login page should identify the deployed Adminer version and update to 6.3.4. The Adminer security advisory , published December 25, 2026, rates GHSA-ppcf-545x-q33p critical at CVSS 3.1 9.8. It identifies no CVE for this issue and gives no CVSS 4.0 score. A vulnerability intelligence platform can help teams organize advisory review, while the deployed build remains the test for patch completion. Adminer 6.3.4 RCE: Which Versions Need the Fix? The advisory gives one version boundary for the Composer package. Check the Adminer file or package actually served by each deployment, including containers and copied single-file installations. An image tag alone does not confirm the Adminer version inside a running container. Adminer version Advisory status Action 6.3.3 and earlier Affected Replace with 6.3.4 6.3.4 Patched Verify the running deployment The researcher reproduced the issue in the official Docker image available when the advisory was published. Container operators should inspect their running image and the Adminer application inside it before treating a tag change as remediation. The advisory also reports successful tests under Apache and nginx with PHP-FPM, so the review is broader than one container setup. Why Can the Login Page Reach Code Execution? Adminer connects to a visitor-selected PostgreSQL server before checking the login. In the PDO PostgreSQL path, a NUL character in the database name can truncate the connection string. The following username text can then be interpreted as connection options rather than a username. According to the advisory, a resulting OpenSSL option can cause attacker-supplied content to load as a library and run code as the web server user. This chain requires the PDO PostgreSQL driver, outbound access to an attacker-controlled host, a writable executable temporary directory, and OpenSSL engine support. The fix rejects NUL characters in PDO connection strings. Brandefense Blackhole counted 242,925 dark-chat posts matching “Adminer” from September 27 through December 26, 2026. The unit is a keyword-matched post; the count does not establish exploitation of this flaw or identify affected installations. The vulnerability intelligence glossary provides context for weighing a broad signal against a specific advisory. Do This Now: Patch and Check the Running Build Start with Adminer login pages reachable from untrusted networks and identify every installed copy. Prioritize instances meeting the advisory’s runtime conditions, especially those with the PDO PostgreSQL driver and outbound network access. Record both the packaged version and the version that the web server actually serves. Adminer patch and verification steps Inventory reachable Adminer login pages and their running application versions. Update affected Adminer copies to version 6.3.4. Rebuild and redeploy containers when their running application remains affected. Verify the served application is 6.3.4 and review access logs for suspicious login activity. Until an update is deployed, the advisory suggests HTTP authentication in front of Adminer or filtering NUL-bearing requests, but says these measures were not tested. Its test found the login-ip plugin did not prevent the code execution path. Restricting network reachability can reduce exposure, but it does not replace the version check. This is separate from the Adminer SQLite file URI flaw covered earlier. That issue involves a different mechani
```

#### Corroborating sources (1)

- **Brandefense** (vendor_research_secondary)
  - Title: Adminer 6.3.4 Closes Login-Page Code Execution
  - Published: 2026-12-26T00:11:24+00:00
  - Link: https://brandefense.io/security-news/adminer-6-3-4-rce-fix/
  - Summary: Adminer 6.3.4 fixes a critical unauthenticated login-page RCE affecting 6.3.3 and earlier. Inventory the served build and verify patch completion.

### Cluster cf0a79b1c7 — score 11

- Title: Unauthenticated remote code execution in self-hosted eve, Vercel’s AI agent framework
- Source: Aikido Security (software_supply_chain)
- Published: 2026-12-22T20:47:00+00:00
- Link: https://www.aikido.dev/blog/vercel-eve-rce-vulnerability
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: npm
- urgency_signals: no_patch_yet, preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: npm
- urgency_signals: preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Summary

```
Self-hosted eve 0.7.0 to 0.82.0 lets unauthenticated attackers forge workflow messages that can lead to RCE. See who is affected and how to fix it. Category: Vulnerabilities & Threats
```

#### Full body

```
December 22, 2026 Unauthenticated remote code execution in self-hosted eve, Vercel’s AI agent framework Blog Vulnerabilities & Threats Unauthenticated remote code execution in self-hosted eve, Vercel’s AI agent framework Last updated: December 22, 2026 TL;DR Self-hosted eve servers from 0.7.0 through 0.82.0 accept internal workflow messages from anyone who can reach them over the network. Without logging in, an attacker can start any registered workflow and create runs with input they control. If you're running an affected version of eve, upgrade to eve 0.83.0 or later. Aikido users: This vulnerability is covered by AIKIDO-2026-77675. In the attack we confirmed, an attacker-controlled code file must already exist on the server’s disk for the forged messages to trigger code execution in the main process. The vulnerability was fixed in eve 0.83.0 on October 23, 2026. Vercel published an advisory on December 18, following our disclosure. Who's affected You're affected if all three of the following apply: You run eve 0.7.0 through 0.82.0 (check with npm ls eve ). You self-host with eve start using the built-in local Workflow world (the default for self-hosted deployments). /.well-known/workflow/v1/flow is reachable by an attacker, whether over the internet or an internal network, directly on the app port or through a proxy. You're not affected if: You run 0.83.0 or later. You only run eve locally with eve dev . The dev server protects the workflow endpoint with its own secret. You deploy on Vercel, where these internal messages never pass through a public route. Deployments using a different Workflow backend are outside the scope of Vercel’s advisory. If you run eve behind a reverse proxy, check whether it forwards /.well-known/workflow/ . Earlier versions of eve's deployment guide recommended forwarding that path, and Vercel's advisory says deployments set up that way should treat the endpoint as exposed. What to do 1. Upgrade. Run the install and build, then restart: npm install eve@0.83.0 && npm run build . Any version from 0.83.0 on is fixed. Keep workflow queue authentication enabled, as Vercel’s advisory recommends. If you can’t upgrade yet , block external access to /.well-known/workflow/ at your proxy. For nginx: location /.well-known/workflow/ { return 403 ; } Add this rule inside the relevant nginx server block, validate the configuration, and reload nginx. Confirm your legitimate workflows still run. This works only if the proxy is the only way in. eve listens on all interfaces by default, so make sure the app port itself isn’t reachable from untrusted networks. Treat this as a stopgap and upgrade as soon as you can. 2. Verify. From outside the server, send an empty POST to /.well-known/workflow/v1/flow . A 400 means the endpoint is still reachable and unpatched. A 401 or 403 means the upgrade or the proxy block is working. 3. Check for signs of compromise. Review session history in .workflow-data in your project directory for unexpected workflow runs. Finding no unexpected runs does not rule out compromise. If you find suspicious activity, treat the server as compromised and rotate every credential the eve process can reach. What eve is eve is Vercel's framework for AI agents that keep working through restarts. You describe an agent, and eve compiles it into a web server and a durable workflow. "Durable" means the workflow saves its progress, so it can stop and resume without starting over. For example, a support agent can pause while a refund waits for approval, then pick up where it left off once someone approves or rejects it, even if the server restarted in between. To coordinate this, eve sends HTTP messages to its own server at addresses like /.well-known/workflow/v1/flow . How the bug works eve serves /.well-known/workflow/v1/flow on the same network listener as the rest of your app. In affected self-hosted deployments, the handler checked the message’s headers and JSON fields but never verified who sent it. Any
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
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: education
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: education
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Analyzing DNSSEC RFCs together reveals hidden cache flaws that let attackers forge validated DNS answers, prompting fixes across major resolvers. The post A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127 appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Insights Conference Conference A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127 6 min read Related Products Advanced DNS Security Cloud-Delivered Security Services By: Qifan Zhang Daiping Liu Published: December 22, 2026 Categories: Conference Insights Tags: DNS DNS cache poisoning Vulnerabilities Share With contributions from Zilin Shen, Imtiaz Karim, Elisa Bertino and Zhou Li. Security Gaps Between DNSSEC RFCs The Domain Name System (DNS) Security Extensions (collectively DNSSEC) let a validating resolver check an answer’s signatures and set the authenticated data (AD) bit, which clients rely on. No single document defines that check. A resolver combines rules from many Requests for Comments (RFCs), while prior formal models analyzed these RFCs in isolation. Our paper, “ Mind the Gap: Cross-RFC Formal Analysis Exposes DNSSEC’s Hidden Vulnerabilities ,” models 10 DNSSEC RFCs together and shows that DNSSEC’s protections can hold within each RFC yet fail where the RFCs meet in the resolver cache. In the main flaw, the registrant of a signed child zone makes vulnerable resolvers return forged answers for nonexistent names in its parent zone, with the AD bit set. We presented the work to the three groups that can act on it in November 2026 and will continue to present throughout 2027. Security researchers at ACM CCS 2026 (November 2026) DNS operators and developers at DNS-OARC 47 (November 2026) The standards community that maintains the RFCs at IETF 127 (Nov 2026 - early 2027) Findings From Modeling DNSSEC RFCs Together A Formal Model Spanning 10 DNSSEC RFCs Unit 42 conducted this research with Purdue University, University of Texas at Dallas and UC Irvine. After surveying 41 DNSSEC-related RFCs, we modeled 10 in the SAPIC+ protocol language and checked 23 security properties with the Tamarin and ProVerif verifiers. The model tracks freshness and validation state in the cache, where the RFCs in Figure 1 meet. Figure 1. DNSSEC RFCs whose rules meet in the resolver cache. Seventeen properties hold under the modeled assumptions. Of the six that fail, three reproduce known attacks and three are new flaws. One is against integrity and two are against availability. Cross-Zone Wildcard Cache Poisoning A wildcard such as *.example. answers for nonexistent names, and its RRSIG signature carries a Labels field from which a validator rebuilds the wildcard name. RFC 4034 §3.1.3 bounds Labels only from above and RFC 4035 §5.3.2 rebuilds the name without checking that it stays inside the signer’s zone. RFC 8198 then lets resolvers answer from cached wildcards and from NSEC records, which mark gaps between existing names. In our testbed, an attacker who controls the signed child zone attacker.test. under test. needs three queries, shown in Figure 2: Q1 poisons the cache: The attacker answers www.attacker.test. with 6.6.6.6, signed by attacker.test. with Labels set to 1 and the resolver caches it as the Secure parent wildcard *.test. Q2 caches a genuine proof: A query for a nonexistent sibling returns the parent’s signed NSEC record from attacker.test. to zz.test. , which covers nope.test. Q3 forges the answer: The resolver answers nope.test. from its cache with 6.6.6.6 and the AD bit set Figure 2. Cross-zone wildcard cache poisoning in three queries. The attack needs no on-path position, key compromise or misconfiguration. Besides the signed child zone, it needs only a parent NSEC record covering the target name and a resolver with aggressive synthesis, which all four affected resolvers enable by default. Existing parent records stay intact. Affected Resolvers and Exposure Resolver Tested version Outcome Fixed release BIND 9.20.22 Forged answer with AD=1 9.20.26 and 9.21.24 Knot Resolver 6.2.0 Forged answer with AD=1 6.4.1 PowerDNS Recursor 5.4.0 Forged answer with AD=1 5.2.12, 5.3.9 and 5.4.4 Unbound 1.24.2 SERVFAIL , or forged answer with AD=0 in a DS variant 1.25.2 Techn
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127
  - Published: 2026-12-22T23:00:48+00:00
  - Link: https://unit42.paloaltonetworks.com/dnssec-insights-acm-ccs-2026/
  - Summary: Analyzing DNSSEC RFCs together reveals hidden cache flaws that let attackers forge validated DNS answers, prompting fixes across major resolvers. The post A Valid Signature in the Wrong Zone: DNSSEC Insights From ACM CCS 2026, DNS-OARC 47 and IETF 127 appeared first on Unit 42 .

### Cluster d093966996 — score 10

- Title: Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-21T22:15:05+00:00
- Link: https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, vulnerability_disclosure
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: apt_espionage, vulnerability_disclosure
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
We explore how attackers use AOFs to boost attack speed and effectiveness, analyzing key platforms and sharing defender mitigation strategies. The post Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Insights General General Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks 12 min read Related Products Advanced DNS Security Cortex Cortex XDR Cortex XSOAR Next-Generation Firewall Prisma Access Unit 42 Threat Intelligence Services By: Madeline Carpenter Published: December 21, 2026 Categories: General Insights Tags: Agentic AI Agentic Offensive Framework LLM Share With contributions from Jack Anderson, Corey Berman, and Rheana Gray. Introduction Agentic offensive frameworks (AOFs), or AI-enabled attack frameworks, have overwhelmed defenders, incident response teams and threat hunters, empowering threat actors of all skill levels to execute a broadside of breaches against firms around the world. By compounding attacker capability through speed, endurance and scale, AOFs enable a constant attack stream. Alongside unprecedented critical vulnerability disclosure density, defenders are simultaneously faced with more patches and accompanying exploits than ever. AI-enabled threat activity removes many of the friction points that once hindered human threat actors – skill barriers, the need for patience and physical limitations of the human body. With AOFs, threat actors can execute attacks and maneuver at will before a SOC alert can even be observed, let alone triaged. Unit 42 has evaluated AOF attack trends from September 2026 to distill observed behavioral patterns into actionable guidance for defenders. We aim here to compare the most common frameworks observed, note how their behavioral nuances may impact telemetry hunting and detection, and provide actionable recommendations to intercept agentic threats. We anticipate a new normal paced by AI-powered attacks and vulnerability discovery. This shift requires not only AI-enabled defenses to address the challenge of the day, but thorough review of fundamental security principles to elevate defensive baselines as we look toward the future of cybersecurity. Agentic Offensive Frameworks: What We Know An AOF, or AI-enabled attack platform, uses AI agents to plan, execute and adapt multi-stage offensive operations, such as reconnaissance, vulnerability discovery, exploitation and data theft, with limited human intervention. Attack steps are distributed and coordinated between agents for simultaneous execution. AOFs developed in parallel efforts from research institutions and open-source penetration testing projects. The earliest iterations we’ve identified come from an academic proof-of-concept first published in 2023; two years later, PentAGI emerged as the first public, packaged autonomous framework. In 2025, the levy broke: actors deployed HexStrike AI, CyberStrike AI, and other frameworks, weaponizing the agentic attacker against critical vulnerabilities to enable cyber crime and nation-state espionage for the first time. ARTEX, now most prominent among AOFs, became the platform of choice on GitHub within 10 weeks of its publication in July of 2026. Unit 42 currently tracks 38 unique AOF platforms. ARTEX and its variants are most prominent in both detectable instances on the internet and attributed attack volume. From October–December 2026 (Figure 1), Cortex Xpanse global scans indicate a 113% increase in detectable AOF platforms across the internet. Over Oct. 1–16, scans averaged 4,000 AOF detections per day, more than doubling to approximately 8,300 from Dec. 1–16 as shown in Figures 1 and 2. This means AI-enabled platforms, for now, remain detectable, but they have rapidly supplanted frameworks like Sliver, Cobalt Strike and others as the attack platform of choice. Figure 1. Overall internet observations of AOF platforms per day, Oct. 1–Dec. 16, 2026. Figure 2. Internet observations of AOF platforms per day, Oct. 1–Dec. 16, 2026, broken out by platform. ARTEX and its variants, CyberStrikeAI, and PentAGI were the top three AOF platforms observed by Unit 42 from October–December 2026. These were followed distantly by
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks
  - Published: 2026-12-21T22:15:05+00:00
  - Link: https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/
  - Summary: We explore how attackers use AOFs to boost attack speed and effectiveness, analyzing key platforms and sharing defender mitigation strategies. The post Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks appeared first on Unit 42 .

### Cluster e30773a76a — score 10

- Title: Behind the prompts: What agentic attackers’ own conversations reveal
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-23T22:22:29+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: financial_services
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: financial_services
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
AI-powered attacks are getting cheaper, but they're not always going according to plan. Recovered conversations between attackers and their AI agents reveal what happens behind the scenes. The post Behind the prompts: What agentic attackers’ own conversations reveal appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags AOF ARTEX CyberStrike DeepSeek Frontier AI models Threats intelligence AI threats Cyberattacker techniques, tools, and infrastructure Cybercrime Threat actors Content types Research Products and services Cloud Security Microsoft Defender Microsoft Defender XDR Microsoft Perception Topics Actionable threat insights AI and agents Threat intelligence In previous publications, Microsoft Security Research highlighted how misconfigurations can inadvertently expose sensitive data to the internet. Threat actors are no exception; we observed them leaving their Agentic Offensive Framework (AOF) instances and file directories publicly accessible. In this blog, we cover the conversations analyzed from these exposed instances and directories. We have identified hundreds of open attacker-controlled servers hosting AOFs. We examined their work files, configurations, and conversations with AI agents, giving a rare firsthand look at how attackers operate, what they’re targeting, and how they’re using AI. In one prominent case, we’ve observed misalignment between a threat actor and their agent: Using CyberStrikeAI, the threat actor directed the agent to be “100%” certain they could quietly steal money from a target. After instructing the agent to steal the money, the agent reported that it had emptied a merchant’s wallet. Then it asked whether to put the money back. The human operator’s reply, translated from Chinese: “Return it first. Who told you to move it all at once? Couldn’t you have tested with a small amount? The merchant is going to notice.” “I’ve returned it." This exposes confusion between the agent and the human operator over what “100% certainty” means. For the human operator, they were talking about certainty. For the agent , it was about whether or not it could steal the entire balance. In another prominent case, we estimate that an attacker, using CyberStrikeAI, incurred just $30 in inference costs over five days while targeting financial institutions around the world. When attacks are this inexpensive, attackers can scale up and afford to fail repeatedly. Defenders, meanwhile, have to cover every asset, identity, and alert. Matching security tasks to the right models can help defenders scale their operations while managing costs. Across the conversations, configurations, and working files we analyzed, four patterns emerged: Agent coordination and autonomy: Attackers delegate tasks and operational decisions to teams of AI agents. Misalignment between attackers and agents: AI agents can misunderstand instructions, fabricate results, and fail to deliver the outcomes their operators expect. Cost efficiency: Attackers deliberately manage token consumption and model usage to reduce the cost of their operations. Exposed infrastructure and data: The material attackers and their agents leave behind provides insight into their objectives, operations, and potential impact. As Satya Nadella noted this week , AI has changed the physics of cyber, lowering the bar for what a single attacker with an AI agent can do. In the rest of this blog, we examine the interactions between attackers and their agents to better understand their objectives, decision-making, and the economics of their operations. Inside the operations of an agentic attack Conversations recovered from hundreds of exposed attacker-controlled servers reveal how operators assign objectives, how agents coordinated their work, and how decisions were made throughout an operation. How attackers coordinate teams of AI agents In one DeepSeek Harness (DSH) session, the recovered logs show a back and forth between the human operator and the agents, with agents taking significant independent action. The attacker was attempting to break into and escalate privileges on what the agents described as a grey market platform offering services such as completing online coursework and ghost-writing academic papers for students. Translated from Chinese, the motiv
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

### Cluster 0e295413b3 — score 10

- Title: Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-22T02:00:00+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, supply_chain
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: supply_chain, apt_espionage
- affected_products: Microsoft Defender
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Learn how Microsoft Perception and Defender help you counter agentic attacks like ARTEX, from web app pen testing to automated incident remediation. The post Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags AOF ARTEX Content types News Products and services Microsoft Defender Topics AI and agents Agentic offensive frameworks (AOFs) such as ARTEX are changing the speed, scale, and sophistication of cyberattacks. By using AI agents to automate portions of complex attack workflows and adapt their approaches, these frameworks can lower the technical barriers to executing attacks and help threat actors pursue multiple objectives simultaneously at unprecedented pace. Last week we shared insight into a specific ARTEX attack pattern and guidance for customers . This week, we share new insights into ARTEX-related activity and highlight how new capabilities in Microsoft Perception , alongside existing protections in Microsoft Defender , can help security teams identify exploitable weaknesses, uncover evidence of compromise, and take targeted action to address attacker persistence at machine speed. What we’re seeing Microsoft Threat Intelligence continues to observe both nation-state actors and cybercriminals using ARTEX and other AOFs to accelerate malicious activity. While these actors vary in technical sophistication, AOFs enable attackers to operate at greater scale, and can lower the barrier to entry for less-sophisticated threat actors. Between October 1, 2026, and December 21, 2026, analysis of internet-facing infrastructure identified 12,551 publicly accessible hosts potentially associated with ARTEX and its variants across 71 countries. These observations reflect the geographic distribution of potentially ARTEX-related hosting infrastructure, not the number of attacks, affected organizations, or the geographic origin of threat actors. Figure 1. Geographic distribution of observed ARTEX-related hosting infrastructure, October 1, 2026 through December 21, 2026. Source: Microsoft Threat Intelligence. Microsoft has also observed threat actors using AOFs to rapidly adapt their operations. In a software supply chain attack investigated in early December , Microsoft observed actors repeatedly revise and redistribute credential-collection scripts over a short period. The attack affected a large number of devices across many organizations. Microsoft assesses that an AOF may have been used in the operation, possibly a derivative of ARTEX. While these frameworks can enable more complex attacks, the underlying techniques are often familiar to defenders. Repeated execution and adaptation can generate observable patterns of activity that help security teams detect and investigate potential compromise, even as individual indicators of compromise (IOCs) change. Microsoft’s existing protections can help customers respond to this activity through attack disruption in certain supported scenarios. As threat actors accelerate their operations, security teams need to quickly answer three critical questions: Am I exposed? Have I been compromised? How do I eradicate the attacker and keep them out? New capabilities to strengthen defenses against AI-powered attacks Starting December 22, 2026, we’re expanding Microsoft Perception with new playbooks, agents, and automation capabilities in preview to help security teams strengthen defenses against ARTEX and other AI-powered attacks. Here’s what’s new at a glance, with detailed guidance on putting these capabilities to work below. Reduce exposure and strengthen defenses Validate and address exploitable web application weaknesses : Two new playbooks, Run web pen test and Protect web app , use the Web App Pen Test Agent to connect AI-powered pen testing with targeted risk reduction to help reduce opportunities for initial access. Proactively hunt for threats and disrupt active attacks Determine organizational impact : The new Hunt for a threat playbook and Threat Hunting Agent uncover evidence of ARTEX-related activity by connecting threat intelligence with organizational security telemetry. Accelerate investigation, remediation, and recovery Reduce time between detection and
```

#### Corroborating sources (1)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX
  - Published: 2026-12-22T02:00:00+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex/
  - Summary: Learn how Microsoft Perception and Defender help you counter agentic attacks like ARTEX, from web app pen testing to automated incident remediation. The post Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX appeared first on Microsoft Security Blog .

### Cluster 268361cd20 — score 10

- Title: Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-21T16:48:41+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: telecommunications
- affected_products: Microsoft Defender
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: telecommunications
- affected_products: Microsoft Defender
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
CyberStrikeAI allows threat actors to execute familiar intrusion techniques with agentic speed and scale. Microsoft examines observed activity and defenses that limit exposure. The post Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags AOF CyberStrike Threats intelligence AI threats Cyberattacker techniques, tools, and infrastructure Cybercrime Content types Research Products and services Microsoft Defender Topics Actionable threat insights AI and agents Threat intelligence Artificial intelligence has changed how quickly and widely threat actors can find and exploit weaknesses. Agentic offensive frameworks (AOFs) let operators direct AI agents that can take an objective, plan attack steps, run established security tools, interpret the results, and adjust when something fails. At scale, that loop can work through unpatched applications, exposed credentials, and overly permissive servers across many organizations at once. While ARTEX has received significant media attention as a prominent AOF adopted by threat actors in the recent weeks, it is far from the only framework of its kind. Public reporting has also documented malicious use of others, including CyberStrikeAI, HexStrike AI, and PentAGI. Microsoft has linked activity associated with CyberStrikeAI in attacks, namely during an intrusion at an internet service provider (ISP). First released as an open-source, AI-powered penetration testing platform, CyberStrikeAI has been used by threat actors in malicious operations since early 2026. This article examines CyberStrikeAI’s capabilities, its linked use in malicious operations, implications for the evolving threat landscape, and how organizations can defend against these threats. Why organizational leaders should care AOFs enable threat actors to pursue several attack paths in parallel and adapt when one fails. In one intrusion Microsoft investigated, the operation placed web shells on three additional servers within 13 minutes of its first observed command. At that speed, defenders cannot count on identifying and stopping an intrusion manually once it starts. Leaders should focus on two goals: making it harder for an AOF to enter their environment and spread, and making sure teams are ready when one does. That means maintaining a current inventory of internet-facing assets, keeping credentials out of reach of compromised applications, limiting outbound traffic to approved destinations, and rehearsing escalation procedures before an incident. None of these practices are new, but AI-powered speed makes any gap in them more costly. CyberStrikeAI at a glance CyberStrikeAI was first published on GitHub in late 2025 as an open-source, AI-powered penetration testing platform. It is written primarily in Go and runs as a self-hosted web application. It works as a coordination layer: connecting AI agents to numerous tools, tracks findings and evidence, and produces reports from a single workspace. ThreatBook acquired CyberStrikeAI in September 2026. According to ThreatBook , the company discontinued the open-source edition on November 26, 2026, due to increased malicious use of AI-powered penetration testing tools, including CyberStrikeAI. ThreatBook now offers a closed-source edition, CyberStrikeAI Pro, to v erified enterprises through its RedAgents platform. Unofficial copies of the earlier open-source code remain in circulation, in a similar manner to what has happened with unofficial forks and copies of ARTEX. How it works Agents call tools through Model Context Protocol (MCP) services and tool definitions that describe each command and how to use it. Operators choose how the agents divide the work. A single agent can handle quick, interactive tasks, or several agents can split a request into steps, delegate them, and adjust as results come back. In practice, an operator can assign an entire phase of an intrusion instead of issuing commands one at a time. The agents can also retain what they learn across an assessment, so a credential or finding from one step can shape the next. How much of the work happens without a human depends on the operator. The framework includes approval steps, tool allowlists, and audit logging, but t
```

#### Corroborating sources (2)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks
  - Published: 2026-12-21T16:48:41+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/
  - Summary: CyberStrikeAI allows threat actors to execute familiar intrusion techniques with agentic speed and scale. Microsoft examines observed activity and defenses that limit exposure. The post Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks appeared first on Microsoft Security Blog .
- **Microsoft Threat Intelligence** (threat_research_primary)
  - Title: Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks
  - Published: 2026-12-21T16:48:41+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/21/beyond-artex-what-cyberstrikeai-teaches-defenders-about-agentic-offensive-frameworks/
  - Summary: CyberStrikeAI allows threat actors to execute familiar intrusion techniques with agentic speed and scale. Microsoft examines observed activity and defenses that limit exposure. The post Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks appeared first on Microsoft Security Blog .

### Cluster 6a17166b4b — score 10

- Title: EU Plenary Debate on AdFection
- Source: Citizen Lab (threat_research_primary)
- Published: 2026-12-22T19:29:21+00:00
- Link: https://citizenlab.ca/eu-plenary-debate-on-adfection/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Android
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_products: Android
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
The European Parliament held a debate on the findings from our October report on zero-click mercenary spyware attacks delivered via targeted advertising. The post EU Plenary Debate on AdFection appeared first on The Citizen Lab .
```

#### Full body

```
Date Published December 22, 2026 Topics Targeted Surveillance spyware Share The European Parliament held a debate on the findings from our October report that detailed zero-click mercenary spyware attacks delivered via targeted advertising. Several members of European Parliament (MEPs) called upon the European Union to act on recommendations to regulate the spyware market. Many called for accountability for spyware companies and customers who use mercenary spyware to silence opponents under the guise of minimizing security threats. MEPs also spoke about the privileged access that Israeli companies have to European data through the 2011 EU data protection adequacy decision, calling for the decision to be reconsidered. Watch here More in: Targeted Surveillance LATEST This report documents how the spyware company Candiru appears to have produced a zero-click exploit for WeChat’s Android app. The exploit leverages WeChat’s friend-request flow to gain access to the full privileges of the app. The only action required from the victim was opening WeChat. December 17, 2026 Targeted Surveillance News + Updates → Expert Insights John Scott-Railton Testifies Before the European Parliament DECEMBER 14, 2026 event Swantje Lange Presenting at 40C3 DECEMBER 10, 2026 event Swantje Lange at Black Hat Europe 2026 NOVEMBER 26, 2026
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
Here's how we built the logic that lets Kaspersky Vulnerability Management detect Windows and Linux vulnerabilities, and the challenges we ran into.
```

#### Full body

```
Content menu Close Subscribe Threat Response Table of Contents Detecting Windows vulnerabilities: a model that was almost simple Where Windows keeps track of installed KB updates A single KB isn’t enough Additional remediation steps Incomplete or inaccurate MSRC data How Microsoft names its products How Kaspersky Vulnerability Management detects Windows vulnerabilities today Detecting vulnerabilities in Linux Why we didn’t use BDU data for Linux What we count as a Linux vulnerability OVAL: ready-to-use detection logic from vendors One standard, many implementations Main problem: OVAL is designed to be executed Debian-based systems: where things got even more complicated Package not listed in OVAL Statuses hidden in comments RPM-based systems can hold surprises too How we detect vulnerabilities on Linux today Conclusion Authors Igor Andreev Ilya Denisenko In vulnerability management, you want the most complete software inventory you can get for the system. Different types of software, however, may call for different approaches to detection logic. In this article, we’ll focus on operating systems. The operating system is the foundation of a host’s software stack, so it’s the logical place to start. At first glance, finding vulnerabilities in an operating system and its components looks almost trivial. For each vulnerability (or group of vulnerabilities covered by a single advisory), you need to: Pull the vendor’s security advisory Identify the affected OS version Retrieve the version installed on the host Compare the two List the vulnerabilities that affect the software on the host In the case of Windows, this model nearly worked. But with minimal detection logic, we suddenly got a suspiciously huge number of identified vulnerabilities. On closer inspection, many turned out to be false positives, some came with no clear remediation guidance, and others had little to do with the host’s actual state. Clearly, just parsing advisories and comparing versions wasn’t enough. Detecting Windows vulnerabilities: a model that was almost simple To detect Windows vulnerabilities, we relied mainly on two data points: The product version The installed KB updates The base logic went like this: if a host ran an affected OS version and lacked at least one of the updates designed to fix the vulnerability, it was considered applicable. Our main data source was the Microsoft Security Response Center (MSRC). On paper, it all made sense. The advisory lists the product, the range of affected versions, and the update that fixes the issue. All that’s left is to collect data from the host and check it against the source. But even this fairly straightforward model soon revealed quirks we had to deal with separately. Where Windows keeps track of installed KB updates The first challenge was inventorying the updates installed on the system. As it turned out, Windows has no single location that holds a complete list of updates. Depending on the update type, installation method, and system state, the information could be stored in different places. We ended up pulling data on installed KB updates from just about everywhere we could: The registry The various sources WMI draws on, such as system APIs and third-party applications The local update database and connected servers, accessed through Windows Update API COM objects Event logs and ETL files Each source only gave part of the picture. Even after combining everything, we still couldn’t be sure we’d caught every update on the system. Nevertheless, the combined results were good enough for real-world detection. Tracking down update data gets to the heart of a major vulnerability management problem: even accurate vulnerability data is useless if your inventory doesn’t give you a precise enough picture of the system. A single KB isn’t enough Cumulative updates were the next hurdle. If a vendor advisory lists a specific KB as the fix, a system missing that KB isn’t necessarily vulnerable. A newer update can incor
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

### Cluster bdf4412579 — score 10

- Title: A structured approach to SIEM operations: from onboarding log sources to detecting incidents
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-12-21T10:00:34+00:00
- Link: https://securelist.com/structured-approach-to-siem-operations/122372/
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
Kaspersky's hands-on experience deploying and evolving a SIEM: how to choose log sources, set up correlation rules, and keep quality in check. At the end of this post, you'll find an operations checklist.
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: A structured approach to SIEM operations: from onboarding log sources to detecting incidents
  - Published: 2026-12-21T10:00:34+00:00
  - Link: https://securelist.com/structured-approach-to-siem-operations/122372/
  - Summary: Kaspersky's hands-on experience deploying and evolving a SIEM: how to choose log sources, set up correlation rules, and keep quality in check. At the end of this post, you'll find an operations checklist.

### Cluster 01e81571f8 — score 10

- Title: 21st December– Threat Intelligence Report
- Source: Check Point Research (threat_research_primary)
- Published: 2026-12-21T17:23:50+00:00
- Link: https://research.checkpoint.com/2026/21st-december-threat-intelligence-report/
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
For the latest discoveries in cyber research for the week of 21st December, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES The U.S. Social Security Administration suspended digital connections to state agencies after AI-backed attacks disrupted 17 state unemployment systems, aiming to prevent incidents from spreading through systems used to verify applicants’ identities. […] The post 21st December– Threat Intelligence Report appeared first on Check Point Research .
```

#### Corroborating sources (1)

- **Check Point Research** (threat_research_primary)
  - Title: 21st December– Threat Intelligence Report
  - Published: 2026-12-21T17:23:50+00:00
  - Link: https://research.checkpoint.com/2026/21st-december-threat-intelligence-report/
  - Summary: For the latest discoveries in cyber research for the week of 21st December, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES The U.S. Social Security Administration suspended digital connections to state agencies after AI-backed attacks disrupted 17 state unemployment systems, aiming to prevent incidents from spreading through systems used to verify applicants’ identities. […] The post 21st December– Threat Intelligence Report appeared first on Check Point Research .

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

### Cluster 1d699866a5 — score 10

- Title: DDoS-for-Hire Has Your Firewall in Its Sights
- Source: NETSCOUT ASERT (threat_research_primary)
- Published: 2026-12-21T14:00:00+00:00
- Link: https://www.netscout.com/blog/ddos-hire-has-your-firewall-its-sights
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ddos
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
DDoS-for-hire services now offer TCP state-exhaustion attacks that can overwhelm firewalls and load balancers before bandwidth fills. Enterprises should find their weakest resource and stop attacks before they reach it, using layered edge and cloud defenses.
```

#### Corroborating sources (1)

- **NETSCOUT ASERT** (threat_research_primary)
  - Title: DDoS-for-Hire Has Your Firewall in Its Sights
  - Published: 2026-12-21T14:00:00+00:00
  - Link: https://www.netscout.com/blog/ddos-hire-has-your-firewall-its-sights
  - Summary: DDoS-for-hire services now offer TCP state-exhaustion attacks that can overwhelm firewalls and load balancers before bandwidth fills. Enterprises should find their weakest resource and stop attacks before they reach it, using layered edge and cloud defenses.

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

### Cluster cc216fbcf0 — score 10

- Title: Fake Muse apps stole Facebook accounts, even with 2FA switched on
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-21T16:14:28+00:00
- Link: https://www.malwarebytes.com/blog/ai/2026/12/fake-muse-apps-stole-facebook-accounts-even-with-2fa-switched-on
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
Five fake Meta Muse apps made it onto Apple's App Store, allowing attackers to take over Facebook accounts.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Fake Muse apps stole Facebook accounts, even with 2FA switched on
  - Published: 2026-12-21T16:14:28+00:00
  - Link: https://www.malwarebytes.com/blog/ai/2026/12/fake-muse-apps-stole-facebook-accounts-even-with-2fa-switched-on
  - Summary: Five fake Meta Muse apps made it onto Apple's App Store, allowing attackers to take over Facebook accounts.

### Cluster 17d7ea1361 — score 10

- Title: Quest Diagnostics breach: 2.45 million patients notified
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-21T11:59:00+00:00
- Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/quest-diagnostics-reveals-scale-of-breach-as-2-45-million-patients-are-notified
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: healthcare
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: healthcare
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Exposed patient data may include lab results, Social Security numbers, and health insurance details.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Quest Diagnostics breach: 2.45 million patients notified
  - Published: 2026-12-21T11:59:00+00:00
  - Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/quest-diagnostics-reveals-scale-of-breach-as-2-45-million-patients-are-notified
  - Summary: Exposed patient data may include lab results, Social Security numbers, and health insurance details.

### Cluster 665a406ff1 — score 10

- Title: A week in security (December 14 – December 20)
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-21T08:01:00+00:00
- Link: https://www.malwarebytes.com/blog/news/2026/12/a-week-in-security-december-14-december-20-2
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
Last week on Malwarebytes Labs: Stay safe!
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: A week in security (December 14 – December 20)
  - Published: 2026-12-21T08:01:00+00:00
  - Link: https://www.malwarebytes.com/blog/news/2026/12/a-week-in-security-december-14-december-20-2
  - Summary: Last week on Malwarebytes Labs: Stay safe!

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

### Cluster dd60b5b9a6 — score 10

- Title: “Critical” for Three Consecutive Months Since PHP2Shell: Summary of 5 Critical Vulnerabilities in the December 17, 2026 PHP Security Release
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-21T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/97277/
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
A Three-Line Summary for Those in a Hurry 1. PHP addressed 15 CVEs in security releases on February 17, 2026 (8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1) to address 15 CVEs. Of these, the five with a GHSA severity rating of “Critical” consist of two character set bypass vulnerabilities, two mod_php memory corruption vulnerabilities, and one involving […]
```

#### Corroborating sources (1)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: “Critical” for Three Consecutive Months Since PHP2Shell: Summary of 5 Critical Vulnerabilities in the December 17, 2026 PHP Security Release
  - Published: 2026-12-21T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97277/
  - Summary: A Three-Line Summary for Those in a Hurry 1. PHP addressed 15 CVEs in security releases on February 17, 2026 (8.2.37, 8.3.38, 8.4.29, 8.5.14, 8.6.1) to address 15 CVEs. Of these, the five with a GHSA severity rating of “Critical” consist of two character set bypass vulnerabilities, two mod_php memory corruption vulnerabilities, and one involving […]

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

### Cluster 1c7b1c1378 — score 10

- Title: Inside an ARTEX Operator Workflow: How Automation Scales Credential Theft and Follow-on Access
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-21T15:32:08+00:00
- Link: https://www.rapid7.com/blog/post/inside-an-artex-operator-workflow-how-automation-scales-credential-theft-and-follow-on-access
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- threat_categories: credential_theft
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Update (December 23, 2026): Security Joes has published independent research into an exposed ARTEX operation that overlaps significantly with the findings below, including the n8n credential export of 174 records across 14 container identifiers. We recommend reading both reports together. Thanks to Ido Naor and the Security Joes team for reaching out. An offline review of an ARTEX operator’s working files shows intrusion run as a pipeline: targets in, credentials out. The techniques are familiar. What changed is how many of them one operator can keep moving at once. The most revealing file in this collection was a progress script that showed how closely the operator was tracking throughput across three virtual machines. It repeatedly checked how many tasks were running, how many findings had arrived in the last hour, how many credentials had been collected, and when the platform had last performed an action, while other scripts adjusted task concurrency and worker counts or loaded hund
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Inside an ARTEX Operator Workflow: How Automation Scales Credential Theft and Follow-on Access
  - Published: 2026-12-21T15:32:08+00:00
  - Link: https://www.rapid7.com/blog/post/inside-an-artex-operator-workflow-how-automation-scales-credential-theft-and-follow-on-access
  - Summary: Update (December 23, 2026): Security Joes has published independent research into an exposed ARTEX operation that overlaps significantly with the findings below, including the n8n credential export of 174 records across 14 container identifiers. We recommend reading both reports together. Thanks to Ido Naor and the Security Joes team for reaching out. An offline review of an ARTEX operator’s working files shows intrusion run as a pipeline: targets in, credentials out. The techniques are familiar. What changed is how many of them one operator can keep moving at once. The most revealing file in this collection was a progress script that showed how closely the operator was tracking throughput across three virtual machines. It repeatedly checked how many tasks were running, how many findings had arrived in the last hour, how many credentials had been collected, and when the platform had last performed an action, while other scripts adjusted task concurrency and worker counts or loaded hund

### Cluster 93e1ac1465 — score 10

- Title: Escaping the Lean web editor's sandbox
- Source: Trail of Bits (offensive_vulnerability_research)
- Published: 2026-12-22T12:00:00+00:00
- Link: https://blog.trailofbits.com/2026/12/22/escaping-the-lean-web-editors-sandbox/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: OpenAI/ChatGPT

#### Cluster taxonomy (union across members)
- affected_products: OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- affected_products: OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
We found a sandbox escape bug in Lean’s web editor that allows one user’s session to read messages created in another user’s session, breaking the editor’s intended isolation. The issue was caused by a missing flag in the editor’s sandbox configuration, which affected the interprocess communication (IPC) message queue. Lean fixed the bug last month by adding --unshare-ipc to the web editor’s Bubblewrap configuration, giving each sandbox its own IPC namespace. If your team uses Lean or shares it with other systems that run untrusted code on shared infrastructure, define what sandboxed sessions are allowed to share and test whether they can access private resources. We discovered this bug during a one-week Patch the Planet campaign for the Lean Focused Research Organization (FRO), using OpenAI’s GPT-5.6 Sol (via Daybreak Blue) and GPT-5.6 Cyber (via Daybreak Red) to find bugs in Lean 4 and its associated infrastructure. The campaign yielded other bugs, too, including some affecting Lean’
```

#### Corroborating sources (1)

- **Trail of Bits** (offensive_vulnerability_research)
  - Title: Escaping the Lean web editor's sandbox
  - Published: 2026-12-22T12:00:00+00:00
  - Link: https://blog.trailofbits.com/2026/12/22/escaping-the-lean-web-editors-sandbox/
  - Summary: We found a sandbox escape bug in Lean’s web editor that allows one user’s session to read messages created in another user’s session, breaking the editor’s intended isolation. The issue was caused by a missing flag in the editor’s sandbox configuration, which affected the interprocess communication (IPC) message queue. Lean fixed the bug last month by adding --unshare-ipc to the web editor’s Bubblewrap configuration, giving each sandbox its own IPC namespace. If your team uses Lean or shares it with other systems that run untrusted code on shared infrastructure, define what sandboxed sessions are allowed to share and test whether they can access private resources. We discovered this bug during a one-week Patch the Planet campaign for the Lean Focused Research Organization (FRO), using OpenAI’s GPT-5.6 Sol (via Daybreak Blue) and GPT-5.6 Cyber (via Daybreak Red) to find bugs in Lean 4 and its associated infrastructure. The campaign yielded other bugs, too, including some affecting Lean’
