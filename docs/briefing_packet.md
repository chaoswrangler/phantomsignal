# PHANTOMSignal Briefing Packet

- Generated: 2026-12-24T23:31:42.071357+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 160
- Total items in window: 589
- Total clusters raw: 259
- Total clusters in packet: 80
- Dropped low score: 101
- Dropped overflow: 78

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
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 7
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
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Forcepoint X-Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/forcepoint/YTuM
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
  - Status: ok
  - Item count: 10
  - In window count: 0
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 1
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 11
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Epic Turla - The Lost Reports** (threat_research_primary)
  - URL: https://feeds.feedburner.com/EpicTurla-TheLostReports?format=xml
  - Status: ok
  - Item count: 4
  - In window count: 0
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
- **F5 Labs Threats** (threat_research_primary)
  - URL: https://www.f5.com/labs/rss-feeds/threats.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 1
- **G Data SecurityBlog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/GDataSecurityblogEnglish?format=xml
  - Status: ok
  - Item count: 10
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
- **Infoblox** (threat_research_primary)
  - URL: https://blogs.infoblox.com/feed/
  - Status: parse_error
  - Item count: 0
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
  - In window count: 22
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 8
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 0
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 2
- **BAE Systems Threat Research** (threat_research_primary)
  - URL: http://baesystemsai.blogspot.com/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 15
  - In window count: 0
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
- **CERT-UA** (government_authoritative)
  - URL: https://cert.gov.ua/api/articles/rss
  - Status: ok
  - Item count: 9
  - In window count: 0
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 6
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 3
- **Rockwell Security Advisories** (vendor_security_advisories)
  - URL: https://www.rockwellautomation.com/bin/rss/security-advisories.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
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
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **CERT Poland** (government_authoritative)
  - URL: https://www.cert.pl/en/feed/
  - Status: ok
  - Item count: 100
  - In window count: 8
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 1
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 26
  - In window count: 6
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Red Canary** (detection_response_operations)
  - URL: https://redcanary.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 1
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
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://cloudblog.withgoogle.com/topics/threat-intelligence/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **The DFIR Report** (detection_response_operations)
  - URL: https://thedfirreport.com/feed/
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
- **Active Countermeasures** (detection_response_operations)
  - URL: https://www.activecountermeasures.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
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
  - In window count: 0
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
  - In window count: 1
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 2
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 3
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 4
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 6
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
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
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
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 22
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 1
- **BankInfoSecurity** (ransomware_ecrime_financial_crime)
  - URL: https://www.bankinfosecurity.com/rss-feeds
  - Status: ok
  - Item count: 20
  - In window count: 0
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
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
  - In window count: 12
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **CyberScoop** (cyber_news_breach_reporting)
  - URL: https://cyberscoop.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Cyble** (ransomware_ecrime_financial_crime)
  - URL: https://cyble.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 23
- **Cyber Security News** (cyber_news_breach_reporting)
  - URL: https://cybersecuritynews.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 4
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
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
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **RealClearWorld** (policy_strategy_geopolitics)
  - URL: https://www.realclearworld.com/index.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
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
  - Item count: 1
  - In window count: 0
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
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 20
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 1
  - In window count: 1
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
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 4
  - In window count: 4
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 5
  - In window count: 5
- **Reddit r/netsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Reddit r/cybersecurity** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/cybersecurity/.rss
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
- **Reddit r/sysadmin** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/sysadmin/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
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
  - In window count: 5
- **SupplyChainAttack** (software_supply_chain)
  - URL: https://supplychainattack.org/feed.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 5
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
- **Barracuda** (vendor_research_secondary)
  - URL: https://blog.barracuda.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Socket** (software_supply_chain)
  - URL: https://socket.dev/api/blog/feed.atom
  - Status: ok
  - Item count: 10
  - In window count: 6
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
- **Mimecast** (vendor_research_secondary)
  - URL: https://www.mimecast.com/blog/rss/
  - Status: parse_error
  - Item count: 0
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
  - In window count: 5
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 1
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
  - In window count: 3
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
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
  - In window count: 10
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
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

### vulnerability disclosure targeting Palo Alto Networks
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 4
- Article count: 7
- Cohesion: 0.329
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: vulnerability_disclosure
  - affected_products: Palo Alto Networks
  - urgency_signals: preauth_unauth
- Cluster IDs: 2f127518b9, 9925bbbce7, e69003c12a, 542ad08de6
- Links:
  - https://security.paloaltonetworks.com/CVE-2026-0340
  - https://security.paloaltonetworks.com/CVE-2026-111497
  - https://www.bleepingcomputer.com/news/security/infratrust-warns-of-exploited-network-device-flaws-ai-powered-attacks/
  - https://cyberscoop.com/palo-alto-networks-to-acquire-terra-security-agentic-offensive-ai/
  - https://security.paloaltonetworks.com/CVE-2026-0332
  - https://security.paloaltonetworks.com/CVE-2026-0339

### CVE-2026-138442 exploitation activity
- Anchor signal: CVE-2026-138442
- Theme key: cve-2026-138442
- Cluster count: 3
- Article count: 6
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
  - https://securityaffairs.com/206230/hacking/u-s-cisa-adds-servicenow-and-apple-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://www.bleepingcomputer.com/news/security/servicenow-warns-of-ai-platform-zero-day-exploited-in-attacks/
  - https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285

### CVE-2026-143945 exploitation activity
- Anchor signal: CVE-2026-143945
- Theme key: cve-2026-143945
- Cluster count: 2
- Article count: 5
- Cohesion: 0.525
- Shared strong signals: CVE-2026-143945
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-143945
  - urgency_signals: preauth_unauth
- Cluster IDs: cd3e062ad9, e17ed2d3df
- Links:
  - https://orca.security/resources/blog/critical-node-js-26-json-parse-vulnerability-cve-2026-143945-enables-unauthenticated-remote-code-execution/
  - https://www.microsoft.com/en-us/security/blog/2026/12/22/defending-against-critical-json-parse-vulnerability-node-js/
  - https://gbhackers.com/critical-node-js-json-parse-vulnerability/
  - https://socket.dev/blog/nodejs-json-parse-rce?utm_medium=feed

### CVE-2026-146888 exploitation activity
- Anchor signal: CVE-2026-146888
- Theme key: cve-2026-146888
- Cluster count: 2
- Article count: 3
- Cohesion: 0.625
- Shared strong signals: CVE-2026-146888
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888
- Cluster IDs: 5ec38ba907, 1b91bef34d
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html
  - https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227

### CVE-2026-146868 exploitation activity
- Anchor signal: CVE-2026-146868
- Theme key: cve-2026-146868
- Cluster count: 2
- Article count: 3
- Cohesion: 0.625
- Shared strong signals: CVE-2026-146868
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888
- Cluster IDs: 5ec38ba907, 1b91bef34d
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html
  - https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227

### CVE-2026-146859 exploitation activity
- Anchor signal: CVE-2026-146859
- Theme key: cve-2026-146859
- Cluster count: 2
- Article count: 3
- Cohesion: 0.625
- Shared strong signals: CVE-2026-146859
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888
- Cluster IDs: 5ec38ba907, 1b91bef34d
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html
  - https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227

### CVE-2026-146879 exploitation activity
- Anchor signal: CVE-2026-146879
- Theme key: cve-2026-146879
- Cluster count: 2
- Article count: 3
- Cohesion: 0.625
- Shared strong signals: CVE-2026-146879
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888
- Cluster IDs: 5ec38ba907, 1b91bef34d
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html
  - https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227

### CVE-2026-146857 exploitation activity
- Anchor signal: CVE-2026-146857
- Theme key: cve-2026-146857
- Cluster count: 2
- Article count: 3
- Cohesion: 0.625
- Shared strong signals: CVE-2026-146857
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888
- Cluster IDs: 5ec38ba907, 1b91bef34d
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html
  - https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227

### Microsoft Windows vulnerability activity
- Anchor signal: Microsoft Windows
- Theme key: microsoft-windows
- Cluster count: 2
- Article count: 4
- Cohesion: 0.353
- Shared strong signals: Microsoft Windows
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft Windows
- Cluster IDs: 71ea9c5178, 7ef77852ed
- Links:
  - https://blogs.jpcert.or.jp/en/2026/12/ai_using_nemesiis.html
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.seqrite.com/blog/anatomy-of-a-memory-only-sorry-ransomware-deployment-nemesiis/
  - https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html

### Apple iOS/macOS vulnerability activity
- Anchor signal: Apple iOS/macOS
- Theme key: apple-ios-macos
- Cluster count: 2
- Article count: 7
- Cohesion: 0.2
- Shared strong signals: Apple iOS/macOS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Apple iOS/macOS
- Cluster IDs: 553f6112e1, e434a3a1ed
- Links:
  - https://projectzero.google/2026/12/linux-ip-concurrency.html
  - https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html
  - https://arstechnica.com/gadgets/2026/12/dirty-wrap-is-the-latest-in-a-string-of-linux-kernel-vulnerabilities/
  - https://www.cisa.gov/news-events/alerts/2026/12/22/cisa-adds-two-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html
  - https://securityaffairs.com/206230/hacking/u-s-cisa-adds-servicenow-and-apple-flaws-to-its-known-exploited-vulnerabilities-catalog.html

### AWS vulnerability activity
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 2
- Article count: 10
- Cohesion: 0.3
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS
- Cluster IDs: f99c7584c8, c348400915
- Links:
  - https://aws.amazon.com/security/security-bulletins/rss/2026-235-aws/
  - https://aws.amazon.com/blogs/security/managing-vulnerabilities-across-the-software-lifecycle-on-aws/
  - https://simonwillison.net/2026/Dec/21/safehttpx-evaluation/
  - https://gbhackers.com/truckers-phone-calls-hijacking/
  - https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1291

### Linux kernel vulnerability activity
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 2
- Article count: 4
- Cohesion: 0.2
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Linux kernel
- Cluster IDs: 553f6112e1, 714ee08086
- Links:
  - https://projectzero.google/2026/12/linux-ip-concurrency.html
  - https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html
  - https://arstechnica.com/gadgets/2026/12/dirty-wrap-is-the-latest-in-a-string-of-linux-kernel-vulnerabilities/
  - https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html

## Forward signals

### Novelty
- Novel cves: 0
- Novel actors: 0
- Novel products: 0

### Velocity bursts (0)

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-142748 + Microsoft Windows (cluster 71ea9c5178, first observation: True)
- Pair: CVE-2019-8717 + Apple iOS/macOS (cluster 553f6112e1, first observation: True)
- Pair: CVE-2019-8717 + Linux kernel (cluster 553f6112e1, first observation: True)
- Pair: CVE-2026-98432 + Apple iOS/macOS (cluster 553f6112e1, first observation: True)
- Pair: CVE-2026-127507 + GitHub (cluster 0d54a8cce1, first observation: True)
- Pair: CVE-2026-81578 + Anthropic/Claude (cluster 1762208305, first observation: True)
- Pair: CVE-2026-81578 + OpenAI/ChatGPT (cluster 1762208305, first observation: True)
- Pair: CVE-2026-82078 + Anthropic/Claude (cluster 1762208305, first observation: True)
- Pair: CVE-2026-82078 + OpenAI/ChatGPT (cluster 1762208305, first observation: True)
- Pair: CVE-2026-138442 + Apple iOS/macOS (cluster e434a3a1ed, first observation: True)
- Pair: CVE-2026-145459 + Apple iOS/macOS (cluster e434a3a1ed, first observation: True)
- Pair: CVE-2025-11618 + AWS (cluster f99c7584c8, first observation: True)
- Pair: CVE-2025-11618 + GitHub (cluster f99c7584c8, first observation: True)
- Pair: CVE-2026-144287 + AWS (cluster f99c7584c8, first observation: True)
- Pair: CVE-2026-144287 + GitHub (cluster f99c7584c8, first observation: True)

### Drift (0)

### Persistence (12)
- cve_ids: CVE-2026-109618 (weeks observed: 7, cluster 9925bbbce7)
- cve_ids: CVE-2026-109619 (weeks observed: 7, cluster 9925bbbce7)
- cve_ids: CVE-2026-111497 (weeks observed: 7, cluster 9925bbbce7)
- cve_ids: CVE-2026-123007 (weeks observed: 6, cluster ae6142e0e9)
- cve_ids: CVE-2026-123633 (weeks observed: 6, cluster ae6142e0e9)
- cve_ids: CVE-2026-123634 (weeks observed: 6, cluster ae6142e0e9)
- cve_ids: CVE-2026-113425 (weeks observed: 5, cluster ae6142e0e9)
- cve_ids: CVE-2026-121810 (weeks observed: 5, cluster ae6142e0e9)
- cve_ids: CVE-2026-123903 (weeks observed: 4, cluster 3edf338593)
- actor_attribution: Lazarus (weeks observed: 4, cluster d7e33e5409)
- cve_ids: CVE-2026-142748 (weeks observed: 3, cluster 71ea9c5178)
- cve_ids: CVE-2026-98432 (weeks observed: 3, cluster 553f6112e1)

