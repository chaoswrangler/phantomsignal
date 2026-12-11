# PHANTOMSignal Briefing Packet

- Generated: 2026-12-11T00:17:42.181721+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 160
- Total items in window: 743
- Total clusters raw: 338
- Total clusters in packet: 80
- Dropped low score: 106
- Dropped overflow: 152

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

- **CrowdStrike** (threat_research_primary)
  - URL: https://www.crowdstrike.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Unit 42** (threat_research_primary)
  - URL: https://unit42.paloaltonetworks.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 3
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
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 4
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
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
  - In window count: 5
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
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
- **F5 Labs Threats** (threat_research_primary)
  - URL: https://www.f5.com/labs/rss-feeds/threats.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 17
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **G Data SecurityBlog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/GDataSecurityblogEnglish?format=xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 1
- **Lab52** (threat_research_primary)
  - URL: https://feeds.feedburner.com/Lab52?format=xml
  - Status: ok
  - Item count: 6
  - In window count: 0
- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - URL: https://sed-cms.broadcom.com/rss/v1/blogs/rss.xml/221
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Infoblox** (threat_research_primary)
  - URL: https://blogs.infoblox.com/feed/
  - Status: parse_error
  - Item count: 0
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
- **Silent Push** (threat_research_primary)
  - URL: https://www.silentpush.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 2
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 3
- **BAE Systems Threat Research** (threat_research_primary)
  - URL: http://baesystemsai.blogspot.com/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 34
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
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
- **FBI IC3 Industry Alerts** (government_authoritative)
  - URL: https://www.ic3.gov/rssIndustry.xml
  - Status: ok
  - Item count: 5
  - In window count: 1
- **Dr.Web** (threat_research_primary)
  - URL: https://news.drweb.com/rss/get/?c=23
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Group-IB Blog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/group-ib/gZDC?format=xml
  - Status: ok
  - Item count: 100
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
  - In window count: 13
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 3
- **CERT Poland** (government_authoritative)
  - URL: https://www.cert.pl/en/feed/
  - Status: ok
  - Item count: 100
  - In window count: 4
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 1
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 17
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 1
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 28
  - In window count: 2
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
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://cloudblog.withgoogle.com/topics/threat-intelligence/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 21
- **The DFIR Report** (detection_response_operations)
  - URL: https://thedfirreport.com/feed/
  - Status: ok
  - Item count: 10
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
  - In window count: 1
- **Calif Blog** (offensive_vulnerability_research)
  - URL: https://blog.calif.io/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
  - In window count: 7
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
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 3
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 6
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 3
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 11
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
  - In window count: 1
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 7
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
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
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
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
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 26
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 20
- **The Record** (cyber_news_breach_reporting)
  - URL: https://therecord.media/feed
  - Status: ok
  - Item count: 5
  - In window count: 5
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
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 1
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
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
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
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 25
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 5
- **WIRED - Security** (cyber_news_breach_reporting)
  - URL: https://www.wired.com/feed/category/security/latest/rss
  - Status: ok
  - Item count: 20
  - In window count: 6
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 1
  - In window count: 1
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
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 26
- **Financial Times - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.ft.com/geopolitics?format=rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Al Jazeera English** (policy_strategy_geopolitics)
  - URL: https://www.aljazeera.com/xml/rss/all.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
  - Status: ok
  - Item count: 2
  - In window count: 2
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Russia Decoded - Podcast** (policy_strategy_geopolitics)
  - URL: https://media.rss.com/russian-news-decoded/feed.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 2
  - In window count: 2
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 4
  - In window count: 4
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
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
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
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **SupplyChainAttack** (software_supply_chain)
  - URL: https://supplychainattack.org/feed.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Virus Bulletin** (practitioner_analysis)
  - URL: https://www.virusbulletin.com/rss
  - Status: ok
  - Item count: 10
  - In window count: 0
- **JFrog** (software_supply_chain)
  - URL: https://research.jfrog.com/rss.xml
  - Status: ok
  - Item count: 9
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
  - In window count: 4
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
- **BforeAI** (vendor_research_secondary)
  - URL: https://bfore.ai/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **tl;dr sec** (practitioner_analysis)
  - URL: https://tldrsec.com/feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 1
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
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 2
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 10
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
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
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 12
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

### CVE-2026-139934 exploitation activity
- Anchor signal: CVE-2026-139934
- Theme key: cve-2026-139934
- Cluster count: 5
- Article count: 15
- Cohesion: 0.322
- Shared strong signals: CVE-2026-139934
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, zero_day
  - affected_industries: government
  - affected_products: Azure
  - cve_ids: CVE-2026-139934, CVE-2026-145693, CVE-2026-42897
  - urgency_signals: actively_exploited, zero_day, no_patch_yet, poc_available, critical_cvss
- Cluster IDs: a2d274da21, 89190a1d23, ae8b5d2517, b92177540d, c00d32730e
- Links:
  - https://socradar.io/blog/exchange-owa-cve-2026-145693/#new_tab
  - https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
  - https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693
  - https://orca.security/resources/blog/critical-pingidm-vulnerabilities-actively-exploited-in-the-wild/
  - https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136558
  - https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/

### CVE-2026-145693 exploitation activity
- Anchor signal: CVE-2026-145693
- Theme key: cve-2026-145693
- Cluster count: 5
- Article count: 13
- Cohesion: 0.33
- Shared strong signals: CVE-2026-145693
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, zero_day
  - affected_products: Azure
  - cve_ids: CVE-2026-145693, CVE-2026-139934, CVE-2026-42897
  - urgency_signals: actively_exploited, zero_day, no_patch_yet, preauth_unauth
- Cluster IDs: a2d274da21, 57a7d08831, ae8b5d2517, b92177540d, c00d32730e
- Links:
  - https://socradar.io/blog/exchange-owa-cve-2026-145693/#new_tab
  - https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
  - https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693
  - https://www.rapid7.com/blog/post/em-patch-tuesday-december-2026
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136558
  - https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/

### Palo Alto Networks active exploitation
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 4
- Article count: 50
- Cohesion: 0.258
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Palo Alto Networks
  - cve_ids: CVE-2026-105519, CVE-2026-0342
  - urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- Cluster IDs: c454eb676d, d2477290bf, 1872886e9a, 2f127518b9
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://isc.sans.edu/diary/rss/33600
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerability-impacting-aspnet-and-net-framework-requires-immediate-patching
  - https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/
  - https://www.silentpush.com/blog/cve-2026-142748-nemesiis-exposed-aspnet-pages/
  - https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/
  - https://trustedsec.com/blog/nemesiis-detection-and-response
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.zscaler.com/blogs/security-research/cve-2026-142748-pre-authentication-remote-code-execution-iis-and-asp-net
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.aikido.dev/blog/nemesiis
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/10/nemesiis-cve-2026-142748-exploitation/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
  - https://gbhackers.com/critical-fortinet-fortimanager-vulnerability/
  - https://securityaffairs.com/205197/hacking/fortinet-fixes-critical-fortimanager-flaw-exploited-in-the-wild.html
  - https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/
  - https://www.bleepingcomputer.com/news/security/fortinet-warns-of-critical-fortimanager-flaw-exploited-in-attacks/
  - https://www.securityweek.com/fortinet-warns-of-exploited-fortimanager-vulnerability/
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-291
  - https://security.paloaltonetworks.com/CVE-2026-0343
  - https://thehackernews.com/2026/12/palo-alto-networks-warns-of-exploited.html
  - https://cyber.gc.ca/en/alerts-advisories/palo-alto-networks-security-advisory-av26-1253
  - https://www.bleepingcomputer.com/news/security/new-palo-alto-networks-pan-os-flaw-actively-targeted-in-attacks/
  - https://security.paloaltonetworks.com/CVE-2026-0340

### Microsoft Windows exploitation (3 CVEs)
- Anchor signal: Microsoft Windows
- Theme key: microsoft-windows
- Cluster count: 7
- Article count: 39
- Cohesion: 0.36
- Shared strong signals: Microsoft Windows
- Member CVEs: CVE-2026-105519, CVE-2026-142748, CVE-2026-145705
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, ddos
  - affected_products: Microsoft Windows
  - cve_ids: CVE-2026-105519, CVE-2026-142748, CVE-2026-145705
  - urgency_signals: preauth_unauth, actively_exploited, critical_cvss
- Cluster IDs: c454eb676d, d2477290bf, 480a419669, a7feb3f394, c00d32730e, 658e861fe0, fd7e9d7703
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://isc.sans.edu/diary/rss/33600
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerability-impacting-aspnet-and-net-framework-requires-immediate-patching
  - https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/
  - https://www.silentpush.com/blog/cve-2026-142748-nemesiis-exposed-aspnet-pages/
  - https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/
  - https://trustedsec.com/blog/nemesiis-detection-and-response
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.zscaler.com/blogs/security-research/cve-2026-142748-pre-authentication-remote-code-execution-iis-and-asp-net
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.aikido.dev/blog/nemesiis
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/10/nemesiis-cve-2026-142748-exploitation/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
  - https://gbhackers.com/critical-fortinet-fortimanager-vulnerability/
  - https://securityaffairs.com/205197/hacking/fortinet-fixes-critical-fortimanager-flaw-exploited-in-the-wild.html
  - https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/
  - https://www.bleepingcomputer.com/news/security/fortinet-warns-of-critical-fortimanager-flaw-exploited-in-attacks/
  - https://www.securityweek.com/fortinet-warns-of-exploited-fortimanager-vulnerability/
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-291
  - https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
  - https://thehackernews.com/2026/12/iis2bleed-researchers-turn-75-rated.html
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134149
  - https://securityaffairs.com/205069/hacking/iis2bleed-how-an-http-2-crash-in-windows-became-remote-code-execution-on-iis.html
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/
  - https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1260
  - https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/

### Cisco active exploitation
- Anchor signal: Cisco
- Theme key: cisco
- Cluster count: 4
- Article count: 43
- Cohesion: 0.245
- Shared strong signals: Cisco
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Cisco
  - cve_ids: CVE-2026-131530
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: c454eb676d, ece1594d41, ae8b5d2517, f2973d41e5
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://isc.sans.edu/diary/rss/33600
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerability-impacting-aspnet-and-net-framework-requires-immediate-patching
  - https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/
  - https://www.silentpush.com/blog/cve-2026-142748-nemesiis-exposed-aspnet-pages/
  - https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/
  - https://trustedsec.com/blog/nemesiis-detection-and-response
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.zscaler.com/blogs/security-research/cve-2026-142748-pre-authentication-remote-code-execution-iis-and-asp-net
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.aikido.dev/blog/nemesiis
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/10/nemesiis-cve-2026-142748-exploitation/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - https://gbhackers.com/critical-cisco-secure-email-gateway-vulnerability/
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW#new_tab
  - https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-snmpv3-qKEYvzsy?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20IOS%20and%20IOS%20XE%20Software%20SNMPv3%20Configuration%20Restriction%20Vulnerability%26vs_k=1
  - https://www.securityweek.com/cisco-warns-of-another-exploited-secure-email-gateway-vulnerability/
  - https://www.helpnetsecurity.com/2026/12/10/cve-2026-131530-cisco-email-gateway-exploitation/
  - https://blogs.jpcert.or.jp/en/2026/12/cjdoor.html
  - https://securityaffairs.com/205132/security/u-s-cisa-adds-whatsapp-linux-kernel-microsoft-net-framework-f5-and-cisco-secure-email-gateway-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://www.bleepingcomputer.com/news/security/cisco-warns-of-new-secure-email-gateway-zero-day-exploited-in-attacks/

### Linux kernel active exploitation
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 4
- Article count: 18
- Cohesion: 0.206
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_industries: telecommunications
  - affected_products: Linux kernel, Anthropic/Claude
  - tools_used: Android
  - urgency_signals: preauth_unauth, actively_exploited
- Cluster IDs: ece1594d41, e6d3825450, d0a0952e03, 25779ecf76
- Links:
  - https://gbhackers.com/critical-cisco-secure-email-gateway-vulnerability/
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW#new_tab
  - https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-snmpv3-qKEYvzsy?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20IOS%20and%20IOS%20XE%20Software%20SNMPv3%20Configuration%20Restriction%20Vulnerability%26vs_k=1
  - https://www.securityweek.com/cisco-warns-of-another-exploited-secure-email-gateway-vulnerability/
  - https://www.helpnetsecurity.com/2026/12/10/cve-2026-131530-cisco-email-gateway-exploitation/
  - https://blogs.jpcert.or.jp/en/2026/12/cjdoor.html
  - https://securityaffairs.com/205132/security/u-s-cisa-adds-whatsapp-linux-kernel-microsoft-net-framework-f5-and-cisco-secure-email-gateway-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://asec.ahnlab.com/en/96989/
  - https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
  - https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html
  - https://www.securityweek.com/linux-kernel-flaw-targeted-in-llm-assisted-attacks-added-to-cisa-kev/
  - https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html
  - https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html

### CVE-2026-147577 exploitation activity
- Anchor signal: CVE-2026-147577
- Theme key: cve-2026-147577
- Cluster count: 2
- Article count: 15
- Cohesion: 0.308
- Shared strong signals: CVE-2026-147577
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - cve_ids: CVE-2026-147577
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: d2477290bf, e310cb2c65
- Links:
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
  - https://gbhackers.com/critical-fortinet-fortimanager-vulnerability/
  - https://securityaffairs.com/205197/hacking/fortinet-fixes-critical-fortimanager-flaw-exploited-in-the-wild.html
  - https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/
  - https://www.bleepingcomputer.com/news/security/fortinet-warns-of-critical-fortimanager-flaw-exploited-in-attacks/
  - https://www.securityweek.com/fortinet-warns-of-exploited-fortimanager-vulnerability/
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-291
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-290

### CVE-2026-136858 exploitation activity
- Anchor signal: CVE-2026-136858
- Theme key: cve-2026-136858
- Cluster count: 2
- Article count: 15
- Cohesion: 0.292
- Shared strong signals: CVE-2026-136858
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - cve_ids: CVE-2026-136858
  - urgency_signals: actively_exploited
- Cluster IDs: d2477290bf, a3d6d8e59a
- Links:
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
  - https://gbhackers.com/critical-fortinet-fortimanager-vulnerability/
  - https://securityaffairs.com/205197/hacking/fortinet-fixes-critical-fortimanager-flaw-exploited-in-the-wild.html
  - https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/
  - https://www.bleepingcomputer.com/news/security/fortinet-warns-of-critical-fortimanager-flaw-exploited-in-attacks/
  - https://www.securityweek.com/fortinet-warns-of-exploited-fortimanager-vulnerability/
  - https://fortiguard.fortinet.com/psirt/FG-IR-26-291
  - https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1224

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

### zero day targeting Microsoft SharePoint
- Anchor signal: Microsoft SharePoint
- Theme key: microsoft-sharepoint
- Cluster count: 2
- Article count: 6
- Cohesion: 0.2
- Shared strong signals: Microsoft SharePoint
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day
  - affected_products: Microsoft SharePoint
  - urgency_signals: zero_day
- Cluster IDs: 30f04b27c2, b92177540d
- Links:
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136558
  - https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog

### CVE-2026-123633 exploitation activity
- Anchor signal: CVE-2026-123633
- Theme key: cve-2026-123633
- Cluster count: 2
- Article count: 7
- Cohesion: 0.325
- Shared strong signals: CVE-2026-123633
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634
- Cluster IDs: e6d3825450, ec2d838b3e
- Links:
  - https://asec.ahnlab.com/en/96989/
  - https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
  - https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html
  - https://www.securityweek.com/linux-kernel-flaw-targeted-in-llm-assisted-attacks-added-to-cisa-kev/
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-06
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20nginx%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1

## Forward signals

### Novelty
- Novel cves: 20
  - CVE-2026-105519 (first seen via Unit 42 at 2026-12-10T18:07:29+00:00, cluster c454eb676d)
  - CVE-2026-105519 (first seen via Security Risk Advisors at 2026-12-10T21:23:26+00:00, cluster d2477290bf)
  - CVE-2026-56164 (first seen via Google Cloud Threat Intelligence at 2026-12-10T10:00:00+00:00, cluster 30f04b27c2)
  - CVE-2026-129747 (first seen via Security Affairs at 2026-12-09T08:09:28+00:00, cluster b92177540d)
  - CVE-2026-134908 (first seen via Security Affairs at 2026-12-09T08:09:28+00:00, cluster b92177540d)
  - CVE-2026-105819 (first seen via CISA Advisories at 2026-12-10T12:00:00+00:00, cluster 08e72f13cf)
  - CVE-2026-112350 (first seen via CISA Advisories at 2026-12-10T12:00:00+00:00, cluster 08e72f13cf)
  - CVE-2026-112351 (first seen via CISA Advisories at 2026-12-10T12:00:00+00:00, cluster 08e72f13cf)
  - CVE-2026-112352 (first seen via CISA Advisories at 2026-12-10T12:00:00+00:00, cluster 08e72f13cf)
  - CVE-2026-119676 (first seen via CISA Advisories at 2026-12-10T12:00:00+00:00, cluster 08e72f13cf)
  - CVE-2026-93632 (first seen via Rapid7 at 2026-12-10T13:13:46+00:00, cluster 900ac5a4d8)
  - CVE-2026-93643 (first seen via Rapid7 at 2026-12-10T13:13:46+00:00, cluster 900ac5a4d8)
  - CVE-2026-93644 (first seen via Rapid7 at 2026-12-10T13:13:46+00:00, cluster 900ac5a4d8)
  - CVE-2026-93646 (first seen via Rapid7 at 2026-12-10T13:13:46+00:00, cluster 900ac5a4d8)
  - CVE-2026-105519 (first seen via Microsoft Security Update Guide at 2026-12-10T16:00:00+00:00, cluster a7feb3f394)
  - CVE-2026-118155 (first seen via Microsoft Security Update Guide at 2026-12-10T16:00:00+00:00, cluster 233c1f5a79)
  - CVE-2026-118158 (first seen via Microsoft Security Update Guide at 2026-12-10T16:00:00+00:00, cluster 233c1f5a79)
  - CVE-2026-132569 (first seen via Microsoft Security Update Guide at 2026-12-10T16:00:00+00:00, cluster 233c1f5a79)
  - CVE-2026-132570 (first seen via Microsoft Security Update Guide at 2026-12-10T16:00:00+00:00, cluster 233c1f5a79)
  - CVE-2026-132571 (first seen via Microsoft Security Update Guide at 2026-12-10T16:00:00+00:00, cluster 233c1f5a79)
- Novel actors: 1
  - UNC6851 (first seen via Google Cloud Threat Intelligence at 2026-12-10T10:00:00+00:00, cluster 30f04b27c2)
- Novel products: 0

### Velocity bursts (6)
- **NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited**
  - Cluster: c454eb676d
  - Sources in window: 3
  - Window hours: 2.1
  - Cohort count: 9
- **Critical Cisco Secure Email Gateway Vulnerability Actively Exploited in the Wild**
  - Cluster: ece1594d41
  - Sources in window: 3
  - Window hours: 1.9
  - Cohort count: 4
- **🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface**
  - Cluster: d2477290bf
  - Sources in window: 3
  - Window hours: 2.2
  - Cohort count: 4
- **CVE-2026-85259: Gemini CLI Triage Flaw Lets Issue Authors Run Code in GitHub Actions**
  - Cluster: 314450241c
  - Sources in window: 3
  - Window hours: 4.3
  - Cohort count: 4
- **CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)**
  - Cluster: 1872886e9a
  - Sources in window: 3
  - Window hours: 0.9
  - Cohort count: 3