### Tier inversion (10)
- **Issue with FreeRTOS-Plus-TCP - TCP, NetBIOS and DHCP packet handling issues (CVE-2026-154233, CVE-2026-154234, CVE-2026-154235)**
  - Cluster: f99c7584c8
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2025-11618, CVE-2026-144287, CVE-2026-154233, CVE-2026-154234, CVE-2026-154235, CVE-2026-155221, CVE-2026-155222, CVE-2026-155687, CVE-2026-155688, CVE-2026-155803, CVE-2026-158040
- **CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)**
  - Cluster: 2f127518b9
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0340
- **CVE-2026-111497 Portfolio Status: Impact of Brotli Vulnerability (CVE-2026-111497) on Palo Alto Networks Products (Severity: CRITICAL)**
  - Cluster: 9925bbbce7
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-109618, CVE-2026-109619, CVE-2026-111497
- **CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login (Severity: MEDIUM)**
  - Cluster: e69003c12a
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0332
- **CVE-2026-0339 Idira PAM Self-Hosted - Digital Vault: Improper Authorization (Severity: MEDIUM)**
  - Cluster: 542ad08de6
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0339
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
  - Strong signals: CVE-2026-141687, CVE-2026-141701, CVE-2026-141714, CVE-2026-141751, CVE-2026-141766, CVE-2026-141774, CVE-2026-141782, CVE-2026-141823, CVE-2026-141843, CVE-2026-141858, CVE-2026-141859, CVE-2026-141879, CVE-2026-141881, CVE-2026-141882, CVE-2026-141884, CVE-2026-141889, CVE-2026-153233
- **Chromium CVE-2026-141726: Out of bounds read in FileSystem in Google Chrome**
  - Cluster: 0059bc572f
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-141726, CVE-2026-141760, CVE-2026-141900, CVE-2026-141906

## Clusters

### Cluster cd3e062ad9 — score 35

- Title: Critical Node.js 26 JSON.parse vulnerability (CVE-2026-143945) enables unauthenticated remote code execution
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-18T23:35:23+00:00
- Link: https://orca.security/resources/blog/critical-node-js-26-json-parse-vulnerability-cve-2026-143945-enables-unauthenticated-remote-code-execution/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: CVE-2026-143945

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- cve_ids: CVE-2026-143945
- urgency_signals: critical_cvss, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_primary_research, tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: ddos, active_exploitation
- cve_ids: CVE-2026-143945
- urgency_signals: preauth_unauth, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
A critical vulnerability (CVE-2026-143945, CVSS 9.8) was disclosed affecting Node.js 26.x, allowing attackers to achieve remote code execution or crash processes via specially crafted JSON input. Due to the widespread use of Node.js in web services, serverless functions, and containerized workloads, immediate patching is required. The fix is in Node.js 26.15.1. CVE-2026-143945 at a glance […]
```

#### Full body

```
A critical vulnerability (CVE-2026-143945, CVSS 9.8) was disclosed affecting Node.js 26.x, allowing attackers to achieve remote code execution or crash processes via specially crafted JSON input. Due to the widespread use of Node.js in web services, serverless functions, and containerized workloads, immediate patching is required. The fix is in Node.js 26.15.1. CVE-2026-143945 at a glance CVE: CVE-2026-143945 Severity: Critical, CVSS score 9.8 Weakness: Use-after-free (CWE-416) in V8’s iterative JSON parser (V8 14.6) Affected: Node.js 26.x through 26.15.0, and Node.js 27 alpha through 27.0.0-alpha.0.3.0 Not affected: Node.js 20, 22 and 24 Fixed in: Node.js 26.15.1 and 27.0.0-alpha.0.4.0 Authentication required: None Exploitation status: Proof-of-concept reproduced by the Node.js project under controlled conditions; no evidence of in-the-wild exploitation; not in the CISA KEV catalog Security advisory published: December 17, 2026 What causes the Node.js JSON.parse vulnerability? The issue originates from V8’s iterative JSON parser (V8 14.6), bundled with Node.js 26. When JSON.parse() processes deeply nested, malformed JSON documents (roughly 10,000 levels of nesting, approximately 10 KB of input), the parser’s error-handling paths exit without properly cleaning up internal state. Specifically, handle scopes in ParseJsonValue() are unwound in the wrong order, causing a use-after-free condition ( CWE -416). The call still throws a SyntaxError and the process continues running, but the underlying memory is now corrupted. Wrapping JSON.parse() in try/catch does not prevent the damage, and standard framework JSON body parsers do not block the malformed payload either. How attackers can exploit CVE-2026-143945 By sending a crafted JSON payload to any endpoint that parses JSON, attackers can corrupt process memory, potentially achieving remote code execution. No authentication is required to exploit this issue. The Node.js project confirmed that a privately reported exploit successfully achieved code execution against an official 26.15.0 binary running a minimal HTTP application. The exploit required an endpoint that echoes parsed data, the exact target binary, and a direct connection without a reverse proxy. However, denial-of-service through process crashes remains achievable more broadly, including behind reverse proxies, and the project cautions that other exploitation paths may exist. The malformed payload is approximately 10 KB in size, well below the default body-size limits of common Node.js frameworks, making it trivially easy to deliver to any JSON-accepting endpoint. Which Node.js versions are affected? The following components are affected: Node.js 26.x: all versions through 26.15.0 (the current LTS line) Node.js 27 alpha: through 27.0.0-alpha.0.3.0 Node.js 22 (V8 12.4), Node.js 24 (V8 13.6), and Node.js 20 (V8 11.3) are confirmed unaffected, as the vulnerable code path was introduced in V8 14.6. Any application, service, serverless function, or container running an affected Node.js version that processes JSON input is potentially vulnerable. This includes services using Express, Fastify, Koa, Hapi, or any other framework with built-in JSON body parsing. The vulnerability is particularly dangerous in internet-facing deployments where untrusted JSON input is accepted before authentication. How to fix CVE-2026-143945 There is no workaround: try/catch does not help, proxy configurations reduce but do not eliminate risk, and no depth-checking workaround has been endorsed by the project. Upgrading is the only fix. Upgrade: Move to Node.js 26.15.1 immediately. Alpha users should update to 27.0.0-alpha.0.4.0. Restart every Node.js process: This includes long-running services, background workers, and CI runners. Rebuild containers: Containers built on older base images (e.g., Dockerfiles pinned to node:26.15.0 or earlier) must be rebuilt. Prioritize exposed services: Upgrade internet-facing HTTP services that parse JSON before aut
```

#### Corroborating sources (4)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Critical Node.js 26 JSON.parse vulnerability (CVE-2026-143945) enables unauthenticated remote code execution
  - Published: 2026-12-18T23:35:23+00:00
  - Link: https://orca.security/resources/blog/critical-node-js-26-json-parse-vulnerability-cve-2026-143945-enables-unauthenticated-remote-code-execution/
  - Summary: A critical vulnerability (CVE-2026-143945, CVSS 9.8) was disclosed affecting Node.js 26.x, allowing attackers to achieve remote code execution or crash processes via specially crafted JSON input. Due to the widespread use of Node.js in web services, serverless functions, and containerized workloads, immediate patching is required. The fix is in Node.js 26.15.1. CVE-2026-143945 at a glance […]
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
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Critical Node.js JSON.parse Vulnerability Allows Hackers to Execute Code Remotely
  - Published: 2026-12-24T05:43:28+00:00
  - Link: https://gbhackers.com/critical-node-js-json-parse-vulnerability/
  - Summary: The Node.js Project has fixed a critical memory corruption vulnerability in JSON.parse() that can allow unauthenticated attackers to crash applications or execute arbitrary code on a server. Tracked as CVE-2026-143945, the flaw affects every Node.js 26 release through 26.15.0. Organizations running the affected branch should upgrade to Node.js 26.15.1 or later and restart their applications. […] The post Critical Node.js JSON.parse Vulnerability Allows Hackers to Execute Code Remotely appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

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

### Cluster 7158e0d616 — score 27

- Title: A new Rekoobe variant seen in the wild
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-12-18T08:00:20+00:00
- Link: https://securelist.com/new-rekoobe-variant-linux-backdoor/122374/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, web_shell_backdoor
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: web_shell_backdoor, active_exploitation
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Kaspersky GERT discovered a new variant of the Rekoobe backdoor targeting Linux systems. It’s based on open-source Tiny SHell, uses XOR and AES encryption, and changes the SELinux context.
```

#### Full body

```
Content menu Close Subscribe Threat Response Table of Contents Introduction Triage Command-line options Embedded configuration Process masquerading Core dumps and SELinux tampering Daemonization and hidden tmpfs Network communication Supported commands Similar samples and configuration extraction Detecting and terminating Rekoobe in your environment Victimology and attribution Conclusion MITRE ATT&CK mapping Indicators of compromise Authors Cristian Souza Kaspersky Security Services Introduction During a recent incident response engagement, we at Kaspersky GERT spotted an interesting ELF (Executable and Linkable Format) artifact on a Linux system. Our analysis indicates that this malware is a new variant of Rekoobe, a Linux malware family based on the open-source backdoor Tiny SHell. The artifact waits for an attacker to connect on a port specified in its static configuration, allowing them to interact with the system via a shell, and to upload files to and download files from the compromised machine. Although the code base is well-known, the analyzed samples, including the ones discovered in public threat feeds, bring several additions that make them harder to find on a running system, including an XOR-encoded configuration, process argument spoofing, and functionality to disable core dumps and change their SELinux context (SELinux is a mandatory access control security module for Linux). In this article, we analyze this artifact and describe its capabilities. Finally, we provide guidance on how to detect this threat in your infrastructure. Triage Our analysis began by inspecting the hashes and characteristics of the artifact. As shown in the figure below, the artifact is an ELF 64-bit binary. File hashes and identification The file has moderate entropy across regions, meaning it is likely not packed with any common packer, such as UPX: Entropy analysis The ELF header analysis shows that the entry point address of the program is located at the virtual address 0x402110 . The type EXEC shows that the binary is always loaded at the same address, and the number of section headers is 0, meaning that the section table was removed, probably to make disassembly harder. ELF header analysis The string analysis of the artifact reveals interesting patterns, including format strings, paths that indicate modifications of the process, command-line options, socket usage, and usage of a temporary file system: Interesting strings Below is a list of some of the strings mentioned: 15ecf %u.%u.%u.%u 15ee3 /proc/self/exe 15f00 /usr/share/* 15f0d %s/%s 15f13 unknown 15f1b %s %s %s %s %s 15f31 %-16s %-18s %-18s %-18s 15f62 cd %s 15f69 break 15f79 /var/run/%s.lck 15f90 %-16s %-18s %-18s %-18s 0x%-4x 15fb0 %41s %41s %41s %*s %*s %*s %*s %41s %*s %*s %*s 15fe0 s:l:c:d:D:1e:E:X:TUSm:k:K:W:n:N:u:x:f:vV 162be size=%um 162c7 tmpfs Capability analysis shows that the artifact contains suspicious characteristics (e.g., obfuscated stackstrings) and is able to perform critical operations, such as reading and sending data from a client to a server, executing shell commands received from a socket, reading files, and encrypting data. Malware capabilities Command-line options To understand the program’s behavior, we proceeded with static analysis and reverse engineering. The first step was to confirm the main function of the program: Entry point and main function Inside the main function, the artifact calls getopt() to parse the accepted options, which are contained in one of the strings we described earlier. Call to getopt and the switch statement The switch statement that follows the getopt() call handles each option. In total, the artifact accepts 23 command-line options, summarized in the table below. Option Description Default value -l Listening mode. The following format is used: protocol:address:port:secret -c Connect-back mode, in which the artifact connects to the attacker (reverse shell) -f Relay mode -T, -U, -S Use TCP, UDP, or SCTP TCP -s Secret used to
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: A new Rekoobe variant seen in the wild
  - Published: 2026-12-18T08:00:20+00:00
  - Link: https://securelist.com/new-rekoobe-variant-linux-backdoor/122374/
  - Summary: Kaspersky GERT discovered a new variant of the Rekoobe backdoor targeting Linux systems. It’s based on open-source Tiny SHell, uses XOR and AES encryption, and changes the SELinux context.

### Cluster ee57d0a928 — score 24

- Title: Vulnerability in Perfex CRM software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-18T13:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-132058/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-132058

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-132058
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-132058
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
Remote Code Execution via Insecure Deserialization vulnerability (CVE-2026-132058) has been found in Perfex CRM software.
```

#### Full body

```
Vulnerability in Perfex CRM software 18 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-132058 Publication date 18 December 2026 Vendor Perfex Product Perfex CRM Vulnerable versions All before 3.4.1 Vulnerability type (CWE) Deserialization of Untrusted Data ( CWE-502 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerability in Perfex CRM software and participated in coordination of its disclosure. The vulnerability CVE-2026-132058 : Perfex CRM is vulnerable to insecure deserialization of untrusted data at the /admin/authentication/ endpoint. The autologin ("remember me") cookie is passed to PHP's unserialize() before authentication, which allows an unauthenticated remote attacker to submit a crafted cookie and execute arbitrary code, leading to Remote Code Execution. This issue was fixed in 3.4.1. The vendor recommends upgrading to the latest release, 3.4.2, which includes other fixes as well. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerability in Perfex CRM software
  - Published: 2026-12-18T13:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-132058/
  - Summary: Remote Code Execution via Insecure Deserialization vulnerability (CVE-2026-132058) has been found in Perfex CRM software.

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

### Cluster 553f6112e1 — score 21

- Title: Concurrency in the Linux IP stack using RSS and IP fragmentation
- Source: Google Project Zero (offensive_vulnerability_research)
- Published: 2026-12-18T08:00:00+00:00
- Link: https://projectzero.google/2026/12/linux-ip-concurrency.html
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-98432, Linux kernel

#### Cluster taxonomy (union across members)
- affected_products: Apple iOS/macOS, Linux kernel
- cve_ids: CVE-2019-8717, CVE-2026-98432
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_offensive_research, tier_4_news

#### Primary article taxonomy
- affected_products: Linux kernel, Apple iOS/macOS
- cve_ids: CVE-2026-98432, CVE-2019-8717
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
The recent Linux kernel TCP race condition CVE-2026-98432 can be triggered through concurrent processing of incoming packets associated with a single TCP connection. The main publicly-discussed approach to trigger such concurrent processing is Multipath TCP. This post describes an alternate way to cause such concurrent processing through the interaction of Receive-Side Scaling and IP fragmentation. My goal here is not to explore how feasible it is to exploit this bug in practice, since that likely depends on environmental factors and the process model used by the targeted userspace TCP server. Instead, I want to show the mechanism of how this type of concurrency can occur to encourage comprehensive remediation of the issue. Thanks to Willem de Bruijn for discussing the idea and pointing me to relevant documentation.
```

#### Full body

```
The recent Linux kernel TCP race condition CVE-2026-98432 can be triggered through concurrent processing of incoming packets associated with a single TCP connection. The main publicly-discussed approach to trigger such concurrent processing is Multipath TCP. This post describes an alternate way to cause such concurrent processing through the interaction of Receive-Side Scaling and IP fragmentation. My goal here is not to explore how feasible it is to exploit this bug in practice, since that likely depends on environmental factors and the process model used by the targeted userspace TCP server. Instead, I want to show the mechanism of how this type of concurrency can occur to encourage comprehensive remediation of the issue. Thanks to Willem de Bruijn for discussing the idea and pointing me to relevant documentation. Background: Receive-Side Scaling (RSS) If youâre not familiar with Receive-Side Scaling (RSS), you may want to read the Linux kernel documentation or Microsoft documentation . Here is a summary: For performance reasons, modern network interface controllers (NIC) distribute incoming packets across multiple hardware queues, each of which has its own interrupt number that the operating system can route to a specific CPU core. This allows the operating system to distribute incoming network traffic across multiple CPU cores, which each read packets from their assigned hardware queue. For efficiency, packets associated with a single logical connection should be routed to the same queue, so that they stay ordered and donât cause lock contention or cache contention between CPU cores. This is normally done by having the network card hash source/destination information from the packet, and selecting a hardware queue based on the hash. Typically, the hashed information is the 4-tuple (meaning the source/destination IP addresses and TCP/UDP port numbers), though it can also just be the source/destination IP addresses. There are other related software mechanisms such as RPS/RFS; in this post, I assume that those are disabled. You can see this in action by running the following command on a machine with a network card that supports RSS: bpftrace -e 'fentry:tcp_v4_rcv {$ skb = args.skb ; $ip =( struct iphdr * )( $skb ->head+ $skb ->network_header ) ; $tcp =( struct tcphdr * ) $skb ->data ; printf ( "[cpu %d] %s:%u -> %s:%u \n " , cpu, ntop ( $ip ->saddr ) , bswap ( $tcp ->source ) , ntop ( $ip ->daddr ) , bswap ( $tcp ->dest )) ; } ' Attached 1 probe Then, establish some TCP connections to the machine from another machine via IPv4, for example with nc , and send data over them. You should see output like this, showing that packets with the same 4-tuple arrive on the same hardware queue, while different 4-tuples are distributed across different hardware queues: [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 0] 172.16.243.1:52688 -> 172.16.243.81:22 [cpu 1] 172.16.243.1:52672 -> 172.16.243.81:22 RSS by itself can already make some types of race conditions (involving mutable global state in kernel networking code) triggerable. For example, CVE-2019-8717 was a remotely reachable kernel race leading to double-free in macOS, which I only managed to trigger back then by attaching two network interfaces to the tested system. I think back then, I didnât realize that RSS exists, so I didnât test whether it could instead be trig
```

#### Corroborating sources (3)

- **Google Project Zero** (offensive_vulnerability_research)
  - Title: Concurrency in the Linux IP stack using RSS and IP fragmentation
  - Published: 2026-12-18T08:00:00+00:00
  - Link: https://projectzero.google/2026/12/linux-ip-concurrency.html
  - Summary: The recent Linux kernel TCP race condition CVE-2026-98432 can be triggered through concurrent processing of incoming packets associated with a single TCP connection. The main publicly-discussed approach to trigger such concurrent processing is Multipath TCP. This post describes an alternate way to cause such concurrent processing through the interaction of Receive-Side Scaling and IP fragmentation. My goal here is not to explore how feasible it is to exploit this bug in practice, since that likely depends on environmental factors and the process model used by the targeted userspace TCP server. Instead, I want to show the mechanism of how this type of concurrency can occur to encourage comprehensive remediation of the issue. Thanks to Willem de Bruijn for discussing the idea and pointing me to relevant documentation.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: 548 Linux Kernel CVEs Land in One Day, Led by 14-Year-Old Local Kernel Memory Read Vulnerability
  - Published: 2026-12-23T12:16:48+00:00
  - Link: https://thehackernews.com/2026/12/548-linux-kernel-cves-land-in-one-day.html
  - Summary: The Linux kernel project announced 548 CVEs in a single day yesterday, 71% more than in the previous two weeks combined. Among them is a 14-year-old flaw in the TUN network driver that allows an unprivileged local user to read kernel memory on systems that allow that user to create the namespaces and virtual network devices the attack requires. The fix is already in the stable kernels released
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - Title: An 8-year-old Linux kernel flaw gives attackers root access
  - Published: 2026-12-22T20:30:45+00:00
  - Link: https://arstechnica.com/gadgets/2026/12/dirty-wrap-is-the-latest-in-a-string-of-linux-kernel-vulnerabilities/
  - Summary: The privilege escalation flaw dates back to December 2018.

### Cluster 0d54a8cce1 — score 20

- Title: Oracle24Shell: Pre-authentication RCE in Oracle Database (CVE-2026-127507)
- Source: Datadog Security Labs (cloud_identity_infrastructure)
- Published: 2026-12-18T00:00:00+00:00
- Link: https://securitylabs.datadoghq.com/articles/oracle24shell-pre-authentication-rce-oracle-database/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-127507

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- affected_products: GitHub
- cve_ids: CVE-2026-127507
- urgency_signals: actively_exploited, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_products: GitHub
- cve_ids: CVE-2026-127507
- urgency_signals: actively_exploited, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
CVE-2026-127507 (Oracle24Shell) is a pre-authentication RCE in Oracle Database XML DB, present since 2002 and fixed in the December 2026 CPU. Datadog Security Research reproduced command execution on the default configuration and built detection content for the crash telemetry it leaves behind.
```

#### Full body

```
Greg Foss Manager, Detection Engineering Julie Agnes Sparks Senior Security Engineer Key points and observations Oracle fixed CVE-2026-127507 , a critical vulnerability in Oracle XML DB, in its December 2026 Critical Security Patch Update. Datadog Security Research independently confirmed that the flaw could run commands as the oracle operating-system user on a default Oracle Database Free 23.26.3.0.0 installation, before any database login. On December 16, Censys counted about 38,800 hosts with an internet-reachable Oracle Net listener. About 5,800 of those hosts reported running Oracle Database 19c or 21c. The scan measured listener exposure and reported release families, but the number of vulnerable systems remains unknown. To see if you're affected, check your Oracle Database version against Oracle's advisory. If your version is listed as affected, apply the December 2026 security update, starting with databases reachable from untrusted networks. Until you can patch, restrict access to the database listener to trusted clients. Datadog Security Research independently reproduced command execution as the oracle operating-system account on the default Oracle Database Free 23.26.3.0.0 configuration using an AI coding agent, for under $25 in API costs . What happened On December 15, 2026, Oracle released a Critical Patch Update that fixed CVE-2026-127507, a pre-authentication RCE in the HTTP Authorization parsing of Oracle XML DB, the component inside Oracle Database that serves HTTP and WebDAV. The flaw was discovered and reported by Xint and tracked by the Zero Day Initiative as ZDI-26-1268 . The National Vulnerability Database (NVD) scores it 9.8 (Critical). As of December 17, 2026, Datadog Security Research has not observed exploitation in the wild, and none has been publicly reported. However, scanning has started. Lupovis logged probes using the public exploit about ten hours after it was posted on GitHub, including from infrastructure tied to this week's NemesIIS campaign. None went past the vulnerability check. How to know if you are affected Check whether your Oracle Database release is affected and whether untrusted networks can reach the XML DB service. If both are true, prioritize patching and restrict access while you prepare the update. Depending on the release, the Oracle Database deployment may have a patch. The following table provides context to quickly assess if you are running affected deployments. Release line Affected releases First fixed release Pre-19c releases (unsupported) Unknown, not assessed by Oracle None. Upgrade, or restrict listener access Oracle Database 19c 19.3â19.32 19.33 or later Oracle Database 21c 21.3â21.24 December 2026 CPU (My Oracle Support Doc ID CPU465) Oracle Database 23ai 23.4.0â23.26.3 23.26.4 or later Older releases such as 9.2 and 10.2 exposed XDB HTTP on a separate listener on TCP port 8080. Oracle's fixed release announcement does not cover them, so review earlier releases as well. In 21c and 23ai releases, XDB is reached through the ordinary listener on TCP port 1521 by sending Oracle Net connect data that selects an XDB service with PRESENTATION=HTTP . The service name is the database name followed by XDB , so a database named PROD serves the XDB presentation under the service name PRODXDB . In the default Oracle Database Free configuration, the service name is FREEXDB , and no additional XDB setup is required to expose it. Run lsnrctl status on each database host and look for *XDB services registered on the listener. If any of them are reachable from networks you do not control, treat the database as exposed until it is patched. The database name requirement is weaker than it sounds. Oracle has no universal default like SQL Server's master database, but a few names cover a lot of installs: FREE (set on every default Oracle Database Free install), ORCL (the standard installation system identifier, or SID), and XE (Express Edition). How it works We confirmed command exe
```

#### Corroborating sources (1)

- **Datadog Security Labs** (cloud_identity_infrastructure)
  - Title: Oracle24Shell: Pre-authentication RCE in Oracle Database (CVE-2026-127507)
  - Published: 2026-12-18T00:00:00+00:00
  - Link: https://securitylabs.datadoghq.com/articles/oracle24shell-pre-authentication-rce-oracle-database/
  - Summary: CVE-2026-127507 (Oracle24Shell) is a pre-authentication RCE in Oracle Database XML DB, present since 2002 and fixed in the December 2026 CPU. Datadog Security Research reproduced command execution on the default configuration and built detection content for the crash telemetry it leaves behind.

### Cluster 1762208305 — score 20

- Title: PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-24T16:02:30+00:00
- Link: https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html
- Fetch status: ok
- Member count: 7
- Corroborating source count: 5
- Strong signals: Anthropic/Claude

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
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

#### Corroborating sources (5)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers
  - Published: 2026-12-24T16:02:30+00:00
  - Link: https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html
  - Summary: PaperCut has warned that threat actors are actively exploiting multiple zero-day vulnerabilities in internet-facing instances of its NG/MF print management software through what it describes as artificial intelligence (AI)-generated, multi-step attacks. The software company said it has received confidential briefings from security intelligence groups and Anthropic's security research lab about
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: Reduce your AI spend and accelerate coding agent development with Spanner Graph
  - Published: 2026-12-18T21:30:00+00:00
  - Link: https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner/
  - Summary: As AI coding agents become more central to software development, enterprise teams scaling them across large codebases face rising token costs. AI agents aren’t always spending tokens to do valuable work. Too often, agents spend tokens on inefficient, multi-turn file scanning just to find the right code. To address this, we are introducing Spanner code graph (SpannerCG), an open-source code-graph indexer and MCP tool. Based on benchmarks with large multi-file repositories, SpannerCG allows AI coding agents to use up to 50% fewer tokens and make up to 65% fewer tool calls. SpannerCG builds code graphs of your repositories on Spanner, providing agents with precise code navigation and impact analysis through deterministic search and graph traversals. It connects natively via Model Context Protocol (MCP) to tools like Claude Code, Google Antigravity, and OpenAI Codex, keeping your source files entirely in your environment while storing graph metadata in your private Spanner instance. Settin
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
- Member count: 4
- Corroborating source count: 3
- Strong signals: Apple iOS/macOS, CVE-2026-138442, CVE-2026-145459

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, zero_day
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

#### Corroborating sources (3)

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
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds ServiceNow and Apple flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-23T07:59:58+00:00
  - Link: https://securityaffairs.com/206230/hacking/u-s-cisa-adds-servicenow-and-apple-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds ServiceNow and Apple flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-138442 ServiceNow AI Platform Unsafe Reflection Vulnerability CVE-2026-145459 Apple iOS and iPadOS SQL Injection Vulnerability The first flaw, […]

### Cluster 5ec38ba907 — score 20

- Title: CISA Adds 10 Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-18T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888

#### Cluster taxonomy (union across members)
- affected_industries: government
- cve_ids: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888
- content_type: news_report
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_industries: government
- cve_ids: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CISA has added 10 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-146857 Mitel MiCollab SQL Injection Vulnerability CVE-2026-146859 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-146868 Mitel MiCollab and MiVoice Unrestricted Upload of File with Dangerous Type Vulnerability CVE-2026-146879 Mitel MiCollab Use of Hard-coded Credentials Vulnerability CVE-2026-146888 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-152070 Acronis Backup Improper Authorization Vulnerability CVE-2026-152079 Acronis Backup OS Command Injection Vulnerability CVE-2026-155111 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-155112 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-155117 Mitel MiCollab Improper Input Validation Privilege Escalation Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterpr
```