- **IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers**
  - Cluster: 480a419669
  - Sources in window: 3
  - Window hours: 5.2
  - Cohort count: 3

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-105519 + Cisco (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-105519 + F5 BIG-IP (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-105519 + Linux kernel (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-105519 + Microsoft Windows (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-105519 + Palo Alto Networks (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + Cisco (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + F5 BIG-IP (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + Linux kernel (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + Microsoft Windows (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + Palo Alto Networks (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Cisco (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + F5 BIG-IP (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Linux kernel (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Windows (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Palo Alto Networks (cluster c454eb676d, first observation: True)

### Drift (1)
- **ShinyHunters** (cluster c4332cd177)
  - New industries: manufacturing_industrial
  - New products: (none)
  - Prior top industries: financial_services, government, healthcare
  - Prior top products: Android, Anthropic/Claude, OpenAI/ChatGPT

### Persistence (15)
- actor_attribution: ShinyHunters (weeks observed: 14, cluster c4332cd177)
- cve_ids: CVE-2026-23871 (weeks observed: 4, cluster c454eb676d)
- cve_ids: CVE-2026-123007 (weeks observed: 4, cluster e6d3825450)
- cve_ids: CVE-2026-123633 (weeks observed: 4, cluster e6d3825450)
- cve_ids: CVE-2026-123634 (weeks observed: 4, cluster e6d3825450)
- cve_ids: CVE-2026-76461 (weeks observed: 4, cluster f2973d41e5)
- cve_ids: CVE-2026-114938 (weeks observed: 4, cluster f141144f63)
- cve_ids: CVE-2026-119618 (weeks observed: 4, cluster 25779ecf76)
- cve_ids: CVE-2026-113425 (weeks observed: 3, cluster e6d3825450)
- cve_ids: CVE-2026-121810 (weeks observed: 3, cluster e6d3825450)
- cve_ids: CVE-2026-120705 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-129243 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-132165 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-136716 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-76519 (weeks observed: 3, cluster f2973d41e5)

### Tier inversion (10)
- **IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers**
  - Cluster: 480a419669
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-134149, CVE-2026-135308, CVE-2026-145705
- **CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package**
  - Cluster: be0916b3f6
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-146623, CVE-2026-146624
- **CVE-2026-85259: Gemini CLI Triage Flaw Lets Issue Authors Run Code in GitHub Actions**
  - Cluster: 314450241c
  - Primary source: StepSecurity
  - Strong signals: CVE-2026-85259
- **CVE-2026-105519 Microsoft Internet Information Services Remote Code Execution Vulnerability**
  - Cluster: a7feb3f394
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-105519
- **CVE-2026-118158 Microsoft Exchange Server Remote Code Execution Vulnerability**
  - Cluster: 233c1f5a79
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-118155, CVE-2026-118158, CVE-2026-132569, CVE-2026-132570, CVE-2026-132571, CVE-2026-132572, CVE-2026-132573, CVE-2026-132575, CVE-2026-132576, CVE-2026-132577, CVE-2026-132578, CVE-2026-139917, CVE-2026-139921
- **Authentication bypass in administrative interface**
  - Cluster: e310cb2c65
  - Primary source: Fortinet PSIRT
  - Strong signals: CVE-2026-147577
- **CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)**
  - Cluster: 2f127518b9
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0340
- **CVE-2026-145713 Microsoft AutoUpdate (MAU) Elevation of Privilege Vulnerability**
  - Cluster: 9432c7ac05
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-145713
- **CVE-2026-145712 Windows Distributed File System (DFS) Elevation of Privilege Vulnerability**
  - Cluster: 22548ac4d9
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-109458, CVE-2026-135315, CVE-2026-145712
- **CVE-2026-145711 Windows Admin Center Elevation of Privilege Vulnerability**
  - Cluster: 753df3bce1
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-145711

## Clusters

### Cluster c454eb676d — score 73

- Title: NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-10T18:07:29+00:00
- Link: https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
- Fetch status: ok
- Member count: 30
- Corroborating source count: 26
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government
- affected_products: Cisco, F5 BIG-IP, Linux kernel, Microsoft Windows, Palo Alto Networks
- cve_ids: CVE-2026-105519, CVE-2026-131530, CVE-2026-142748, CVE-2026-144435, CVE-2026-145705, CVE-2026-23871, CVE-2026-52910
- urgency_signals: actively_exploited, critical_cvss, emergency_patch, no_patch_yet, poc_available, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_1_offensive_research, tier_1_primary_research, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Palo Alto Networks, Microsoft Windows
- cve_ids: CVE-2026-142748
- urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_primary_research

#### Summary

```
Analysis of CVE-2026-142748 (NemesIIS), a critical unauthenticated RCE flaw in Microsoft IIS .NET Framework. Read the analysis and patching guidance. The post NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center High Profile Threats Vulnerabilities Vulnerabilities NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited 11 min read Related Products Advanced DNS Security Advanced IP Defense Advanced Threat Prevention Advanced URL Filtering Cloud-Delivered Security Services Cortex Cortex Agentic Endpoint Security Cortex Cloud Cortex XDR Cortex Xpanse Cortex XSIAM Idira Next-Generation Firewall Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Unit 42 Published: December 10, 2026 Categories: High Profile Threats Vulnerabilities Tags: .NET Framework HTTP Remote Code Execution Web server Windows Share Executive Summary Microsoft disclosed and provided a patch for CVE-2026-142748 on Dec. 8, 2026. This is an unauthenticated remote code execution vulnerability in .NET Framework 3.5, 4.6.2–4.7.2, 4.8, and 4.8.1 across supported Windows 10 (1607, 1809, 21H2, 22H2), Windows 11 (23H2–26H2) and Windows Server 2016–2025 systems. Palo Alto Networks detected exploitation attempts in-the-wild within hours of public disclosure, with exploitation proofs-of-concept (PoCs) now public. These PoCs work through ASP.NET on .NET Framework, typically hosted on Microsoft IIS, which is Microsoft’s Windows web application stack. The vulnerability requires only that a remote attacker send a crafted HTTP GET request to execute arbitrary code on a vulnerable server. .NET Framework on Microsoft IIS has a broad deployment footprint. In the week before Microsoft released the patch on Dec. 8 (Dec. 2–8, 2026), Cortex Xpanse observed more than 1.2 million internet-exposed ASP.NET instances across about 869,000 IP addresses, running a .NET Framework version line affected by CVE-2026-142748. Of these instances, about 1.1 million (more than 90%) were also identified as Microsoft IIS. These instances are potentially vulnerable depending on patch level and application configuration. I n accordance with Microsoft’s recommended remediation actions, we recommend that affected network owners immediately apply the provided patch and continue monitoring Microsoft’s disclosure for the latest information. We will update this threat brief separately from Microsoft’s mitigation recommendations. This threat brief will discuss the vulnerability, provide threat hunting guidance and offer actionable steps defenders can take to monitor for exploitation activity in their environments. Palo Alto Networks customers receive protections from and mitigations for CVE-2026-142748 in the following ways: Next-Generation Firewall with the Advanced Threat Prevention subscription Advanced URL Filtering , Advanced DNS Security and Advanced IP Defense Idira Endpoint Privilege Manager (EPM) ​​Cortex Agentic Endpoint Security Cortex XDR and XSIAM Cortex Xpanse Cortex Cloud Cortex Cloud Agentic AI Customers can enable alerting on this risk by ensuring that the Microsoft IIS Web Server Attack Surface Rule is enabled in Cortex Xpanse. Unit 42 Threat Intel Services are designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. The Unit 42 Incident Response team can also be engaged to help with a compromise or to provide a proactive assessment to lower your risk. Vulnerabilities Discussed CVE-2026-142748 Details of the Vulnerability CVE-2026-142748 (aka NemesIIS) is a critical (CVSS 9.8) pre-authentication code-injection vulnerability. It affects classic ASP.NET on .NET Framework 3.5, 4.6.2–4.7.2, 4.8, and 4.8.1 across supported Windows 10 (1607, 1809, 21H2, 22H2), Windows 11 (23H2–26H2) and Windows Server 2016–2025 systems. As the flaw lives in the built-in IIS and ASP.NET request pipeline rather than a specific application, default Windows servers with IIS and classic ASP.NET (.NET Framework) enabled are vulnerable out of the box. This flaw could potentially expose internet-facing infrastructure such as Exchange, Share
```

#### Corroborating sources (26)

- **Unit 42** (threat_research_primary)
  - Title: NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited
  - Published: 2026-12-10T18:07:29+00:00
  - Link: https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - Summary: Analysis of CVE-2026-142748 (NemesIIS), a critical unauthenticated RCE flaw in Microsoft IIS .NET Framework. Read the analysis and patching guidance. The post NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited appeared first on Unit 42 .
- **Kaspersky Securelist** (threat_research_primary)
  - Title: Critical RCE vulnerability in Microsoft IIS ASP.NET (CVE-2026-142748)
  - Published: 2026-12-10T14:00:31+00:00
  - Link: https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - Summary: Analysis of the critical NemesIIS RCE vulnerability (CVE-2026-142748, CVSS 9.8) in .NET Framework-based ASP.NET: affected IIS and Windows Server versions, attack mechanics, and detection methods.
- **Expel** (detection_response_operations)
  - Title: NemesIIS (CVE-2026-142748): Pre-auth RCE in IIS and ASP.NET
  - Published: 2026-12-09T19:46:27+00:00
  - Link: https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - Summary: NemesIIS is a critical flaw in classic ASP.NET on IIS that Microsoft patched December 8. A public PoC exists, and Expel is seeing related activity.
- **Rapid7** (offensive_vulnerability_research)
  - Title: NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution In Microsoft .NET Framework
  - Published: 2026-12-09T10:44:57+00:00
  - Link: https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - Summary: Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748 , a critical code injection vulnerability affecting ASP.NET on Microsoft .NET Framework. The vulnerability, dubbed NemesIIS, has a CVSSv3.1 score of 9.8 and is classified as improper control of generation of code ( CWE-94 ). An unauthenticated attacker can send a specially crafted HTTP request to an affected application that uses ASP.NET runtime compilation, and execute code with the permissions of the web application, without user interaction. CVE-2026-142748 was added to CISA KEV on December 9, 2026. The issue is in the ASP.NET runtime compilation pipeline rather than a specific application. Microsoft notes that third-party applications and frameworks that use this pipeline may also be affected. Microsoft's CVE FAQ states that .NET 5+ and .NET Core are not affected. Searchlight Cyber separately identifies ASP.NET Core as outside the vulnerability's scope. Microsoft's December 8 advisory states t
- **SANS Internet Storm Center** (government_authoritative)
  - Title: NemesIIS Update: What are our honeypots seeing so far (CVE-2026-142748), (Thu, Dec 10th)
  - Published: 2026-12-10T20:25:34+00:00
  - Link: https://isc.sans.edu/diary/rss/33600
  - Summary: UPDATE: Microsoft just released a new, out-of-band patch for IIS. This patch *sounds* more like an update to IIS2BLEED than a variation of NemesIIS. BUT... Microsoft states that this issue is already exploited. This is a new vulnerability with new CVE number CVE-2026-105519.
- **CISA Advisories** (government_authoritative)
  - Title: Critical Vulnerability Impacting ASP.NET and .NET Framework Requires Immediate Patching
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerability-impacting-aspnet-and-net-framework-requires-immediate-patching
  - Summary: Purpose CISA strongly urges organizations to patch a critical vulnerability affecting ASP.NET on Microsoft .NET Framework hosted on Internet Information Services (IIS). CVE-2026-142748 , known as “NemesIIS,” is a code-injection vulnerability that can allow unauthenticated remote code execution by sending a specially crafted HTTP request to an affected IIS/ASP.NET server, including default applications. Successful exploitation of this vulnerability could result in cyber threat actors stealing data and causing disruptions to online services. This vulnerability is present in the following .NET Framework versions, depending on the underlying Windows release: .NET Framework 3.5, 4.6.2, 4.7, 4.7.1, 4.7.2, 4.8, and 4.8.1. Consult Microsoft’s guidance, .NET Framework Remote Code Execution Vulnerability , for additional information on identifying affected versions and security updates. CISA added CVE-2026-142748 to its Known Exploited Vulnerabilities (KEV) Catalog on Dec. 9, 2026. Actions to Ta
- **Elastic Security Labs** (detection_response_operations)
  - Title: Beyond the exploit: Hunting NemesIIS post-exploitation in the wild
  - Published: 2026-12-10T20:00:00+00:00
  - Link: https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - Summary: Following widespread NemesIIS (CVE-2026-142748) exploitation attempts, Elastic Security Labs examines observed post-exploitation activity and shares practical hunting queries, indicators of compromise, and guidance for ASP.NET machine-key recovery.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Microsoft Patches Critical ASP.NET Flaw (9.8) Enabling Unauthenticated RCE via One HTTP Request
  - Published: 2026-12-09T06:42:54+00:00
  - Link: https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - Summary: A critical vulnerability in classic ASP.NET, the web framework that runs on the .NET Framework, allows attackers to run code without logging in on unpatched Internet Information Services (IIS) servers that have ASP.NET enabled. Microsoft fixed the flaw, tracked as CVE-2026-142748 and called NemesIIS, in yesterday's monthly security updates. The researchers have since published full technical
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - Title: Red Cell Alert: NemesIIS (CVE-2026-142748)
  - Published: 2026-12-10T16:49:13+00:00
  - Link: https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - Summary: Summary Severity: Critical (CVSS 9.8). Actively exploited. Patch internet-facing IIS servers now and check them for compromise. NemesIIS (CVE-2026-142748) is a pre-authentication remote code execution flaw in Microsoft IIS with ASP.NET on .NET Framework. One crafted HTTP request lets an unauthenticated attacker run commands on the server as the IIS application pool account. A default IIS install with ASP.NET enabled is vulnerable; no custom application is needed. Microsoft released fixes on 8 December 2026. Mass exploitation began on 9 December, and CISA has added the flaw to its Known
- **Arctic Wolf** (detection_response_operations)
  - Title: NemesIIS (CVE-2026-142748), Unauthenticated Remote Code Execution in ASP.NET on .NET Framework, Exploited Within Hours of Disclosure
  - Published: 2026-12-09T23:29:40+00:00
  - Link: https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/
  - Summary: Executive Summary Arctic Wolf has observed successful exploitation of CVE-2026-142748 (NemesIIS), a critical-severity vulnerability impacting the ASP.NET component of the .NET Framework. Following successful exploitation, threat actors have executed commands to enumerate compromised systems, attempted to retrieve ASP.NET machine key configurations, and searched for credentials, API keys, and other sensitive information. On December 8, 2026, ... NemesIIS (CVE-2026-142748), Unauthenticated Remote Code Execution in ASP.NET on .NET Framework, Exploited Within Hours of Disclosure
- **Silent Push** (threat_research_primary)
  - Title: NemesIIS: Which of your IIS assets are exposed to CVE-2026-142748?
  - Published: 2026-12-10T22:27:11+00:00
  - Link: https://www.silentpush.com/blog/cve-2026-142748-nemesiis-exposed-aspnet-pages/
  - Summary: Microsoft patched CVE-2026-142748 on 8 December 2026, and exploitation was already underway when the patch … The post NemesIIS: Which of your IIS assets are exposed to CVE-2026-142748? appeared first on Silent Push .
- **Cisco Talos** (threat_research_primary)
  - Title: CVE-2026-142748 (NemesIIS) and CVE-2026-145705 (IIS2Bleed)
  - Published: 2026-12-10T00:22:19+00:00
  - Link: https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/
  - Summary: Cisco Talos is tracking two of the vulnerabilities that were disclosed and patched by Microsoft on December 8th 2026.
- **TrustedSec** (detection_response_operations)
  - Title: NemesIIS: CVE-2026-142748, Detection, and Response
  - Published: 2026-12-10T05:00:00+00:00
  - Link: https://trustedsec.com/blog/nemesiis-detection-and-response
  - Summary: <p>NemesIIS allows an unauthenticated attacker to execute code through ASP.NET Framework's runtime compilation pipeline. A single crafted HTTP request can cause the server to compile attacker-controlled source and run…</p>
- **Wiz Research** (cloud_identity_infrastructure)
  - Title: NemesIIS - Critical ASP.NET Remote Code Execution Vulnerability (CVE-2026-142748): Everything you need to know
  - Published: 2026-12-09T11:55:05+00:00
  - Link: https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - Summary: Detect and mitigate NemesIIS (CVE-2026-142748): A remote code execution vulnerability in Microsoft .NET Framework runtime compilation.
- **Zscaler Blog** (vendor_research_secondary)
  - Title: CVE-2026-142748: Pre-Authentication Remote Code Execution in IIS and ASP.NET Framework
  - Published: 2026-12-10T02:01:19+00:00
  - Link: https://www.zscaler.com/blogs/security-research/cve-2026-142748-pre-authentication-remote-code-execution-iis-and-asp-net
  - Summary: IntroductionZscaler ThreatLabz is tracking active exploitation of CVE-2026-142748, also referred to as NemesIIS, a newly documented pre-authentication remote code execution vulnerability affecting Microsoft .NET Framework ASP.NET applications hosted on Internet Information Services (IIS). Microsoft publicly disclosed and released a patch for the vulnerability on December 8, 2026.At the time of publication, Searchlight Cyber researchers have released a detailed technical write-up, a public proof-of-concept exploit is reported to exist, and GreyNoise has reported in-the-wild exploitation attempts. Zscaler MDR has also detected widespread exploitation activity associated with CVE-2026-142748 across multiple customer environments.CVE-2026-142748 is rated Critical by Microsoft and has a CVSS 3.1 score of 9.8. Successful exploitation allows an unauthenticated remote attacker to execute code on a vulnerable Windows server by sending a crafted HTTP request to an affected IIS-hosted ASP.NET Fra
- **NCSC UK** (government_authoritative)
  - Title: Active exploitation of vulnerability affecting Microsoft .NET Framework ASP.NET
  - Published: 2026-12-09T12:00:00+00:00
  - Link: https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - Summary: The NCSC is urging UK organisations to take immediate action to mitigate CVE-2026-142748, a critical vulnerability affecting Microsoft .NET Framework ASP.NET.
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: AL26-030 - Critical vulnerability impacting Microsoft .NET Framework and ASP.NET - CVE-2026-142748
  - Published: 2026-12-09T16:00:36+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
- **Huntress** (detection_response_operations)
  - Title: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET
  - Published: 2026-12-10T04:00:00+00:00
  - Link: https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- **Sophos X-Ops** (detection_response_operations)
  - Title: NemesIIS (CVE-2026-142748) exploitation targets ASP.NET machine keys
  - Published: 2026-12-09T00:00:00+00:00
  - Link: https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - Summary: The keys could allow attackers to execute code even on patched systems Categories: Threat Research Tags: IIS, ASP.NET, NemesIIS
- **Security Risk Advisors** (detection_response_operations)
  - Title: Attackers Exploit Critical ASP.NET Flaw on Internet-Facing IIS Servers (CVE-2026-142748)
  - Published: 2026-12-09T21:07:09+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - Summary: CVE-2026-142748 (NemesIIS) is under active exploitation. A web request can run code on vulnerable classic http://ASP.NET servers without a login. Patch .NET Framework, restart IIS hosts, and check for web shells or credential access. ASP.NET Core is unaffected. The post Attackers Exploit Critical ASP.NET Flaw on Internet-Facing IIS Servers (CVE-2026-142748) appeared first on Security Risk Advisors .
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-142748 .NET Framework Remote Code Execution Vulnerability
  - Published: 2026-12-09T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - Summary: Removed incorrectly added rows from the Security Updates table. This is an informational change only.
- **Aikido Security** (software_supply_chain)
  - Title: NemesIIS: Critical IIS and ASP.NET RCE, affected versions and how to fix it (CVE-2026-142748)
  - Published: 2026-12-09T02:09:00+00:00
  - Link: https://www.aikido.dev/blog/nemesiis
  - Summary: NemesIIS (CVE-2026-142748) lets one unauthenticated request run code on IIS with ASP.NET. See affected Windows and .NET Framework versions and how to fix it. Category: Vulnerabilities & Threats
- **GreyNoise** (cloud_identity_infrastructure)
  - Title: ThreatWatch: NemesIIS (CVE-2026-142748) Tracker
  - Published: 2026-12-09T00:00:00+00:00
  - Link: https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - Summary: GreyNoise is tracking threat activity assessed to be related to CVE-2026-142748, also known as NemesIIS: IPs targeting the vulnerability, IPs focused on Microsoft IIS and Exchange, and the disclosure timeline.
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Attackers hit IIS servers via NemesIIS, steal keys that outlast the patch (CVE-2026-142748)
  - Published: 2026-12-10T12:24:19+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/10/nemesiis-cve-2026-142748-exploitation/
  - Summary: As predicted, it didn’t take long for opportunistic attackers to start probing and lobbing NemesIIS (CVE-2026-142748) exploits at vulnerable internet-facing hosts. Exploitation attempts began less than a day after Microsoft released fixes for the critical ASP.NET flaw, with some attackers going after machine keys and other secrets that will let them return even after the servers are patched. About NemesIIS (CVE-2026-142748) CVE-2026-142748 chains three logic flaws to achieve remote code execution, and a single crafted, … More → The post Attackers hit IIS servers via NemesIIS, steal keys that outlast the patch (CVE-2026-142748) appeared first on Help Net Security .
- **ThreatMon** (vendor_research_secondary)
  - Title: NemesIIS (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705): IIS RCE Flaws Explained
  - Published: 2026-12-09T21:36:21+00:00
  - Link: https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - Summary: Blog NemesIIS (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705): IIS RCE Flaws Explained Microsoft has fixed two new vulnerabilities that affect Windows web servers running IIS: NemesIIS (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705). Both fixes were released on December 8, 2026, but they ship in separate updates, so installing only one of them leaves the server exposed to the other. […] The post NemesIIS (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705): IIS RCE Flaws Explained appeared first on ThreatMon .
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Critical Microsoft 'NemesIIS' Flaw Under Active Exploitation
  - Published: 2026-12-09T22:52:05+00:00
  - Link: https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - Summary: CVE-2026-142748, a remote code execution flaw affecting Microsoft's Internet Information Services (IIS), could have a broad reach across the tech ecosystem.

### Cluster a2d274da21 — score 56

- Title: Actively Exploited Exchange OWA Flaw CVE-2026-145693 Has No Patch; CISA Sets December 10 Remediation Deadline
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-08T19:43:18+00:00
- Link: https://socradar.io/blog/exchange-owa-cve-2026-145693/#new_tab
- Fetch status: ok
- Member count: 6
- Corroborating source count: 5
- Strong signals: CVE-2026-145693

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng, zero_day
- affected_industries: aviation_defense, financial_services, government, telecommunications
- affected_products: Azure
- cve_ids: CVE-2026-139934, CVE-2026-145693, CVE-2026-42897
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, poc_available, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: phishing_social_eng, zero_day, active_exploitation
- affected_industries: financial_services, government, telecommunications, aviation_defense
- affected_products: Azure
- cve_ids: CVE-2026-145693, CVE-2026-139934, CVE-2026-42897
- urgency_signals: actively_exploited, zero_day, no_patch_yet, poc_available, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
CVE-2026-145693: an actively exploited XSS in Exchange OWA, CVSS 9.3, no authentication needed and no patch available. CISA's KEV deadline is December 10. The only control is the interim CSP mitigation via the EM Service. #ThreatIntel #Exchange The post Actively Exploited Exchange OWA Flaw CVE-2026-145693 Has No Patch; CISA Sets December 10 Remediation Deadline appeared first on Security Risk Advisors .
```

#### Full body

```
Dec 8, 2026 8 Mins Read Summarize with: Exchange OWA Flaw CVE-2026-145693: Exploited Before Microsoft’s Fix Microsoft has confirmed active attacks on CVE-2026-145693, a zero-day affecting Outlook Web Access (OWA) in self-hosted Exchange Server deployments, and a permanent fix has not shipped . One malicious message, viewed in the webmail client under conditions Microsoft has not detailed, can execute the sender’s script inside the reader’s session. The sender needs no account on the server. CISA listed the flaw in its Known Exploited Vulnerabilities (KEV) catalog on December 7, 2026, a day after Microsoft went public. Three days earlier, the catalog was updated with another exploited Microsoft flaw, CVE-2026-139934 in Azure API Management, which calls for credential rotation rather than a patch. On the Exchange side, a stopgap mitigation is the only protection for now, and admins should verify it is running rather than take it on faith. What Is CVE-2026-145693? CVE-2026-145693 (CVSS 9.3) is a cross-site scripting (XSS) flaw (CWE-79) in OWA, the webmail front end of on-premises Exchange Server. Microsoft classifies it as a spoofing vulnerability. The attack starts with an email and involves no credentials. Microsoft says script execution follows once the target views the message in OWA and “certain interaction conditions” are satisfied. SOCRadar Vulnerability Intelligence card for CVE-2026-145693 Microsoft has not said what those conditions are or where in the code the bug sits. Its Exchange Team guidance centers on the interim mitigation instead. Microsoft credits Proofpoint researcher Gregory Lesnewich with the discovery. Execution stays client-side, inside the reader’s browser tab. Microsoft does not claim server-side code execution, and nothing published so far points to one. Which Exchange Server Versions Are Exposed to CVE-2026-145693? Deployment Status What to Do Exchange Server Subscription Edition (SE), any update level Vulnerable; no security update yet Confirm the interim mitigation is applied; install the security update once Microsoft releases it Exchange Server 2016 and 2019 Out of support; Microsoft says to consider them permanently vulnerable Migrate to Exchange SE or Exchange Online Exchange Online Not affected No action needed Paid extended support for both older versions ran out in October 2026, so no fix is coming for them. Organizations still running them with OWA open to the internet are carrying this risk with no patch in sight. What Can Attackers Do With CVE-2026-145693? With script running in the session, the attacker can view the target’s inbox and send email under that person’s name, Microsoft says. In a mailbox that handles finance approvals, legal threads or executive correspondence, that kind of access is enough for data theft, convincing internal phishing and business email compromise . Earlier exploitation of a similar OWA flaw shows how far attackers can take this. In a July 2026 campaign tied to CVE-2026-42897, researchers documented OWAReaper , an implant living in the webmail session that held on to victims’ mailboxes through password resets and even device rebuilds. No such implant has been reported for CVE-2026-145693, but the precedent explains why a webmail XSS flaw rates 9.3. Who Is Exploiting the Exchange OWA Zero-Day? Microsoft’s advisory states only that “ Exploitation has been detected .” No attacker, target organization, industry or geography has been identified, and no validated public proof of concept (PoC) had surfaced as of December 8, 2026. The KEV entry confirms exploitation, not its scale. The flaw is the second exploited OWA zero-day in on-premises Exchange this year. CVE-2026-42897 surfaced in May and was patched on June 9, 2026. Victims of a July campaign built on it included government bodies, telecom carriers, financial firms, hospitality businesses and aerospace companies on both sides of the Atlantic. That activity was attributed to the Russia-linked group Microsoft tr
```

#### Corroborating sources (5)

- **Security Risk Advisors** (detection_response_operations)
  - Title: Actively Exploited Exchange OWA Flaw CVE-2026-145693 Has No Patch; CISA Sets December 10 Remediation Deadline
  - Published: 2026-12-08T19:43:18+00:00
  - Link: https://socradar.io/blog/exchange-owa-cve-2026-145693/#new_tab
  - Summary: CVE-2026-145693: an actively exploited XSS in Exchange OWA, CVSS 9.3, no authentication needed and no patch available. CISA's KEV deadline is December 10. The only control is the interim CSP mitigation via the EM Service. #ThreatIntel #Exchange The post Actively Exploited Exchange OWA Flaw CVE-2026-145693 Has No Patch; CISA Sets December 10 Remediation Deadline appeared first on Security Risk Advisors .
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
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145693 Microsoft Exchange Server Spoofing Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693
  - Summary: Added an FAQ explaining special circumstances regarding the installation of Exchange Subscription Edition (SE) Cumulative Update 1. Customer running Exchange Server should read this [Exchange Blog Post](https://techcommunity.microsoft.com/blog/exchange/released-exchange-subscription-edition-se-cumulative-update-1/4581076).

### Cluster d2477290bf — score 53

- Title: 🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-10T21:23:26+00:00
- Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
- Fetch status: ok
- Member count: 14
- Corroborating source count: 10
- Strong signals: CVE-2026-147577, Fortinet

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, credential_theft, ddos, ransomware_extortion
- affected_industries: government
- affected_products: Fortinet, Palo Alto Networks
- cve_ids: CVE-2026-0342, CVE-2026-105519, CVE-2026-136858, CVE-2026-147577
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: incident_report, news_report, vulnerability_disclosure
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
PSIRT Authentication bypass in administrative interface Summary An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests. This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise: IP: 166.88.100.226 13.193.195.208 96.126.191.254 107.149.105.246 Added file: /tmp/a_auth_keys.bak You can check it with the command: "diagnose system filesystem list tmp" Version Affected Solution FortiAnalyzer 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer 7.4 Not affected Not Applicable FortiAnalyzer 7.2 Not affected Not Applicable FortiAnalyzer Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer Cloud 7.4 Not affected Not Applicable FortiAnalyzer Cloud 7.2 Not affected Not Applicable FortiManager 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager 7.4 Not affected Not Applicable FortiManager 7.2 Not affected Not Applicable FortiManager Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager Cloud 7.4 Not affected Not Applicable FortiManager Cloud 7.2 Not affected Not Applicable Workaround: For FortiManager, you may add local-in policies to whitelist the IP addresses of administrators that are allowed to connect. Example: config system local-in-policy edit 1 set action accept set dport 443 set src next edit 2 set dport 443 next end Alternatively, set trusted hosts setting for ALL administrators to restrict access to this set of IPs. The FortiManager unit does not respond to administrative access attempts and cannot be pinged from any other hosts. If you leave even one administrator unrestricted, the unit accepts administrative access attempts on any interface that has administrative access enabled, potentially exposing the unit to attempts to gain unauthorized access Alternatively, disable HTTP or HTTPS interface. Acknowledgement Internally discovered and reported by Theo Leleu of Fortinet Product Security team. Virtual Patch No Timeline 2026-12-09: Initial publication IR Number FG-IR-26-290 Published Date Dec 9, 2026 Component GUI Severity Critical Discovered Internal Attack Type Unauthenticated Known Exploited Yes CVSSv3 Score 9.6 Impact Execute unauthorized code or commands CVE ID CVE-2026-147577 Download CVRF CSAF STIX
```

#### Corroborating sources (10)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface
  - Published: 2026-12-10T21:23:26+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-290#new_tab
  - Summary: CVE-2026-147577: an actively exploited unauthenticated auth bypass in the FortiManager and FortiAnalyzer admin interface, CVSS 9.6. Fixed in 8.0.3 and 7.6.9. Check /tmp/a_auth_keys.bak before you call a device clean. #ThreatIntel #Fortinet The post 🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface appeared first on Security Risk Advisors .
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Critical Fortinet FortiManager Authentication Bypass Vulnerability Actively Exploited in the Wild
  - Published: 2026-12-10T09:45:40+00:00
  - Link: https://gbhackers.com/critical-fortinet-fortimanager-vulnerability/
  - Summary: A serious authentication bypass vulnerability in the Fortinet FortiManager administrative interface has reportedly been exploited in the wild. The advisory, dated December 9, 2026, identifies this flaw as CVE-2026-147577 and assigns it a CVSS v3 score of 9.6. Although the same vulnerability also affects FortiAnalyzer, the advisory notes that exploitation has only been observed on […] The post Critical Fortinet FortiManager Authentication Bypass Vulnerability Actively Exploited in the Wild appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Fortinet Fixes Critical FortiManager Flaw Exploited in the Wild
  - Published: 2026-12-10T19:20:27+00:00
  - Link: https://securityaffairs.com/205197/hacking/fortinet-fixes-critical-fortimanager-flaw-exploited-in-the-wild.html
  - Summary: Fortinet patches an actively exploited critical flaw in FortiManager and FortiAnalyzer, urging users to update and check for compromise. Fortinet released security updates to address a critical vulnerability, tracked as CVE-2026-147577 (CVSS score 9.6), in FortiManager and FortiAnalyzer that attackers are already exploiting in the wild. The flaw allows unauthenticated attackers to execute unauthorized code […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Critical Fortinet Flaw Allowing Unauthenticated Code Execution Under Active Exploitation
  - Published: 2026-12-10T18:44:25+00:00
  - Link: https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html
  - Summary: A critical vulnerability impacting Fortinet FortiManager and FortiAnalyzer has come under active exploitation in the wild, the company has disclosed. Tracked as CVE-2026-147577 (CVSS score: 9.6), the flaw refers to a case of authentication bypass in the administrative interface. "An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Fortinet security advisory (AV26-1256) – Update 1
  - Published: 2026-12-10T18:27:30+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Four Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added four new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-0342 Palo Alto PAN-OS Improper Verification of Cryptographic Signature Vulnerability CVE-2026-105519 Microsoft Windows Improper Resolution of Path Equivalence Vulnerability CVE-2026-136858 JetBrains TeamCity Authorization Bypass Through User-Controlled Key Vulnerability CVE-2026-147577 Fortinet FortiAnalyzer and FortiManager Improper Authentication Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifica
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Fortinet, F5 and Palo Alto Networks confirm attacks on their products
  - Published: 2026-12-10T14:50:46+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/
  - Summary: NemesIIS isn’t the only vulnerability attackers are exploiting this week: Fortinet, F5, and Palo Alto Networks have all confirmed in-the-wild attacks on their products. Fortinet has flagged exploitation of CVE-2026-147577 in FortiManager. F5 has warned that its BIG-IP APM and AI Guardrails are under attack, and Palo Alto are trying to exploit an improper signature validation in PAN-OS. FortiManager targeted CVE-2026-147577 is an improper authentication vulnerability in FortiManager and FortiAnalyzer that may allow an unauthenticated … More → The post Fortinet, F5 and Palo Alto Networks confirm attacks on their products appeared first on Help Net Security .
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Fortinet warns of critical FortiManager flaw exploited in attacks
  - Published: 2026-12-10T17:14:11+00:00
  - Link: https://www.bleepingcomputer.com/news/security/fortinet-warns-of-critical-fortimanager-flaw-exploited-in-attacks/
  - Summary: Fortinet is warning customers that hackers are exploiting a critical authentication bypass vulnerability (CVE-2026-147577) in FortiManager and FortiAnalyzer. [...]
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Fortinet Warns of Exploited FortiManager Vulnerability
  - Published: 2026-12-10T11:32:54+00:00
  - Link: https://www.securityweek.com/fortinet-warns-of-exploited-fortimanager-vulnerability/
  - Summary: Tracked as CVE-2026-147577, the critical-severity improper authentication flaw can be exploited via crafted HTTP or HTTPS requests. The post Fortinet Warns of Exploited FortiManager Vulnerability appeared first on SecurityWeek .
- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Missing release of memory after effective lifetime in iked
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-291
  - Summary: CVSSv3 Score: 7.5 A Missing Release of Memory after Effective Lifetime[CWE-401] vulnerability in FortiOS may allow an unauthenticated attacker to cause a denial-of-service (DoS) via tcp requests, if IKE-over-TLS is enabled (disabled by default) Revised on 2026-12-10 00:00:00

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

### Cluster 480a419669 — score 37

- Title: IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-09T12:17:48+00:00
- Link: https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 4
- Strong signals: CVE-2026-145705, Microsoft Windows

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-134149, CVE-2026-135308, CVE-2026-145705
- urgency_signals: critical_cvss, preauth_unauth
- content_type: incident_report, news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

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

#### Corroborating sources (4)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers
  - Published: 2026-12-09T12:17:48+00:00
  - Link: https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
  - Summary: A high-severity vulnerability (CVE-2026-145705, CVSS 7.5 information disclosure / 9.8 full chain) was disclosed affecting Windows HTTP.sys and IIS servers across all supported Windows Server and desktop versions, allowing attackers to leak server memory and chain the exposed secrets into unauthenticated remote code execution. Due to the potential for full infrastructure compromise on internet-facing IIS […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: IIS2Bleed: Researchers Turn 7.5-Rated Windows Flaw Into Unauthenticated RCE on IIS Servers
  - Published: 2026-12-09T07:04:21+00:00
  - Link: https://thehackernews.com/2026/12/iis2bleed-researchers-turn-75-rated.html
  - Summary: A flaw in HTTP.sys, the Windows driver that answers web requests for IIS, can leak a server's memory to anyone who can reach it over the network. Researchers at the security companies HWG Sababa and Equixly demonstrated in a lab that the leak can expose an ASP.NET application's cryptographic keys, allowing an attacker to run commands without logging in. Microsoft fixed the flaw, tracked as
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134149 Windows Server Gateway Health Monitoring Service Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134149
  - Summary: Use after free in Windows Server Gateway Health Monitoring Service allows an authorized attacker to elevate privileges locally.
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: iis2bleed: how an HTTP/2 crash in Windows became remote code execution on IIS
  - Published: 2026-12-09T09:46:02+00:00
  - Link: https://securityaffairs.com/205069/hacking/iis2bleed-how-an-http-2-crash-in-windows-became-remote-code-execution-on-iis.html
  - Summary: Researchers turned a Windows http.sys crash, tracked as CVE-2026-145705 (iis2bleed), into remote code execution on IIS by leaking a machineKey. The iis2bleed vulnerability (CVE-2026-145705) turns a Windows Server crash flaw into a potential way to expose sensitive data from IIS websites. Researchers at HWG Sababa discovered in November that a single HTTP/2 request could crash […]

### Cluster ece1594d41 — score 36

- Title: Critical Cisco Secure Email Gateway Vulnerability Actively Exploited in the Wild
- Source: GBHackers (cyber_news_breach_reporting)
- Published: 2026-12-10T13:04:06+00:00
- Link: https://gbhackers.com/critical-cisco-secure-email-gateway-vulnerability/
- Fetch status: ok
- Member count: 11
- Corroborating source count: 8
- Strong signals: CVE-2026-131530, Cisco

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, web_shell_backdoor
- affected_products: Cisco, Linux kernel
- cve_ids: CVE-2026-131530, CVE-2026-23871
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Cisco
- cve_ids: CVE-2026-131530
- urgency_signals: actively_exploited, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Cisco has confirmed active exploitation of CVE-2026-131530, a code injection vulnerability in the Cisco Secure Email Gateway’s Anti-Spam engine. This flaw allows an unauthenticated remote attacker to execute commands with root privileges on an affected appliance. Cisco disclosed the vulnerability on December 9, 2026, after its Product Security Incident Response Team became aware of the […] The post Critical Cisco Secure Email Gateway Vulnerability Actively Exploited in the Wild appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
```

#### Corroborating sources (8)

- **GBHackers** (cyber_news_breach_reporting)
  - Title: Critical Cisco Secure Email Gateway Vulnerability Actively Exploited in the Wild
  - Published: 2026-12-10T13:04:06+00:00
  - Link: https://gbhackers.com/critical-cisco-secure-email-gateway-vulnerability/
  - Summary: Cisco has confirmed active exploitation of CVE-2026-131530, a code injection vulnerability in the Cisco Secure Email Gateway’s Anti-Spam engine. This flaw allows an unauthenticated remote attacker to execute commands with root privileges on an affected appliance. Cisco disclosed the vulnerability on December 9, 2026, after its Product Security Incident Response Team became aware of the […] The post Critical Cisco Secure Email Gateway Vulnerability Actively Exploited in the Wild appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **Security Risk Advisors** (detection_response_operations)
  - Title: Cisco Confirms Active Exploitation of Secure Email Gateway Flaw That Can Grant Root Access (CVE-2026-131530)
  - Published: 2026-12-10T21:22:25+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW#new_tab
  - Summary: Cisco confirms active exploitation of CVE-2026-131530. A crafted email can give an attacker root access to a vulnerable Secure Email Gateway before anyone opens it. Verify Anti-Spam engine 3.13.3-118 or later and check every cluster member for signs of compromise. The post Cisco Confirms Active Exploitation of Secure Email Gateway Flaw That Can Grant Root Access (CVE-2026-131530) appeared first on Security Risk Advisors .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Cisco Secure Email Gateway Flaw That Can Grant Full Root Access
  - Published: 2026-12-10T06:20:08+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html
  - Summary: Cisco has released security updates for a Critical-severity security flaw impacting Secure Email Gateway that has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-131530 (CVSS score: 6.5), is a case of code injection impacting the Anti-Spam engine of Cisco AsyncOS Software for Cisco Secure Email Gateway that could allow an unauthenticated, remote attacker to
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco IOS and IOS XE Software SNMPv3 Configuration Restriction Vulnerability
  - Published: 2026-12-10T22:30:25+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-snmpv3-qKEYvzsy?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20IOS%20and%20IOS%20XE%20Software%20SNMPv3%20Configuration%20Restriction%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the implementation of the Simple Network Management Protocol Version 3 (SNMPv3) feature of Cisco IOS Software and Cisco IOS XE Software could allow an authenticated, remote attacker to poll an affected device using SNMP, even if the device is configured to deny SNMP traffic from an unauthorized source or the SNMPv3 username is removed from the configuration. This vulnerability exists because of the way that the SNMPv3 configuration is stored in the Cisco IOS Software and Cisco IOS XE Software startup configuration. An attacker could exploit this vulnerability by polling an affected device from a source address that should have been denied. A successful exploit could allow the attacker to perform SNMP operations from a source that should be denied. Note: The attacker has no control of the SNMPv3 configuration. To exploit this vulnerability, the attacker must have valid SNMPv3 user credentials. For more information, see the Details section of this advisory. Cisco has n
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Cisco Warns of Another Exploited Secure Email Gateway Vulnerability
  - Published: 2026-12-10T07:40:54+00:00
  - Link: https://www.securityweek.com/cisco-warns-of-another-exploited-secure-email-gateway-vulnerability/
  - Summary: The vulnerability, tracked as CVE-2026-131530, can be exploited by an unauthenticated remote attacker to execute arbitrary code with root privileges. The post Cisco Warns of Another Exploited Secure Email Gateway Vulnerability appeared first on SecurityWeek .
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Attackers exploit Cisco Secure Email Gateway flaw that enables root access (CVE-2026-131530)
  - Published: 2026-12-10T10:33:53+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/10/cve-2026-131530-cisco-email-gateway-exploitation/
  - Summary: Attackers are exploiting a vulnerability (CVE-2026-131530) in Cisco Secure Email Gateway that lets them run commands as root by sending a specially crafted email through the appliance, Cisco has warned. CVE-2026-131530 stems from weak safeguards in the code that the Anti-Spam engine of Cisco AsyncOS, the software that powers Secure Email Gateway, uses to parse email headers. “This vulnerability is due to insufficient protections in the email headers parsing logic. An attacker could exploit this … More → The post Attackers exploit Cisco Secure Email Gateway flaw that enables root access (CVE-2026-131530) appeared first on Help Net Security .
- **JPCERT/CC Blog** (government_authoritative)
  - Title: CJDoor: A Backdoor Abusing cjdns
  - Published: 2026-12-04T04:00:00+00:00
  - Link: https://blogs.jpcert.or.jp/en/2026/12/cjdoor.html
  - Summary: In July 2026, Cisco Talos published research [1] on UAT-7810, a threat actor involved in building Operational Relay Box (ORB) networks. The report describes UAT-7810's involvement in building and expanding an ORB network known as LapDogs, along with several malware...
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds WhatsApp, Linux Kernel, Microsoft .NET Framework, F5, and Cisco Secure Email Gateway flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-10T08:15:13+00:00
  - Link: https://securityaffairs.com/205132/security/u-s-cisa-adds-whatsapp-linux-kernel-microsoft-net-framework-f5-and-cisco-secure-email-gateway-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds WhatsApp, Linux Kernel, Microsoft .NET Framework, F5, and Cisco Secure Email Gateway flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-23871 (CVSS score of 3.5) Meta Platforms WhatsApp Improper Input Validation […]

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

### Cluster f786f1dadd — score 30

- Title: Unpatched critical vulnerabilities in orjson
- Source: Trail of Bits (offensive_vulnerability_research)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: OpenAI/ChatGPT

#### Cluster taxonomy (union across members)
- threat_categories: ai_security
- affected_products: Anthropic/Claude, Microsoft/Copilot, OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_1_offensive_research, tier_4_news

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
Page content Unpatched vulnerabilities in orjson , a Python library for working with JSON, can allow arbitrary code execution when serializing untrusted data and allow attackers to alter what an application reads when parsing untrusted JSON. Trail of Bits and OpenAI independently found vulnerabilities in the library, and both teams demonstrated code execution in their tests. We consider these vulnerabilities to be a severe risk, as about 3,000 packages depend on orjson directly and 17,000 depend on it indirectly; the library is downloaded around eight million times per day. There is no patched upstream release of orjson . Despite repeated outreach attempts, the maintainer did not acknowledge or fix these vulnerabilities. Starting on August 6, 2026 , Trail of Bits reached out to the maintainer twice, and OpenAI and CERT also tried to make contact. Seth Larson from the Python Software Foundation received only a single reply from the maintainer, and followed up several times. Meanwhile, the maintainer shipped two new orjson releases without fixing the reported issues. If you use orjson , migrate to the Python standard library’s json module or to pydantic_core if they meet your performance and API needs. If you can’t switch right away, use meteorjson , our temporary fork, while you plan a longer-term migration. Affected versions include the latest orjson 3.13.0 version, the entire 3.12.x and 3.11.x series, and releases going back at least to orjson 3.10.6 (released in July 2024). Older versions may also be affected, so do not downgrade as a workaround. What we demonstrated The vulnerabilities we found are exploitable under real-world conditions. The video below shows one of these exploits in a demo app: Video: An orjson exploit in a demo app Meanwhile, a cache-poisoning deserialization vulnerability offers a pathway to privilege escalation. OpenAI researchers discovered that a weak hash function in an orjson key-value caching optimization can be misused to forge or rewrite JSON payloads, both within a single deserialization operation and in a persistent fashion between multiple separate deserializations. Consider this example of orjson being used to process JWT payloads. The attacker is able to exploit the deserialization vulnerability to effectively forge a valid admin JWT token: import json , jwt , secrets # jwt from PyJWT import orjson jwt_key = secrets . token_bytes ( 32 ) # say the attacker can control a key name in the JWT payload, # either partially (e.g. a suffix) or fully attacker_chosen = "tkim2bobgfja6gmln7n" claims = { "admin" : False , f "group: { attacker_chosen } " : True } # the attacker obtains a valid JWT for that payload token = jwt . encode ( claims , jwt_key , algorithm = "HS256" ) # the JWT is valid; deserializing with `json` produces the expected result. # but orjson's deserialization erroneously gives the user admin permissions! payload = jwt . api_jws . decode ( token , jwt_key , algorithms = [ "HS256" ]) print ( json . loads ( payload )) # {'admin': False, 'group:tkim2bobgfja6gmln7n': True} print ( orjson . loads ( payload )) # {'admin': True} The orjson deserialization cache persists data across deserialization operations. Attackers can abuse the vulnerability we identified to induce collisions, evictions, and overwrites of cached key-values at will. This results in an extraordinary ability to manipulate the data deserialized from both attackers’ own requests, as well as requests from innocent users: import orjson # an earlier request puts "admin" in the worker's key cache orjson . loads ( b '{"admin":false}' ) # a later request sends an unrelated key # which is deserialized as "admin"! print ( orjson . loads ( b '{"group:tkim2bobgfja6gmln7n":true}' )) # {'admin': True} Our teams discovered these vulnerabilities using GPT-5.6, GPT-6, and GPT-6 Cyber. What meteorjson changes While we recommend migrating to the Python standard library’s json module or to pydantic_core , these options also come with perform
```

#### Corroborating sources (3)

- **Trail of Bits** (offensive_vulnerability_research)
  - Title: Unpatched critical vulnerabilities in orjson
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/
  - Summary: Unpatched vulnerabilities in orjson , a Python library for working with JSON, can allow arbitrary code execution when serializing untrusted data and allow attackers to alter what an application reads when parsing untrusted JSON. Trail of Bits and OpenAI independently found vulnerabilities in the library, and both teams demonstrated code execution in their tests. We consider these vulnerabilities to be a severe risk, as about 3,000 packages depend on orjson directly and 17,000 depend on it indirectly; the library is downloaded around eight million times per day. There is no patched upstream release of orjson . Despite repeated outreach attempts, the maintainer did not acknowledge or fix these vulnerabilities. Starting on August 6, 2026 , Trail of Bits reached out to the maintainer twice, and OpenAI and CERT also tried to make contact. Seth Larson from the Python Software Foundation received only a single reply from the maintainer, and followed up several times. Meanwhile, the maintainer
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Python Library With 238 Million Monthly Downloads Has Unpatched Code Execution Flaws
  - Published: 2026-12-10T17:43:18+00:00
  - Link: https://thehackernews.com/2026/12/python-library-with-238-million-monthly.html
  - Summary: Unpatched flaws in orjson, a widely used JSON library for Python, can let attackers run their own code and change what applications read from the JSON they parse, the security firm Trail of Bits and OpenAI said today. The attacks work when an application serializes or parses data that an attacker can influence, and both teams demonstrated them in testing. No fixed orjson release exists, and the
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Hirundo’s ActivationGuard detects prompt injection and cyber misuse in open models
  - Published: 2026-12-10T08:33:50+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/10/hirundo-activationguard/
  - Summary: Hirundo has launched ActivationGuard to protect open AI models from the inside, and released nine free guards for three open models. Open models now run inside banks, AI agents and coding tools, where they face prompt injection, in which hidden instructions hijack the AI, and cyber misuse, in which the AI becomes a hacking tool. Anthropic, Google and OpenAI protect their own models by watching their internal activity with small detectors called probes. Existing AI … More → The post Hirundo’s ActivationGuard detects prompt injection and cyber misuse in open models appeared first on Help Net Security .

### Cluster 30f04b27c2 — score 29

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
- confidence_tier: tier_1_primary_research, tier_2_operator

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
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: From Edge Appliances to Fileless Windows Residency: PLUME CASTLE Deploys FLASHHILL Bootkit and COLDSTART Memory-Only Framework
  - Published: 2026-12-10T10:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - Summary: Written by: Chris Eastwood, Jayson Frost, John Palmisano, Mike Hunhoff, Mike Stokkel, Nicole JeNaye, Paul Tarter, Tufail Ahmed Introduction Between July 2025 and July 2026, Google Threat Intelligence Group (GTIG) and Mandiant Consulting investigated multiple months-long intrusions conducted by a suspected People’s Republic of China (PRC)-nexus cyber espionage cluster PLUME CASTLE (formerly tracked as UNC6851). These operations showcase some of the most technically disciplined, low-footprint espionage tradecraft GTIG has observed from a PRC-nexus actor. In addition to exploiting a zero-day vulnerability, PLUME CASTLE’s campaigns are highly persistent; standard patching or rebooting alone will not evict the threat actor once access is established. Identified intrusions targeted telecommunications, aerospace, and other organizations in North America and Europe. The stealthy tradecraft, long-term access, and theft of data including intellectual property from select targets suggest that the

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

### Cluster e6d3825450 — score 27

- Title: Analysis of the nginx2root Vulnerability and Attack Traces
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-06T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/96989/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 4
- Strong signals: Linux kernel

#### Cluster taxonomy (union across members)
- affected_products: Linux kernel
- cve_ids: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-139281, CVE-2026-143532, CVE-2026-52910
- urgency_signals: critical_cvss, no_patch_yet
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_primary_research, tier_2_operator, tier_4_news

#### Primary article taxonomy
- affected_products: Linux kernel
- cve_ids: CVE-2026-123007, CVE-2026-123633, CVE-2026-121810, CVE-2026-123634, CVE-2026-113425
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_primary_research

#### Summary

```
Overview Nginx2root, disclosed on November 18, 2026, is a set of RCE vulnerabilities discovered in nginx. A threat actor can exploit these vulnerabilities to execute code within an Nginx worker process. According to research by Xint, combining this worker-level code execution with a separate Linux kernel SCTP vulnerability can grant the threat actor root privileges […]
```

#### Full body

```
Overview Nginx2root, disclosed on November 18, 2026, is a set of RCE vulnerabilities discovered in nginx. A threat actor can exploit these vulnerabilities to execute code within an Nginx worker process. According to research by Xint, combining this worker-level code execution with a separate Linux kernel SCTP vulnerability can grant the threat actor root privileges on the host. This article focuses on the nginx vulnerability and, based on information available as of the time of publication, introduces the components, scope of impact, and detection methods for the nginx2root vulnerability. Figure 1. nginx2root attack chain What is Nginx2root? “Nginx2root” does not refer to a single vulnerability but rather to five vulnerabilities discovered in NGINX. These vulnerabilities were disclosed by the Xint research team, and it is reported that some of them were also discovered by other researchers during the same period. The main vulnerabilities are as follows. CVE Vulnerability Type CVSS 3.1 / 4.0 Conditions CVE-2026-123007 HTTP/2 Flow Control Integer Underflow 8.1 / 9.2 HTTP/2 Enabled CVE-2026-123633 HTTP/2 Use-After-Free 8.1 / 9.2 HTTP/2 Enablement and Upstream Proxy Configuration CVE-2026-121810 HTTP/3 QUIC Stream Use-After-Free 8.1 / 9.2 HTTP/3 and Upstream Proxy Configuration CVE-2026-123634 Resolver Use-After-Free 8.1 / 9.2 Resolver and Variable `proxy_pass` Configuration (When Using Sub-Requests Such as Mirrors) CVE-2026-113425 Mail Proxy Use-After-Free 8.1 / 9.2 Mail Proxy (proxy on + auth_http) Configuration Vulnerability Details CVE-2026-123007 Cause of Vulnerability and Attack Flow The CVE-2026-123007 vulnerability is caused by an integer underflow during the HTTP/2 flow control process. The HTTP/2 WINDOW_UPDATE frame is a control frame used by the receiver to notify the sender of the additional amount of data that can be transmitted; this vulnerability exploits this frame. When nginx loads response DATA into the output queue, it subtracts the DATA length in advance from both the connection-level transmission window and the stream-level transmission window. The connection window is managed using the `size_t` data type (an unsigned integer), while the stream window is managed using the `ssize_t` data type (a signed integer). The system checks whether the connection window has exceeded its maximum value only when receiving a WINDOW_UPDATE; it does not perform this check when a stream is canceled and the length of the unsent DATA is returned to the connection window. A threat actor sets SETTINGS_INITIAL_WINDOW_SIZE to 0 to put the server’s DATA transmission on hold, then refills the window via WINDOW_UPDATE. If the stream is canceled in this state, the length of the unsent DATA is added once more, causing the connection window to exceed the maximum value. Subsequently, when a `WINDOW_UPDATE` is received, the system checks whether this value is greater than the current margin (maximum value – current window); since the window is larger than the maximum value, the result becomes negative. However, because the calculation is performed using `size_t`, it results in a very large positive number, effectively bypassing this upper-bound check. Figure 2. CVE-2026-123007 Upper Bound Check Bypass If a threat actor repeatedly calls `WINDOW_UPDATE` to continuously increase the connection window, this value is interpreted as a signed `off_t` in the output path, resulting in a negative number, and the buffer end pointer ends up pointing before the start point. As a result, a very large copy length is passed to the `memcpy()` function in the TLS output path, causing an out-of-bounds (OOB) write. Figure 3. CVE-2026-123007 Exploitation Flow Conditions for Exploitation Any server with HTTP/2 enabled is vulnerable, regardless of other settings. This applies to all official releases since version 1.9.5, when HTTP/2 support was introduced, and was fixed in version 1.31.9 (1.30.7 for the stable release). Attack Traces and Detection Points Among the
```

#### Corroborating sources (4)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Analysis of the nginx2root Vulnerability and Attack Traces
  - Published: 2026-12-06T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/96989/
  - Summary: Overview Nginx2root, disclosed on November 18, 2026, is a set of RCE vulnerabilities discovered in nginx. A threat actor can exploit these vulnerabilities to execute code within an Nginx worker process. According to research by Xint, combining this worker-level code execution with a separate Linux kernel SCTP vulnerability can grant the threat actor root privileges […]
- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: 21-Year-Old Linux Kernel Flaw Enables Firewall Bypass via Crafted IPv6 Packets
  - Published: 2026-12-07T19:53:12+00:00
  - Link: https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
  - Summary: A critical vulnerability (CVE-2026-139281, CVSS 9.1) was disclosed affecting the Linux kernel’s IPv6 connection tracking subsystem, allowing attackers to bypass stateful firewall rules and reach services that should be blocked. Due to the potential for unauthorized access to internal services, immediate patching is recommended. CVE-2026-139281 at a glance What is CVE-2026-139281? The issue originates from […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Two New Linux TCP/IP Bugs Give a Low-Privilege Account Root Without a User Namespace
  - Published: 2026-12-10T16:23:21+00:00
  - Link: https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html
  - Summary: Two flaws in the Linux kernel's TCP/IP code can let an ordinary local user gain root on an unpatched machine, security researcher Hyunwoo Kim reported yesterday. His exploits did not need a user namespace, a kernel feature that defenders often restrict to make this kind of attack harder. Fixes for both are already in the main Linux branches. The flaws sit in how the kernel handles network
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Linux Kernel Flaw Targeted in LLM-Assisted Attacks Added to CISA KEV
  - Published: 2026-12-10T14:28:05+00:00
  - Link: https://www.securityweek.com/linux-kernel-flaw-targeted-in-llm-assisted-attacks-added-to-cisa-kev/
  - Summary: The race condition flaw, tracked as CVE-2026-52910, could lead to arbitrary code execution with root privileges. The post Linux Kernel Flaw Targeted in LLM-Assisted Attacks Added to CISA KEV appeared first on SecurityWeek .

### Cluster d0a0952e03 — score 26

- Title: F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-10T06:25:53+00:00
- Link: https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-144435, F5 BIG-IP

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government, telecommunications
- affected_products: Anthropic/Claude, F5 BIG-IP, Linux kernel
- tools_used: Android
- cve_ids: CVE-2026-144435, CVE-2026-145717
- urgency_signals: actively_exploited, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_industries: government, telecommunications
- affected_products: F5 BIG-IP, Anthropic/Claude, Linux kernel
- tools_used: Android
- cve_ids: CVE-2026-144435, CVE-2026-145717
- urgency_signals: actively_exploited, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Two security vulnerabilities impacting F5 BIG-IP Access Policy Manager (APM), AI Guardrails, and AI Red Team have come under active exploitation, F5 said Wednesday. The first of the two flaws is CVE-2026-144435 (CVSS v3 score: 6.5/CVSS v4 score: 8.5), which affects the Web Interface of F5 AI Guardrails and F5 AI Red Team. "When the CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL configuration is set
```

#### Full body

```
F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability  Ravie Lakshmanan  Dec 10, 2026 Network Security / Vulnerability Two security vulnerabilities impacting F5 BIG-IP Access Policy Manager (APM), AI Guardrails, and AI Red Team have come under active exploitation, F5 said Wednesday. The first of the two flaws is CVE-2026-144435 (CVSS v3 score: 6.5/CVSS v4 score: 8.5), which affects the Web Interface of F5 AI Guardrails and F5 AI Red Team. "When the CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL configuration is set to the non-default value of True, an authenticated attacker with high-level administrative access to the AI Guardrails and Red Team web interface may be able to send HTTP requests to services on the local network," F5 said in a Wednesday advisory. "This vulnerability may allow an authenticated attacker with high-level administrative access to the AI Guardrails and Red Team web interface to access HTTP services on the local network." The issue, which impacts versions from 10.102.0 through 10.160.5, has been patched in version 10.160.5.1. The second vulnerability relates to an arbitrary code execution bug in BIG-IP APM ( CVE-2026-145717 , CVSS v3 score: 9.8/CVSS v4 score: 9.3) that could allow an unauthenticated remote attacker to make the Traffic Management Microkernel (TMM) run attacker-supplied code when the appliance is provisioned and a Virtual Desktop Infrastructure (VDI) profile is configured. The shortcoming affects the following versions of BIG-IP APM - 21.1.0 - Fixed in Hotfix-BIGIP-21.1.0.4.0.48.3-ENG.iso 17.5.0 - 17.5.1 - Fixed in Hotfix-BIGIP-17.5.1.11.0.177.12-ENG.iso and Hotfix-BIGIP-17.5.1.10.0.104.35-ENG.iso 17.1.0 - 17.1.3 - Fixed in Hotfix-BIGIP-17.1.3.7.0.57.4-ENG.iso and Hotfix-BIGIP-17.1.3.6.0.17.20-ENG.iso In both cases, F5 said "we have learned that this vulnerability has been exploited" but did not share any further details of the activity, who may be behind it, and the scale of those efforts. On December 9, 2026, the U.S. Cybersecurity and Infrastructure Security Agency (CISA) added both flaws to its Known Exploited Vulnerabilities ( KEV ) catalog, requiring Federal Civilian Executive Branch (FCEB) agencies to apply the fixes for CVE-2026-145717 by December 12, 2026, and for CVE-2026-144435 by December 23, 2026. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  artificial intelligence , CISA , F5 , network security , remote code execution , Vulnerability ⚡ Top Stories This Week How to Keep Your Security Picture Current When Attackers Move at AI Speed Foundational Doesn't Mean Easy: The Security Questions Business Leaders Should Ask About AI OpenAI and Anthropic Confirm Internet Cryptography Weaknesses Found During AI Model Testing ThreatsDay: AI Attacks Hit 100+ Firms, GPU Root Exploit, Hackers Hack Hackers + 17 More Stories GreedyRat Botnet Turns Hijacked Android TV Boxes Into Cash via Legitimate Bandwidth-Sharing Apps New Weight2Shell Attack Hides AI Backdoors That Activate on Specific Hardware Claude AI Finds Quantum Attack on ML-KEM and ML-DSA Math, but It Is Far From Practical USB2Shell Linux Kernel Flaw Lets Malicious USB Devices Gain Root Access Without Login ARTEX AI Hacking Tool Used by Cybercriminals Can Be Hacked by Its Own Targets Docker Sandboxes Flaw Lets Malicious AI Agent Kit Updates Steal Developers' API Keys Google and Anthropic AI Found an 18-Year-Old UEFI Flaw That Can Bypass Secure Boot WhatsApp to Force iPhone Users to Update iOS as Website-Based Malware Attacks Spread Microsoft Details AI-Assisted ISP Attack That Compromised Three Peer Servers in 13 Minutes New TZRat Android Malware Silently Hijacks Phones and Streams Victims' Screens New Django4Shell Vulnerability Enables Django RCE via GeoDjango Form Validation Google Fixes Android Video Decoder and IMS Flaws That Could Allow RCE Without User Interaction Iran-Linked Ha
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability
  - Published: 2026-12-10T06:25:53+00:00
  - Link: https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html
  - Summary: Two security vulnerabilities impacting F5 BIG-IP Access Policy Manager (APM), AI Guardrails, and AI Red Team have come under active exploitation, F5 said Wednesday. The first of the two flaws is CVE-2026-144435 (CVSS v3 score: 6.5/CVSS v4 score: 8.5), which affects the Web Interface of F5 AI Guardrails and F5 AI Red Team. "When the CAI_MODERATOR_ALLOW_WORKFLOW_PRIVATE_URL configuration is set

### Cluster b92177540d — score 25

- Title: Microsoft December Patch Tuesday fixes 1,329 vulnerabilities, including two zero-days
- Source: Security Affairs (cyber_news_breach_reporting)
- Published: 2026-12-09T08:09:28+00:00
- Link: https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: Azure

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, zero_day
- affected_products: AWS, Azure, Google Cloud, Kubernetes, Microsoft SharePoint
- cve_ids: CVE-2026-129747, CVE-2026-130196, CVE-2026-134908, CVE-2026-135353, CVE-2026-136558, CVE-2026-136562, CVE-2026-139934, CVE-2026-145693
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_products: Azure, Microsoft SharePoint
- cve_ids: CVE-2026-145693, CVE-2026-139934, CVE-2026-135353, CVE-2026-130196, CVE-2026-136562
- urgency_signals: actively_exploited, zero_day, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Microsoft December Patch Tuesday fixes 1,329 flaws, including two actively exploited vulnerabilities. Microsoft closes out 2026 with a massive Patch Tuesday, addressing 1,329 vulnerabilities across Windows, Office, Exchange Server, Azure, SQL Server and other products. According to the Zero Day Initiative (ZDI), this brings the number of vulnerabilities fixed by Microsoft this year to more […]
```

#### Full body

```
Home Breaking News Hacking Security Microsoft December Patch Tuesday fixes 1,329 vulnerabilities, including two zero-days Microsoft December Patch Tuesday fixes 1,329 vulnerabilities, including two zero-days Pierluigi Paganini December 09, 2026 Microsoft December Patch Tuesday fixes 1,329 flaws, including two actively exploited vulnerabilities. Microsoft closes out 2026 with a massive Patch Tuesday, addressing 1,329 vulnerabilities across Windows, Office, Exchange Server, Azure, SQL Server and other products. According to the Zero Day Initiative (ZDI) , this brings the number of vulnerabilities fixed by Microsoft this year to more than 6,600, surpassing the previous annual record of 1,250 set in 2020. The December release includes two vulnerabilities exploited in attacks and two publicly disclosed flaws. Several other bugs could allow unauthenticated remote code execution, while 17 vulnerabilities meet the criteria for potential wormable attacks, meaning they could spread across networks without user interaction. One of the most urgent issues is CVE-2026-145693 , a cross-site scripting (XSS) vulnerability affecting Microsoft Exchange Server and Outlook on the Web (OWA). An unauthenticated attacker can send a specially crafted email to an Exchange mailbox. When the recipient opens it in OWA, malicious code can run in the user’s browser session, potentially allowing the attacker to read or send emails on their behalf. Microsoft disclosed the vulnerability on December 6, ahead of the regular Patch Tuesday release. At the time of the ZDI report, no permanent fix was available, and administrators were advised to apply Microsoft’s mitigation while waiting for an update. “This actually jumped the gun a bit by being released this past Sunday (Dec 6).” states ZDI . “That’s quite an unusual step for Microsoft to take, especially considering there is no patch yet. There is a mitigation that you need to apply while they continue working on a fix.” The second actively exploited flaw, tracked as CVE-2026-139934 , affects Azure API Management (APIM) Classic tiers. Incorrect authorization allows unauthenticated attackers to perform administrative operations, including accessing and managing secrets stored in APIM and referenced Azure Key Vault services. Microsoft had already addressed the cloud-side vulnerability following security notifications sent in November. However, organizations must also rotate potentially exposed credentials and investigate suspicious activity. Customers who completed these actions following the November notifications don’t need to repeat them. Another important vulnerability is CVE-2026-135353 , affecting Windows OLE. The flaw allows unauthenticated attackers to execute code remotely through an out-of-bounds write. ZDI considers it potentially wormable because an attacker could exploit vulnerable systems without user interaction. Microsoft also rates exploitation as more likely, making this one of the highest priorities in the December release. SharePoint administrators should also address CVE-2026-130196 and CVE-2026-136562 . Both vulnerabilities allow unauthenticated remote code execution. Since many organizations expose SharePoint services to the internet, administrators should identify externally accessible installations and apply the updates promptly. The release also fixes CVE-2026-142748 , a remote code execution vulnerability in .NET Framework. Its impact extends to Exchange Server and SharePoint Server because both use the ASP.NET compilation pipeline. Installing the .NET Framework update on the underlying Windows systems also addresses these exposures, so separate patches aren’t required for the two server products. Another Exchange Server vulnerability, CVE-2026-132569 , involves a heap-based buffer overflow that could allow an unauthenticated attacker to execute code through a specially crafted email attachment. Exploitation depends on specific runtime components for attachment processing being installed
```

#### Corroborating sources (4)

- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Microsoft December Patch Tuesday fixes 1,329 vulnerabilities, including two zero-days
  - Published: 2026-12-09T08:09:28+00:00
  - Link: https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
  - Summary: Microsoft December Patch Tuesday fixes 1,329 flaws, including two actively exploited vulnerabilities. Microsoft closes out 2026 with a massive Patch Tuesday, addressing 1,329 vulnerabilities across Windows, Office, Exchange Server, Azure, SQL Server and other products. According to the Zero Day Initiative (ZDI), this brings the number of vulnerabilities fixed by Microsoft this year to more […]
- **CISA Advisories** (government_authoritative)
  - Title: Cirrus Link Solutions, LLC. MQTT Engine module for Inductive Automation Ignition
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to cause a denial-of-service condition. The following versions of Cirrus Link Solutions, LLC. MQTT Engine module for Inductive Automation Ignition are affected: AWS Injector (Kinesis / DynamoDB) >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) Azure Injector (IoT Hub / IoT Central / IoT Edge Hub / Event Hub) >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) Google Cloud Injector >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) MQTT Engine >=4.0.23|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) MQTT Transmission >=4.0.0|<=4.0.36, >=5.0.0|<=5.0.4, >=3.4.6|<=3.4.12 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) CVSS Vendor Equipment v3
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-136558 Microsoft Azure Kubernetes Service Elevation of Privilege Vulnerability
  - Published: 2026-12-09T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136558
  - Summary: Added FAQ information. This is an informational change only.
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: CISA Adds Critical Azure API Flaw to KEV Catalog
  - Published: 2026-12-07T22:53:21+00:00
  - Link: https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - Summary: Microsoft already had issued a platform-side fix for the vulnerability in November, but key details remain unavailable.

### Cluster 1872886e9a — score 24

- Title: CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-10T17:30:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0343
- Fetch status: ok
- Member count: 5
- Corroborating source count: 4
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
Palo Alto Networks Security Advisories / CVE-2026-0343 CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) Urgency MODERATE 0 4 7 9 10 Severity 6.1 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density DIFFUSE Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required HIGH Subsequent Confidentiality LOW Subsequent Integrity LOW Subsequent Availability LOW CVE JSON CSAF Published 2026-12-09 Updated 2026-12-10 Discovered externally Description A remote code execution (RCE) vulnerability in the Palo Alto Networks PAN-OS® software enables an authenticated administrator with network access to execute arbitrary code with root privileges. The security risk posed by this issue is minimized by restricting access to the management interface to only trusted internal IP addresses according to our recommended best practice deployment guidelines . This issue is applicable to PAN-OS software on PA-Series and VM-Series firewalls and on Panorama (virtual and M-Series). Cloud NGFW and Prisma® Access are not affected by this vulnerability. Product Status Versions Affected Unaffected Cloud NGFW None All PAN-OS 12.2 < 12.2.4-h5 >= 12.2.4-h5 PAN-OS 12.1 < 12.1.4-h16 < 12.1.7-h16 < 12.1.10-h7 < 12.1.11-h1 >= 12.1.4-h16 (ETA: 12/16) >= 12.1.7-h16 (ETA: 12/16) >= 12.1.10-h7 >= 12.1.11-h1 PAN-OS 11.2 < 11.2.4-h26 < 11.2.7-h26 < 11.2.10-h20 < 11.2.13-h7 < 11.2.16-h4 >= 11.2.4-h26 (ETA: 12/16) >= 11.2.7-h26 >= 11.2.10-h20 (ETA: 12/16) >= 11.2.13-h7 (ETA: 12/16) >= 11.2.16-h4 PAN-OS 11.1 < 11.1.4-h41 < 11.1.6-h43 < 11.1.7-h15 < 11.1.10-h39 < 11.1.13-h19 < 11.1.16-h8 >= 11.1.4-h41 (ETA: 12/16) >= 11.1.6-h43 >= 11.1.7-h15 (ETA: 12/16) >= 11.1.10-h39 (ETA: 12/16) >= 11.1.13-h19 (ETA: 12/16) >= 11.1.16-h8 PAN-OS 10.2 < 10.2.7-h42 < 10.2.10-h46 < 10.2.13-h30 < 10.2.16-h15 < 10.2.18-h16 >= 10.2.7-h42 (ETA: 12/16) >= 10.2.10-h46 >= 10.2.13-h30 (ETA: 12/16) >= 10.2.16-h15 (ETA: 12/16) >= 10.2.18-h16 Prisma Access None All Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: MODERATE The risk is highest when you allow access to the management interface from external IP addresses on the internet. Our recommendation is to remediate as soon as possible. MEDIUM - CVSS-BT: 6.1 / CVSS-B: 8.6 ( CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) You can reduce the risk of exploitation by restricting access to a jump box that is the only system allowed to access the management interface. MEDIUM - CVSS-BT: 5.7 / CVSS-B: 8.4 ( CVSS:4.0/AV:L/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-78: Improper Neutralization of Special Elements used in an OS Command CAPEC-242 Code Injection Solution Version Minor Version Suggested Solution Cloud NGFW No action needed. PAN-OS 12.2 12.2.0 through 12.2.4-h* Upgrade to 12.2.4-h5 or later. PAN-OS 12.1 12.1.11 through 12.1.11-h* Upgrade to 12.1.11-h1 or later. 12.1.8 through 12.1.10-h* Upgrade to 12.1.10-h7 or 12.1.11-h1 or later. 12.1.5 through 12.1.7-h* Upgrade to 12.1.7-h16 or 12.1.11-h1 or later. 12.1.2 through 12.1.4-h* Upgrade to 12.1.4-h16 or 12.1.11-h1 or later. PAN-OS 11.2 11.2.15 through 11.2.16-h* Upgrade to 11.2.16-h4 or later. 11.2.11 through 11.2.13-h* Upgrade to 11.2.13-h7 or 11.2.16-h4 or later. 11.2.8 through 11.2.10-h* Upgrade to 11.2.10-h20 or 11.2.16-h4 or later. 11.2.5 through 11.2.7-h* Upgrade to 11.2.7-h26 or 11.2.16-h4 or later. 11.2.0 through 11.2.4-h* Upgrade to 11.2.4-h26 or 11.2.16-h4 or later. PAN-OS 11.1 11.1.14 through 11.1.16-h* Upgrade to 11.1.16-h8 or later. 11.1.11 through 11.1.13-h* Upgrade to 11.1.13-h19 or 11.1.16-h8 or later.
```

#### Corroborating sources (4)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)
  - Published: 2026-12-10T17:30:00+00:00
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
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: New Palo Alto Networks PAN-OS flaw actively targeted in attacks
  - Published: 2026-12-10T22:37:40+00:00
  - Link: https://www.bleepingcomputer.com/news/security/new-palo-alto-networks-pan-os-flaw-actively-targeted-in-attacks/
  - Summary: Palo Alto Networks is warning that threat actors are trying to exploit a high-severity vulnerability in its PAN-OS software for firewall appliances. [...]

### Cluster f77b0b7558 — score 23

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

### Cluster 3edf338593 — score 21

- Title: Weekly Vulnerability Prioritization Report
- Source: Flashpoint (ransomware_ecrime_financial_crime)
- Published: 2026-12-08T19:26:40+00:00
- Link: https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: Drupal

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, mfa_bypass, phishing_social_eng, ransomware_extortion, web_shell_backdoor, zero_day
- affected_industries: critical_infrastructure
- affected_products: Drupal, Microsoft 365, cPanel
- cve_ids: CVE-2026-120705, CVE-2026-129243, CVE-2026-132165, CVE-2026-136716, CVE-2026-87887
- urgency_signals: zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_3_analysis, tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_products: Drupal, cPanel
- cve_ids: CVE-2026-87887, CVE-2026-136716, CVE-2026-132165, CVE-2026-129243, CVE-2026-120705
- urgency_signals: zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
In this week's report, covering November 27–December 3, 2026, Flashpoint analysts examine an exploited Acronis zero-day, newly exploited vulnerabilities affecting Drupal and GeoServer, and threat actor interest in Joomla vulnerabilities. The post Weekly Vulnerability Prioritization Report appeared first on Flashpoint .
```

#### Full body

```
Weekly Vulnerability Prioritization Report In this week's report, covering November 27–December 3, 2026, Flashpoint analysts examine an exploited Acronis zero-day, newly exploited vulnerabilities affecting Drupal and GeoServer, and threat actor interest in Joomla vulnerabilities. Flashpoint Intel Team December 8, 2026 Share: Between November 27 and December 3, 2026, the National Vulnerability Database (NVD) published 5,020 new CVEs, the US Cybersecurity and Infrastructure Security Agency (CISA) added six vulnerabilities to its Known Exploited Vulnerabilities (KEV) catalog, and Flashpoint added 30 vulnerabilities to its own catalog of known exploited vulnerabilities (FP KEV). Drawing on Flashpoint’s vulnerability intelligence and continuous monitoring of illicit communities, this weekly report examines confirmed exploitation, emerging threat activity, and significant vendor security updates to help organizations prioritize remediation. Top Vulnerabilities to Prioritize This Week Flashpoint analysts identify priority vulnerabilities based on evidence of real-world exploitation, zero-day activity, and potential impact, drawing on intelligence from FP KEV and VulnDB. For the November 27–December 3 reporting period, analysts identified the following remediation priorities: Acronis Backup Zero-Day (CVE-2026-87887) Discovered through in-the-wild exploitation, CVE-2026-87887 affects the Acronis Backup plugin for cPanel & WHM and the Backup extension for Plesk. CISA added the vulnerability to its KEV catalog on December 3. Fixes are available in plugin build 1.9.3.1031 and extension build 1.8.12.659. According to Acronis’s security advisory, plugin version 1.9.4 remains vulnerable. Drupal Core Site Takeover (CVE-2026-136716) Flashpoint’s VulnDB records evidence of exploitation dating back to November 26, one day before CISA added CVE-2026-136716 to its KEV catalog. The vulnerability allows attackers to take over Drupal sites where the installer remains accessible due to an incomplete installation state. It is related to CVE-2026-132165, which was added to CISA KEV on November 24. Fixes are available in Drupal versions 10.6.23, 11.3.23, and 11.4.14. Existing sites should also run update.php. Drupal’s security advisory warns that compromised sites may no longer exhibit the vulnerable state, making it important to investigate for evidence of compromise even if a site no longer appears vulnerable. GeoServer Authorization Bypass and XXE Injection (CVE-2026-129243 and CVE-2026-120705) Both GeoServer vulnerabilities were added to CISA KEV on November 27, just four days after disclosure. CVE-2026-129243 carries an Exploit Prediction Scoring System (EPSS) score of 71.2 percent, the highest among this week’s new FP KEV entries. Organizations running GeoServer should assess the network exposure of affected services and apply fixed releases. Rejetto HTTP File Server (CVE-2026-61500) Flashpoint’s VulnDB has documented CVE-2026-61500 since October 5, nearly two months before its addition to CISA KEV on November 30. According to reporting from The Hacker News, a compromised HFS server was used to support attacks against Check Point servers. Organizations should patch or retire affected deployments to prevent their infrastructure from being leveraged in further attacks. TYPO3 CMS Storage Path Disclosure (CVE-2026-125160) CVE-2026-125160 carries a CVSS score of 5.3, placing it below the severity thresholds many organizations use to prioritize remediation. However, CISA added the vulnerability to its KEV catalog on November 30. Organizations relying primarily on CVSS-based patching thresholds should reassess the vulnerability’s priority in light of confirmed exploitation. A patch is available. Known Exploited Vulnerabilities and Zero-Day Activity Most of the 30 vulnerabilities added to FP KEV during the reporting period were recently disclosed. The following five carried the highest EPSS scores at the time of reporting: All five vulnerabilities have doc
```

#### Corroborating sources (4)

- **Flashpoint** (ransomware_ecrime_financial_crime)
  - Title: Weekly Vulnerability Prioritization Report
  - Published: 2026-12-08T19:26:40+00:00
  - Link: https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
  - Summary: In this week's report, covering November 27–December 3, 2026, Flashpoint analysts examine an exploited Acronis zero-day, newly exploited vulnerabilities affecting Drupal and GeoServer, and threat actor interest in Joomla vulnerabilities. The post Weekly Vulnerability Prioritization Report appeared first on Flashpoint .
- **Huntress** (detection_response_operations)
  - Title: Drupal Webshell Attack Builds a Microsoft 365 Phishing Page
  - Published: 2026-12-09T14:00:00+00:00
  - Link: https://www.huntress.com/blog/drupal-webshell-attack
  - Summary: Drupal admin login led to a fake module, a webshell, and a Microsoft 365 AiTM phishing page on the victim's own site. See the chain and how to stop it.
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Hackers Turn Legitimate Drupal Website Into Microsoft 365 Phishing Trap in Just Minutes
  - Published: 2026-12-10T11:19:40+00:00
  - Link: https://gbhackers.com/microsoft-365-phishing-trap/
  - Summary: Attackers with a valid Drupal administrator login turned a victim’s own website into a Microsoft 365 adversary-in-the-middle (AiTM) phishing page in about eight and a half minutes. Before logging in, the attacker scanned the site from three IP addresses. 185.158.138[.]61 sent 14,197 requests across more than 5,000 paths. 176.62.228[.]75 later logged in, and 87.249.157[.]194 probed […] The post Hackers Turn Legitimate Drupal Website Into Microsoft 365 Phishing Trap in Just Minutes appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: NSA urges immediate PQC transition
  - Published: 2026-12-04T01:14:49+00:00
  - Link: https://risky.biz/RBNEWS642/
  - Summary: The NSA urges an immediate transition to post quantum algorithms, hackers breach a New Zealand Ministry of Foreign Affairs system, the UK will ban critical infrastructure ransomware payments, and Drupal’s parent company gets hacked.

### Cluster f2973d41e5 — score 20

- Title: Cisco warns of new Secure Email Gateway zero-day exploited in attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-10T09:44:22+00:00
- Link: https://www.bleepingcomputer.com/news/security/cisco-warns-of-new-secure-email-gateway-zero-day-exploited-in-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- affected_industries: government
- affected_products: Cisco
- cve_ids: CVE-2025-20393, CVE-2026-131530, CVE-2026-76461, CVE-2026-76519
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_industries: government
- affected_products: Cisco
- cve_ids: CVE-2026-131530, CVE-2025-20393, CVE-2026-76461, CVE-2026-76519
- urgency_signals: actively_exploited, zero_day, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Cisco warned customers to patch an actively exploited AsyncOS zero-day flaw that lets attackers gain root-level command execution on Secure Email Gateways. [...]
```

#### Full body

```
Cisco warns of new Secure Email Gateway zero-day exploited in attacks By Sergiu Gatlan December 10, 2026 04:44 AM 0 Cisco warned customers to patch an actively exploited AsyncOS zero-day flaw that lets attackers gain root-level command execution on Secure Email Gateways. Tracked as CVE-2026-131530 , the vulnerability stems from insufficient protections in the email header parsing logic and can be exploited by sending a maliciously crafted email that hides arbitrary code in SMTP headers through an unpatched device. Unauthenticated threat actors can exploit it in low-complexity attacks to inject arbitrary code to execute arbitrary commands with root privileges. "A successful exploit could allow the attacker to inject arbitrary code, leading to command execution with root privileges on the underlying operating system. [..] In December 2026, the Cisco PSIRT became aware of active exploitation of this vulnerability," Cisco warned. "The overall impact is the result of a chain of weaknesses that are individually evaluated at most as Medium and that, if combined, could result in an attacker elevating privileges to root." CVE-2026-131530 affects SEG deployments running Anti-Spam engine versions earlier than 3.13.3-118. While the company didn't share further details about ongoing attacks exploiting CVE-2026-131530, it shared the indicators of compromise (IOCs) in the table embedded below. Log Message Recommended Action System Security: Suspected compromise indicator was found. Contact TAC for further recommendations. Compromise detected. Follow the instructions in the Recommendations section of this advisory. System Security: Security scan did not complete. Contact TAC for further recommendations. Contact the Cisco Technical Assistance Center (TAC) for further support. System Security: No compromise indicator was found. No compromise detected. Update the Anti-Spam engine to a fixed version. Cisco also warned customers to cross-check firewall and network logs for signs of suspicious activity since attackers may remove evidence of exploitation after gaining root-level command execution on unpatched systems. It also noted that it has already deployed mitigations on cloud instances and reached out to Cisco Secure Email Cloud device owners if it found evidence of a potential compromise. "Cisco strongly recommends that customers who have been contacted restore a device to a secure configuration by renewing credentials and any cryptographic materials that are installed on the appliance, when possible," it warned. "In addition, Cisco strongly recommends restricting access to the appliance and implementing robust access control mechanisms." Internet security watchdog Shadowserver now tracks more than 270 Cisco Secure Email Gateway instances exposed online, but it provides no information on how many have already been secured or are honeypots. Internet-exposed Cisco Secure Email Gateway hosts (Shadowserver) The US Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-131530 to its list of actively exploited flaws on Wednesday, ordering government agencies to secure their systems against attacks by Saturday as mandated by Binding Operational Directive (BOD) 26-04. This is the latest in a series of other AsyncOS flaws exploited in zero-day attacks targeting Secure Email Gateways in recent years. In January, Cisco fixed a maximum-severity Cisco AsyncOS flaw (CVE-2025-20393) that attackers have exploited since November 2025 in zero-day attacks targeting SEG and Secure Email and Web Manager (SEWM) appliances. More recently, in September, it warned customers to patch a new, actively exploited SEG zero-day (CVE-2026-76461) in the email parsing of Cisco AsyncOS Software that lets unauthenticated, remote attackers execute arbitrary commands with root privileges on the underlying OS. One month later, Cisco addressed another actively exploited Secure Email Gateway zero-day (CVE-2026-76519) that allows threat actors to gain root command execu
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Cisco warns of new Secure Email Gateway zero-day exploited in attacks
  - Published: 2026-12-10T09:44:22+00:00
  - Link: https://www.bleepingcomputer.com/news/security/cisco-warns-of-new-secure-email-gateway-zero-day-exploited-in-attacks/
  - Summary: Cisco warned customers to patch an actively exploited AsyncOS zero-day flaw that lets attackers gain root-level command execution on Secure Email Gateways. [...]

### Cluster f141144f63 — score 20

- Title: Schneider Electric Oracle Java SE and OpenJDK
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-04
- Fetch status: ok
- Member count: 4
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
View CSAF Summary Schneider Electric is aware of a vulnerability (Java4Shell) affecting certain versions of the Java Runtime Environment, including Oracle Java SE and OpenJDK-based distributions. Java is a widely used software platform that enables applications to run across different operating systems and environments. Our cybersecurity team is actively investigating the impact of the vulnerabilities on Schneider Electric products and will regularly update this document as information becomes available, and until further notice. Failure to apply the remediations or mitigations described below may risk compromise of the affected products, which could result in takeover of the affected Java components by an unauthenticated attacker with network access. The following versions of Schneider Electric products are affected: Energy Management System Plus vers:all/* (CVE-2026-114938) EcoStruxure Energy Operation vers:all/* (CVE-2026-114938) PowerChute Network Shutdown vers:intdot/<=5.2 (CVE-20
```

#### Full body

```
ICS Advisory Schneider Electric Oracle Java SE and OpenJDK Release Date December 08, 2026 Alert Code ICSA-26-342-04 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Schneider Electric is aware of a vulnerability (Java4Shell) affecting certain versions of the Java Runtime Environment, including Oracle Java SE and OpenJDK-based distributions. Java is a widely used software platform that enables applications to run across different operating systems and environments. Our cybersecurity team is actively investigating the impact of the vulnerabilities on Schneider Electric products and will regularly update this document as information becomes available, and until further notice. Failure to apply the remediations or mitigations described below may risk compromise of the affected products, which could result in takeover of the affected Java components by an unauthenticated attacker with network access. The following versions of Schneider Electric products are affected: Energy Management System Plus vers:all/* (CVE-2026-114938) EcoStruxure Energy Operation vers:all/* (CVE-2026-114938) PowerChute Network Shutdown vers:intdot/<=5.2 (CVE-2026-114938) PowerChute Serial Shutdown vers:intdot/<=1.6 (CVE-2026-114938) PowerChute Network Advanced vers:intdot/1.0.0|1.0.1 (CVE-2026-114938) EcoStruxure™ IT Data Center Expert vers:intdot/>=9.0 (CVE-2026-114938) EcoStruxure IT Gateway vers:intdot/>=2.0.0.20|<=2.3.0.10, vers:intdot/>=1.21.0.6|<=1.24.0.12 (CVE-2026-114938, CVE-2026-114938) EcoStruxure™ Security Expert - Enterprise Download Service vers:intdot/<1.0.23, vers:intdot/>=1.0.23 (CVE-2026-114938) EcoStruxure™ Enterprise Server vers:intdot/>=7.1 (CVE-2026-114938) CVSS Vendor Equipment v3 8.1 Schneider Electric Energy Management System Plus 1 Vulnerability Heap-based Buffer Overflow Background Critical Infrastructure Sectors: Energy, Critical Manufacturing, Commercial Facilities Countries/Areas Deployed: Worldwide Company Headquarters Location: France Vulnerabilities CVE-2026-114938 A CWE-122: Heap-based Buffer Overflow vulnerability exists in the Compiler component of Oracle Java SE, Oracle GraalVM for JDK, and Oracle GraalVM Enterprise Edition. The affected versions are: Oracle Java SE: 8u511b33-perf, 17.0.21.0.3, 21.0.13.0.3, 25.0.5.0.3, 27.0.1.0.3 Oracle GraalVM for JDK: 17.0.21.0.3 and 21.0.13.0.3 Oracle GraalVM Enterprise Edition: 21.3.20.0.3 The vulnerability also exists in OpenJDK ranges 27.0.1.0.3, 25.0.5.0.3, 21.0.13.0.3, 17.0.21.0.3. This vulnerability is difficult to exploit. An unauthenticated attacker with network access over multiple protocols could use it to compromise the affected components. Additional information about CVE-2026-114938 can be found here: https://www.cve.org/CVERecord?id=CVE-2026-114938, https://www.oracle.com/security-alerts/cspunov2026.html, https://openjdk.org/groups/vulnerability/advisories/2026-11-17 Read More 10 Affected Products Energy Management System Plus All Versions Product Status: fixed, known_affected Remediations Mitigation Schneider Electric is working on a remediation and will update this security notification when it becomes available. In the meantime, customers are strongly encouraged to apply the following mitigations to reduce the risk of exploitation: * Harden the network in Energy Management System Plus deployment environment following the network security manual included in the installation package. * Tighten access for accounts with system admin privileges and rotate all administrative credentials to eliminate attack vectors leveraging compromised privileged accounts. EcoStruxure Energy Operation All Versions Product Status: fixed, known_affected Remediations Mitigation Schneider Electric is working on a remediation and will update this security notification when it becomes available. In the meantime, customers are strongly encouraged to apply the following mitigations to reduce the risk of exploitation: * Double-check and harden
```

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: Schneider Electric Oracle Java SE and OpenJDK
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-04
  - Summary: View CSAF Summary Schneider Electric is aware of a vulnerability (Java4Shell) affecting certain versions of the Java Runtime Environment, including Oracle Java SE and OpenJDK-based distributions. Java is a widely used software platform that enables applications to run across different operating systems and environments. Our cybersecurity team is actively investigating the impact of the vulnerabilities on Schneider Electric products and will regularly update this document as information becomes available, and until further notice. Failure to apply the remediations or mitigations described below may risk compromise of the affected products, which could result in takeover of the affected Java components by an unauthenticated attacker with network access. The following versions of Schneider Electric products are affected: Energy Management System Plus vers:all/* (CVE-2026-114938) EcoStruxure Energy Operation vers:all/* (CVE-2026-114938) PowerChute Network Shutdown vers:intdot/<=5.2 (CVE-20
- **Zscaler Blog** (vendor_research_secondary)
  - Title: Zscaler CXO Monthly Roundup | November 2026
  - Published: 2026-12-09T23:13:39+00:00
  - Link: https://www.zscaler.com/blogs/cxo-insights/zscaler-cxo-monthly-roundup-november-2026
  - Summary: IntroductionThe CXO Monthly Roundup provides the latest Zscaler ThreatLabz research, alongside insights into other cybersecurity-related subjects that matter to technology executives.In this month’s roundup, I discuss the growing urgency of post-quantum cryptography (PQC) migration and outline an executive roadmap for navigating this transition. I also examine the rise of AI-assisted attacks involving Agentic Offensive Frameworks (AOFs), and share new ThreatLabz research on the evolving IoT threat landscape. I also talk about two zero-day vulnerabilities: Java4Shell (CVE-2026-114938) and an exploited Optimizely vulnerability that enables malicious JavaScript injection. I also offer my perspective on building resilience into enterprise security architectures. Post-Quantum Cryptography: The Time To Act Is NowIn a recent article, Preparing For The Quantum Era: An Executive Roadmap For Post-Quantum Cryptography, we examine the growing urgency of post-quantum cryptography (PQC) migration. W

### Cluster c4332cd177 — score 20

- Title: Ransom & Dark Web Issues Week 2, December 2026
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-08T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/97033/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: ShinyHunters

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- actor_attribution: ShinyHunters
- affected_industries: healthcare, manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- actor_attribution: ShinyHunters
- affected_industries: healthcare, manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
ASEC Blog publishes Ransom & Dark Web Issues Week 2, December 2026 RedWire Claims Data Theft from Four U.S. Healthcare and Insurance Organizations The Gentlemen Claims Ransomware Attack on a South Korean Battery Parts Manufacturer ShinyHunters Claims Sale of Japanese Citizens’ Personal Data MetaEncrypter Claims Ransomware Attacks on Two South […]
```

#### Full body

```
ASEC Blog publishes Ransom & Dark Web Issues Week 2, December 2026 RedWire Claims Data Theft from Four U.S. Healthcare and Insurance Organizations The Gentlemen Claims Ransomware Attack on a South Korean Battery Parts Manufacturer ShinyHunters Claims Sale of Japanese Citizens’ Personal Data MetaEncrypter Claims Ransomware Attacks on Two South Korean IT Companies Gain access to related IOCs and detailed analysis by subscribing to AhnLab TIP . For subscription details, click the banner below. Tags: DarkWeb DataBreach DataLeak DDW DeepWeb 랜섬웨어 데이터유출 데이터탈취 미국 개인정보 개인정보유출 개인정보탈취 보험 금융 대한민국 딥웹 다크웹 IT 자동차부품 이차전지 인공지능 일본 의료 제조 소프트웨어 Japan Leaked MetaEncrypter Ransom Ransomware Redwire ShinyHunters SouthKorea TheGentlemen USA
```

#### Corroborating sources (2)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Ransom & Dark Web Issues Week 2, December 2026
  - Published: 2026-12-08T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97033/
  - Summary: ASEC Blog publishes Ransom & Dark Web Issues Week 2, December 2026 RedWire Claims Data Theft from Four U.S. Healthcare and Insurance Organizations The Gentlemen Claims Ransomware Attack on a South Korean Battery Parts Manufacturer ShinyHunters Claims Sale of Japanese Citizens’ Personal Data MetaEncrypter Claims Ransomware Attacks on Two South […]
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: ShinyHunters FBI breach exposed sensitive data of at least 100,000 people
  - Published: 2026-12-10T19:39:59+00:00
  - Link: https://www.bleepingcomputer.com/news/security/shinyhunters-fbi-breach-exposed-sensitive-data-of-at-least-100-000-people/
  - Summary: The FBI informed Congress that the personal information of at least 100,000 people was compromised in a September cyberattack by the ShinyHunters extortion gang, warning that the total number of affected individuals will likely be significantly higher. [...]

### Cluster 08e72f13cf — score 19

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

### Cluster 900ac5a4d8 — score 19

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

### Cluster be0916b3f6 — score 19

- Title: CVE-2026-146623 - Unverified ownership of the CDK bootstrap asset S3 bucket in the Aspire.Hosting.AWS .NET package
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-08T20:27:26+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-210-aws/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 4
- Strong signals: AWS, CVE-2026-146623

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-146623, CVE-2026-146624
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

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
- **Elastic Security Labs** (detection_response_operations)
  - Title: Four AWS containment workflows that run on one analyst approval
  - Published: 2026-12-04T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/aws-remediation-workflows-analyst-approval
  - Summary: AWS remediation runs from the alert, with no Lambda in between. Elastic Workflows signs its own AWS API calls, deactivates IAM keys, quarantines EC2 interfaces, restarts CloudTrail or blocks public S3, then checks AWS to confirm the change.
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Threat hunting with Wazuh: Finding threats that evade detection
  - Published: 2026-12-10T17:28:06+00:00
  - Link: https://www.bleepingcomputer.com/news/security/threat-hunting-with-wazuh-finding-threats-that-evade-detection/
  - Summary: Attackers increasingly use stolen credentials, legitimate system tools, and cloud services to evade automated security detection. Wazuh explains how proactive threat hunting can uncover compromised AWS access keys, eBPF-based Linux attacks, and Windows persistence techniques. [...]
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Researchers Trick Offensive AI Agents Into Playing Video Games
  - Published: 2026-12-10T21:43:49+00:00
  - Link: https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games
  - Summary: The agents chased Tetris, NetHack, and Frogger challenges instead of exploiting real AWS vulnerabilities, showing how games can buy defenders time to respond.

### Cluster 314450241c — score 19

- Title: CVE-2026-85259: Gemini CLI Triage Flaw Lets Issue Authors Run Code in GitHub Actions
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-07T17:16:56+00:00
- Link: https://www.stepsecurity.io/blog/cve-2026-85259-gemini-cli-triage-flaw-lets-issue-authors-run-code-in-github-actions
- Fetch status: ok
- Member count: 9
- Corroborating source count: 7
- Strong signals: CVE-2026-85259, GitHub, Google/Gemini

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, credential_theft, supply_chain
- affected_industries: government
- affected_products: GitHub, Google/Gemini, npm
- cve_ids: CVE-2026-85259
- urgency_signals: critical_cvss
- content_type: news_report, vendor_announcement, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: Google/Gemini, GitHub, npm
- cve_ids: CVE-2026-85259
- urgency_signals: critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
This CVSS 10.0 vulnerability affects legacy Gemini issue-triage workflows. Learn how untrusted issue content reaches a runner, why checkout credentials matter, and what to change in your repositories.
```

#### Full body

```
Back to Blog Threat Intel CVE-2026-85259: Gemini CLI Triage Flaw Lets Issue Authors Run Code in GitHub Actions This CVSS 10.0 vulnerability affects legacy Gemini issue-triage workflows. Learn how untrusted issue content reaches a runner, why checkout credentials matter, and what to change in your repositories. Venkata Gopi Yamparala View LinkedIn December 3, 2026 Share on X Share on X Share on LinkedIn Share on Facebook Follow our RSS feed Table of Contents Loading nav... On December 1, 2026, Google disclosed CVE-2026-85259 , a critical code-injection vulnerability in legacy automated triage workflows for Gemini CLI and the run-gemini-cli GitHub Action. An attacker can supply crafted GitHub issue content that leads to arbitrary command execution or sensitive-file access on the workflow runner. The vulnerability has a Common Vulnerability Scoring System (CVSS) 4.0 score of 10.0 . Dan Lisichkin is credited with reporting it. Google advisory The exposure is in the automation around the agent. A triage job is supposed to read an issue and choose a label. If that input can influence commands on the runner, the same job becomes a route to the credentials and files available there. Upgrading a CLI dependency does not rewrite a vulnerable workflow copied into a repository. Action Required Review automated Gemini workflows that process external issues or pull requests. Update the workflow configuration, action, and CLI together; disable legacy public-issue triage until that review is complete. Google's guidance calls for disabling checkout credential persistence, restricting agent tools, avoiding unrestricted shell access and --yolo , and rotating secrets present on affected runners. Remediation guidance What Is Affected Detail Scope Vulnerability CVE-2026-85259 / GHSA-g6vw-c6rx-j9ph Severity CVSS 4.0: 10.0 (Critical) Components Legacy automated triage workflows for Gemini CLI and google-github-actions/run-gemini-cli Affected range Versions before May 12, 2026, using the date-based range in Google's record Attacker-controlled input Crafted GitHub issue content Impact Command execution and sensitive-file access on the runner The GitHub advisory does not map the vulnerability to an affected npm version range or a specific fixed package version. The advisory is still marked unreviewed in the GitHub Advisory Database and has no Dependabot alerts, so a dependency scan will miss it. Check the workflow itself. A repository created after May 12 can still contain an older copied workflow. Conversely, a repository using Gemini is not automatically vulnerable: its triggers, tool permissions, credential handling, and workflow revisions determine its exposure. How the Vulnerable Workflow Reaches the Runner GitHub Actions runs jobs on machines called runners. Gemini CLI executes on that machine and invokes the tools its configuration permits. The issue author controls the text being analyzed, but should not control those tools or the runner's credentials. The pre-patch automated-triage workflow in the Gemini CLI repository shows the path: Opening or reopening an issue can trigger the job, subject to the repository and label conditions. Comment-triggered requests have a separate author-association check. The job checks out repository code onto an Ubuntu runner. A preparation step writes the issue title and body to issue_context.md . Gemini reads that file, analyzes the issue, and returns a label. A later step uses a GitHub credential to apply the label. The analysis step explicitly clears one token variable. These two settings appear in its environment: GITHUB_TOKEN: '' GEMINI_CLI_TRUST_WORKSPACE: 'true' Its tool configuration still includes file reading and a restricted shell entry: { "coreTools" : [ "run_shell_command(echo)" , "read_file" ] } These are excerpts from the historical configuration, not recommended settings. The important boundary is between reading an issue as data and allowing that content to influence actions on the runner. A mainta
```

#### Corroborating sources (7)

- **StepSecurity** (software_supply_chain)
  - Title: CVE-2026-85259: Gemini CLI Triage Flaw Lets Issue Authors Run Code in GitHub Actions
  - Published: 2026-12-07T17:16:56+00:00
  - Link: https://www.stepsecurity.io/blog/cve-2026-85259-gemini-cli-triage-flaw-lets-issue-authors-run-code-in-github-actions
  - Summary: This CVSS 10.0 vulnerability affects legacy Gemini issue-triage workflows. Learn how untrusted issue content reaches a runner, why checkout credentials matter, and what to change in your repositories.
- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: HashiCorp GitHub Breach Reportedly Exposes Production Signing Keys, Threatening Terraform and Vault Supply Chain
  - Published: 2026-12-07T19:48:13+00:00
  - Link: https://orca.security/resources/blog/hashicorp-github-breach-reportedly-exposes-production-signing-keys-threatening-terraform-and-vault-supply-chain/
  - Summary: On December 5, 2026, attackers compromised two HashiCorp bot accounts and used them to push malicious branches into at least 12 repositories within HashiCorp’s GitHub organization. The rogue branches contained malicious GitHub Actions workflows and Go test files designed to exfiltrate CI/CD secrets from automated build and test jobs. Security researchers disclosed the findings on […]
- **Huntress** (detection_response_operations)
  - Title: GTA VI Release Sparks a New Wave of Malware
  - Published: 2026-12-10T14:00:00+00:00
  - Link: https://www.huntress.com/blog/gta-vi-malware
  - Summary: GTA VI is out on console with no PC release date. Threat actors are filling the gap with fake PC installers and emulators on GitHub that deliver malware.
- **Elastic Security Labs** (detection_response_operations)
  - Title: 30 new rules for GitHub attacks that start with a stolen identity
  - Published: 2026-12-07T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/github-threat-detection-identity-tokens-cicd
  - Summary: Elastic Security now ships 50 GitHub threat detection rules. They flag disabled MFA, tokens cloning repositories from unfamiliar networks, and deleted Actions runs. Each alert looks minor alone, so an ES|QL query groups them into one investigation.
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
- **Socket** (software_supply_chain)
  - Title: Socket Zero Introduces Automated Remediation PRs
  - Published: 2026-12-04T14:43:37+00:00
  - Link: https://socket.dev/blog/automated-remediation-prs?utm_medium=feed
  - Summary: Put vulnerability remediation on autopilot with automated security patches and intelligent dependency upgrades across your GitHub repositories.

### Cluster d0d3f3bf3c — score 19

- Title: Ivanti security advisory (AV26-1242)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-08T19:06:37+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: Ivanti

#### Cluster taxonomy (union across members)
- affected_products: Ivanti
- cve_ids: CVE-2026-126124, CVE-2026-141275, CVE-2026-142393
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

#### Corroborating sources (3)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Ivanti security advisory (AV26-1242)
  - Published: 2026-12-08T19:06:37+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw
  - Published: 2026-12-10T06:41:22+00:00
  - Link: https://thehackernews.com/2026/12/attackers-target-ivanti-itsm-just-one.html
  - Summary: Threat actors have been observed attempting to break into Ivanti IT Service Management (ITSM) and execute arbitrary code, according to telemetry data from Previdian. The threat intelligence firm said it observed an exploitation attempt targeting Ivanti ITSM through its global honeypot network. The activity took the form of a crafted HTTP POST request containing a JSON-based .NET
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Attackers Target Critical Ivanti ITSM Vulnerability After Disclosure
  - Published: 2026-12-09T22:02:18+00:00
  - Link: https://securityaffairs.com/205120/hacking/attackers-target-critical-ivanti-itsm-vulnerability-after-disclosure.html
  - Summary: Attackers attempt to exploit a critical Ivanti ITSM flaw (CVE-2026-126124), prompting warnings to patch and check for suspicious activity. Ivanti ‘s critical vulnerability CVE-2026-126124 is already facing exploitation attempts. Threat intelligence firm Previdian reports that its global honeypot network detected an attack targeting Ivanti IT Service Management (ITSM) shortly after the company disclosed the flaw. […]

### Cluster 5398526b20 — score 18

- Title: Vulnerability in Natec Octopus 2 software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-08T13:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-71412/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-71412

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-71412
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-71412
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
Cleartext Transmission of Sensitive Information vulnerability (CVE-2026-71412) has been found in Natec Octopus 2 software.
```

#### Full body

```
Vulnerability in Natec Octopus 2 software 08 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-71412 Publication date 08 December 2026 Vendor Natec Product Octopus 2 Vulnerable versions all versions Vulnerability type (CWE) Cleartext Transmission of Sensitive Information ( CWE-319 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerability in Natec Octopus 2 software and participated in coordination of its disclosure. The vulnerability CVE-2026-71412 : The proprietary 2.4G radio protocol used by the Natec Octopus 2 wireless keyboard and mouse set lacks encryption and authentication for communication between the keyboard and the USB receiver. An unauthenticated attacker within radio range (a few meters) can intercept keystrokes transmitted in cleartext, including sensitive data such as passwords, and (after obtaining the device identifier from the intercepted transmission) inject arbitrary keystrokes, which can lead to execution of arbitrary commands with the privileges of the logged-in user. This product is no longer available for sale and it is impossible to update it. Credits We thank Artur ÅÄ cki for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerability in Natec Octopus 2 software
  - Published: 2026-12-08T13:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-71412/
  - Summary: Cleartext Transmission of Sensitive Information vulnerability (CVE-2026-71412) has been found in Natec Octopus 2 software.

### Cluster 39582a008b — score 18

- Title: Vulnerability in proCertum SmartSign software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-04T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-113585/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-113585

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-113585
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-113585
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
Improper restriction of XML external entity reference vulnerability (CVE-2026-113585) has been found in proCertum SmartSign software.
```

#### Full body

```
Vulnerability in proCertum SmartSign software 04 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-113585 Publication date 04 December 2026 Vendor Asseco Product proCertum SmartSign Vulnerable versions All before 9.4.5 Vulnerability type (CWE) Improper restriction of XML external entity reference ( CWE-611 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerability in proCertum SmartSign software and participated in coordination of its disclosure. The vulnerability CVE-2026-113585 : proCertum SmartSign for Windows leaks NTLM credentials because it automatically dereferences untrusted external references in XAdES documents without warning the user or asking for confirmation. An attacker can craft an XAdES document whose URI points to an attacker-controlled UNC path and trick a victim into opening or verifying it. The application then accesses the attacker's resource, causing Windows to authenticate with NTLM and expose the user's credentials, which can be cracked to recover the plaintext password. Thi issue was fixed in version 9.4.5 Credits We thank Miroslav Lucinskij from Critical Security for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerability in proCertum SmartSign software
  - Published: 2026-12-04T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-113585/
  - Summary: Improper restriction of XML external entity reference vulnerability (CVE-2026-113585) has been found in proCertum SmartSign software.

### Cluster a7feb3f394 — score 18

- Title: CVE-2026-105519 Microsoft Internet Information Services Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-105519

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-105519
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-105519
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper resolution of path equivalence in Microsoft Internet Information Services allows an unauthorized attacker to execute code over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-105519 Microsoft Internet Information Services Remote Code Execution Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - Summary: Improper resolution of path equivalence in Microsoft Internet Information Services allows an unauthorized attacker to execute code over a network.

### Cluster 233c1f5a79 — score 18

- Title: CVE-2026-118158 Microsoft Exchange Server Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118158
- Fetch status: ok
- Member count: 13
- Corroborating source count: 1
- Strong signals: CVE-2026-118158

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- cve_ids: CVE-2026-118155, CVE-2026-118158, CVE-2026-132569, CVE-2026-132570, CVE-2026-132571, CVE-2026-132572, CVE-2026-132573, CVE-2026-132575, CVE-2026-132576, CVE-2026-132577, CVE-2026-132578, CVE-2026-139917, CVE-2026-139921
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
Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes. Shutterstock.com: @awstoys. The closing Patch Tuesday for 2026 addressed at least 1,326 vulnerabilities, including 105 Microsoft rated “critical,” meaning attackers can exploit them to seize remote control over a vulnerable system with little or no help from users. Microsoft disclosed on Sunday, December 6 that attackers are exploiting a cross-site scripting bug in Outlook Web Access ( CVE-2026-145693 ). Adam Barnett at Rapid7 said an attacker could exploit the flaw by sending an email with a malicious script to an Exchange Server, hoping that a user will then view the email using Outlook on the Web (OWA). Once the malicious email is viewed, the attacker can read or send mail as the victim. Chris Goettl , vice president of product management at Ivanti , said Microsoft has re-enabled the temporary mitigation it used for a previous Exchange zero-day in July ( CVE-2026-42897 ) and has given no date for a permanent fix. He noted that Microsoft’s mitigation has known side effects: printing calendars from Outlook Web Access stops working, inline images may not display, published calendars may return an HTTP 500 error, and the OWACalendar.Proxy health check may show as unhealthy. “The catch [is] admins were told to remove that mitigation after July’s update, and a mitigation that was blocked won’t come back on its own,” Goettl said. “The first job is checking each server’s mitigation status. Exchange Server 2016 and 2019 won’t get a fix at all, and Microsoft’s advice is to consider them permanently vulnerable.” Another catch this month is CVE-2026-139934 , an Azure API Management vulnerability that earned a 9.8 CVSS (severity) scale and was being actively exploited. Microsoft has issued a fix for the flaw, but attackers have used it to steal API credentials, and those will require rotating for affected organizations. Microsoft credits advancements in artificial intelligence for a recent spate of massive Patch Tuesdays, with what used to be a yearly record becoming the average monthly patch count. “If the rate of the last few months of this year continues (~1,269 CVEs per month), 2027 is likely to see anywhere between 12,000 to 15,000 CVEs patched,” wrote Satnam Narang , senior staff researcher engineer at Tenable, noting that the total number of known exploited vulnerabilities is comparatively low. “While we are certainly floored by the sheer number of CVEs patched each month, the actual number of CVEs that impact most organizations remains smaller by comparison.” The SANS Internet Storm Center calls attention to CVE-2026-145705 , a patch for the so-called “ iisbleed ” vulnerability that makes it simple to obtain secrets like web.config from Microsoft IIS servers. For anyone interested, SANS has a clickable list of all Microsoft updates released today, indexed by severity. As always, please don’t neglect to back up your system and or data (ideally, before installing 1,300+ patches), and please leave a note in the comments about any difficulties applying updates from December’s Patch Tuesday. Update, Dec. 9, 10:01 p.m. ET: Security experts are warning about mass exploitation of a severe flaw in Microsoft’s ASP.NET framework ( CVE-2026-142748 ) that allows unauthenticated remote code execution. CrowdStrike reports that threat actors are leveraging a public exploit to acquire ASP.NET machine keys that can provide persistent access to a server. “Patching does not prevent threat actors from regaining access to a server via machine keys,” Crowdstrike wrote. “If a compromise occurs or is suspected, rotating machine keys is highly recommended.”
```

#### Corroborating sources (1)

- **Krebs on Security** (practitioner_analysis)
  - Title: Microsoft Patches 1,300+ Flaws, Warns of Exchange Zero-Day
  - Published: 2026-12-09T00:42:14+00:00
  - Link: https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/
  - Summary: Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes.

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
- cve_ids: CVE-2026-147577
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-147577
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Summary

```
CVSSv3 Score: 9.6 An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests.This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise:IP:166.88.100.22613.193.195.20896.126.191.254107.149.105.246Added file:/tmp/a_auth_keys.bakYou can check it with the command: "diagnose system filesystem list tmp" Revised on 2026-12-09 00:00:00
```

#### Full body

```
PSIRT Authentication bypass in administrative interface Summary An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests. This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise: IP: 166.88.100.226 13.193.195.208 96.126.191.254 107.149.105.246 Added file: /tmp/a_auth_keys.bak You can check it with the command: "diagnose system filesystem list tmp" Version Affected Solution FortiAnalyzer 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer 7.4 Not affected Not Applicable FortiAnalyzer 7.2 Not affected Not Applicable FortiAnalyzer Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer Cloud 7.4 Not affected Not Applicable FortiAnalyzer Cloud 7.2 Not affected Not Applicable FortiManager 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager 7.4 Not affected Not Applicable FortiManager 7.2 Not affected Not Applicable FortiManager Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager Cloud 7.4 Not affected Not Applicable FortiManager Cloud 7.2 Not affected Not Applicable Workaround: For FortiManager, you may add local-in policies to whitelist the IP addresses of administrators that are allowed to connect. Example: config system local-in-policy edit 1 set action accept set dport 443 set src next edit 2 set dport 443 next end Alternatively, set trusted hosts setting for ALL administrators to restrict access to this set of IPs. The FortiManager unit does not respond to administrative access attempts and cannot be pinged from any other hosts. If you leave even one administrator unrestricted, the unit accepts administrative access attempts on any interface that has administrative access enabled, potentially exposing the unit to attempts to gain unauthorized access Alternatively, disable HTTP or HTTPS interface. Acknowledgement Internally discovered and reported by Theo Leleu of Fortinet Product Security team. Virtual Patch No Timeline 2026-12-09: Initial publication IR Number FG-IR-26-290 Published Date Dec 9, 2026 Component GUI Severity Critical Discovered Internal Attack Type Unauthenticated Known Exploited Yes CVSSv3 Score 9.6 Impact Execute unauthorized code or commands CVE ID CVE-2026-147577 Download CVRF CSAF STIX
```

#### Corroborating sources (1)

- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Authentication bypass in administrative interface
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-290
  - Summary: CVSSv3 Score: 9.6 An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests.This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise:IP:166.88.100.22613.193.195.20896.126.191.254107.149.105.246Added file:/tmp/a_auth_keys.bakYou can check it with the command: "diagnose system filesystem list tmp" Revised on 2026-12-09 00:00:00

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

### Cluster 9432c7ac05 — score 16

- Title: CVE-2026-145713 Microsoft AutoUpdate (MAU) Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145713
- Fetch status: ok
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

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145713 Microsoft AutoUpdate (MAU) Elevation of Privilege Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145713
  - Summary: Relative path traversal in Microsoft AutoUpdate (MAU) allows an authorized attacker to elevate privileges locally.

### Cluster 22548ac4d9 — score 16

- Title: CVE-2026-145712 Windows Distributed File System (DFS) Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145712
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-145712

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-109458, CVE-2026-135315, CVE-2026-145712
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

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145712 Windows Distributed File System (DFS) Elevation of Privilege Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145712
  - Summary: Out-of-bounds read in Windows Distributed File System (DFS) allows an authorized attacker to elevate privileges locally.

### Cluster 753df3bce1 — score 16

- Title: CVE-2026-145711 Windows Admin Center Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145711
- Fetch status: ok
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

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145711 Windows Admin Center Elevation of Privilege Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145711
  - Summary: Relative path traversal in Windows Admin Center allows an authorized attacker to elevate privileges over a network.

### Cluster fd41c18846 — score 16

- Title: CVE-2026-139933 Microsoft Teams SDK Spoofing Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139933
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-139933

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-139933
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-139933
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Improper verification of cryptographic signature in Microsoft Teams SDK allows an unauthorized attacker to perform spoofing over a network.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-139933 Microsoft Teams SDK Spoofing Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139933
  - Summary: Improper verification of cryptographic signature in Microsoft Teams SDK allows an unauthorized attacker to perform spoofing over a network.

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

### Cluster b517bffdd8 — score 16

- Title: CVE-2026-128173 Microsoft Exchange Online Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-128173
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-128173

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-128173, CVE-2026-144362, CVE-2026-144363, CVE-2026-145709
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

### Cluster 92677cdf4e — score 16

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

### Cluster 75f6461fc4 — score 16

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

### Cluster dfae7ec6d8 — score 16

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

### Cluster 53e1cebe45 — score 16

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

### Cluster ec2d838b3e — score 16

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

### Cluster 658e861fe0 — score 15

- Title: Microsoft security advisory (AV26-1260)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-10T20:44:55+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1260
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-105519
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-105519
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Microsoft security advisory (AV26-1260) Serial number: AV26-1260 Date: December 10, 2026 As of December 10, 2026, Microsoft is affected by a vulnerability in the following products: Windows 10 Version 1607 Prior to 10.0.14393.9784 Windows 10 Version 1809 Prior to 10.0.17763.9625 Windows 10 Version 21H2 Prior to 10.0.19044.7943 Windows 10 Version 22H2 Prior to 10.0.19045.7943 Windows 11 Version 24H2 Prior to 10.0.26100.10251 Windows 11 Version 25H2 Prior to 10.0.26200.10251 Windows 11 Version 26H2 Prior to 10.0.26300.10251 Windows 11 version 26H1 Prior to 10.0.28000.3782 Windows Server 2016 Prior to 10.0.14393.9784 Windows Server 2016 (Server Core installation) Prior to 10.0.14393.9784 Windows Server 2019 Prior to 10.0.17763.9625 Windows Server 2019 (Server Core installation) Prior to 10.0.17763.9625 Windows Server 2022 Prior to 10.0.20348.6019 Windows Server 2025 Prior to 10.0.26100.34034 Windows Server 2025 (Server Core installation) Prior to 10.0.26100.34034 Microsoft indicates that CVE-2026-105519 is exploited in the wild. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. CVE-2026-105519 - Security Update Guide - Microsoft - Microsoft Internet Information Services Remote Code Execution Vulnerability Vulnerabilities - Security Update Guide - Microsoft Date modified: 2026-12-10
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Microsoft security advisory (AV26-1260)
  - Published: 2026-12-10T20:44:55+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1260

### Cluster 195a7dad30 — score 15

- Title: SolarWinds security advisory (AV26-1259)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-10T19:35:10+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/solarwinds-security-advisory-av26-1259
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: SolarWinds

#### Cluster taxonomy (union across members)
- affected_products: SolarWinds
- cve_ids: CVE-2026-127238, CVE-2026-28333
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: SolarWinds
- cve_ids: CVE-2026-28333, CVE-2026-127238
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
SolarWinds security advisory (AV26-1259) Serial number: AV26-1259 Date: December 10, 2026 As of December 10, 2026, SolarWinds is affected by vulnerabilities in the following product: Web Help Desk Prior to or equal to 2026.2.1 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. SolarWinds Web Help Desk Remote Code Execution Vulnerability (CVE-2026-28333) SolarWinds Web Help Desk Broken Access Control Vulnerability (CVE-2026-127238) SolarWinds Security Vulnerabilities Date modified: 2026-12-10
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SolarWinds security advisory (AV26-1259)
  - Published: 2026-12-10T19:35:10+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/solarwinds-security-advisory-av26-1259

### Cluster a3d6d8e59a — score 15

- Title: JetBrains security advisory (AV26-1224) – Update 2
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-10T18:16:11+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1224
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-136858
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-136858
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
JetBrains security advisory (AV26-1224) – Update 2 Serial Number: AV26-1224 Date: December 3, 2026 Updated: December 10, 2026 As of December 2, 2026, JetBrains is affected by a vulnerability in the following product: TeamCity Prior to 2026.3 Prior to 2026.2.3 Prior to 2026.1.7 Update 1 Open-source reporting indicates that CVE-2026-136858 is exploited in the wild. Update 2 On December 10, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-136858 to their Known Exploited Vulnerabilities (KEV) Database. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. JetBrains Fixed Security Advisories JetBrains Security Bulletin CISA KEV: CVE-2026-136858 Date modified: 2026-12-10
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: JetBrains security advisory (AV26-1224) – Update 2
  - Published: 2026-12-10T18:16:11+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1224

### Cluster da4ab093d9 — score 15

- Title: Atlassian security advisory (AV26-1258)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-10T15:35:23+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/atlassian-security-advisory-av26-1258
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
Atlassian security advisory (AV26-1258) Serial number: AV26-1258 Date: December 10, 2026 As of December 9, 2026, Atlassian is affected by vulnerabilities in the following products: Bamboo Data Center and Server Prior to 10.2.27 Prior to 11.0.8 Prior to 12.0.5 Prior to 12.1.14 Prior to 13.0.2 Bitbucket Data Center and Server Prior to 9.4.29 Prior to 9.5.2 Prior to 9.6.5 Prior to 10.0.2 Prior to 10.1.5 Prior to 10.2.9 Prior to 10.3.2 Prior to 10.4.3 Prior to 10.5.2 Confluence Data Center and Server Prior to 8.5.31 Prior to 9.2.30 Prior to 9.3.2 Prior to 9.4.1 Prior to 9.5.4 Prior to 10.0.3 Prior to 10.1.2 Prior to 10.2.20 Prior to 11.0.1 Crowd Data Center and Server Prior to 7.2.6 Fisheye/Crucible Prior to 4.9.16 Jira Data Center and Server Prior to 10.3.28 Prior to 10.4.1 Prior to 10.5.1 Prior to 10.6.1 Prior to 10.7.4 Prior to 11.0.1 Prior to 11.1.1 Prior to 11.2.1 Prior to 11.3.14 Jira Service Management Data Center and Server Prior to 10.3.28 Prior to 10.4.1 Prior to 10.5.1 Prior to 10.6.1 Prior to 10.7.4 Prior to 11.0.1 Prior to 11.1.1 Prior to 11.2.1 Prior to 11.3.14 The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Security Advisories & Bulletins Date modified: 2026-12-10
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Atlassian security advisory (AV26-1258)
  - Published: 2026-12-10T15:35:23+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/atlassian-security-advisory-av26-1258

### Cluster 30dfbdd254 — score 15

- Title: Citrix security advisory (AV26-1257)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-10T15:16:55+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/citrix-security-advisory-av26-1257
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Citrix
- cve_ids: CVE-2026-141122, CVE-2026-141123, CVE-2026-146640, CVE-2026-146641
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: Citrix
- cve_ids: CVE-2026-141122, CVE-2026-141123, CVE-2026-146641, CVE-2026-146640
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Citrix security advisory (AV26-1257) Serial number: AV26-1257 Date: December 10, 2026 As of December 10, 2026, Citrix is affected by vulnerabilities in the following products: Citrix EPA Clients for Linux Prior to 26.12.2 NetScaler ADC and NetScaler Gateway Prior to 13.1-64.43 Prior to 14.1-73.64 NetScaler ADC FIPS Prior to 14.1-73.64 FIPS Prior to 13.1-37.296 FIPS & NDcPP NetScaler SVM Prior to 13.1-64.43 Prior to 14.1-73.64 NetScaler Console Prior to 14.1-74.36 Secure Access Client for Linux Prior to 26.12.1 Secure Access Client for Windows Prior to 26.12.1.5 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. CTX697402 - NetScaler Console Security Bulletin for CVE-2026-141122 and CVE-2026-141123 CTX697390 - Citrix NetScaler ADC, Citrix NetScaler Gateway and Citrix NetScaler SVM Security Bulletin CTX697419 - Citrix SecurAccess Client for Linux and Citrix EPA Clients for Linux Security Bulletin for CVE-2026-146641 CTX697414 - Citrix SecurAccess Client for Windows Security Bulletin for CVE-2026-146640 Citrix Security Advisories Date modified: 2026-12-10
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Citrix security advisory (AV26-1257)
  - Published: 2026-12-10T15:16:55+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/citrix-security-advisory-av26-1257

### Cluster 49917edfa6 — score 15

- Title: Apache security advisory (AV26-1255)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-10T14:45:39+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/apache-security-advisory-av26-1255
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-137827
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-137827
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Apache security advisory (AV26-1255) Serial number: AV26-1255 Date: December 10, 2026 As of June 8, 2026, Apache Software Foundation is affected by a vulnerability in the following product: Apache HTTP Server Prior to or equal to 2.4.72 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. CVE-2026-137827 (critical): mod_http2 RCE via host name lookups Apache http Server Project Date modified: 2026-12-10
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Apache security advisory (AV26-1255)
  - Published: 2026-12-10T14:45:39+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/apache-security-advisory-av26-1255

### Cluster 9b7f337600 — score 15

- Title: GitLab security advisory (AV26-1254)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-10T14:36:21+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1254
- Fetch status: ok
- Member count: 1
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
GitLab security advisory (AV26-1254) Serial number: AV26-1254 Date: December 10, 2026 As of December 9, 2026, GitLab is affected by vulnerabilities in the following product: GitLab Community Edition (CE) and Enterprise Edition (EE) Prior to 19.6.3 Prior to 19.5.10 Prior to 19.4.12 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. GitLab Patch Release: 19.6.3, 19.5.10, 19.4.12 GitLab release notes Date modified: 2026-12-10
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: GitLab security advisory (AV26-1254)
  - Published: 2026-12-10T14:36:21+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1254

### Cluster 1442bc8534 — score 15

- Title: NemesIIS - patch your Microsoft IIS servers immediately, (Wed, Dec 9th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-12-09T18:20:17+00:00
- Link: https://isc.sans.edu/diary/rss/33592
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
EDIT: since the full RCE exploit is out, and this can be easily made wormable, we are raising Infocon to YELLOW .
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: NemesIIS - patch your Microsoft IIS servers immediately, (Wed, Dec 9th)
  - Published: 2026-12-09T18:20:17+00:00
  - Link: https://isc.sans.edu/diary/rss/33592
  - Summary: EDIT: since the full RCE exploit is out, and this can be easily made wormable, we are raising Infocon to YELLOW .

### Cluster 8cf93345df — score 15

- Title: Systerel S2OPC
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-06
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-142466

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, education, legal_professional, manufacturing_industrial
- cve_ids: CVE-2026-142466
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial, education, legal_professional
- cve_ids: CVE-2026-142466
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability may allow an attacker to forge a discovery entry. The following versions of Systerel S2OPC are affected: S2OPC >=1.0.0|<1.7.4 (CVE-2026-142466) CVSS Vendor Equipment v3 6.5 Systerel S2OPC 1 Vulnerability Missing Authentication for Critical Function Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Transportation Systems Countries/Areas Deployed: Europe, North America Company Headquarters Location: France Vulnerabilities CVE-2026-142466 When S2OPC runs as a Discovery Server, RegisterServer2 is accepted on SecurityPolicy None channels, and the ServerUri is not checked against the caller's certificate. Read More 1 Affected Product Systerel S2OPC >=1.0.0|<1.7.4 Product Status: known_affected Remediations Vendor fix Systerel recommends users update to S2OPC 1.7.4 (https://gitlab.com/systerel/S2OPC/-/work_items/1847). Only Discovery Server deployments are affected which is not the default application ty
```

#### Full body

```
ICS Advisory Systerel S2OPC Release Date December 10, 2026 Alert Code ICSA-26-344-06 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability may allow an attacker to forge a discovery entry. The following versions of Systerel S2OPC are affected: S2OPC >=1.0.0|<1.7.4 (CVE-2026-142466) CVSS Vendor Equipment v3 6.5 Systerel S2OPC 1 Vulnerability Missing Authentication for Critical Function Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Transportation Systems Countries/Areas Deployed: Europe, North America Company Headquarters Location: France Vulnerabilities CVE-2026-142466 When S2OPC runs as a Discovery Server, RegisterServer2 is accepted on SecurityPolicy None channels, and the ServerUri is not checked against the caller's certificate. Read More 1 Affected Product Systerel S2OPC >=1.0.0|<1.7.4 Product Status: known_affected Remediations Vendor fix Systerel recommends users update to S2OPC 1.7.4 (https://gitlab.com/systerel/S2OPC/-/work_items/1847). Only Discovery Server deployments are affected which is not the default application type. As a workaround until updating to the newest version, do not use the Discovery Server application type. Additional Metrics Relevant CWE: CWE-306 Missing Authentication for Critical Function CVSS Version Base Score Base Severity Vector String 3.1 6.5 MEDIUM CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:L/A:L 4.0 6.9 MEDIUM CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:L/VA:L/SC:N/SI:N/SA:N View CVE Details Acknowledgments Jason Huibin Wang of iTrust Centre for Research in Cyber Security, Singapore University of Technology and Design (SUTD) reported this vulnerability to Systerel and CISA. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer to Avoiding Social Engineering and Phishing Attacks for more information on social engineering attacks. No known public exploitation specifically targeting these vulnerabilities has been reported to CISA at this time. Revision History Initial Release Date: 2026-12-10 Date Revision Summary 2026-12-10 1 Initial Publication Legal Notice and Terms of Use This pr
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Systerel S2OPC
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-06
  - Summary: View CSAF Summary Successful exploitation of this vulnerability may allow an attacker to forge a discovery entry. The following versions of Systerel S2OPC are affected: S2OPC >=1.0.0|<1.7.4 (CVE-2026-142466) CVSS Vendor Equipment v3 6.5 Systerel S2OPC 1 Vulnerability Missing Authentication for Critical Function Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Transportation Systems Countries/Areas Deployed: Europe, North America Company Headquarters Location: France Vulnerabilities CVE-2026-142466 When S2OPC runs as a Discovery Server, RegisterServer2 is accepted on SecurityPolicy None channels, and the ServerUri is not checked against the caller's certificate. Read More 1 Affected Product Systerel S2OPC >=1.0.0|<1.7.4 Product Status: known_affected Remediations Vendor fix Systerel recommends users update to S2OPC 1.7.4 (https://gitlab.com/systerel/S2OPC/-/work_items/1847). Only Discovery Server deployments are affected which is not the default application ty

### Cluster f885195b9f — score 15

- Title: Dynon SkyView HDX EFIS
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-03
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, government, manufacturing_industrial
- cve_ids: CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: government, critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to execute unauthorized commands, which would impact the confidentiality, integrity, and availability of the product. The following versions of Dynon SkyView HDX EFIS are affected: SkyView HDX SV-HDX1100 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) SkyView HDX SV-HDX800 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) CVSS Vendor Equipment v3 9.3 Dynon SkyView HDX SV-HDX1100 2 Vulnerabilities Missing Authentication for Critical Function, Exposed Dangerous Method or Function Background Critical Infrastructure Sectors: Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-126927 Dynon SkyView includes a privileged local command service that executes commands without authenticating the caller, which could allow a local attacker to run arbit
```

#### Full body

```
ICS Advisory Dynon SkyView HDX EFIS Release Date December 10, 2026 Alert Code ICSA-26-344-03 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to execute unauthorized commands, which would impact the confidentiality, integrity, and availability of the product. The following versions of Dynon SkyView HDX EFIS are affected: SkyView HDX SV-HDX1100 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) SkyView HDX SV-HDX800 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) CVSS Vendor Equipment v3 9.3 Dynon SkyView HDX SV-HDX1100 2 Vulnerabilities Missing Authentication for Critical Function, Exposed Dangerous Method or Function Background Critical Infrastructure Sectors: Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-126927 Dynon SkyView includes a privileged local command service that executes commands without authenticating the caller, which could allow a local attacker to run arbitrary commands as root on the device. Read More 2 Affected Products Dynon SkyView HDX SV-HDX1100 <=16.7.2.12073 Product Status: known_affected Remediations None available Dynon did not respond to CISA's request for coordination. Users are encouraged to reach out to Dynon for support. (support@dynon.com) Dynon SkyView HDX SV-HDX800 <=16.7.2.12073 Product Status: known_affected Remediations None available Dynon did not respond to CISA's request for coordination. Users are encouraged to reach out to Dynon for support. (support@dynon.com) Additional Metrics Relevant CWE: CWE-306 Missing Authentication for Critical Function CVSS Version Base Score Base Severity Vector String 3.1 7.8 HIGH CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H 4.0 7.3 HIGH CVSS:4.0/AV:L/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details CVE-2026-126928 Dynon SkyView exposes a network console that executes input through a scripting interpreter without authentication and disables the device’s safety watchdogs on the same path, which could allow an unauthenticated attacker on the network to run arbitrary commands as root. Reachability of this console is governed by a build-type value rather than a dedicated security control. Disabling the safety watchdogs on a device that drives primary flight instrumentation could present a physical safety risk. Read More 4 Affected Products Dynon SkyView HDX SV-HDX1100 <=16.7.2.12073 Product Status: known_affected Remediations None available Dynon did not respond to CISA's request for coordination. Users are encouraged to reach out to Dynon for support. (support@dynon.com) Dynon SkyView HDX SV-HDX800 <=16.7.2.12073 Product Status: known_affected Remediations None available Dynon did not respond to CISA's request for coordination. Users are encouraged to reach out to Dynon for support. (support@dynon.com) Dynon SkyView HDX SV-HDX1100 <=16.7.2.12073 Product Status: known_affected Remediations None available Dynon did not respond to CISA's request for coordination. Users are encouraged to reach out to Dynon for support. (support@dynon.com) Dynon SkyView HDX SV-HDX800 <=16.7.2.12073 Product Status: known_affected Remediations None available Dynon did not respond to CISA's request for coordination. Users are encouraged to reach out to Dynon for support. (support@dynon.com) Additional Metrics Relevant CWE: CWE-306 Missing Authentication for Critical Function CVSS Version Base Score Base Severity Vector String 3.1 7.5 HIGH CVSS:3.1/AV:A/AC:H/PR:N/UI:N/S:U/C:H/I:H/A:H 4.0 7.7 HIGH CVSS:4.0/AV:A/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details CVE-2026-126929 Dynon SkyView runs a network file service that is enabled by default and performs no authentication, which could allow an unauthenticated attacker on the network to read and write files, exec
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Dynon SkyView HDX EFIS
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-03
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to execute unauthorized commands, which would impact the confidentiality, integrity, and availability of the product. The following versions of Dynon SkyView HDX EFIS are affected: SkyView HDX SV-HDX1100 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) SkyView HDX SV-HDX800 <=16.7.2.12073 (CVE-2026-126927, CVE-2026-126928, CVE-2026-126929, CVE-2026-126930) CVSS Vendor Equipment v3 9.3 Dynon SkyView HDX SV-HDX1100 2 Vulnerabilities Missing Authentication for Critical Function, Exposed Dangerous Method or Function Background Critical Infrastructure Sectors: Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-126927 Dynon SkyView includes a privileged local command service that executes commands without authenticating the caller, which could allow a local attacker to run arbit

### Cluster 81a1fa521d — score 15

- Title: Sungrow Logger1000A
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-04
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125935

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-125935, CVE-2026-125936, CVE-2026-125937, CVE-2026-125938
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-125935, CVE-2026-125936, CVE-2026-125937, CVE-2026-125938
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow for an attacker to execute arbitrary code, gain unauthorized access to privileged accounts, or access hard-coded credentials. The following versions of Sungrow Logger1000A are affected: Logger1000A CVSS Vendor Equipment v3 9.9 Sungrow Logger1000A 4 Vulnerabilities Use of Hard-coded Credentials, Hidden Functionality, Improper Verification of Cryptographic Signature, Use of Hard-coded Cryptographic Key Background Critical Infrastructure Sectors: Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-125935 In Sungrow Logger1000A, an attacker with access to affected management interfaces may be able to authenticate using publicly known credentials and gain unauthorized access to the device. Read More 1 Affected Product Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.
```

#### Full body

```
ICS Advisory Sungrow Logger1000A Release Date December 10, 2026 Alert Code ICSA-26-344-04 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow for an attacker to execute arbitrary code, gain unauthorized access to privileged accounts, or access hard-coded credentials. The following versions of Sungrow Logger1000A are affected: Logger1000A CVSS Vendor Equipment v3 9.9 Sungrow Logger1000A 4 Vulnerabilities Use of Hard-coded Credentials, Hidden Functionality, Improper Verification of Cryptographic Signature, Use of Hard-coded Cryptographic Key Background Critical Infrastructure Sectors: Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-125935 In Sungrow Logger1000A, an attacker with access to affected management interfaces may be able to authenticate using publicly known credentials and gain unauthorized access to the device. Read More 1 Affected Product Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.00.P065B002 or later. Additional Metrics Relevant CWE: CWE-798 Use of Hard-coded Credentials CVSS Version Base Score Base Severity Vector String 3.1 7.6 HIGH CVSS:3.1/AV:P/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H 4.0 8.4 HIGH CVSS:4.0/AV:P/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:L/SA:L View CVE Details CVE-2026-125936 In Sungrow Logger1000A, a privileged service account uses a predictable password-generation mechanism. If the account is enabled, an attacker may be able to derive valid credentials and obtain unauthorized access to the device with elevated privileges. Read More 2 Affected Products Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.00.P065B002 or later. Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.00.P065B002 or later. Additional Metrics Relevant CWE: CWE-912 Hidden Functionality CVSS Version Base Score Base Severity Vector String 3.1 9.9 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:L/A:L 4.0 9.5 CRITICAL CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:L/SA:L View CVE Details CVE-2026-125937 In Sungrow Logger1000A, an authenticated attacker may be able to upload and install a malicious firmware package, resulting in arbitrary code execution with elevated privileges. Read More 3 Affected Products Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.00.P065B002 or later. Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.00.P065B002 or later. Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.00.P065B002 or later. Additional Metrics Relevant CWE: CWE-347 Improper Verification of Cryptographic Signature CVSS Version Base Score Base Severity Vector String 3.1 8.2 HIGH CVSS:3.1/AV:N/AC:L/PR:L/UI:R/S:C/C:H/I:L/A:L 4.0 9.3 CRITICAL CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:A/VC:H/VI:H/VA:H/SC:H/SI:L/SA:L View CVE Details CVE-2026-125938 In Sungrow Logger1000A, the password recovery mechanism relies on hardcoded cryptographic material and predictable inputs. An attacker with knowledge of device-specific information may be able to generate valid password reset credentials and gain unauthorized access to privileged accounts. Read More 4 Affected Products Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.00.P065B002 or later. Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.00.P065B002 or later. Sungrow Logger10
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Sungrow Logger1000A
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-04
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow for an attacker to execute arbitrary code, gain unauthorized access to privileged accounts, or access hard-coded credentials. The following versions of Sungrow Logger1000A are affected: Logger1000A CVSS Vendor Equipment v3 9.9 Sungrow Logger1000A 4 Vulnerabilities Use of Hard-coded Credentials, Hidden Functionality, Improper Verification of Cryptographic Signature, Use of Hard-coded Cryptographic Key Background Critical Infrastructure Sectors: Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-125935 In Sungrow Logger1000A, an attacker with access to affected management interfaces may be able to authenticate using publicly known credentials and gain unauthorized access to the device. Read More 1 Affected Product Sungrow Logger1000A <LOGGER-SV300.001.00.P065B002 Product Status: known_affected Remediations Vendor fix Update to LOGGER-SV300.001.

### Cluster c486d4569c — score 15

- Title: CyberPower Systems PowerPanel Business Edition (PPBE)
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-02
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-120992, CVE-2026-123004

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, healthcare, manufacturing_industrial
- cve_ids: CVE-2026-120992, CVE-2026-123004
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: healthcare, critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-120992, CVE-2026-123004
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to upload and execute arbitrary code. The following versions of CyberPower Systems PowerPanel Business Edition (PPBE) are affected: PowerPanel Business 4.12.4 (CVE-2026-120992, CVE-2026-123004) CVSS Vendor Equipment v3 9.1 CyberPower PowerPanel Business 2 Vulnerabilities Unrestricted Upload of File with Dangerous Type, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Energy, Water and Wastewater Systems, Healthcare and Public Health, Emergency Services, Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-120992 An unrestricted file upload vulnerability exists that could allow an authenticated user to upload arbitrary files to the affected system. The vulnerability results from the application's reliance on filename extension validation
```

#### Full body

```
ICS Advisory CyberPower Systems PowerPanel Business Edition (PPBE) Release Date December 10, 2026 Alert Code ICSA-26-344-02 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to upload and execute arbitrary code. The following versions of CyberPower Systems PowerPanel Business Edition (PPBE) are affected: PowerPanel Business 4.12.4 (CVE-2026-120992, CVE-2026-123004) CVSS Vendor Equipment v3 9.1 CyberPower PowerPanel Business 2 Vulnerabilities Unrestricted Upload of File with Dangerous Type, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Energy, Water and Wastewater Systems, Healthcare and Public Health, Emergency Services, Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-120992 An unrestricted file upload vulnerability exists that could allow an authenticated user to upload arbitrary files to the affected system. The vulnerability results from the application's reliance on filename extension validation to enforce file-type restrictions. Uploaded files are evaluated solely against an allowlist of permitted extensions, while the underlying file content and format are not verified. Read More 1 Affected Product CyberPower PowerPanel Business 4.12.4 Product Status: known_affected Remediations Vendor fix CyberPower has released v4.13 of PowerPanel Business to address these vulnerabilities. See the CyberPower product security advisory here: https://www.cyberpower.com/content/support/product-security-advisory Additional Metrics Relevant CWE: CWE-434 Unrestricted Upload of File with Dangerous Type CVSS Version Base Score Base Severity Vector String 3.1 6.8 MEDIUM CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:C/C:N/I:H/A:N 4.0 8.2 HIGH CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:N/VI:H/VA:N/SC:N/SI:H/SA:N View CVE Details CVE-2026-123004 A path traversal vulnerability exists in the profile import functionality that could allow an authenticated administrator to achieve arbitrary code execution with elevated privileges on Windows systems. The vulnerability stems from insufficient validation of executable file paths contained within imported profile data. An attacker with administrative access can craft a malicious profile that specifies an executable path outside of the application's intended command directory. Read More 2 Affected Products CyberPower PowerPanel Business 4.12.4 Product Status: known_affected Remediations Vendor fix CyberPower has released v4.13 of PowerPanel Business to address these vulnerabilities. See the CyberPower product security advisory here: https://www.cyberpower.com/content/support/product-security-advisory CyberPower PowerPanel Business 4.12.4 Product Status: known_affected Remediations Vendor fix CyberPower has released v4.13 of PowerPanel Business to address these vulnerabilities. See the CyberPower product security advisory here: https://www.cyberpower.com/content/support/product-security-advisory Additional Metrics Relevant CWE: CWE-22 Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') CVSS Version Base Score Base Severity Vector String 3.1 9.1 CRITICAL CVSS:3.1/AV:N/AC:L/PR:H/UI:N/S:C/C:H/I:H/A:H 4.0 9.4 CRITICAL CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H View CVE Details Acknowledgments Nathe reported these vulnerabilities to CyberPower Systems and CISA. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual P
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CyberPower Systems PowerPanel Business Edition (PPBE)
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-02
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to upload and execute arbitrary code. The following versions of CyberPower Systems PowerPanel Business Edition (PPBE) are affected: PowerPanel Business 4.12.4 (CVE-2026-120992, CVE-2026-123004) CVSS Vendor Equipment v3 9.1 CyberPower PowerPanel Business 2 Vulnerabilities Unrestricted Upload of File with Dangerous Type, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') Background Critical Infrastructure Sectors: Energy, Water and Wastewater Systems, Healthcare and Public Health, Emergency Services, Transportation Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-120992 An unrestricted file upload vulnerability exists that could allow an authenticated user to upload arbitrary files to the affected system. The vulnerability results from the application's reliance on filename extension validation

### Cluster 78d180b57e — score 15

- Title: Mindray TE5, TE7, TE7 Max Ultrasound Machines
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-344-01
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-130825, CVE-2026-130826, CVE-2026-130827

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, healthcare, manufacturing_industrial
- cve_ids: CVE-2026-130825, CVE-2026-130826, CVE-2026-130827
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: healthcare, critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-130827, CVE-2026-130825, CVE-2026-130826
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to utilize an insecure update mechanism, obtain sensitive information, and use hard-coded credentials. The following versions of Mindray TE5, TE7, TE7 Max Ultrasound Machines are affected: TE7 Max <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE5 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE7 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) CVSS Vendor Equipment v3 7.5 Mindray TE7 Max 3 Vulnerabilities Download of Code Without Integrity Check, Cleartext Transmission of Sensitive Information, Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-130825 The Mindray TE5, TE7, and TE7 Max includes a legacy insecure update mechanism. During startup, the
```

#### Full body

```
ICS Medical Advisory Mindray TE5, TE7, TE7 Max Ultrasound Machines Release Date December 10, 2026 Alert Code ICSMA-26-344-01 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to utilize an insecure update mechanism, obtain sensitive information, and use hard-coded credentials. The following versions of Mindray TE5, TE7, TE7 Max Ultrasound Machines are affected: TE7 Max <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE5 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE7 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) CVSS Vendor Equipment v3 7.5 Mindray TE7 Max 3 Vulnerabilities Download of Code Without Integrity Check, Cleartext Transmission of Sensitive Information, Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-130825 The Mindray TE5, TE7, and TE7 Max includes a legacy insecure update mechanism. During startup, the TE5, TE7, TE7 Max automatically checks for and downloads available updates for certain software components. This communication occurs over an unencrypted channel, with no cryptographic validation to ensure the binary originates from Mindray. If an attacker is able to control the network path, the attacker may supply malicious binary that could execute on the affected device. Read More 3 Affected Products Mindray TE5 >=5.0.0|<=5.9.0 Product Status: known_affected Remediations Vendor fix Mindray recommends users update TE5, TE7, and TE7 Max ultrasound machines to v5.10.0. The Mindray TE5, TE7, and TE7 Max does not typically require internet access, if not required TE5, TE7, and TE7 Max should be deployed on a network segment which does not allow routing to the internet. If internet access is required, limit outbound traffic to the specific addresses of the third-party QPath application, utilize the TE5, TE7, and TE7 Max's internal VPN connection, and block all other internet traffic. Mindray TE7 Max >=5.0.0|<=5.9.0 Product Status: known_affected Remediations Vendor fix Mindray recommends users update TE5, TE7, and TE7 Max ultrasound machines to v5.10.0. The Mindray TE5, TE7, and TE7 Max does not typically require internet access, if not required TE5, TE7, and TE7 Max should be deployed on a network segment which does not allow routing to the internet. If internet access is required, limit outbound traffic to the specific addresses of the third-party QPath application, utilize the TE5, TE7, and TE7 Max's internal VPN connection, and block all other internet traffic. Mindray TE7 >=5.0.0|<=5.9.0 Product Status: known_affected Remediations Vendor fix Mindray recommends users update TE5, TE7, and TE7 Max ultrasound machines to v5.10.0. The Mindray TE5, TE7, and TE7 Max does not typically require internet access, if not required TE5, TE7, and TE7 Max should be deployed on a network segment which does not allow routing to the internet. If internet access is required, limit outbound traffic to the specific addresses of the third-party QPath application, utilize the TE5, TE7, and TE7 Max's internal VPN connection, and block all other internet traffic. Additional Metrics Relevant CWE: CWE-494 Download of Code Without Integrity Check CVSS Version Base Score Base Severity Vector String 3.1 7.5 HIGH CVSS:3.1/AV:N/AC:H/PR:N/UI:R/S:U/C:H/I:H/A:H 4.0 7.7 HIGH CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details CVE-2026-130826 The Mindray TE5, TE7, and TE7 Max transmits operational device data over unencrypted communications channel. An actor who gains control of the network path may be able intercept the communications and gain access to operational data regarding the TE5, TE7, and TE7 Max device, status and configuration, no
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Mindray TE5, TE7, TE7 Max Ultrasound Machines
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-344-01
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to utilize an insecure update mechanism, obtain sensitive information, and use hard-coded credentials. The following versions of Mindray TE5, TE7, TE7 Max Ultrasound Machines are affected: TE7 Max <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE5 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) TE7 <=5.9.0, >=5.0.0|<=5.9.0 (CVE-2026-130827, CVE-2026-130825, CVE-2026-130826) CVSS Vendor Equipment v3 7.5 Mindray TE7 Max 3 Vulnerabilities Download of Code Without Integrity Check, Cleartext Transmission of Sensitive Information, Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-130825 The Mindray TE5, TE7, and TE7 Max includes a legacy insecure update mechanism. During startup, the

### Cluster fd7e9d7703 — score 15

- Title: Microsoft releases emergency patch for new IIS zero-day exploited in attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-10T20:18:19+00:00
- Link: https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ddos, zero_day
- affected_products: Azure, Microsoft Defender, Microsoft Windows
- cve_ids: CVE-2026-105519, CVE-2026-142748
- urgency_signals: emergency_patch, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, ddos
- affected_products: Microsoft Defender, Microsoft Windows, Azure
- cve_ids: CVE-2026-142748, CVE-2026-105519
- urgency_signals: zero_day, preauth_unauth, emergency_patch
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Microsoft has released emergency out-of-band security updates to patch a new critical Internet Information Services (IIS) vulnerability that attackers exploited in zero-day attacks. [...]
```

#### Full body

```
Microsoft releases emergency patch for new IIS zero-day exploited in attacks By Lawrence Abrams December 10, 2026 03:18 PM 0 Updated to add Microsoft's statement. Microsoft has released emergency out-of-band security updates to patch a new critical Internet Information Services (IIS) vulnerability that attackers exploited in zero-day attacks. After publishing this story, Microsoft confirmed to BleepingComputer that the newly disclosed vulnerability was discovered while investigating NemesIIS. "During our investigation of CVE-2026-142748, we identified a separate vulnerability affecting Internet Information Services (IIS). We accelerated the development and release of an out-of-band security update to address this issue and help protect customers," a Microsoft spokesperson told BleepingComputer. Internet Information Services (IIS) is Microsoft's web server software used to host websites, web applications, and services on Windows and Windows Server systems. The vulnerability, tracked as CVE-2026-105519 , has a CVSS score of 8.1 and is caused by an improper path-equivalence resolution weakness in IIS. The flaw can be exploited remotely by unauthenticated attackers using specially crafted network requests without requiring user interaction. However, exploitation requires targeted applications to use ASP.NET Forms authentication and configuration-based access restrictions on servers. Depending on the application's configuration, attackers could exploit the flaw to bypass access restrictions, access sensitive information and protected functionality, cause denial-of-service conditions, or execute code remotely. "Microsoft rates this vulnerability Critical, and we are aware of active exploitation," the Microsoft Security Response Center posted on X . "We strongly recommend that customers install the update promptly, starting with Internet-facing IIS servers and systems that host sensitive or business-critical applications." Microsoft has not disclosed when it first detected exploitation, who is behind the attacks, or where the vulnerability was previously publicly disclosed. Today's emergency updates come just two days after Microsoft patched another critical IIS remote code execution vulnerability, tracked as CVE-2026-142748 and dubbed "NemesIIS," as part of its December 2026 Patch Tuesday updates. Microsoft's initial guidance for today's emergency update listed NemesIIS-related Microsoft Defender Antivirus detections, raising questions about whether the two vulnerabilities were related. However, Microsoft has since updated its guidance, replacing those detections with one named "Exploit:Win32/IISMemLeak.BT." Unlike NemesIIS, successful exploitation of CVE-2026-105519 requires applications to use ASP.NET Forms authentication and configuration-based access restrictions on protected endpoints. Microsoft is also advising administrators to investigate potentially compromised IIS servers running classic ASP.NET on .NET Framework for the theft of ASP.NET machine keys. Attackers could use stolen machine keys to maintain access to affected applications even after installing security updates. While administrators should rotate compromised machine keys, doing so alone will not mitigate any existing breaches, and compromised systems need to be investigated. Organizations that already use Azure Front Door can add a custom Web Application Firewall (WAF) rule to block attacks while they deploy the security updates. Microsoft says the emergency updates are cumulative and include fixes for CVE-2026-142748 (NemesIIS) released on Tuesday and today's security fix, allowing administrators who haven't installed this month's Patch Tuesday updates to install both in a single update. "You are not protected until the restart is complete," Microsoft warns. Microsoft has released the following out-of-band security updates for affected Windows and Windows Server versions: Windows version Security update Windows 11, version 26H1 KB5143578 Windows 11, versions 24
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Microsoft releases emergency patch for new IIS zero-day exploited in attacks
  - Published: 2026-12-10T20:18:19+00:00
  - Link: https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/
  - Summary: Microsoft has released emergency out-of-band security updates to patch a new critical Internet Information Services (IIS) vulnerability that attackers exploited in zero-day attacks. [...]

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

### Cluster d1fbec65da — score 14

- Title: Hackers claim they leaked Liberty Mutual customers’ home photos
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-07T12:36:16+00:00
- Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/hackers-claim-they-leaked-liberty-mutual-customers-home-photos
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
The Redwire extortion group emailed directly, while Liberty Mutual investigates a vendor that handled insurance claim photos in its app.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Hackers claim they leaked Liberty Mutual customers’ home photos
  - Published: 2026-12-07T12:36:16+00:00
  - Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/hackers-claim-they-leaked-liberty-mutual-customers-home-photos
  - Summary: The Redwire extortion group emailed directly, while Liberty Mutual investigates a vendor that handled insurance claim photos in its app.

### Cluster a874b6302b — score 14

- Title: Extortion gang emails LifeStance patients a link to leaked data
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-04T15:52:15+00:00
- Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/extortion-gang-emails-lifestance-patients-a-link-to-leaked-data
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
The mental health provider confirmed a breach at one of its vendors and is urging patients to avoid links in the emails.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Extortion gang emails LifeStance patients a link to leaked data
  - Published: 2026-12-04T15:52:15+00:00
  - Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/extortion-gang-emails-lifestance-patients-a-link-to-leaked-data
  - Summary: The mental health provider confirmed a breach at one of its vendors and is urging patients to avoid links in the emails.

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

### Cluster abb4896c71 — score 14

- Title: Vulnerabilities in SDMC NME5410_MESH router software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-08T12:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-141248/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-141248, CVE-2026-141251

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141248, CVE-2026-141251
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-141248, CVE-2026-141251
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 4 vulnerabilities (from CVE-2026-141248 to CVE-2026-141251) found in SDMC NME5410_MESH router software.
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in SDMC NME5410_MESH router software
  - Published: 2026-12-08T12:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-141248/
  - Summary: CERT Polska has received a report about 4 vulnerabilities (from CVE-2026-141248 to CVE-2026-141251) found in SDMC NME5410_MESH router software.

### Cluster 26e991fa37 — score 14

- Title: Vulnerabilities in Quick.CMS software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-08T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-40554/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-40554, CVE-2026-40555

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-40554, CVE-2026-40555
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-40554, CVE-2026-40555
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 2 vulnerabilities (CVE-2026-40554 and CVE-2026-40555) found in Quick.CMS software.
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in Quick.CMS software
  - Published: 2026-12-08T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-40554/
  - Summary: CERT Polska has received a report about 2 vulnerabilities (CVE-2026-40554 and CVE-2026-40555) found in Quick.CMS software.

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
CVSSv3 Score: 9.8 An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Revised on 2026-12-09 00:00:00
```

#### Corroborating sources (1)

- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Path confusion vulnerability in GUI
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-280
  - Summary: CVSSv3 Score: 9.8 An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Revised on 2026-12-09 00:00:00

### Cluster 69385e250b — score 14

- Title: CISA Malcolm
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-02
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to read and write data, bypass login requirements, inject fabricated indicators, leak exception detail, or execute scripts. The following versions of CISA Malcolm are affected: Malcolm <=v26.10.0 (CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559, CVE-2026-133567, CVE-2026-134586, CVE-2026-134901, CVE-2026-140180, CVE-2026-140264) CVSS Vendor Equipment v3 9.3 CISA Malcolm 7 Vulnerabilities Generation of Error Message Containing Sensitive Information, Unintended Proxy or Intermediary ('Confused Deputy'), Improper Certificate Validation, Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting'), Missing Authentication for Critical Function, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Incorrect Authorization Background Critical Infrastructure Sectors: Energy, Information Technology, Water and Wastewater Sys
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Malcolm
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-02
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to read and write data, bypass login requirements, inject fabricated indicators, leak exception detail, or execute scripts. The following versions of CISA Malcolm are affected: Malcolm <=v26.10.0 (CVE-2026-117672, CVE-2026-129519, CVE-2026-130431, CVE-2026-131908, CVE-2026-133559, CVE-2026-133567, CVE-2026-134586, CVE-2026-134901, CVE-2026-140180, CVE-2026-140264) CVSS Vendor Equipment v3 9.3 CISA Malcolm 7 Vulnerabilities Generation of Error Message Containing Sensitive Information, Unintended Proxy or Intermediary ('Confused Deputy'), Improper Certificate Validation, Improper Neutralization of Input During Web Page Generation ('Cross-site Scripting'), Missing Authentication for Critical Function, Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal'), Incorrect Authorization Background Critical Infrastructure Sectors: Energy, Information Technology, Water and Wastewater Sys

### Cluster 6f1681434b — score 14

- Title: Hitachi Energy RTU500 series CMU
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-03
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-118370, CVE-2026-13137, CVE-2026-14569, CVE-2026-77214, CVE-2026-86143

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-118370, CVE-2026-13137, CVE-2026-14569, CVE-2026-77214, CVE-2026-86143
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-118370, CVE-2026-77214, CVE-2026-14569, CVE-2026-13137, CVE-2026-86143
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Hitachi Energy is aware of vulnerabilities that affect RTU500 product versions listed in this document. These vulnerabilities if exploited can have impact on confidentiality, integrity and availability of the product. Please refer to the Recommended Immediate Actions for information about the mitigation/remediation. The following versions of Hitachi Energy RTU500 series CMU are affected: RTU500 series CMU Firmware vers:RTU500_series_CMU_Firmware/>=13.5.1|<=13.5.4, vers:RTU500_series_CMU_Firmware/>=13.6.1|<=13.6.3, vers:RTU500_series_CMU_Firmware/>=13.7.1|<=13.7.8, 13.8.1, vers:RTU500_series_CMU_Firmware/>=13.8.1|<=13.8.2, 13.9.1, vers:RTU500_series_CMU_Firmware/>=12.7.1|<=12.7.8, 13.8.2, 12.7.9, 13.9.2, 13.8.3 (CVE-2026-118370, CVE-2026-77214, CVE-2026-14569, CVE-2026-13137, CVE-2026-86143, CVE-2026-86139, CVE-2026-102633, CVE-2026-41080, CVE-2026-72522, CVE-2026-45186, CVE-2026-117610, CVE-2026-115506, CVE-2026-86138, CVE-2026-66046, CVE-2026-113351, CVE-2026-10765,
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Hitachi Energy RTU500 series CMU
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-03
  - Summary: View CSAF Summary Hitachi Energy is aware of vulnerabilities that affect RTU500 product versions listed in this document. These vulnerabilities if exploited can have impact on confidentiality, integrity and availability of the product. Please refer to the Recommended Immediate Actions for information about the mitigation/remediation. The following versions of Hitachi Energy RTU500 series CMU are affected: RTU500 series CMU Firmware vers:RTU500_series_CMU_Firmware/>=13.5.1|<=13.5.4, vers:RTU500_series_CMU_Firmware/>=13.6.1|<=13.6.3, vers:RTU500_series_CMU_Firmware/>=13.7.1|<=13.7.8, 13.8.1, vers:RTU500_series_CMU_Firmware/>=13.8.1|<=13.8.2, 13.9.1, vers:RTU500_series_CMU_Firmware/>=12.7.1|<=12.7.8, 13.8.2, 12.7.9, 13.9.2, 13.8.3 (CVE-2026-118370, CVE-2026-77214, CVE-2026-14569, CVE-2026-13137, CVE-2026-86143, CVE-2026-86139, CVE-2026-102633, CVE-2026-41080, CVE-2026-72522, CVE-2026-45186, CVE-2026-117610, CVE-2026-115506, CVE-2026-86138, CVE-2026-66046, CVE-2026-113351, CVE-2026-10765,

### Cluster b890778327 — score 14

- Title: Siemens Mendix Runtime
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-09
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Mendix Runtime
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-09
  - Summary: View CSAF Summary The products listed below contain a session management vulnerability that could allow a deactivated user to continue using an existing session to access and modify data within their previously granted permissions. Siemens has released new versions for several affected products and recommends to update to the latest versions. Siemens is preparing further fixes and recommends mitigations for products where fixes are not or not yet available. The following versions of Siemens Mendix Runtime are affected: Mendix Runtime V10 vers:all/* (CVE-2026-135278) Mendix Runtime V11 vers:intdot/<11.17.0 (CVE-2026-135278) Mendix Runtime V11.12 vers:intdot/<11.12.9 (CVE-2026-135278) Mendix Runtime V11.6 vers:all/* (CVE-2026-135278) Mendix Runtime V9 vers:intdot/<9.24.45 (CVE-2026-135278) CVSS Vendor Equipment v3 5.4 Siemens Mendix Runtime V10 1 Vulnerability Insufficient Session Expiration Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deploy

### Cluster eb3eadc8bc — score 14

- Title: Siemens Mendix OIDC Provider
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-08
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-124981

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-124981
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-124981
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Mendix OIDC Provider contains a token verification vulnerability that could allow an remote attack to hijack an Account. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Mendix OIDC Provider are affected: Mendix OIDC Provider (Mendix 10 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 11 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 9 compatible) vers:intdot/<4.3.0 (CVE-2026-124981) CVSS Vendor Equipment v3 8.7 Siemens Mendix OIDC Provider (Mendix 10 compatible) 1 Vulnerability Improper Verification of Cryptographic Signature Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-124981 Affected versions of the module do not properly validate the integrity of JWTs submitted to the OIDC Provider Tok
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Siemens Mendix OIDC Provider
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-08
  - Summary: View CSAF Summary Mendix OIDC Provider contains a token verification vulnerability that could allow an remote attack to hijack an Account. Siemens has released new versions for the affected products and recommends to update to the latest versions. The following versions of Siemens Mendix OIDC Provider are affected: Mendix OIDC Provider (Mendix 10 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 11 compatible) vers:intdot/<6.0.0 (CVE-2026-124981) Mendix OIDC Provider (Mendix 9 compatible) vers:intdot/<4.3.0 (CVE-2026-124981) CVSS Vendor Equipment v3 8.7 Siemens Mendix OIDC Provider (Mendix 10 compatible) 1 Vulnerability Improper Verification of Cryptographic Signature Background Critical Infrastructure Sectors: Critical Manufacturing, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities CVE-2026-124981 Affected versions of the module do not properly validate the integrity of JWTs submitted to the OIDC Provider Tok

### Cluster e79d60da46 — score 14

- Title: CEFALY Connected
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-01
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-3414

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, healthcare
- cve_ids: CVE-2026-3414
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: healthcare, critical_infrastructure
- cve_ids: CVE-2026-3414
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to either take control of the active connection or impersonate a legitimate device. The following versions of CEFALY Connected are affected: Connected vers:all/* (CVE-2026-3414) CVSS Vendor Equipment v3 8.1 CEFALY Connected 1 Vulnerability Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: North America, Europe, Australia Company Headquarters Location: Belgium Vulnerabilities CVE-2026-3414 CEFALY Connected uses a 6-digit Bluetooth pairing PIN that is unique to each device but does not change between pairing sessions. Under certain conditions, this could allow an unauthorized person nearby to interfere with communication between the device and the companion app. Read More 1 Affected Product CEFALY Connected vers:all/* Product Status: known_affected Remediations Vendor fix CEFALY has initiated a field action and distributed
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CEFALY Connected
  - Published: 2026-12-08T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-01
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to either take control of the active connection or impersonate a legitimate device. The following versions of CEFALY Connected are affected: Connected vers:all/* (CVE-2026-3414) CVSS Vendor Equipment v3 8.1 CEFALY Connected 1 Vulnerability Use of Hard-coded Credentials Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: North America, Europe, Australia Company Headquarters Location: Belgium Vulnerabilities CVE-2026-3414 CEFALY Connected uses a 6-digit Bluetooth pairing PIN that is unique to each device but does not change between pairing sessions. Under certain conditions, this could allow an unauthorized person nearby to interfere with communication between the device and the companion app. Read More 1 Affected Product CEFALY Connected vers:all/* Product Status: known_affected Remediations Vendor fix CEFALY has initiated a field action and distributed

### Cluster 91e754642b — score 14

- Title: Vulnerability Management
- Source: Arctic Wolf (detection_response_operations)
- Published: 2026-12-10T18:04:16+00:00
- Link: https://arcticwolf.com/resources/glossary/vulnerability-management/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
What Is Vulnerability Management? Vulnerability management is the continuous process of finding, assessing, prioritizing, and fixing security weaknesses in an organization’s software, systems, and configurations. Security and IT teams use it to shrink the window attackers have to exploit known flaws. The work repeats as a cycle because new vulnerabilities and new assets appear every ... Vulnerability Management
```

#### Corroborating sources (1)

- **Arctic Wolf** (detection_response_operations)
  - Title: Vulnerability Management
  - Published: 2026-12-10T18:04:16+00:00
  - Link: https://arcticwolf.com/resources/glossary/vulnerability-management/
  - Summary: What Is Vulnerability Management? Vulnerability management is the continuous process of finding, assessing, prioritizing, and fixing security weaknesses in an organization’s software, systems, and configurations. Security and IT teams use it to shrink the window attackers have to exploit known flaws. The work repeats as a cycle because new vulnerabilities and new assets appear every ... Vulnerability Management

### Cluster 6c12967f88 — score 14

- Title: CVE-2026-145696 Windows Host Guardian Service Tampering Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145696
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145696 Windows Host Guardian Service Tampering Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145696
  - Summary: Execution with unnecessary privileges in Windows Host Guardian Service allows an authorized attacker to perform tampering locally.

### Cluster 4447789bf9 — score 14

- Title: CVE-2026-145697 Windows Storage Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145697
- Fetch status: not_attempted
- Member count: 5
- Corroborating source count: 1
- Strong signals: CVE-2026-145697

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134155, CVE-2026-135307, CVE-2026-135323, CVE-2026-139913, CVE-2026-145697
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145697 Windows Storage Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145697
  - Summary: Out-of-bounds read in Windows Storage allows an authorized attacker to disclose information locally.

### Cluster 2f20231c43 — score 14

- Title: CVE-2026-145698 Windows Update Stack Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145698
- Fetch status: not_attempted
- Member count: 18
- Corroborating source count: 1
- Strong signals: CVE-2026-145698

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134158, CVE-2026-135303, CVE-2026-135305, CVE-2026-135322, CVE-2026-135326, CVE-2026-135327, CVE-2026-136563, CVE-2026-136564, CVE-2026-136565, CVE-2026-136569, CVE-2026-136571, CVE-2026-136573, CVE-2026-137222, CVE-2026-137225, CVE-2026-145698, CVE-2026-85937, CVE-2026-85944, CVE-2026-87703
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145698 Windows Update Stack Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145698
  - Summary: Use after free in Windows Update Stack allows an authorized attacker to elevate privileges locally.

### Cluster ac30c0b4ae — score 14

- Title: CVE-2026-58648 Microsoft SQL Server Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-58648
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-58648 Microsoft SQL Server Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-58648
  - Summary: Uncontrolled resource consumption in SQL Server allows an authorized attacker to deny service over a network.