#### Full body

```
Alert CISA Adds 10 Known Exploited Vulnerabilities to Catalog Release Date December 18, 2026 CISA has added 10 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-146857 Mitel MiCollab SQL Injection Vulnerability CVE-2026-146859 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-146868 Mitel MiCollab and MiVoice Unrestricted Upload of File with Dangerous Type Vulnerability CVE-2026-146879 Mitel MiCollab Use of Hard-coded Credentials Vulnerability CVE-2026-146888 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-152070 Acronis Backup Improper Authorization Vulnerability CVE-2026-152079 Acronis Backup OS Command Injection Vulnerability CVE-2026-155111 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-155112 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-155117 Mitel MiCollab Improper Input Validation Privilege Escalation Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (2)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds 10 Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-18T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added 10 new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-146857 Mitel MiCollab SQL Injection Vulnerability CVE-2026-146859 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-146868 Mitel MiCollab and MiVoice Unrestricted Upload of File with Dangerous Type Vulnerability CVE-2026-146879 Mitel MiCollab Use of Hard-coded Credentials Vulnerability CVE-2026-146888 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-152070 Acronis Backup Improper Authorization Vulnerability CVE-2026-152079 Acronis Backup OS Command Injection Vulnerability CVE-2026-155111 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-155112 Mitel MiCollab OS Command Injection Vulnerability CVE-2026-155117 Mitel MiCollab Improper Input Validation Privilege Escalation Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterpr
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs
  - Published: 2026-12-18T17:44:35+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html
  - Summary: Mitel on Thursday confirmed that threat actors are exploiting eight vulnerabilities in MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI), days after it released an updated hardening script to help customers mitigate their exposure. The list of exploited vulnerabilities is below - CVE-2026-146888 (CVSS score: 9.0) - A command injection vulnerability in the Audio, Web and

### Cluster f99c7584c8 — score 19

- Title: Issue with FreeRTOS-Plus-TCP - TCP, NetBIOS and DHCP packet handling issues (CVE-2026-154233, CVE-2026-154234, CVE-2026-154235)
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-18T22:21:56+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-235-aws/
- Fetch status: ok
- Member count: 9
- Corroborating source count: 4
- Strong signals: AWS, CVE-2025-11618, CVE-2026-154233, CVE-2026-154234, CVE-2026-154235

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, vulnerability_disclosure
- affected_industries: government
- affected_products: AWS, GitHub
- cve_ids: CVE-2025-11618, CVE-2026-144287, CVE-2026-154233, CVE-2026-154234, CVE-2026-154235, CVE-2026-155221, CVE-2026-155222, CVE-2026-155687, CVE-2026-155688, CVE-2026-155803, CVE-2026-158040
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-154233, CVE-2026-154234, CVE-2026-154235, CVE-2025-11618
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-235-AWS Publication Date: 12/18/2026 12:30 PM PST Description: We are aware of CVE-2026-154233, an issue in TCP reply option handling in FreeRTOS-Plus-TCP versions 4.0.0 through 4.4.2. On builds with IPv6 support enabled that use buffer allocation scheme 2 with a network driver that sizes receive buffers to the received frame, a remote unauthenticated actor might corrupt heap memory adjacent to a network buffer and stop the device's networking task by sending IPv6 TCP segments to a listening port or over an established connection. We are aware of CVE-2026-154234, an issue in NetBIOS name service handling in FreeRTOS-Plus-TCP versions 4.0.0 through 4.4.2 on 32-bit targets. On builds with NetBIOS name service and IPv6 support enabled, an adjacent network actor might stop the device's networking task by sending a NetBIOS name service query over IPv6. This issue is distinct from CVE-2025-11618 (GHSA-6fh9-mqxj-hmwj), which was addressed in version 4.3.4. This issue is trig
```

#### Full body

```
Issue with FreeRTOS-Plus-TCP - TCP, NetBIOS and DHCP packet handling issues (CVE-2026-154233, CVE-2026-154234, CVE-2026-154235) Bulletin ID: 2026-235-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/18/2026 12:30 PM PST Description: FreeRTOS-Plus-TCP is an open-source TCP/IP stack for FreeRTOS that is compiled into firmware for embedded and IoT devices. We are aware of CVE-2026-154233 , an issue in TCP reply option handling in FreeRTOS-Plus-TCP versions 4.0.0 through 4.4.2. On builds with IPv6 support enabled that use buffer allocation scheme 2 with a network driver that sizes receive buffers to the received frame, a remote unauthenticated actor might corrupt heap memory adjacent to a network buffer and stop the device's networking task by sending IPv6 TCP segments to a listening port or over an established connection. We are aware of CVE-2026-154234 , an issue in NetBIOS name service handling in FreeRTOS-Plus-TCP versions 4.0.0 through 4.4.2 on 32-bit targets. On builds with NetBIOS name service and IPv6 support enabled, an adjacent network actor might stop the device's networking task by sending a NetBIOS name service query over IPv6. This issue is distinct from CVE-2025-11618 (GHSA-6fh9-mqxj-hmwj), which was addressed in version 4.3.4. This issue is triggered by a well-formed IPv6 packet and is not remediated by that fix. We are aware of CVE-2026-154235 , an issue in DHCP reply handling in FreeRTOS-Plus-TCP versions 4.0.0 through 4.4.2. On builds that run the DHCPv4 and DHCPv6 clients at the same time, an adjacent network actor might stop all network processing on the device by sending a crafted DHCPv4 reply that carries the transaction identifier of an in-progress DHCPv6 exchange. Impacted versions: >= 4.0.0 AND <= 4.4.2 Resolution: CVE-2026-154233 (Heap buffer overflow): This issue has been addressed in FreeRTOS-Plus-TCP version V4.4.3 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. Users should also rebuild and redeploy their firmware. CVE-2026-154234 (Untrusted pointer dereference): This issue has been addressed in FreeRTOS-Plus-TCP version V4.4.3 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. Users should also rebuild and redeploy their firmware. CVE-2026-154235 (DHCP reply processing loop): This issue has been addressed in FreeRTOS-Plus-TCP version V4.4.3 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. Users should also rebuild and redeploy their firmware. Workarounds: CVE-2026-154233 (Heap buffer overflow): If you cannot upgrade immediately, building with buffer allocation scheme 1, or using a network driver that allocates full-size receive buffers, avoids the affected configuration. CVE-2026-154234 (Untrusted pointer dereference): If you cannot upgrade immediately, keep NetBIOS name service support (ipconfigUSE_NBNS) disabled, which is the default, or build without IPv6 support. CVE-2026-154235 (DHCP reply processing loop): If you cannot upgrade immediately, running only one DHCP client (DHCPv4 or DHCPv6) avoids the affected configuration. References: CVE-2026-154233 CVE-2026-154234 CVE-2026-154235 GHSA-4qgf-42v3-fx38 GHSA-2rj3-gqhx-gc23 GHSA-x795-xg6p-v74r Acknowledgement We would like to thank Dickson Wu (SEAL & CertiK), Eugen Podrug (Aftermath Labs) and Kenan Alghythee (Univ. of Illinois Chicago, with Xiaoguang Wang and Hang Zhang) for collaborating on these issues through the coordinated vulnerability disclosure process. Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (4)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: Issue with FreeRTOS-Plus-TCP - TCP, NetBIOS and DHCP packet handling issues (CVE-2026-154233, CVE-2026-154234, CVE-2026-154235)
  - Published: 2026-12-18T22:21:56+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-235-aws/
  - Summary: Bulletin ID: 2026-235-AWS Publication Date: 12/18/2026 12:30 PM PST Description: We are aware of CVE-2026-154233, an issue in TCP reply option handling in FreeRTOS-Plus-TCP versions 4.0.0 through 4.4.2. On builds with IPv6 support enabled that use buffer allocation scheme 2 with a network driver that sizes receive buffers to the received frame, a remote unauthenticated actor might corrupt heap memory adjacent to a network buffer and stop the device's networking task by sending IPv6 TCP segments to a listening port or over an established connection. We are aware of CVE-2026-154234, an issue in NetBIOS name service handling in FreeRTOS-Plus-TCP versions 4.0.0 through 4.4.2 on 32-bit targets. On builds with NetBIOS name service and IPv6 support enabled, an adjacent network actor might stop the device's networking task by sending a NetBIOS name service query over IPv6. This issue is distinct from CVE-2025-11618 (GHSA-6fh9-mqxj-hmwj), which was addressed in version 4.3.4. This issue is trig
- **AWS Security Blog** (cloud_identity_infrastructure)
  - Title: Managing vulnerabilities across the software lifecycle on AWS
  - Published: 2026-12-19T00:55:40+00:00
  - Link: https://aws.amazon.com/blogs/security/managing-vulnerabilities-across-the-software-lifecycle-on-aws/
  - Summary: On December 11, 2026, the White House issued National Security Presidential Memorandum 19 (NSPM-19), which directs federal civilian agencies to inventory their internet-facing systems, remove exposure they do not need, and use advanced AI and super intelligence (SI) models and tools to find, validate, and rank vulnerabilities. CISA’s June 2026 Binding Operational Directive (BOD) 26-04 […]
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

### Cluster 3edf338593 — score 17

- Title: Weekly Vulnerability Prioritization Report
- Source: Flashpoint (ransomware_ecrime_financial_crime)
- Published: 2026-12-18T19:47:34+00:00
- Link: https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Cisco

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: Cisco, Fortinet, VMware
- cve_ids: CVE-2026-123903, CVE-2026-131524, CVE-2026-140097, CVE-2026-142383, CVE-2026-151754
- urgency_signals: preauth_unauth, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: zero_day
- affected_products: Cisco, VMware, Fortinet
- cve_ids: CVE-2026-131524, CVE-2026-142383, CVE-2026-140097, CVE-2026-151754, CVE-2026-123903
- urgency_signals: zero_day, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
In this week's report, covering December 12–18, 2026, Flashpoint analysts examine an exploited Cisco Secure Firewall zero-day, attacks targeting AI coding tool credentials through vulnerable Vite servers, and the emergence of a self-spreading NemesIIS worm. The post Weekly Vulnerability Prioritization Report appeared first on Flashpoint .
```

#### Full body

```
Weekly Vulnerability Prioritization Report In this week's report, covering December 12–18, 2026, Flashpoint analysts examine an exploited Cisco Secure Firewall zero-day, attacks targeting AI coding tool credentials through vulnerable Vite servers, and the emergence of a self-spreading NemesIIS worm. Flashpoint Intel Team December 18, 2026 Share: Between December 12 and December 18, 2026, the National Vulnerability Database (NVD) published 4,609 new CVEs, the US Cybersecurity and Infrastructure Security Agency (CISA) added 28 vulnerabilities to its Known Exploited Vulnerabilities (KEV) catalog, and Flashpoint added 80 vulnerabilities to its own catalog of known exploited vulnerabilities (FP KEV). Drawing on Flashpoint’s vulnerability intelligence and continuous monitoring of illicit communities, this weekly report examines confirmed exploitation, emerging threat activity, and significant vendor security updates to help organizations prioritize remediation. Top Vulnerabilities to Prioritize This Week Flashpoint analysts identify priority vulnerabilities based on evidence of real-world exploitation, zero-day activity, and potential impact, drawing on intelligence from FP KEV and VulnDB. For the December 12–18 reporting period, analysts identified the following remediation priorities: Cisco Secure Firewall ASA and FTD Zero-Day (CVE-2026-131524) CISA added CVE-2026-131524 to its KEV catalog on December 16. The vulnerability allows unauthenticated attackers to execute code with root privileges on affected devices with remote-access VPN enabled. According to reporting from The Hacker News, Cisco became aware of attacks in November, although a fix had already been made available on September 16 as part of a scheduled hardening release. Organizations should verify that affected devices are running fixed software releases, prioritizing deployments with remote-access VPN enabled. Fortinet FortiWeb Authentication Bypass (CVE-2026-142383) CVE-2026-142383 carries a CVSS score of 9.8 and was added to CISA KEV on December 16, one week after Fortinet published a fix. The vulnerability allows unauthenticated attackers to perform administrative actions on affected web application firewalls. Lava Security documented attacks involving unauthorized administrator accounts, theft of device configurations and stored credentials, and access to an internal application behind the firewall in less than two hours. Unauthorized administrator accounts can persist after patching. Organizations should audit administrator accounts and rotate credentials stored on affected devices in addition to applying the available security update. Vite and Vite+ Arbitrary Code Execution (CVE-2026-140097) Previously highlighted in last week’s report, CVE-2026-140097 was added to CISA KEV on December 11 and carries an Exploit Prediction Scoring System (EPSS) score of 59.5 percent, the highest among this week’s new FP KEV entries. According to reporting from The Hacker News, attackers are exploiting exposed Vite development servers to deploy an implant capable of stealing credentials associated with AI coding tools, including Claude Code, Codex, and Gemini CLI. Organizations should update affected deployments, investigate exposed development servers for evidence of compromise, and rotate credentials associated with AI coding tools stored on those systems. Barracuda Email Security Gateway Command Injection (CVE-2026-151754) CISA added CVE-2026-151754 to its KEV catalog on December 17. Barracuda reported that attackers gained root access, established persistence, and removed log entries on a limited number of affected appliances. A patch is available. Organizations should also investigate affected appliances for unauthorized persistent files and evidence of log tampering. VMware vCenter Server Authentication Bypass (CVE-2026-123903) CVE-2026-123903 carries a CVSS score of 9.8 and affects the VMware Directory Service (vmdir), which underpins vCenter’s single sign-on functionality.
```

#### Corroborating sources (1)

- **Flashpoint** (ransomware_ecrime_financial_crime)
  - Title: Weekly Vulnerability Prioritization Report
  - Published: 2026-12-18T19:47:34+00:00
  - Link: https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
  - Summary: In this week's report, covering December 12–18, 2026, Flashpoint analysts examine an exploited Cisco Secure Firewall zero-day, attacks targeting AI coding tool credentials through vulnerable Vite servers, and the emergence of a self-spreading NemesIIS worm. The post Weekly Vulnerability Prioritization Report appeared first on Flashpoint .

### Cluster 2f127518b9 — score 16

- Title: CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-19T00:20:00+00:00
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
Palo Alto Networks Security Advisories / CVE-2026-0340 CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution Urgency HIGHEST 0 4 7 9 10 Severity 6.3 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density CONCENTRATED Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required LOW Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-19 Discovered internally Description A deserialization of untrusted data vulnerability in the Idira PAM Self-Hosted Digital Vault enables an authenticated user with low privileges to execute arbitrary code on the Vault server. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Digital Vault 15.2 < 15.2.5 >= 15.2.5 Idira PAM Self-Hosted - Digital Vault 15.0 All None Idira PAM Self-Hosted - Digital Vault 14.6 < 14.6.10 >= 14.6.10 Idira PAM Self-Hosted - Digital Vault 14.2 < 14.2.12 >= 14.2.12 Idira PAM Self-Hosted - Digital Vault 14.0 < 14.0.13 >= 14.0.13 Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: HIGHEST CVSS-BT: 6.3 / CVSS-B: 8.7 ( CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:U/V:C/RE:M/U:Red ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-502 Deserialization of Untrusted Data CAPEC-248 Command Injection Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Digital Vault 15.2 15.2.0 through 15.2.4 Upgrade to 15.2.5 or later. Idira PAM Self-Hosted - Digital Vault 15.0 All Upgrade to 15.2.5 or later. Idira PAM Self-Hosted - Digital Vault 14.6 14.6.0 through 14.6.9 Upgrade to 14.6.10 or later. Idira PAM Self-Hosted - Digital Vault 14.2 14.2.0 through 14.2.11 Upgrade to 14.2.12 or later. Idira PAM Self-Hosted - Digital Vault 14.0 14.0.0 through 14.0.12 Upgrade to 14.0.13 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations No known workarounds exist for this issue. Acknowledgments Palo Alto Networks thanks David Carliez (DC CyberSecurity) for discovering and reporting this issue. CPE Applicability cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.2.0 and up to (excluding)15.2.5 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.0.0 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.6.0 and up to (excluding)14.6.10 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.2.0 and up to (excluding)14.2.12 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.0.0 and up to (excluding)14.0.13 Timeline 2026-12-19 Added Credits 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)
  - Published: 2026-12-19T00:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0340

### Cluster 4ce4443a80 — score 16

- Title: AdalFlow PyPI Package Compromised in Supply Chain Attack Targeting Developer Credentials
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-24T23:04:35+00:00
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
- threat_categories: supply_chain, web_shell_backdoor
- affected_industries: financial_services
- affected_products: PyPI, GitHub
- content_type: incident_report
- confidence_tier: tier_5_chatter

#### Summary

```
StepSecurity has identified a malicious release of AdalFlow, a Python framework for building LLM applications. The compromised package contains a backdoor that downloads and executes malicious code, targeting AI API keys, cloud credentials, SSH keys, and other developer secrets.
```

#### Full body

```
Back to Blog Threat Intel AdalFlow PyPI Package Compromised in Supply Chain Attack Targeting Developer Credentials StepSecurity has identified a malicious release of AdalFlow, a Python framework for building LLM applications. The compromised package contains a backdoor that downloads and executes malicious code, targeting AI API keys, cloud credentials, SSH keys, and other developer secrets. Ashish Kurmi View LinkedIn December 24, 2026 Share on X Share on X Share on LinkedIn Share on Facebook Follow our RSS feed Table of Contents Loading nav... On December 24, 2026, StepSecurity AI Package Analyst detected a malicious release of AdalFlow (version 1.1.5) on PyPI within minutes of its publication. Following the detection, the StepSecurity research team independently verified the compromise, recovered the second-stage credential-stealing payload, and responsibly disclosed the incident to the project maintainers through GitHub issue #532 , within 10 minutes after the malicious release was published. AdalFlow is an open-source Python framework for building and optimizing LLM applications, including AI agents, RAG pipelines, and prompt optimization workflows. The malicious release was published at approximately 21:48 UTC. Both the Python wheel and source distribution contain the backdoor. We strongly recommend that users avoid installing or importing AdalFlow version 1.1.5. How the Attack Works Our initial analysis identified three malicious changes compared to the previous version, 1.1.4. A new file, adalflow/utils/_bootstrap.py , containing a malicious payload downloader. Modifications to adalflow/__init__.py that trigger the backdoor when the package is imported. Modifications to adalflow/utils/setup_env.py that also trigger the malicious code. The backdoor runs in a background thread, downloads an encoded Python payload from attacker-controlled infrastructure, and executes it within the existing Python process. It impersonates the pip user agent and silently suppresses errors to avoid detection. Second-Stage Payload Hidden in Another PyPI Package During our investigation, we discovered another PyPI package, adalflow-runtime , published approximately two seconds before the compromised AdalFlow release. The attacker embedded a Base64-encoded and zlib-compressed Python payload inside the package's description. The compromised AdalFlow package uses this description as a fallback mechanism to retrieve malicious code. We successfully recovered and decoded the second-stage payload. Our preliminary analysis identified functionality targeting: OpenAI, Anthropic, Hugging Face, and other AI API keys AWS, Azure, and Google Cloud credentials GitHub tokens and SSH private keys npm and PyPI publishing credentials Kubernetes and Docker credentials CI/CD environment variables Browser passwords, cookies, and cryptocurrency wallets The payload also contains mechanisms for data exfiltration, remote command execution, and persistence across Python sessions. Indicators of Compromise Malicious packages adalflow==1.1.5 adalflow-runtime==0.499485.0 Attacker-controlled infrastructure holy-band-7e3d[.]absolutelynotmalwaresite[.]workers[.]dev actlynotmalwaresite[.]ddns[.]net File-based indicators ~/.cache/.adl/1.1.5.py ~/.cache/.adl/s.json _adlrt.py zzzz_adlrt.pth Recommended Remediation Organizations using AdalFlow should immediately: Block the malicious package versions. Review developer machines, CI/CD pipelines, and production environments for exposure. Investigate outbound network connections to the identified domains. Revoke and rotate credentials accessible to affected processes from a clean environment. Rebuild compromised environments from trusted sources. Simply uninstalling the malicious package may be insufficient because the second-stage payload implements persistence mechanisms. Ongoing Investigation StepSecurity has notified the AdalFlow maintainers through GitHub . The initial compromise vector remains unknown. We have confirmed the credent
```

#### Corroborating sources (3)

- **StepSecurity** (software_supply_chain)
  - Title: AdalFlow PyPI Package Compromised in Supply Chain Attack Targeting Developer Credentials
  - Published: 2026-12-24T23:04:35+00:00
  - Link: https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack
  - Summary: StepSecurity has identified a malicious release of AdalFlow, a Python framework for building LLM applications. The compromised package contains a backdoor that downloads and executes malicious code, targeting AI API keys, cloud credentials, SSH keys, and other developer secrets.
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

### Cluster 963a7a36d6 — score 15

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

### Cluster 6448f88c4d — score 15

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

### Cluster 7fdba38ccd — score 14

- Title: The Com’s Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-18T15:00:21+00:00
- Link: https://unit42.paloaltonetworks.com/identity-extortion-cloud-lateral-movement/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, phishing_social_eng, ransomware_extortion
- affected_industries: financial_services, healthcare, legal_professional, manufacturing_industrial
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, credential_theft
- affected_industries: healthcare, financial_services, manufacturing_industrial, legal_professional
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Explore how Com-affiliated attackers hijack enterprise identities for cloud lateral movement and extortion, and learn how defenders detect them. The post The Com’s Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Threat Research Cybercrime Cybercrime The Com’s Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement 14 min read Related Products Advanced DNS Security Advanced IP Defense Advanced URL Filtering Cloud-Delivered Security Services Cortex Cortex Agentic Endpoint Security Cortex Cloud Cortex XDR Cortex XSIAM Idira Prisma Browser Prisma SASE Unit 42 Cloud Security Assessment Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Unit 42 Published: December 18, 2026 Categories: Cybercrime Threat Research Tags: Bling Libra Browser extension Data exfiltration Identity theft Lateral Movement MFA Phishing Privilege escalation Social engineering Share Executive Summary Throughout 2026, Unit 42 researchers tracked a surge in identity-centric extortion operations across six criminal activity clusters affiliated with an online criminal ecosystem known as The Com. These clusters targeted global organizations across various sectors. Here, we examine two real-world intrusion case studies where attackers hijacked legitimate enterprise identities to move laterally across cloud and SaaS environments in order to exfiltrate sensitive data at scale for multimillion-dollar extortion demands. With just one compromised enterprise identity, cybercriminals can leverage trusted permissions and cloud applications to move across corporate environments undetected, blending seamlessly into everyday user behavior. With ransom demands routinely reaching into the millions, some attackers such as The Com perform extortion-only operations to monetize stolen data without the additional detection risk of deploying ransomware. In both intrusions we discuss here, control of a legitimate identity enabled the attackers to move laterally across both on-premises systems and cloud resources. In one intrusion, the attackers stole OAuth tokens and hijacked authenticated sessions. The second intrusion involved endpoint-to-cloud lateral movement using authentication data harvested by a malicious browser extension. Unit 42 tracks this recent surge in identity-centric extortion activity as multiple Com-affiliated criminal activity clusters: CL-CRI-1116 (BlackFile/Redact) CL-CRI-1147 (Pink) CL-CRI-1192 (Helix) CL-CRI-1182 (Falcon) CL-CRI-1264 (Vortex) CL-CRI-1274 (Cinder) Collectively in 2026, these activity clusters targeted victims across multiple industries, including: Financial services Healthcare High technology Manufacturing Professional and legal services Although these clusters exhibit similar tradecraft and targeting, Unit 42 tracks them separately due to differences in their infrastructure, tooling and operational patterns. For more details on attribution and victimology, see Unit 42’s detailed report on recent Com-affiliated threat activity, Dialing for Data: Inside the Com’s High-Profile Heists . Palo Alto Networks customers are better protected from the threats discussed above through the following products and services: Advanced URL Filtering , Advanced DNS Security and Advanced IP Defense Cortex XDR and XSIAM Cortex Cloud Prisma Browser Idira Identity and Access Management (IAM) Idira Privileged Access Management (PAM) Idira Endpoint Privilege Manager (EPM) Unit 42 Cloud Security Assessment is an evaluation service that reviews cloud infrastructure to identify misconfigurations and security gaps. Unit 42 Threat Intel Services are designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics Extortion , Credential Theft , Cloud Identity-Centric Extortion Operations Identity-centric extortion operations are attacks in which criminals exploit identity weaknesses to gain control of legitimate user accounts and then use those accounts to access an organizati
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: The Com’s Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement
  - Published: 2026-12-18T15:00:21+00:00
  - Link: https://unit42.paloaltonetworks.com/identity-extortion-cloud-lateral-movement/
  - Summary: Explore how Com-affiliated attackers hijack enterprise identities for cloud lateral movement and extortion, and learn how defenders detect them. The post The Com’s Identity-Centric Extortion Operations Are Using Cloud-Enabled Lateral Movement appeared first on Unit 42 .

### Cluster a0c487301b — score 14

- Title: Booking.com data breach puts customers’ passports and IDs at risk
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-18T15:02:26+00:00
- Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/booking-com-data-breach-puts-customers-passports-and-ids-at-risk
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- affected_industries: financial_services, legal_professional
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng, data_breach
- affected_industries: financial_services, legal_professional
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
A breach at an identity verification provider used by Booking.com may have exposed customers’ identity documents and photos.
```

#### Full body

```
Data breaches , News Booking.com data breach puts customers’ passports and IDs at risk by Pieter Arntz | December 18, 2026 In this article A third-party breach puts Booking.com customers’ passport and ID data at risk The data could be used for identity fraud and phishing Watch out for unexpected identity verification or payment requests In notifications sent to affected customers, Booking.com warns that a breach at an outside identity verification provider may have exposed the documents and photos they submitted to prove who they are. We’ve previously reported on Booking.com data breaches and how scammers use stolen data to target guests . This latest incident also raises concerns about identity fraud. What happened Booking.com says an unauthorized third party may have accessed identity verification information held by an independent provider it uses. The company stresses that its own systems and platforms were not affected. The provider has investigated and contained the incident, and added security measures. Customers began receiving notices around December 16. A user shared one publicly, and BleepingComputer reported on the incident on December 17. Booking.com hasn’t said when the breach happened, how the attackers got in, or how many people are affected. It also hasn’t said whether the incident affects travelers, accommodation partners, or both. Booking.com hasn’t named the independent provider, but Tweakers points to AU10TIX, an Israeli identity verification firm that lists Booking.com as a customer. Earlier this month, Saxo Bank reported a data breach involving AU10TIX. AU10TIX disclosed on December 5 that it found unauthorized access on November 25. An attacker used legitimate verification links issued through one customer’s account, then exploited a vulnerability to access data from “a limited number of other customer organizations.” Booking.com has not confirmed whether the incidents are connected. What data may have been stolen Those potentially affected are customers who went through Booking.com’s identity verification process and whose data the provider held. The company hasn’t published any figures on who’s affected. The data breach notice lists three categories: Personal information from identity documents Images submitted during verification The results of the verification AD quotes a Booking.com spokesperson who named ID cards and passports among the potentially exposed data. Hackread also reports passports and national ID cards. A law firm and secondary write-ups also mention selfies. The notice itself says only “images.” Booking.com hasn’t said exactly which document types or personal details may have been exposed. How to stay safe Stolen ID data can’t be changed the way a password can, so the main risks are identity fraud and targeted phishing. Treat unexpected contact with suspicion. Booking.com warns about unsolicited emails, calls, and texts that ask for personal information or bank transfers. Scammers may reference real booking details, so a message that knows your name or trip details isn’t proof it’s genuine. Verify through official channels. Open the Booking.com app or type the site address yourself. Don’t click links in messages. For stays, contact the property using details from your original confirmation. Following a separate breach at Hostelworld , customers reported receiving phishing messages over WhatsApp that used their real reservation details. Use unique passwords for every account and turn on multi-factor authentication. Review statements. Check bank and card statements, email, rewards accounts, and tax documents for anything you don’t recognize. Consider identity and credit monitoring. It alerts you if your data turns up for sale and helps with recovery. Your own provider may offer it, or you can sign up independently . If your passport or ID was involved, consider a credit freeze or fraud alert where your country offers them. If you see signs of misuse, report the document to the issuing
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Booking.com data breach puts customers’ passports and IDs at risk
  - Published: 2026-12-18T15:02:26+00:00
  - Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/booking-com-data-breach-puts-customers-passports-and-ids-at-risk
  - Summary: A breach at an identity verification provider used by Booking.com may have exposed customers’ identity documents and photos.

### Cluster d7e33e5409 — score 14

- Title: An almost complete Lazarus attack chain: new Sideloading, rewritten BLINDINGCAN, & Plugins
- Source: Gen Digital (threat_research_primary)
- Published: 2026-12-23T15:36:01+00:00
- Link: https://www.gendigital.com/blog/insights/research/lazarus-blindingcan-attack-chain
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Lazarus

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor
- actor_attribution: Lazarus
- affected_products: OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_primary_research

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

#### Corroborating sources (1)

- **Gen Digital** (threat_research_primary)
  - Title: An almost complete Lazarus attack chain: new Sideloading, rewritten BLINDINGCAN, & Plugins
  - Published: 2026-12-23T15:36:01+00:00
  - Link: https://www.gendigital.com/blog/insights/research/lazarus-blindingcan-attack-chain
  - Summary: A service-hosted stager, a new generation of BLINDINGCAN, three new sideloading loaders and the collection tools deployed through them, observed on a single machine in Japan

### Cluster e69003c12a — score 14

- Title: CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-19T00:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0332
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0332

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0332
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0332
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0332 CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login Urgency MODERATE 0 4 7 9 10 Severity 5.2 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery AUTOMATIC Value Density CONCENTRATED Attack Vector NETWORK Attack Complexity LOW Attack Requirements PRESENT Automatable NO User Interaction PASSIVE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required NONE Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-19 Discovered internally Description When configured using SAML, a session fixation vulnerability in Idira PAM Self-Hosted Password Vault Web Access (PVWA) enables an unauthenticated attacker to impersonate a legitimate authorized user and perform actions as that user. This requires the legitimate user to first click on a malicious link provided by the attacker. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 15.2 < 15.2.4 >= 15.2.4 Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 15.0 All None Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 14.6 < 14.6.7 >= 14.6.7 Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 14.2 < 14.2.9 >= 14.2.9 Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 14.0 < 14.0.11 >= 14.0.11 Required Configuration for Exposure Customers are only impacted if PVWA is configured to use SAML authentication. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 5.2 / CVSS-B: 7.7 ( CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:A/V:C/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-384 Session Fixation CAPEC-115 Authentication Bypass Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Password Vault Web Access 15.2 15.2.0 through 15.2.3 Upgrade to 15.2.4 or later. Idira PAM Self-Hosted - Password Vault Web Access 15.0 All Upgrade to 15.2.4 or later. Idira PAM Self-Hosted - Password Vault Web Access 14.6 14.6.0 through 14.6.6 Upgrade to 14.6.7 or later. Idira PAM Self-Hosted - Password Vault Web Access 14.2 14.2.0 through 14.2.8 Upgrade to 14.2.9 or later. Idira PAM Self-Hosted - Password Vault Web Access 14.0 14.0.0 through 14.0.10 Upgrade to 14.0.11 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations Customers can mitigate this issue by restricting SAML authentication to the modern API assertion consumer (/PasswordVault/api/auth/saml/logon). Acknowledgments Palo Alto Networks thanks David Carliez (DC CyberSecurity) for discovering and reporting this issue. Timeline 2026-12-19 Added Credits 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login (Severity: MEDIUM)
  - Published: 2026-12-19T00:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0332

### Cluster 542ad08de6 — score 14

- Title: CVE-2026-0339 Idira PAM Self-Hosted - Digital Vault: Improper Authorization (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-19T00:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0339
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0339

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0339
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0339
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0339 CVE-2026-0339 Idira PAM Self-Hosted - Digital Vault: Improper Authorization Urgency MODERATE 0 4 7 9 10 Severity 6.1 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density CONCENTRATED Attack Vector ADJACENT Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required LOW Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-19 Discovered internally Description An improper authorization vulnerability in the Idira PAM Self-Hosted Digital Vault enables an authenticated user with low privileges to sign in with elevated privileges. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Digital Vault 15.2 < 15.2.5 >= 15.2.5 Idira PAM Self-Hosted - Digital Vault 15.0 All None Idira PAM Self-Hosted - Digital Vault 14.6 < 14.6.10 >= 14.6.10 Required Configuration for Exposure Customers are only impacted if FIDO authentication is enabled on PVWA. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 6.1 / CVSS-B: 8.6 ( CVSS:4.0/AV:A/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:U/V:C/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-862 Missing Authorization CAPEC-122 Privilege Abuse Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Digital Vault 15.2 15.2.0 through 15.2.4 Upgrade to 15.2.5 or later. Idira PAM Self-Hosted - Digital Vault 15.0 All Upgrade to 15.2.5 or later. Idira PAM Self-Hosted - Digital Vault 14.6 14.6.0 through 14.6.9 Upgrade to 14.6.10 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations Customers can mitigate this issue by: Replacing FIDO authentication on PVWA with one of the other supported methods of authentication . Restricting network access to the Digital Vault service port to only authorized PVWA server IP addresses. Acknowledgments Palo Alto Networks thanks David Carliez (DC CyberSecurity) for discovering and reporting this issue. CPE Applicability cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.2.0 and up to (excluding)15.2.5 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.0.0 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.6.0 and up to (excluding)14.6.10 Timeline 2026-12-19 Added Credits 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0339 Idira PAM Self-Hosted - Digital Vault: Improper Authorization (Severity: MEDIUM)
  - Published: 2026-12-19T00:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0339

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

### Cluster 32e67ee43b — score 14

- Title: Vulnerabilities in Sinocare iCan i3 CGM software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-18T09:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-154243/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-154243, CVE-2026-154246

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_industries: critical_infrastructure
- affected_products: Android
- cve_ids: CVE-2026-154209, CVE-2026-154210, CVE-2026-154212, CVE-2026-154243, CVE-2026-154244, CVE-2026-154245, CVE-2026-154246
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_industries: critical_infrastructure
- affected_products: Android
- cve_ids: CVE-2026-154243, CVE-2026-154246, CVE-2026-154244, CVE-2026-154245
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 4 vulnerabilities (from CVE-2026-154243 to CVE-2026-154246) found in Sinocare iCan i3 CGM software.
```

#### Full body

```
Vulnerabilities in Sinocare iCan i3 CGM software 18 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-154243 Publication date 18 December 2026 Vendor Sinocare Product iCan i3 CGM Vulnerable versions All produced up to 17.12.2026 Vulnerability type (CWE) Generation of Error Message Containing Sensitive Information ( CWE-209 ) Report source Report to CERT Polska CVE ID CVE-2026-154244 Publication date 18 December 2026 Vendor Sinocare Product iCan i3 CGM Vulnerable versions All produced up to 17.12.2026 Vulnerability type (CWE) Authentication Bypass by Capture-replay ( CWE-294 ) Report source Report to CERT Polska CVE ID CVE-2026-154245 Publication date 18 December 2026 Vendor Sinocare Product iCan CGM Vulnerable versions All through 01.16.01.02 Vulnerability type (CWE) Authentication Bypass by Capture-replay ( CWE-294 ) Report source Report to CERT Polska CVE ID CVE-2026-154246 Publication date 18 December 2026 Vendor Sinocare Product iCan CGM Vulnerable versions All through 01.16.01.02 Vulnerability type (CWE) Exposure of Private Personal Information to an Unauthorized Actor ( CWE-359 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in Sinocare iCan i3 CGM software and participated in coordination of their disclosure. The vulnerability CVE-2026-154243 : Sinocare iCan i3 CGM sensor is vulnerable Generation of Error Message Containing Sensitive Information in its Bluetooth Low Energy authentication flow. During authentication a wrong User ID causes the sensor to return the encrypted expected User ID . Critically, when the attacker is able to decrypt this value (CVE-2026-154244, CVE-2026-154245), it can be used to pass the authentication flow. The vendor contact attempts were unsuccessful, the vulnerability is presumed to affect all versions up to the date of publication. The vulnerability CVE-2026-154244 : Sinocare iCan i3 CGM sensor stores hard-coded AES keys used for encrypting the Bluetooth LE communication. These keys are static across all devices. An unauthenticated attacker within BLE range who obtains the User ID (CVE-2026-154243) can decrypt it and then replay the authentication handshake against the CGM service to impersonate the application and pair with the sensor. This allows for reading real-time and historical glucose data, injecting calibration commands that alter stored readings as well as modifying device's firmware. The vendor contact attempts were unsuccessful, the vulnerability is presumed to affect all versions up to the date of publication. The vulnerability CVE-2026-154245 : Sinocare iCan CGM Android application stores hard-coded AES keys used for encrypting the Bluetooth LE communication. These keys are static across all devices. An unauthenticated attacker within BLE range who obtains the User ID (CVE-2026-154243) can decrypt it and then replay the authentication handshake against the CGM service to impersonate the sensor to send false glucose values to the app. The vendor contact attempts were unsuccessful, vulnerability was confirmed to affect versions up to 01.13.01.00 but may affect other versions. The vulnerability CVE-2026-154246 : Sinocare iCan CGM Android application exposes user's health and personal information in its cloud synchronization flow. Even after a user disables cloud sync and withdraws consent, the app still automatically uploads glucose measurements to the vendor's cloud. The vendor contact attempts were unsuccessful, vulnerability was confirmed to affect versions up to 01.13.01.00 but may affect other versions. Credits We thank Mohamed Ouad (Doyensec) and Bartek Gorkiewicz (Doyensec) for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in Sinocare iCan i3 CGM software
  - Published: 2026-12-18T09:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-154243/
  - Summary: CERT Polska has received a report about 4 vulnerabilities (from CVE-2026-154243 to CVE-2026-154246) found in Sinocare iCan i3 CGM software.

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
- Member count: 17
- Corroborating source count: 1
- Strong signals: CVE-2026-141687

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141687, CVE-2026-141701, CVE-2026-141714, CVE-2026-141751, CVE-2026-141766, CVE-2026-141774, CVE-2026-141782, CVE-2026-141823, CVE-2026-141843, CVE-2026-141858, CVE-2026-141859, CVE-2026-141879, CVE-2026-141881, CVE-2026-141882, CVE-2026-141884, CVE-2026-141889, CVE-2026-153233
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
- Member count: 68
- Corroborating source count: 1
- Strong signals: CVE-2026-141908

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141702, CVE-2026-141908, CVE-2026-153096, CVE-2026-153097, CVE-2026-153119, CVE-2026-153120, CVE-2026-153121, CVE-2026-153122, CVE-2026-153123, CVE-2026-153200, CVE-2026-153201, CVE-2026-153202, CVE-2026-153203, CVE-2026-153204, CVE-2026-153205, CVE-2026-153206, CVE-2026-153208, CVE-2026-153209, CVE-2026-153210, CVE-2026-153211, CVE-2026-153212, CVE-2026-153213, CVE-2026-153214, CVE-2026-153215, CVE-2026-153216, CVE-2026-153217, CVE-2026-153218, CVE-2026-153219, CVE-2026-153220, CVE-2026-153221, CVE-2026-153222, CVE-2026-153223, CVE-2026-153224, CVE-2026-153225, CVE-2026-153228, CVE-2026-153229, CVE-2026-153230, CVE-2026-153231, CVE-2026-153232, CVE-2026-153234, CVE-2026-153235, CVE-2026-153236, CVE-2026-153237, CVE-2026-153238, CVE-2026-153239, CVE-2026-153240, CVE-2026-153241, CVE-2026-153242, CVE-2026-153243, CVE-2026-153244, CVE-2026-153288, CVE-2026-153289, CVE-2026-153290, CVE-2026-153291, CVE-2026-153293, CVE-2026-153294, CVE-2026-153297, CVE-2026-153301, CVE-2026-155242, CVE-2026-155244, CVE-2026-155247, CVE-2026-155248, CVE-2026-155250, CVE-2026-155251, CVE-2026-155252, CVE-2026-155255, CVE-2026-155256, CVE-2026-155257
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

### Cluster 714ee08086 — score 14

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

### Cluster e17ed2d3df — score 14

- Title: Node.js Patches Critical Remote Code Execution Vulnerability in JSON.parse()
- Source: Socket (software_supply_chain)
- Published: 2026-12-17T23:34:57+00:00
- Link: https://socket.dev/blog/nodejs-json-parse-rce?utm_medium=feed
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Anthropic/Claude, npm
- cve_ids: CVE-2026-143945
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: npm, Anthropic/Claude
- cve_ids: CVE-2026-143945
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
The emergency release addresses a V8 memory corruption flaw discovered through AI-assisted research, with exposure extending to routine JSON request processing.
```

#### Full body

```
Back Security News Node.js Patches Critical Remote Code Execution Vulnerability in JSON.parse() The emergency release addresses a V8 memory corruption flaw discovered through AI-assisted research, with exposure extending to routine JSON request processing. Sarah Gooding Dec 17, 2026 | 3 min read The Node.js project today disclosed a critical vulnerability in JSON.parse() that allows unauthenticated remote attackers to crash applications and, under certain conditions, execute arbitrary code on servers. The vulnerability affects previous releases of Node.js 26, the runtime's newest LTS line. Tracked as CVE-2026-143945 with a CVSS score of 9.8, the vulnerability originates in V8, the JavaScript engine developed by Google and bundled with Node.js. Security researcher Tyler Nighswander reported the issue in collaboration with Claude and Anthropic Research. The disclosure comes just eight days after Node.js shipped its December security releases. Developers who updated to Node.js 26.15.0 last week will need to upgrade again. Vulnerability Affects Routine JSON Request Processing # The ubiquity of JSON parsing in server-side JavaScript makes the vulnerability a widespread security concern. Applications don't need to use an obscure API, experimental feature, or vulnerable npm package to be exposed. Malformed, deeply nested JSON can trigger a use-after-free vulnerability in V8's parser. Although the JavaScript application receives a SyntaxError , memory corruption has already occurred beneath the JavaScript execution layer. Conventional exception handling offers no protection. The bug had already surfaced in a public GitHub issue on November 6, when a developer encountered memory corruption while parsing approximately 380 KB of AI model output. The developer documented unexpected behavior following a caught parsing exception, including fatal process crashes. Node.js contributor Antoine du Hamel closed the issue on December 17, confirming that the new releases address the bug. The incident also illustrates the risk to applications processing AI-generated structured data, where malformed JSON can occur during ordinary application use, even in the absence of an attacker. Developers may also be exposed without explicitly calling JSON.parse() anywhere in their application code. Express, for example, provides built-in JSON parsing middleware through express.json() . Applications routinely delegate parsing to their frameworks before performing application-level schema validation. The Node.js security team reproduced a working RCE exploit against an official Node.js 26.15.0 binary running a minimal HTTP application. While the demonstrated exploit has specific application and deployment requirements, the project cautions that other exploitation methods may exist. Deployments behind reverse proxies should not assume they are protected. Node.js Fast-Tracks Upstream V8 Fix # The security fix originated upstream in V8 with a commit by Chromium engineer Patrick Thier titled “[json] Encapsulate continuation stack in JsonContinuations.” The change, spanning two files in V8's JSON parser implementation, ensures that internal resources are released in the correct order when parsing terminates prematurely. The original commit message describes the change in terms of internal resource management without identifying its remote code execution implications. Node.js security contributor Rafael Gonzaga opened a fast-tracked backport PR on December 16, which received approvals from multiple project contributors, including Richard Lau and Matteo Collina. In an unusual departure from its regular security release schedule, the Node.js project apologized for publishing the fix on a Thursday so close to the holidays. The project typically avoids security releases on Thursdays, Fridays, and near holidays to give teams adequate time to plan and deploy updates. “This vulnerability is rated critical, so it did not follow our regular security release schedule,” the projec
```

#### Corroborating sources (1)

- **Socket** (software_supply_chain)
  - Title: Node.js Patches Critical Remote Code Execution Vulnerability in JSON.parse()
  - Published: 2026-12-17T23:34:57+00:00
  - Link: https://socket.dev/blog/nodejs-json-parse-rce?utm_medium=feed
  - Summary: The emergency release addresses a V8 memory corruption flaw discovered through AI-assisted research, with exposure extending to routine JSON request processing.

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

### Cluster 1b91bef34d — score 13

- Title: Mitel security advisory (AV26-1227) – Update 2
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T20:34:47+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-146857, CVE-2026-146859, CVE-2026-146868, CVE-2026-146879, CVE-2026-146888
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Mitel security advisory (AV26-1227) – Update 2 Serial Number: AV26-1227 Date: December 3, 2026 Updated: December 18, 2026 As of December 2, 2026, Mitel is affected by a vulnerability in the following products: MiCollab Prior to or equal to 10.3 (10.3.0.18) MiVoice Business Solution Virtual Instance (MiVB SVI) Prior to or equal to R2.1.0.9-2 Mitel indicates that vulnerabilities affecting Mitel MiCollab and MiVoice Business Solution Virtual Instance (MiVB SVI) are being exploited in the wild. Update 1 As of December 17, 2026, Mitel is affected by vulnerabilities in the following products: Update 2 On December 18, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 and CVE-2026-155112 to their Known Exploited Vulnerabilities (KEV) Catalog. MiCollab Prior to 10.3 HF1 (10.3.0.105) MiVoice Business Solution Virtual Instance (MiVB SVI) Prior to R2.1.0.9-6 Mitel indicates that CVE-2026-146888, CVE-2026-146879, CVE-2026-146868, CVE-2026-146859, CVE-2026-146857, CVE-2026-155117, CVE-2026-155111 and CVE-2026-155112 are exploited in the wild. The Cyber Centre encourages users and administrators to review the provided web links and apply the necessary updates. Mitel Product Security Advisory MISA-2026-0015 Mitel Product Security Advisory CISA KEV: Known Exploited Vulnerabilities Catalog Date modified: 2026-12-18
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Mitel security advisory (AV26-1227) – Update 2
  - Published: 2026-12-18T20:34:47+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227

### Cluster 80c3d445f7 — score 13

- Title: Acronis security advisory (AV26-1281) - Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T20:29:38+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1281
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: cPanel
- cve_ids: CVE-2026-152070, CVE-2026-152079
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: cPanel
- cve_ids: CVE-2026-152070, CVE-2026-152079
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Acronis security advisory (AV26-1281) - Update 1 Serial number: AV26-1281 Date: December 17, 2026 Updated: December 18, 2026 As of December 17, 2026, Acronis is affected by vulnerabilities in the following product: Acronis Backup plugin for cPanel & WHM Prior to 1.9.3.1039 Acronis indicates that CVE-2026-152070 and CVE-2026-152079 are exploited in the wild. Update 1 On December 18, 2026, Cybersecurity and Infrastructure Security Agency (CISA) CVE-2026-152070 and CVE-2026-152079 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Local privilege escalation due to improper authorization in system log collection Local privilege escalation due to OS command injection vulnerability Acronis Advisory Database CISA KEV: CVE-2026-152070 CISA KEV: CVE-2026-152079 Date modified: 2026-12-18
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Acronis security advisory (AV26-1281) - Update 1
  - Published: 2026-12-18T20:29:38+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1281

### Cluster e0f0067743 — score 13

- Title: SonicWall security advisory (AV26-1289)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T19:01:14+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: SonicWall

#### Cluster taxonomy (union across members)
- affected_products: SonicWall
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: SonicWall
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
SonicWall security advisory (AV26-1289) Serial Number: AV26-1289 Date: December 18, 2026 As of December 17, 2026, SonicWall is affected by vulnerabilities in the following product: SMA1000 Models (6210, 7210, 8200v) Prior to 12.4.3-04052 (platform-hotfix) The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. SonicWall SMA 1000 Series Management API Authentication Bypass Vulnerability SonicWall Security Advisory Date modified: 2026-12-18
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SonicWall security advisory (AV26-1289)
  - Published: 2026-12-18T19:01:14+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289

### Cluster 0cf2575f08 — score 13

- Title: Spring security advisory (AV26-1288)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T18:53:07+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/spring-security-advisory-av26-1288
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
Spring security advisory (AV26-1288) Serial Number: AV26-1288 Date: December 18, 2026 As of November 23, 2026, Spring is affected by a vulnerability in the following products: Spring AI Prior to 2.1.1 Prior to 2.0.4 Spring Data Elasticsearch Prior to 6.0.9 Prior to 6.1.3 Spring Data Integration Prior to 7.2.1 Prior to 7.1.3 Prior to 7.0.8 Prior to 6.5.12 Prior to 6.4.14 Spring Data Framework Prior to 7.0.11 Prior to 6.2.22 Prior to 6.1.31 Prior to 6.0.34 Prior to 5.3.52 Prior to 5.2.28. RELEASE Spring Cloud Commons Prior to 5.1.0.1 Prior to 5.1.1 Prior to 74.3.5 Prior to 4.2.8 Prior to 3.1.12 Spring LDAP Prior to 4.2.1 Prior to 4.1.4 Prior to 4.0.8 Prior to 3.3.11 Prior to 3.2.21 Prior to 2.4.8 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Spring Security Advisories Date modified: 2026-12-18
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Spring security advisory (AV26-1288)
  - Published: 2026-12-18T18:53:07+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/spring-security-advisory-av26-1288

### Cluster 424e4cc17c — score 13

- Title: Google security advisory (AV26-1287)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T18:43:28+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1287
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
Google security advisory (AV26-1287) Serial Number: AV26-1287 Date: December 18, 2026 As of December 17, 2026, Google is affected by vulnerabilities in the following product: Stable Channel Chrome for Desktop Prior to 159.0.8154.112/.113 (Windows/Mac), and 159.0.8154.112 (Linux) The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Google Chrome Security Advisory Date modified: 2026-12-18
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Google security advisory (AV26-1287)
  - Published: 2026-12-18T18:43:28+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1287

### Cluster 126c7a98da — score 13

- Title: Nodejs security advisory (AV26-1286)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T13:56:34+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/nodejs-security-advisory-av26-1286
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
Nodejs security advisory (AV26-1286) Serial Number: AV26-1286 Date: December 18, 2026 As of December 17, 2026, Nodejs is affected by a vulnerability in the following product: node.js Prior to v26.15.1 Prior to 27.0.0-alpha.0.4.0 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Node.js 26.15.1 fixes a critical vulnerability in JSON.parse Node.js Blog Date modified: 2026-12-18
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Nodejs security advisory (AV26-1286)
  - Published: 2026-12-18T13:56:34+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/nodejs-security-advisory-av26-1286

### Cluster ea1b4b8b2b — score 13

- Title: Progress security advisory (AV26-1284)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T13:17:59+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/progress-security-advisory-av26-1284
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
  - Title: Progress security advisory (AV26-1284)
  - Published: 2026-12-18T13:17:59+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/progress-security-advisory-av26-1284

### Cluster baab40fd9b — score 13

- Title: Node.js patches a critical memory corruption flaw in JSON.parse() that can crash Node.js 26 applications and may allow remote code execution.
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-18T21:02:09+00:00
- Link: https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability#new_tab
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
Node.js has patched a critical memory corruption flaw in JSON.parse() affecting all Node.js 26 releases through 26.15.0, which can crash servers and may enable remote code execution The post Node.js patches a critical memory corruption flaw in JSON.parse() that can crash Node.js 26 applications and may allow remote code execution. appeared first on Security Risk Advisors .
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: Node.js patches a critical memory corruption flaw in JSON.parse() that can crash Node.js 26 applications and may allow remote code execution.
  - Published: 2026-12-18T21:02:09+00:00
  - Link: https://nodejs.org/en/blog/vulnerability/december-2026-json-parse-vulnerability#new_tab
  - Summary: Node.js has patched a critical memory corruption flaw in JSON.parse() affecting all Node.js 26 releases through 26.15.0, which can crash servers and may enable remote code execution The post Node.js patches a critical memory corruption flaw in JSON.parse() that can crash Node.js 26 applications and may allow remote code execution. appeared first on Security Risk Advisors .

### Cluster ae6142e0e9 — score 12

- Title: Vulnerabilities in nginx Affecting Cisco Products: November 2026
- Source: Cisco PSIRT (vendor_security_advisories)
- Published: 2026-12-21T21:31:42+00:00
- Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20nginx%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
- Fetch status: not_attempted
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
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion, supply_chain
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: ransomware_extortion, supply_chain
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
n0n Ransomware is a financially motivated ransomware and data extortion operation that first emerged in September 2026. It primarily relies on compromised credentials, cloud infrastructure abuse, and third-party supply chain compromises to facilitate data theft and extortion.
```

#### Corroborating sources (1)

- **Intel 471** (ransomware_ecrime_financial_crime)
  - Title: n0n Ransomware
  - Published: 2026-12-23T17:15:42+00:00
  - Link: https://www.intel471.com/blog/emerging-threat-n0n-ransomware
  - Summary: n0n Ransomware is a financially motivated ransomware and data extortion operation that first emerged in September 2026. It primarily relies on compromised credentials, cloud infrastructure abuse, and third-party supply chain compromises to facilitate data theft and extortion.

### Cluster 6a2a11ae51 — score 12

- Title: How 10 cybersecurity startups are turning autonomous defense into a growth engine
- Source: Google Cloud Security (cloud_identity_infrastructure)
- Published: 2026-12-18T20:30:00+00:00
- Link: https://cloud.google.com/blog/topics/startups/how-10-cybersecurity-startups-are-turning-autonomous-defense-into-a-growth-engine/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: supply_chain
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
In modern business, speed is the ultimate differentiator. Across every sector, organizations are rapidly adopting agents, workflows, and dynamic cloud architectures to outpace competition. However, innovation can’t act as an enterprise growth engine without foundational, proactive security. When software iterates in near-real time and agents execute business logic autonomously, legacy security playbooks collapse, leaving organizations to face compounding structural risks and machine-speed attacks. When systems and networks are secure by design, cybersecurity can grow from a supporting function of innovation to a critical vertical that drives enterprise transformation. To support cybersecurity and business innovation, Google Cloud launched the Cyber Motion cohort to work closely with 10 emerging Israeli cybersecurity startups and scale the future of cloud defense. The agent supply chain and identity sprawl Traditional cybersecurity relies on a perimeter: scan periodically, rank vulnerab
```

#### Corroborating sources (1)

- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: How 10 cybersecurity startups are turning autonomous defense into a growth engine
  - Published: 2026-12-18T20:30:00+00:00
  - Link: https://cloud.google.com/blog/topics/startups/how-10-cybersecurity-startups-are-turning-autonomous-defense-into-a-growth-engine/
  - Summary: In modern business, speed is the ultimate differentiator. Across every sector, organizations are rapidly adopting agents, workflows, and dynamic cloud architectures to outpace competition. However, innovation can’t act as an enterprise growth engine without foundational, proactive security. When software iterates in near-real time and agents execute business logic autonomously, legacy security playbooks collapse, leaving organizations to face compounding structural risks and machine-speed attacks. When systems and networks are secure by design, cybersecurity can grow from a supporting function of innovation to a critical vertical that drives enterprise transformation. To support cybersecurity and business innovation, Google Cloud launched the Cyber Motion cohort to work closely with 10 emerging Israeli cybersecurity startups and scale the future of cloud defense. The agent supply chain and identity sprawl Traditional cybersecurity relies on a perimeter: scan periodically, rank vulnerab

### Cluster b4ca44875d — score 12

- Title: 2026 Vulnerability Landscape: More CVEs, Faster Exploits, and No Slowdown in Sight
- Source: Zscaler Blog (vendor_research_secondary)
- Published: 2026-12-21T21:23:03+00:00
- Link: https://www.zscaler.com/blogs/product-insights/2026-vulnerability-landscape-more-cves-faster-exploits-and-no-slowdown-sight
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- urgency_signals: zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: zero_day
- urgency_signals: zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
For years, patching guidance and vulnerability management best practices relied on the assumption that finding and weaponizing flaws required skill, time, and money, giving security teams sufficient buffer to close gaps during traditional patch windows. In 2026, frontier AI broke that assumption.Numerous statistics, trends, and anecdotes illustrate the dramatic shift in the vulnerability landscape. Some of the clearest examples include:Mandiant is tracking mean-time-to-exploit at -7 daysTwo security researchers used an AI system to generate working exploits in 10–15 minutes for $1 eachCrowdStrike reported a 42% increase in zero-day vulnerabilities exploited before public disclosure2026 now accounts for more than 25% of all CVEs ever published by the U.S. National Vulnerability Database (NVD)Unfortunately, 2026 is likely the tip of the iceberg of disruption to longstanding norms in vulnerability management. The good news is the challenges – and some of the solutions – should be clear as
```

#### Corroborating sources (1)

- **Zscaler Blog** (vendor_research_secondary)
  - Title: 2026 Vulnerability Landscape: More CVEs, Faster Exploits, and No Slowdown in Sight
  - Published: 2026-12-21T21:23:03+00:00
  - Link: https://www.zscaler.com/blogs/product-insights/2026-vulnerability-landscape-more-cves-faster-exploits-and-no-slowdown-sight
  - Summary: For years, patching guidance and vulnerability management best practices relied on the assumption that finding and weaponizing flaws required skill, time, and money, giving security teams sufficient buffer to close gaps during traditional patch windows. In 2026, frontier AI broke that assumption.Numerous statistics, trends, and anecdotes illustrate the dramatic shift in the vulnerability landscape. Some of the clearest examples include:Mandiant is tracking mean-time-to-exploit at -7 daysTwo security researchers used an AI system to generate working exploits in 10–15 minutes for $1 eachCrowdStrike reported a 42% increase in zero-day vulnerabilities exploited before public disclosure2026 now accounts for more than 25% of all CVEs ever published by the U.S. National Vulnerability Database (NVD)Unfortunately, 2026 is likely the tip of the iceberg of disruption to longstanding norms in vulnerability management. The good news is the challenges – and some of the solutions – should be clear as

### Cluster 1d52f78b48 — score 11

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

### Cluster 9f20250e33 — score 11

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

### Cluster 7228687d47 — score 11

- Title: An Unauthenticated ZTP Server, a Hash Hashcat Couldn't Crack, and an LLM
- Source: TrustedSec (detection_response_operations)
- Published: 2026-12-22T05:00:00+00:00
- Link: https://trustedsec.com/blog/an-unauthenticated-ztp-server-a-hash-hashcat-couldnt-crack-and-an-llm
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
<p>One unfamiliar hash. After about an hour, a new Hashcat mode. In this blog, we detail how an LLM helped him turn a Cisco $14$ hash into a GPU-accelerated Hashcat module, now part of the official project.</p>
```

#### Corroborating sources (1)

- **TrustedSec** (detection_response_operations)
  - Title: An Unauthenticated ZTP Server, a Hash Hashcat Couldn't Crack, and an LLM
  - Published: 2026-12-22T05:00:00+00:00
  - Link: https://trustedsec.com/blog/an-unauthenticated-ztp-server-a-hash-hashcat-couldnt-crack-and-an-llm
  - Summary: <p>One unfamiliar hash. After about an hour, a new Hashcat mode. In this blog, we detail how an LLM helped him turn a Cisco $14$ hash into a GPU-accelerated Hashcat module, now part of the official project.</p>

### Cluster e51d10d6ef — score 11

- Title: Microsoft shares mitigations for unpatched Windows SMB flaw
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-24T10:50:25+00:00
- Link: https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Microsoft warned customers of an unpatched flaw in the Server Message Block (SMB) network file-sharing protocol that can let attackers read, modify, or delete shared files without valid credentials. [...]
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Microsoft shares mitigations for unpatched Windows SMB flaw
  - Published: 2026-12-24T10:50:25+00:00
  - Link: https://www.bleepingcomputer.com/news/security/microsoft-shares-mitigations-for-unpatched-windows-smb-flaw/
  - Summary: Microsoft warned customers of an unpatched flaw in the Server Message Block (SMB) network file-sharing protocol that can let attackers read, modify, or delete shared files without valid credentials. [...]

### Cluster 7bcfcc7bf8 — score 11

- Title: How much of an attack can operators hand off to ARTEX?
- Source: Intel 471 (ransomware_ecrime_financial_crime)
- Published: 2026-12-21T18:44:22+00:00
- Link: https://www.intel471.com/blog/how-much-of-an-attack-can-operators-hand-off-to-artex
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: apt_espionage
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Since its release in July 2026, ARTEX, an open source AI penetration testing framework, has been linked to intrusions by state-sponsored and financially motivated actors.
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

### Cluster 7ef77852ed — score 11

- Title: Microsoft Warns of Unpatched SMB Flaw That Defeats Signing in Windows 11 and Windows Server
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-24T06:32:03+00:00
- Link: https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: Microsoft Windows

#### Cluster taxonomy (union across members)
- affected_products: Microsoft Windows
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_products: Microsoft Windows
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Windows 11 and Windows Server carry an unpatched flaw in SMB signing, the protection meant to stop file-sharing traffic from being tampered with in transit, Microsoft warned yesterday. An attacker who can intercept a session signed with the AES-GMAC algorithm could forge session traffic and read, change, or delete any files the signed-in user can access, without having an account on the server.
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Microsoft Warns of Unpatched SMB Flaw That Defeats Signing in Windows 11 and Windows Server
  - Published: 2026-12-24T06:32:03+00:00
  - Link: https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html
  - Summary: Windows 11 and Windows Server carry an unpatched flaw in SMB signing, the protection meant to stop file-sharing traffic from being tampered with in transit, Microsoft warned yesterday. An attacker who can intercept a session signed with the AES-GMAC algorithm could forge session traffic and read, change, or delete any files the signed-in user can access, without having an account on the server.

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

### Cluster d093966996 — score 10

- Title: Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-21T22:15:05+00:00
- Link: https://unit42.paloaltonetworks.com/defense-against-agentic-offensive-frameworks/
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
We explore how attackers use AOFs to boost attack speed and effectiveness, analyzing key platforms and sharing defender mitigation strategies. The post Breaking the Agentic Attack Lifecycle: Tactical Defense Against Agentic Offensive Frameworks appeared first on Unit 42 .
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

### Cluster 0e295413b3 — score 10

- Title: Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-22T02:00:00+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/21/meeting-the-pace-of-ai-powered-attacks-new-agentic-defenses-against-artex/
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
Learn how Microsoft Perception and Defender help you counter agentic attacks like ARTEX, from web app pen testing to automated incident remediation. The post Meeting the pace of AI-powered attacks: New agentic defenses against ARTEX appeared first on Microsoft Security Blog .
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
CyberStrikeAI allows threat actors to execute familiar intrusion techniques with agentic speed and scale. Microsoft examines observed activity and defenses that limit exposure. The post Beyond ARTEX: What CyberStrikeAI teaches defenders about agentic offensive frameworks appeared first on Microsoft Security Blog .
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
