# PHANTOMSignal Briefing Packet

- Generated: 2026-12-09T22:58:39.384090+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 161
- Total items in window: 733
- Total clusters raw: 345
- Total clusters in packet: 80
- Dropped low score: 117
- Dropped overflow: 148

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
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Unit 42** (threat_research_primary)
  - URL: https://unit42.paloaltonetworks.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 5
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 3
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
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Volexity** (threat_research_primary)
  - URL: https://www.volexity.com/feed/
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
  - In window count: 6
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
- **F5 Labs Threats** (threat_research_primary)
  - URL: https://www.f5.com/labs/rss-feeds/threats.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 14
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Epic Turla - The Lost Reports** (threat_research_primary)
  - URL: https://feeds.feedburner.com/EpicTurla-TheLostReports?format=xml
  - Status: ok
  - Item count: 4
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
- **G Data SecurityBlog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/GDataSecurityblogEnglish?format=xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - URL: https://sed-cms.broadcom.com/rss/v1/blogs/rss.xml/221
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Akamai Security Intelligence and Threat Research** (threat_research_primary)
  - URL: https://feeds.feedburner.com/akamai/sitr
  - Status: ok
  - Item count: 21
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
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 3
- **Silent Push** (threat_research_primary)
  - URL: https://www.silentpush.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 31
- **FBI IC3 Industry Alerts** (government_authoritative)
  - URL: https://www.ic3.gov/rssIndustry.xml
  - Status: ok
  - Item count: 5
  - In window count: 1
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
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
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 2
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
- **Group-IB Blog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/group-ib/gZDC?format=xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **CERT Poland** (government_authoritative)
  - URL: https://www.cert.pl/en/feed/
  - Status: ok
  - Item count: 100
  - In window count: 4
- **Dr.Web** (threat_research_primary)
  - URL: https://news.drweb.com/rss/get/?c=23
  - Status: ok
  - Item count: 20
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
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 16
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 28
  - In window count: 4
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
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
  - In window count: 0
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
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 13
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
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 3
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 4
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 2
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 6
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
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 11
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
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
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 6
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 7
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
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
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 8
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 23
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **BankInfoSecurity** (ransomware_ecrime_financial_crime)
  - URL: https://www.bankinfosecurity.com/rss-feeds
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
  - In window count: 0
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
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 20
- **AI Snake Oil** (ai_security_agentic_risk)
  - URL: https://www.aisnakeoil.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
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
  - In window count: 4
- **Team Cymru** (ransomware_ecrime_financial_crime)
  - URL: https://www.team-cymru.com/post/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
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
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 25
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 6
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
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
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
  - Item count: 0
  - In window count: 0
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Al Jazeera English** (policy_strategy_geopolitics)
  - URL: https://www.aljazeera.com/xml/rss/all.xml
  - Status: ok
  - Item count: 1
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
  - In window count: 50
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 26
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Russia Decoded - Podcast** (policy_strategy_geopolitics)
  - URL: https://media.rss.com/russian-news-decoded/feed.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 2
  - In window count: 2
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 2
  - In window count: 0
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
- **Reddit r/cybersecurity** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/cybersecurity/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Reddit r/blueteamsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/blueteamsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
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
- **SupplyChainAttack** (software_supply_chain)
  - URL: https://supplychainattack.org/feed.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 7
- **Virus Bulletin** (practitioner_analysis)
  - URL: https://www.virusbulletin.com/rss
  - Status: ok
  - Item count: 10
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
- **Aryaka** (vendor_research_secondary)
  - URL: https://www.aryaka.com/blog/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **JFrog** (software_supply_chain)
  - URL: https://research.jfrog.com/rss.xml
  - Status: ok
  - Item count: 9
  - In window count: 0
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
- **Mimecast** (vendor_research_secondary)
  - URL: https://www.mimecast.com/blog/rss/
  - Status: parse_error
  - Item count: 0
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
- **BushidoToken** (practitioner_analysis)
  - URL: https://blog.bushidotoken.net/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 25
  - In window count: 1
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 3
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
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
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 4
- **IRONSCALES** (vendor_research_secondary)
  - URL: https://ironscales.com/threat-intelligence/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 13
- **WatchGuard - Secplicity** (vendor_research_secondary)
  - URL: https://www.watchguard.com/wgrd-security-hub/secplicity-blog/feed
  - Status: ok
  - Item count: 100
  - In window count: 0
- **API Security News** (software_supply_chain)
  - URL: https://apisecurity.io/feed/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0

## Affinity groups (themes)

### vulnerability disclosure targeting Palo Alto Networks
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 9
- Article count: 34
- Cohesion: 0.294
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: vulnerability_disclosure
  - affected_products: Palo Alto Networks
- Cluster IDs: c454eb676d, 2f127518b9, 1872886e9a, 7aec457313, 9871f8bf33, df08653316, 370cb37e4c, e69003c12a, c71aa79247
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://gbhackers.com/critical-microsoft-iis-nemesiis-vulnerability/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://www.aikido.dev/blog/nemesiis
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/
  - https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/
  - https://security.paloaltonetworks.com/CVE-2026-0340
  - https://security.paloaltonetworks.com/CVE-2026-0343
  - https://security.paloaltonetworks.com/CVE-2026-0336
  - https://security.paloaltonetworks.com/CVE-2026-0335
  - https://security.paloaltonetworks.com/CVE-2026-0333
  - https://security.paloaltonetworks.com/CVE-2026-0341
  - https://security.paloaltonetworks.com/CVE-2026-0332
  - https://security.paloaltonetworks.com/PAN-SA-2026-0016

### CVE-2026-139934 exploitation activity
- Anchor signal: CVE-2026-139934
- Theme key: cve-2026-139934
- Cluster count: 5
- Article count: 14
- Cohesion: 0.345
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
  - https://securityaffairs.com/204892/hacking/u-s-cisa-adds-microsoft-exchange-server-flaw-to-its-known-exploited-vulnerabilities-catalog.html
  - https://orca.security/resources/blog/critical-pingidm-vulnerabilities-actively-exploited-in-the-wild/
  - https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136558
  - https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/

### CVE-2026-145693 exploitation activity
- Anchor signal: CVE-2026-145693
- Theme key: cve-2026-145693
- Cluster count: 5
- Article count: 12
- Cohesion: 0.357
- Shared strong signals: CVE-2026-145693
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation, zero_day
  - affected_products: Azure
  - cve_ids: CVE-2026-145693, CVE-2026-139934, CVE-2026-42897
  - urgency_signals: actively_exploited, zero_day, no_patch_yet
- Cluster IDs: a2d274da21, 57a7d08831, ae8b5d2517, b92177540d, c00d32730e
- Links:
  - https://socradar.io/blog/exchange-owa-cve-2026-145693/#new_tab
  - https://orca.security/resources/blog/microsoft-exchange-server-zero-day-actively-exploited-in-the-wild/
  - https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html
  - https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://securityaffairs.com/204892/hacking/u-s-cisa-adds-microsoft-exchange-server-flaw-to-its-known-exploited-vulnerabilities-catalog.html
  - https://www.rapid7.com/blog/post/em-patch-tuesday-december-2026
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136558
  - https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/

### Cisco active exploitation
- Anchor signal: Cisco
- Theme key: cisco
- Cluster count: 4
- Article count: 27
- Cohesion: 0.278
- Shared strong signals: Cisco
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Cisco
  - cve_ids: CVE-2026-131530
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: c454eb676d, ae8b5d2517, 22c511c036, d56fb99af1
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://gbhackers.com/critical-microsoft-iis-nemesiis-vulnerability/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://www.aikido.dev/blog/nemesiis
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/
  - https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/
  - https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Email%20Gateway%20Code%20Injection%20Vulnerability%26vs_k=1
  - https://blogs.jpcert.or.jp/en/2026/12/cjdoor.html
  - https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1250

### CVE-2026-145705 exploitation (Microsoft Windows)
- Anchor signal: CVE-2026-145705
- Theme key: cve-2026-145705
- Cluster count: 3
- Article count: 30
- Cohesion: 0.211
- Shared strong signals: CVE-2026-145705
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Microsoft Windows
  - cve_ids: CVE-2026-145705
  - urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- Cluster IDs: c454eb676d, 480a419669, c00d32730e
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://gbhackers.com/critical-microsoft-iis-nemesiis-vulnerability/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://www.aikido.dev/blog/nemesiis
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/
  - https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/
  - https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139923
  - https://thehackernews.com/2026/12/iis2bleed-researchers-turn-75-rated.html
  - https://www.bleepingcomputer.com/news/security/windows-iis2bleed-flaw-lets-hackers-steal-aspnet-keys-gain-rce/
  - https://securityaffairs.com/205069/hacking/iis2bleed-how-an-http-2-crash-in-windows-became-remote-code-execution-on-iis.html
  - https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/

### Linux kernel vulnerability activity
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 3
- Article count: 26
- Cohesion: 0.2
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Linux kernel
  - urgency_signals: preauth_unauth
- Cluster IDs: c454eb676d, e6d3825450, 25779ecf76
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://gbhackers.com/critical-microsoft-iis-nemesiis-vulnerability/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://www.aikido.dev/blog/nemesiis
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/
  - https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/
  - https://asec.ahnlab.com/en/96989/
  - https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
  - https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html
  - https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html

### Microsoft SharePoint active exploitation
- Anchor signal: Microsoft SharePoint
- Theme key: microsoft-sharepoint
- Cluster count: 3
- Article count: 25
- Cohesion: 0.2
- Shared strong signals: Microsoft SharePoint
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Microsoft SharePoint
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: c454eb676d, b92177540d, 73aaefb3ea
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://gbhackers.com/critical-microsoft-iis-nemesiis-vulnerability/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://www.aikido.dev/blog/nemesiis
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/
  - https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/
  - https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136558
  - https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333

### CVE-2026-142748 exploitation activity
- Anchor signal: CVE-2026-142748
- Theme key: cve-2026-142748
- Cluster count: 2
- Article count: 24
- Cohesion: 0.2
- Shared strong signals: CVE-2026-142748
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-142748
- Cluster IDs: c454eb676d, 8ba25d556e
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://gbhackers.com/critical-microsoft-iis-nemesiis-vulnerability/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://www.aikido.dev/blog/nemesiis
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/
  - https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/
  - https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-december-2026-monthly-rollup-av26-1243

### CVE-2026-144435 exploitation activity
- Anchor signal: CVE-2026-144435
- Theme key: cve-2026-144435
- Cluster count: 2
- Article count: 22
- Cohesion: 0.2
- Shared strong signals: CVE-2026-144435
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-144435
- Cluster IDs: c454eb676d, 786d60183d
- Links:
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://gbhackers.com/critical-microsoft-iis-nemesiis-vulnerability/
  - https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://www.aikido.dev/blog/nemesiis
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/
  - https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/
  - https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/
  - https://cyber.gc.ca/en/alerts-advisories/f5-security-advisory-av26-1249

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

### CVE-2026-123634 exploitation activity
- Anchor signal: CVE-2026-123634
- Theme key: cve-2026-123634
- Cluster count: 2
- Article count: 6
- Cohesion: 0.325
- Shared strong signals: CVE-2026-123634
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634
- Cluster IDs: e6d3825450, ec2d838b3e
- Links:
  - https://asec.ahnlab.com/en/96989/
  - https://orca.security/resources/blog/21-year-old-linux-kernel-flaw-enables-firewall-bypass-via-crafted-ipv6-packets/
  - https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-06
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20nginx%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1

## Forward signals

### Novelty
- Novel cves: 20
  - CVE-2026-52910 (first seen via Unit 42 at 2026-12-09T22:30:29+00:00, cluster c454eb676d)
  - CVE-2026-136558 (first seen via Security Affairs at 2026-12-09T08:09:28+00:00, cluster b92177540d)
  - CVE-2026-0340 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 2f127518b9)
  - CVE-2026-0342 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 1872886e9a)
  - CVE-2026-0343 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 1872886e9a)
  - CVE-2026-147577 (first seen via Fortinet PSIRT at 2026-12-09T07:00:00+00:00, cluster e310cb2c65)
  - CVE-2026-122215 (first seen via Microsoft Security Update Guide at 2026-12-09T16:00:00+00:00, cluster fdda14ed48)
  - CVE-2026-0336 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 7aec457313)
  - CVE-2026-0337 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 7aec457313)
  - CVE-2026-0338 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 7aec457313)
  - CVE-2026-0334 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 9871f8bf33)
  - CVE-2026-0335 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 9871f8bf33)
  - CVE-2026-0339 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 9871f8bf33)
  - CVE-2026-0333 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster df08653316)
  - CVE-2026-0341 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster 370cb37e4c)
  - CVE-2026-0332 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster e69003c12a)
  - CVE-2026-125342 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster c71aa79247)
  - CVE-2026-125343 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster c71aa79247)
  - CVE-2026-125344 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster c71aa79247)
  - CVE-2026-125345 (first seen via Palo Alto Networks Security Advisories at 2026-12-09T22:20:00+00:00, cluster c71aa79247)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (3)
- **NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited**
  - Cluster: c454eb676d
  - Sources in window: 3
  - Window hours: 2.1
  - Cohort count: 9
- **Hackers stockpiled hundreds of GitHub accounts for months before flooding the site with malware**
  - Cluster: 6bcba7c697
  - Sources in window: 3
  - Window hours: 4.3
  - Cohort count: 5
- **IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers**
  - Cluster: 480a419669
  - Sources in window: 3
  - Window hours: 5.2
  - Cohort count: 3

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-131530 + Cisco (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + F5 BIG-IP (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + Linux kernel (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + Microsoft SharePoint (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + Microsoft Windows (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-131530 + Palo Alto Networks (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Cisco (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + F5 BIG-IP (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Linux kernel (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Microsoft SharePoint (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Windows (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-142748 + Palo Alto Networks (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-144435 + Cisco (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-144435 + F5 BIG-IP (cluster c454eb676d, first observation: True)
- Pair: CVE-2026-144435 + Linux kernel (cluster c454eb676d, first observation: True)

### Drift (1)
- **ShinyHunters** (cluster 52a6e5549f)
  - New industries: manufacturing_industrial
  - New products: GitHub, Salesforce, Snowflake
  - Prior top industries: financial_services, government, healthcare
  - Prior top products: Android, Anthropic/Claude, OpenAI/ChatGPT

### Persistence (15)
- actor_attribution: ShinyHunters (weeks observed: 14, cluster 52a6e5549f)
- cve_ids: CVE-2026-111497 (weeks observed: 5, cluster bcd24745d5)
- cve_ids: CVE-2026-123007 (weeks observed: 4, cluster e6d3825450)
- cve_ids: CVE-2026-123633 (weeks observed: 4, cluster e6d3825450)
- cve_ids: CVE-2026-123634 (weeks observed: 4, cluster e6d3825450)
- cve_ids: CVE-2026-114938 (weeks observed: 4, cluster f141144f63)
- cve_ids: CVE-2026-119618 (weeks observed: 4, cluster 25779ecf76)
- cve_ids: CVE-2026-20362 (weeks observed: 4, cluster efaeb0549c)
- cve_ids: CVE-2026-113425 (weeks observed: 3, cluster e6d3825450)
- cve_ids: CVE-2026-121810 (weeks observed: 3, cluster e6d3825450)
- cve_ids: CVE-2026-120705 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-129243 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-132165 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-136716 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-129448 (weeks observed: 3, cluster 25779ecf76)

### Tier inversion (10)
- **IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers**
  - Cluster: 480a419669
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-134149, CVE-2026-135308, CVE-2026-139923, CVE-2026-145705
- **Microsoft December Patch Tuesday fixes 1,329 vulnerabilities, including two zero-days**
  - Cluster: b92177540d
  - Primary source: Security Affairs
  - Strong signals: CVE-2026-130196, CVE-2026-135353, CVE-2026-136558, CVE-2026-136562, CVE-2026-139934, CVE-2026-145693
- **Weekly Vulnerability Prioritization Report**
  - Cluster: 3edf338593
  - Primary source: Flashpoint
  - Strong signals: CVE-2026-120705, CVE-2026-129243, CVE-2026-132165, CVE-2026-136716, CVE-2026-87887
- **Hackers stockpiled hundreds of GitHub accounts for months before flooding the site with malware**
  - Cluster: 6bcba7c697
  - Primary source: Help Net Security
  - Strong signals: CVE-2026-85259
- **CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)**
  - Cluster: 2f127518b9
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0340
- **CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)**
  - Cluster: 1872886e9a
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0342, CVE-2026-0343
- **Authentication bypass in administrative interface**
  - Cluster: e310cb2c65
  - Primary source: Fortinet PSIRT
  - Strong signals: CVE-2026-147577
- **CVE-2026-122215 Windows Cryptographic Services Remote Code Execution Vulnerability**
  - Cluster: fdda14ed48
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-122215
- **CVE-2026-146624 - Local Privilege Escalation in RES ssh_keygen PAM Module**
  - Cluster: f6534e0ea6
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-141517, CVE-2026-144226, CVE-2026-146623, CVE-2026-146624
- **CVE-2026-0336 Idira PAM Self-Hosted - Digital Vault: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)**
  - Cluster: 7aec457313
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0336, CVE-2026-0337, CVE-2026-0338

## Clusters

### Cluster c454eb676d — score 73

- Title: NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-09T22:30:29+00:00
- Link: https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
- Fetch status: ok
- Member count: 21
- Corroborating source count: 19
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government
- affected_products: Cisco, F5 BIG-IP, Linux kernel, Microsoft SharePoint, Microsoft Windows, Palo Alto Networks
- cve_ids: CVE-2026-131530, CVE-2026-142748, CVE-2026-144435, CVE-2026-145705, CVE-2026-23871, CVE-2026-52910
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, poc_available, preauth_unauth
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
Threat Research Center High Profile Threats Vulnerabilities Vulnerabilities NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited 8 min read Related Products Advanced DNS Security Advanced IP Defense Advanced Threat Prevention Advanced URL Filtering Cloud-Delivered Security Services Cortex Cortex Agentic Endpoint Security Cortex Cloud Cortex XDR Cortex Xpanse Cortex XSIAM Idira Next-Generation Firewall Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Unit 42 Published: December 9, 2026 Categories: High Profile Threats Vulnerabilities Tags: .NET Framework HTTP Remote Code Execution Web server Windows Share Executive Summary Microsoft disclosed and provided a patch for CVE-2026-142748 on Dec. 8, 2026. This is an unauthenticated remote code execution vulnerability in .NET Framework 3.5, 4.6.2–4.7.2, 4.8, and 4.8.1 across supported Windows 10 (1607, 1809, 21H2, 22H2), Windows 11 (23H2–26H2) and Windows Server 2016–2025 systems. Palo Alto Networks detected exploitation attempts in-the-wild within hours of public disclosure, with exploitation proofs-of-concept (PoCs) now public. These PoCs work through ASP.NET on .NET Framework, typically hosted on Microsoft IIS, which is Microsoft’s Windows web application stack. The vulnerability requires only that a remote attacker send a crafted HTTP GET request to execute arbitrary code on a vulnerable server. .NET Framework on Microsoft IIS has a broad deployment footprint. In the week before Microsoft released the patch on Dec. 8 (Dec. 2–8, 2026), Cortex Xpanse observed more than 1.2 million internet-exposed ASP.NET instances across about 869,000 IP addresses, running a .NET Framework version line affected by CVE-2026-142748. Of these instances, about 1.1 million (more than 90%) were also identified as Microsoft IIS. These instances are potentially vulnerable depending on patch level and application configuration. I n accordance with Microsoft’s recommended remediation actions, we recommend that affected network owners immediately apply the provided patch and continue monitoring Microsoft’s disclosure for the latest information. We will update this threat brief separately from Microsoft’s mitigation recommendations. This threat brief will discuss the vulnerability, provide threat hunting guidance and offer actionable steps defenders can take to monitor for exploitation activity in their environments. Palo Alto Networks customers receive protections from and mitigations for CVE-2026-142748 in the following ways: Next-Generation Firewall with the Advanced Threat Prevention subscription Advanced URL Filtering , Advanced DNS Security and Advanced IP Defense Idira Endpoint Privilege Manager (EPM) ​​Cortex Agentic Endpoint Security Cortex XDR and XSIAM Cortex Xpanse Cortex Cloud Cortex Cloud Agentic AI Customers can enable alerting on this risk by ensuring that the Microsoft IIS Web Server Attack Surface Rule is enabled in Cortex Xpanse. Unit 42 Threat Intel Services are designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. The Unit 42 Incident Response team can also be engaged to help with a compromise or to provide a proactive assessment to lower your risk. Vulnerabilities Discussed CVE-2026-142748 Details of the Vulnerability CVE-2026-142748 (aka NemesIIS) is a critical (CVSS 9.8) pre-authentication code-injection vulnerability. It affects classic ASP.NET on .NET Framework 3.5, 4.6.2–4.7.2, 4.8, and 4.8.1 across supported Windows 10 (1607, 1809, 21H2, 22H2), Windows 11 (23H2–26H2) and Windows Server 2016–2025 systems. As the flaw lives in the built-in IIS and ASP.NET request pipeline rather than a specific application, default Windows servers with IIS and classic ASP.NET (.NET Framework) enabled are vulnerable out of the box. This flaw could potentially expose internet-facing infrastructure such as Exchange, SharePo
```

#### Corroborating sources (19)

- **Unit 42** (threat_research_primary)
  - Title: NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited
  - Published: 2026-12-09T22:30:29+00:00
  - Link: https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - Summary: Analysis of CVE-2026-142748 (NemesIIS), a critical unauthenticated RCE flaw in Microsoft IIS .NET Framework. Read the analysis and patching guidance. The post NemesIIS: Critical Unauthenticated Vulnerability in Microsoft IIS ASP.NET Actively Exploited appeared first on Unit 42 .
- **Expel** (detection_response_operations)
  - Title: NemesIIS (CVE-2026-142748): Pre-auth RCE in IIS and ASP.NET
  - Published: 2026-12-09T19:46:27+00:00
  - Link: https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - Summary: NemesIIS is a critical flaw in classic ASP.NET on IIS that Microsoft patched December 8. A public PoC exists, and Expel is seeing related activity.
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Critical Microsoft IIS NemesIIS Vulnerability Actively Exploited in the Wild
  - Published: 2026-12-09T12:28:49+00:00
  - Link: https://gbhackers.com/critical-microsoft-iis-nemesiis-vulnerability/
  - Summary: Security researchers reported attempts to exploit the NemesIIS vulnerability on December 9, 2026, just one day after Microsoft released a patch for a critical remote code execution flaw affecting Internet Information Services (IIS) servers running classic ASP.NET. This vulnerability, tracked as CVE-2026-142748, has a CVSS base score of 9.8 and allows an attacker to execute […] The post Critical Microsoft IIS NemesIIS Vulnerability Actively Exploited in the Wild appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **Rapid7** (offensive_vulnerability_research)
  - Title: NemesIIS (CVE-2026-142748): Critical Unauthenticated Remote Code Execution In Microsoft .NET Framework
  - Published: 2026-12-09T10:44:57+00:00
  - Link: https://www.rapid7.com/blog/post/etr-nemesiis-cve-2026-142748-critical-unauthenticated-remote-code-execution-in-microsoft-net-framework
  - Summary: Overview On December 8, 2026, Microsoft published a security advisory for CVE-2026-142748 , a critical code injection vulnerability affecting ASP.NET on Microsoft .NET Framework. The vulnerability, dubbed NemesIIS, has a CVSSv3.1 score of 9.8 and is classified as improper control of generation of code ( CWE-94 ). An unauthenticated attacker can send a specially crafted HTTP request to an affected application that uses ASP.NET runtime compilation, and execute code with the permissions of the web application, without user interaction. CVE-2026-142748 was added to CISA KEV on December 9, 2026. The issue is in the ASP.NET runtime compilation pipeline rather than a specific application. Microsoft notes that third-party applications and frameworks that use this pipeline may also be affected. Microsoft's CVE FAQ states that .NET 5+ and .NET Core are not affected. Searchlight Cyber separately identifies ASP.NET Core as outside the vulnerability's scope. Microsoft's December 8 advisory states t
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Microsoft Patches Critical ASP.NET Flaw (9.8) Enabling Unauthenticated RCE via One HTTP Request
  - Published: 2026-12-09T06:42:54+00:00
  - Link: https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - Summary: A critical vulnerability in classic ASP.NET, the web framework that runs on the .NET Framework, allows attackers to run code without logging in on unpatched Internet Information Services (IIS) servers that have ASP.NET enabled. Microsoft fixed the flaw, tracked as CVE-2026-142748 and called NemesIIS, in yesterday's monthly security updates. The researchers have since published full technical
- **Wiz Research** (cloud_identity_infrastructure)
  - Title: NemesIIS - Critical ASP.NET Remote Code Execution Vulnerability (CVE-2026-142748): Everything you need to know
  - Published: 2026-12-09T11:55:05+00:00
  - Link: https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - Summary: Detect and mitigate NemesIIS (CVE-2026-142748): A remote code execution vulnerability in Microsoft .NET Framework runtime compilation.
- **NCSC UK** (government_authoritative)
  - Title: Active exploitation of vulnerability affecting Microsoft .NET Framework ASP.NET
  - Published: 2026-12-09T12:00:00+00:00
  - Link: https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - Summary: The NCSC is urging UK organisations to take immediate action to mitigate CVE-2026-142748, a critical vulnerability affecting Microsoft .NET Framework ASP.NET.
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: AL26-030 - Critical vulnerability impacting Microsoft .NET Framework and ASP.NET - CVE-2026-142748
  - Published: 2026-12-09T16:00:36+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
- **Security Risk Advisors** (detection_response_operations)
  - Title: Attackers Exploit Critical ASP.NET Flaw on Internet-Facing IIS Servers (CVE-2026-142748)
  - Published: 2026-12-09T21:07:09+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - Summary: CVE-2026-142748 (NemesIIS) is under active exploitation. A web request can run code on vulnerable classic http://ASP.NET servers without a login. Patch .NET Framework, restart IIS hosts, and check for web shells or credential access. ASP.NET Core is unaffected. The post Attackers Exploit Critical ASP.NET Flaw on Internet-Facing IIS Servers (CVE-2026-142748) appeared first on Security Risk Advisors .
- **Huntress** (detection_response_operations)
  - Title: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET
  - Published: 2026-12-09T21:00:00+00:00
  - Link: https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-142748 .NET Framework Remote Code Execution Vulnerability
  - Published: 2026-12-09T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - Summary: Removed incorrectly added rows from the Security Updates table. This is an informational change only.
- **Sophos X-Ops** (detection_response_operations)
  - Title: NemesIIS (CVE-2026-142748) exploitation targets ASP.NET machine keys
  - Published: 2026-12-09T00:00:00+00:00
  - Link: https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - Summary: The keys could allow attackers to execute code even on patched systems Categories: Threat Research Tags: IIS, ASP.NET, NemesIIS
- **Aikido Security** (software_supply_chain)
  - Title: NemesIIS: Critical IIS and ASP.NET RCE, affected versions and how to fix it (CVE-2026-142748)
  - Published: 2026-12-09T02:09:00+00:00
  - Link: https://www.aikido.dev/blog/nemesiis
  - Summary: NemesIIS (CVE-2026-142748) lets one unauthenticated request run code on IIS with ASP.NET. See affected Windows and .NET Framework versions and how to fix it. Category: Vulnerabilities & Threats
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Six Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-09T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added six new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-23871 Meta Platforms WhatsApp Improper Input Validation Vulnerability CVE-2026-52910 Linux Kernel BPF Reuseport Race Condition Vulnerability CVE-2026-131530 Cisco Secure Email Gateway Improper Neutralization of Directives in Dynamically Evaluated Code Vulnerability CVE-2026-142748 Microsoft .NET Framework Code Injection Vulnerability CVE-2026-144435 F5 AI Guardrails and Red Team Server-Side Request Forgery Vulnerability CVE-2026-145717 F5 BIG-IP APM Improper Neutralization of Directives in Dynamically Evaluated Code ('Eval Injection') Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian E
- **GreyNoise** (cloud_identity_infrastructure)
  - Title: ThreatWatch: NemesIIS (CVE-2026-142748) Tracker
  - Published: 2026-12-09T00:00:00+00:00
  - Link: https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - Summary: GreyNoise is tracking threat activity assessed to be related to CVE-2026-142748, also known as NemesIIS: IPs targeting the vulnerability, IPs focused on Microsoft IIS and Exchange, and the disclosure timeline.
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Microsoft fixes NemesIIS, a one-request RCE hitting IIS, SharePoint and Exchange (CVE-2026-142748)
  - Published: 2026-12-09T11:55:49+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/
  - Summary: Marking the last Patch Tuesday of 2026, Microsoft released fixes and/or mitigations for over 1,300 vulnerabilities, including “NemesIIS” (CVE-2026-142748) – a critical bug that, according to VulnCheck, affects millions of internet-facing hosts and “provides a refreshingly straightforward path to exploitation”. About NemesIIS CVE-2026-142748 is a pre-authentication remote code execution vulnerability affecting Microsoft’s IIS web server and “classic” ASP.NET, a server-side framework for building websites, web apps and web services, which is part of the Microsoft … More → The post Microsoft fixes NemesIIS, a one-request RCE hitting IIS, SharePoint and Exchange (CVE-2026-142748) appeared first on Help Net Security .
- **ThreatMon** (vendor_research_secondary)
  - Title: NemesIIS (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705): IIS RCE Flaws Explained
  - Published: 2026-12-09T21:36:21+00:00
  - Link: https://threatmon.io/nemesiis-cve-2026-142748-iis2bleed-cve-2026-145705/
  - Summary: Blog NemesIIS (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705): IIS RCE Flaws Explained Microsoft has fixed two new vulnerabilities that affect Windows web servers running IIS: NemesIIS (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705). Both fixes were released on December 8, 2026, but they ship in separate updates, so installing only one of them leaves the server exposed to the other. […] The post NemesIIS (CVE-2026-142748) and IIS2Bleed (CVE-2026-145705): IIS RCE Flaws Explained appeared first on ThreatMon .
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Microsoft ‘NemesIIS’ Vulnerability Exploited Within Hours of Disclosure
  - Published: 2026-12-09T11:41:47+00:00
  - Link: https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/
  - Summary: Tracked as CVE-2026-142748, the security defect could allow unauthenticated attackers to execute code remotely. The post Microsoft ‘NemesIIS’ Vulnerability Exploited Within Hours of Disclosure appeared first on SecurityWeek .
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: NemesIIS flaw exposes Microsoft IIS servers to zero-click attacks
  - Published: 2026-12-09T09:00:37+00:00
  - Link: https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/
  - Summary: A critical vulnerability dubbed NemesIIS (CVE-2026-142748) in Microsoft's Internet Information Services (IIS) web server and ASP.NET can be exploited with a single unauthenticated HTTP request to breach corporate applications built on them, from Exchange email to RD Web Access and Citrix remote access portals. [...]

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
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news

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
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds Microsoft Exchange Server flaw to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-07T19:07:14+00:00
  - Link: https://securityaffairs.com/204892/hacking/u-s-cisa-adds-microsoft-exchange-server-flaw-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. CISA adds Microsoft Exchange Server vulnerability CVE-2026-145693 to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added a Microsoft Exchange Server flaw, tracked as CVE-2026-145693 (CVSS score of 9.3), to its Known Exploited Vulnerabilities (KEV) catalog. Microsoft confirmed on Sunday that threat actors are exploiting a new zero-day in Outlook […]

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

### Cluster 480a419669 — score 39

- Title: IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-09T12:17:48+00:00
- Link: https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
- Fetch status: ok
- Member count: 8
- Corroborating source count: 5
- Strong signals: CVE-2026-145705, Microsoft Windows

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-134149, CVE-2026-135308, CVE-2026-139923, CVE-2026-145705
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

#### Corroborating sources (5)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers
  - Published: 2026-12-09T12:17:48+00:00
  - Link: https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
  - Summary: A high-severity vulnerability (CVE-2026-145705, CVSS 7.5 information disclosure / 9.8 full chain) was disclosed affecting Windows HTTP.sys and IIS servers across all supported Windows Server and desktop versions, allowing attackers to leak server memory and chain the exposed secrets into unauthenticated remote code execution. Due to the potential for full infrastructure compromise on internet-facing IIS […]
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-139923 Windows Kernel Remote Code Execution Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139923
  - Summary: Heap-based buffer overflow in Windows Kernel allows an unauthorized attacker to execute code with a physical attack.
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: IIS2Bleed: Researchers Turn 7.5-Rated Windows Flaw Into Unauthenticated RCE on IIS Servers
  - Published: 2026-12-09T07:04:21+00:00
  - Link: https://thehackernews.com/2026/12/iis2bleed-researchers-turn-75-rated.html
  - Summary: A flaw in HTTP.sys, the Windows driver that answers web requests for IIS, can leak a server's memory to anyone who can reach it over the network. Researchers at the security companies HWG Sababa and Equixly demonstrated in a lab that the leak can expose an ASP.NET application's cryptographic keys, allowing an attacker to run commands without logging in. Microsoft fixed the flaw, tracked as
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Windows IIS2Bleed flaw lets hackers steal ASP.NET keys, gain RCE
  - Published: 2026-12-09T15:52:58+00:00
  - Link: https://www.bleepingcomputer.com/news/security/windows-iis2bleed-flaw-lets-hackers-steal-aspnet-keys-gain-rce/
  - Summary: A new vulnerability dubbed IIS2Bleed (CVE-2026-145705) in Microsoft Windows allows unauthenticated remote attackers to read server memory and steal sensitive data, potentially leading to remote code execution (RCE) under certain IIS/ASP.NET configurations. [...]
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: iis2bleed: how an HTTP/2 crash in Windows became remote code execution on IIS
  - Published: 2026-12-09T09:46:02+00:00
  - Link: https://securityaffairs.com/205069/hacking/iis2bleed-how-an-http-2-crash-in-windows-became-remote-code-execution-on-iis.html
  - Summary: Researchers turned a Windows http.sys crash, tracked as CVE-2026-145705 (iis2bleed), into remote code execution on IIS by leaking a machineKey. The iis2bleed vulnerability (CVE-2026-145705) turns a Windows Server crash flaw into a potential way to expose sensitive data from IIS websites. Researchers at HWG Sababa discovered in November that a single HTTP/2 request could crash […]

### Cluster 023e568f97 — score 36

- Title: TeamViewer has patched a critical CVSS 10.0 vulnerability chain that could allow remote code execution over a network on affected TeamViewer deployments.
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-08T19:42:23+00:00
- Link: https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/#new_tab
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-125690
- urgency_signals: actively_exploited, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-125690
- urgency_signals: actively_exploited, critical_cvss
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
Twitter Blurb: TeamViewer has patched a critical CVSS 10.0 vulnerability chain affecting TeamViewer Remote, Tensor, and ONE that could enable remote code execution over a network, with no evidence of exploitation in the wild reported at this time. The post TeamViewer has patched a critical CVSS 10.0 vulnerability chain that could allow remote code execution over a network on affected TeamViewer deployments. appeared first on Security Risk Advisors .
```

#### Full body

```
Security Bulletins TV-2026-1017 Critical Vulnerability Chain in TeamViewer Clients 1. Summary A vulnerability chain in TeamViewer clients could allow an attacker to execute code over a network. There is no indication that it has been exploited. Fixed versions are available for all supported platforms. We strongly urge all users to update immediately. 2. Vulnerability details CVE-ID CVE-2026-125690 Description A critical vulnerability chain in TeamViewer clients, reported through our bug bounty program, has been fixed. Successful exploitation could allow an attacker to execute code on affected devices over a network. We strongly urge all users to update to the latest version immediately. To reduce the risk of exploitation, we are withholding technical details for now. We will publish them in an update to this bulletin once our users have had the opportunity to update. At the time of publication, there is no indication that the vulnerability chain has been exploited. To the best of our knowledge, it was not publicly known or disclosed before this bulletin. As an additional precaution, TeamViewer has implemented a server-side protection measure. Devices running an affected version will only accept connections from partners that have successfully connected to them before. New connections to these devices will only be possible once they have been updated. This measure does not replace the security update. CVSS3.1 Score Base Score 10.0 (Critical) CVSS3.1 Vector String CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H 3. Fixed versions Desktop Clients Platforms Fixed version Info TeamViewer Full Client Windows, Linux, macOS 15.84.7 Download available TeamViewer Host Windows, Linux, macOS 15.84.7 Download available TeamViewer Quick Support Windows, Linux, macOS 15.84.7 Download available TeamViewer Portable Windows 15.84.7 Download available TeamViewer Windows ARM Client Windows ARM 15.84.7 Download available Mobile Clients Platforms Fixed version Info TeamViewer Quick Support Android 15.84.325 Update available in Google Play Store TeamViewer Quick Support iOS 15.84.419 Update available in Apple App Store TeamViewer Host Android 15.84.326 Update available in Google Play Store TeamViewer Assist AR (Pilot) Android 15.84.322 Update available in Google Play Store TeamViewer Assist AR (Pilot) iOS 15.84.425 Update available in Apple App Store TeamViewer Assist AR Smartglasses Android 15.84.317 Download available Android TeamViewerSDK Android 15.84.316 Update via Maven-Feed Legacy Clients Platforms Fixed version Info TeamViewer Full Client v15.64 (Windows 7 & 8) Windows 15.64.12 Download available TeamViewer Host v15.64 (Windows 7 & 8) Windows 15.64.12 Download available TeamViewer Quick Support v15.64 (Windows 7 & 8) Windows 15.64.12 Download available TeamViewer Portable v15.64 (Windows 7 & 8) Windows 15.64.12 Download available TeamViewer Full Client v14.7 Windows 14.7.48883 In-product update only TeamViewer Full Client v14.7 Linux 14.7.48883 In-product update only TeamViewer Full Client v14.7 macOS 14.7.48883 In-product update only TeamViewer Quick Support v14.7 Windows 14.7.48883 Download available TeamViewer Quick Support v14.7 Linux 14.7.48883 Download available TeamViewer Quick Support v14.7 macOS 14.7.48883 Download available TeamViewer Host v14.7 Windows 14.7.48883 Download available TeamViewer Host v14.7 Linux 14.7.48883 Download available TeamViewer Host v14.7 macOS 14.7.48883 Download available TeamViewer Full Client v13.2 Windows 13.2.36233 In-product update only TeamViewer Full Client v13.2 Linux 13.2.154025 In-product update only TeamViewer Full Client v13.2 macOS 13.2.154024 In-product update only TeamViewer Quick Support v13.2 Windows 13.2.36233 Download available TeamViewer Quick Support v13.2 Linux 13.2.154025 Download available TeamViewer Quick Support v13.2 macOS 13.2.154024 Download available TeamViewer Host v13.2 Windows 13.2.36233 Download available TeamViewer Host v13.2 Linux 13.2.154025 Download available TeamViewer Hos
```

#### Corroborating sources (1)

- **Security Risk Advisors** (detection_response_operations)
  - Title: TeamViewer has patched a critical CVSS 10.0 vulnerability chain that could allow remote code execution over a network on affected TeamViewer deployments.
  - Published: 2026-12-08T19:42:23+00:00
  - Link: https://www.teamviewer.com/en/resources/trust-center/security-bulletins/tv-2026-1017/#new_tab
  - Summary: Twitter Blurb: TeamViewer has patched a critical CVSS 10.0 vulnerability chain affecting TeamViewer Remote, Tensor, and ONE that could enable remote code execution over a network, with no evidence of exploitation in the wild reported at this time. The post TeamViewer has patched a critical CVSS 10.0 vulnerability chain that could allow remote code execution over a network on affected TeamViewer deployments. appeared first on Security Risk Advisors .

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
- Member count: 4
- Corroborating source count: 3
- Strong signals: Linux kernel

#### Cluster taxonomy (union across members)
- affected_products: Linux kernel
- cve_ids: CVE-2026-113425, CVE-2026-121810, CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-139281, CVE-2026-143532
- urgency_signals: critical_cvss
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

#### Corroborating sources (3)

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
  - Title: Linux Issues 2,300+ CVE Notices in 2 Weeks, Including 9-Year-Old TCP Port Hijacking Flaw
  - Published: 2026-12-08T11:20:18+00:00
  - Link: https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html
  - Summary: A nine-year-old flaw in the Linux kernel allows an unprivileged local user to take over a TCP port that another user's service is listening on, so new connections intended for that service reach the attacker instead. The bug, tracked as CVE-2026-143532, was announced on the kernel's CVE list at the close of a two-week stretch, November 24 to December 7, in which the project issued more than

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

### Cluster b92177540d — score 22

- Title: Microsoft December Patch Tuesday fixes 1,329 vulnerabilities, including two zero-days
- Source: Security Affairs (cyber_news_breach_reporting)
- Published: 2026-12-09T08:09:28+00:00
- Link: https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: Azure

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, zero_day
- affected_products: Azure, Kubernetes, Microsoft SharePoint
- cve_ids: CVE-2026-130196, CVE-2026-135353, CVE-2026-136558, CVE-2026-136562, CVE-2026-139934, CVE-2026-145693
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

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

#### Corroborating sources (3)

- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Microsoft December Patch Tuesday fixes 1,329 vulnerabilities, including two zero-days
  - Published: 2026-12-09T08:09:28+00:00
  - Link: https://securityaffairs.com/205030/security/microsoft-december-patch-tuesday-fixes-1329-vulnerabilities-including-two-zero-days.html
  - Summary: Microsoft December Patch Tuesday fixes 1,329 flaws, including two actively exploited vulnerabilities. Microsoft closes out 2026 with a massive Patch Tuesday, addressing 1,329 vulnerabilities across Windows, Office, Exchange Server, Azure, SQL Server and other products. According to the Zero Day Initiative (ZDI), this brings the number of vulnerabilities fixed by Microsoft this year to more […]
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

### Cluster 3edf338593 — score 21

- Title: Weekly Vulnerability Prioritization Report
- Source: Flashpoint (ransomware_ecrime_financial_crime)
- Published: 2026-12-08T19:26:40+00:00
- Link: https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 5
- Strong signals: Drupal

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, mfa_bypass, phishing_social_eng, ransomware_extortion, web_shell_backdoor, zero_day
- affected_industries: critical_infrastructure
- affected_products: Drupal, Google Cloud, Google/Gemini, Microsoft 365, cPanel
- cve_ids: CVE-2026-120705, CVE-2026-129243, CVE-2026-132165, CVE-2026-136716, CVE-2026-87887
- urgency_signals: zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_3_analysis, tier_5_chatter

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

#### Corroborating sources (5)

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
- **Brandefense** (vendor_research_secondary)
  - Title: How a Drupal Webshell Turned a Site Into a Microsoft 365 Phishing Page
  - Published: 2026-12-09T21:59:51+00:00
  - Link: https://brandefense.io/security-news/drupal-webshell-phishing-response/
  - Summary: Huntress observed a valid Drupal administrator login, a malicious module, and a Microsoft 365 sign-in relay on one site. Here is the response sequence and its limits.
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: What’s new with Google Cloud
  - Published: 2026-12-04T17:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/inside-google-cloud/whats-new-google-cloud/
  - Summary: Want to know the latest from Google Cloud? Find it here in one handy location. Check back regularly for our newest updates, announcements, resources, events, learning opportunities, and more. Tip : Not sure where to find what you’re looking for on the Google Cloud blog? Start here: Google Cloud blog 101: Full list of topics, links, and resources . aside_block <ListValue: []> Nov 30 - Dec 4 Dynamic LLM Routing on Gemini platform: Cut Inference Costs Without Retraining Route prompts dynamically across models on Gemini platform to lower inference costs—without training a classifier or redeploying containers. Sending simpler requests to lighter models and harder tasks to larger models helps reduce spend while preserving output quality. Read the blog post on Google Cloud Community Hardening your external developer portal: Best practices and a deep dive on Drupal security As AI accelerates vulnerability discovery and remediation, external Drupal developer portals face heightened security dem
- **Risky Business News** (practitioner_analysis)
  - Title: Risky Bulletin: NSA urges immediate PQC transition
  - Published: 2026-12-04T01:14:49+00:00
  - Link: https://risky.biz/RBNEWS642/
  - Summary: The NSA urges an immediate transition to post quantum algorithms, hackers breach a New Zealand Ministry of Foreign Affairs system, the UK will ban critical infrastructure ransomware payments, and Drupal’s parent company gets hacked.

### Cluster 52a6e5549f — score 21

- Title: Decoding ShinyHunters: Separating the Real Operators from the Imposters
- Source: Cyble (ransomware_ecrime_financial_crime)
- Published: 2026-12-03T06:06:42+00:00
- Link: https://cyble.com/blog/shinyhunters-mposters-vs-returning-operators/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: ShinyHunters

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, data_breach, phishing_social_eng, ransomware_extortion, supply_chain
- actor_attribution: ShinyHunters
- affected_industries: healthcare, manufacturing_industrial
- affected_products: GitHub, Salesforce, Snowflake
- content_type: news_report
- confidence_tier: tier_1_primary_research, tier_2_operator

#### Primary article taxonomy
- threat_categories: ransomware_extortion, supply_chain, phishing_social_eng, credential_theft, data_breach
- actor_attribution: ShinyHunters
- affected_products: Salesforce, GitHub, Snowflake
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Executive Summary ShinyHunters is a financially motivated data-theft and extortion group active since 2020, specializing in large-scale data breaches and supply chain attacks. It is one of the most famous groups in 2026. In the past couple of months, several online personas have claimed to be the group, often accusing one another of being imposters. The confusion grew after the arrest of a member known as Rey and the shutdown of the group's Data Leak Site (DLS), a website used to pressure victims by naming them and publishing data after failed extortion attempts. New channels and forum accounts soon appeared under the pretence of ShinyHunters’. On November 23, 2026, a new DLS announced the group's return and rejected several imposters. Cyble Research and Intelligence Labs (CRIL) traced the accounts, digital keys, and infrastructure behind these claims. We assess the returning operation as the real ShinyHunters, and the SHINYCORP 2 and Espeon clusters as imposters. Background Since 2020
```

#### Full body

```
Executive Summary ShinyHunters is a financially motivated data-theft and extortion group active since 2020, specializing in large-scale data breaches and supply chain attacks. It is one of the most famous groups in 2026. In the past couple of months, several online personas have claimed to be the group, often accusing one another of being imposters. The confusion grew after the arrest of a member known as Rey and the shutdown of the group’s Data Leak Site (DLS), a website used to pressure victims by naming them and publishing data after failed extortion attempts. New channels and forum accounts soon appeared under the pretence of ShinyHunters’. On November 23, 2026, a new DLS announced the group’s return and rejected several imposters. Cyble Research and Intelligence Labs (CRIL) traced the accounts, digital keys, and infrastructure behind these claims. We assess the returning operation as the real ShinyHunters, and the SHINYCORP 2 and Espeon clusters as imposters. Background Since 2020, ShinyHunters has claimed responsibility and has been linked to several high-profile cyberattacks, including data breaches targeting Tokopedia, AT&T, and Ticketmaster; the 2024 theft of Snowflake customer data; and a 2025 voice-phishing campaign targeting Salesforce customers. In 2026, the group was also linked to attacks targeting Oracle PeopleSoft systems and the FBI. Sébastien Raoult (aka Sezyo ), an alleged former ShinyHunters member, was arrested in Morocco in May 2022 and subsequently extradited to the United States. In January 2024, he was sentenced to three years in prison and ordered to pay USD 5 million in restitution. Law enforcement action continued, and in June 2025, French police arrested four suspects linked to BreachForums, reportedly known as ShinyHunters , Hollow , Noct, and Depressed . On September 15, 2026, Dutch police arrested a 24-year-old Amsterdam man in an FBI-supported ShinyHunters investigation. Media reports identified him as Pepijn van der Stap (aka Umbreon ), previously convicted of data theft and extortion, and the FBI described the detainee as one of the group’s alleged leaders. By September 28, 2026, a ShinyHunters member known as Rey was in custody in Jordan, where law enforcement was operating on his access. Jordanian authorities arrested him on October 3, and he was cooperating with the FBI. On October 8, 2026, the FBI arrested Canadian cybersecurity executive Edward Dubrovsky in Pennsylvania on extortion conspiracy charges, in a case media reports have linked to the ShinyHunters investigation. Seyzo’s research outlines the group’s evolution: Period Activity 2019 Formed from a small circle within the French “Com” community 2020-2022 Credential stuffing, theft of exposed secrets, vulnerability exploitation, and phishing, with a shift to “pay or leak” extortion in 2021 2023-2025 BreachForums operations, Snowflake and Salesforce campaigns, voice phishing and abuse of Okta Single Sign-On (SSO) 2025-2026 Exploitation of flaws in SAP NetWeaver, Oracle E-Business Suite, Oracle PeopleSoft and Grav CMS. Sale of the group’s signing key and takeover of the DLS by an outside operator Evolution of the Modus Operandi Phase Initial Access Post-Access 2019-2022 Credential stuffing on GitHub, GitLab and Bitbucket; exposed .git folders, .env files, cloud storage and databases; exploitation of public-facing flaws; Sawfish phishing against GitHub users in 2020 Cloning private repositories, searching code for AWS keys and secrets, abusing AWS permissions and copying cloud data 2024 Snowflake logins stolen by infostealer malware or sourced from access brokers, used against accounts without Multi-Factor Authentication (MFA) Reconnaissance with the FROSTBITE tool, followed by bulk staging and download of data 2025 Voice phishing that led employees to authorize a modified Salesforce Data Loader app; abuse of OAuth tokens linked to Salesloft Drift and Gainsight Bulk export of Salesforce data and extortion 2025-2026 Calls paired with l
```

#### Corroborating sources (2)

- **Cyble** (ransomware_ecrime_financial_crime)
  - Title: Decoding ShinyHunters: Separating the Real Operators from the Imposters
  - Published: 2026-12-03T06:06:42+00:00
  - Link: https://cyble.com/blog/shinyhunters-mposters-vs-returning-operators/
  - Summary: Executive Summary ShinyHunters is a financially motivated data-theft and extortion group active since 2020, specializing in large-scale data breaches and supply chain attacks. It is one of the most famous groups in 2026. In the past couple of months, several online personas have claimed to be the group, often accusing one another of being imposters. The confusion grew after the arrest of a member known as Rey and the shutdown of the group's Data Leak Site (DLS), a website used to pressure victims by naming them and publishing data after failed extortion attempts. New channels and forum accounts soon appeared under the pretence of ShinyHunters’. On November 23, 2026, a new DLS announced the group's return and rejected several imposters. Cyble Research and Intelligence Labs (CRIL) traced the accounts, digital keys, and infrastructure behind these claims. We assess the returning operation as the real ShinyHunters, and the SHINYCORP 2 and Espeon clusters as imposters. Background Since 2020
- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Ransom & Dark Web Issues Week 2, December 2026
  - Published: 2026-12-08T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97033/
  - Summary: ASEC Blog publishes Ransom & Dark Web Issues Week 2, December 2026 RedWire Claims Data Theft from Four U.S. Healthcare and Insurance Organizations The Gentlemen Claims Ransomware Attack on a South Korean Battery Parts Manufacturer ShinyHunters Claims Sale of Japanese Citizens’ Personal Data MetaEncrypter Claims Ransomware Attacks on Two South […]

### Cluster 341f3e3d59 — score 20

- Title: Ivanti warns of max-severity ITSM remote code execution flaw
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-09T10:50:25+00:00
- Link: https://www.bleepingcomputer.com/news/security/ivanti-warns-of-max-severity-itsm-remote-code-execution-flaw/
- Fetch status: ok
- Member count: 7
- Corroborating source count: 6
- Strong signals: Ivanti

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ransomware_extortion, zero_day
- affected_industries: manufacturing_industrial
- affected_products: Ivanti
- cve_ids: CVE-2026-126124, CVE-2026-126125, CVE-2026-126126, CVE-2026-126127, CVE-2026-12744
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, preauth_unauth, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: ransomware_extortion, zero_day, active_exploitation
- affected_industries: manufacturing_industrial
- affected_products: Ivanti
- cve_ids: CVE-2026-126124, CVE-2026-126125, CVE-2026-126126, CVE-2026-126127, CVE-2026-12744
- urgency_signals: actively_exploited, zero_day, preauth_unauth, no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
​Ivanti has patched a maximum-severity flaw in its IT Service Management (ITSM) platforms that can be exploited to gain remote code execution on unpatched systems. [...]
```

#### Full body

```
Ivanti warns of max-severity ITSM remote code execution flaw By Sergiu Gatlan December 9, 2026 05:50 AM 0 Article updated with information about detected exploitation attempts targeting Ivanti ITSM. Ivanti has patched a maximum-severity flaw in its IT Service Management (ITSM) platforms that can be exploited to gain remote code execution on unpatched systems. A day later, researchers detected exploitation targeting Ivanti ITSM, although it is unclear whether the attackers are targeting the newly disclosed vulnerability. Ivanti IT Service Management (previously branded as Ivanti Neurons for ITSM) is an enterprise cloud and on-premises platform that helps organizations manage service delivery, IT support, and internal operations. The vulnerability (tracked as CVE-2026-126124 ) stems from a deserialization of untrusted data weakness that unauthenticated threat actors can exploit in low-complexity attacks. Ivanti also addressed three high-severity SQL injection security issues (CVE-2026-126125, CVE-2026-126126, and CVE-2026-126127) that can be exploited by remote attackers with low privileges to execute arbitrary SQL statements. At the time of disclosure, the company said it was unaware of any exploitation of these vulnerabilities and that it had already patched cloud ITSM instances in November. "Ivanti has released updates for Ivanti IT Service Management which addresses one critical severity and three high severity vulnerabilities. We are not aware of any customers being exploited by these vulnerabilities at the time of disclosure," it noted in a Tuesday advisory . "No action is required for customers using Ivanti IT Service Management cloud services, which have been updated as of November 8, 2026." Product Name Affected Versions Resolved Versions Ivanti IT Service Management 2026.3 2026.3.1.3 Ivanti IT Service Management (On-Prem) 2025.3 2025.3 Nov 2026 Security Patch 2025.4 2025.4 Nov 2026 Security Patch 2026.1 2026.1 Nov 2026 Security Patch 2026.2 2026.2 Nov 2026 Security Patch On Wednesday, cybersecurity company Previdian reported detecting attempted exploitation targeting an Ivanti ITSM honeypot, just one day after Ivanti disclosed the maximum-severity vulnerability. The malicious HTTP POST request contained a .NET deserialization payload designed to execute Windows commands using PowerShell and initiate an outbound HTTP connection to verify successful remote code execution. While the activity may be targeting CVE-2026-126124, Previdian is also investigating whether the attackers are attempting to exploit two other critical unauthenticated remote code execution vulnerabilities (CVE-2026-12744 and CVE-2026-12745) disclosed in September. "While we haven't yet established which Ivanti vulnerability is being targeted, we've captured clear exploitation intent. We are currently waiting on Ivanti for clarification," Previdian founder and CEO Ryan Dewhurst told BleepingComputer. Previdian recommends that organizations prioritize installing the latest Ivanti ITSM security updates and investigate unexpected command execution, suspicious outbound HTTP connections, and application logs containing deserialization errors or suspicious JSON requests. Multiple other Ivanti security flaws have been exploited in zero-day attacks targeting the company's VPN appliances and ICS, IPS, and ZTA gateways . Ivanti has also patched several Connect Secure zero-days exploited in the wild in recent years, some of which attackers chained together in widespread attacks to deploy malware . Most recently, in November, it addressed two Connect Secure (ICS) remote access gateway flaws (CVE-2026-111357 and CVE-2026-118527) that have been chained in zero-day attacks since at least October. The US Cybersecurity and Infrastructure Security Agency (CISA) has flagged 38 Ivanti vulnerabilities as actively exploited since November 2021, including 12 that have also been abused in ransomware attacks. Ivanti has over 3,000 employees and says that more than 40,000 custom
```

#### Corroborating sources (6)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Ivanti warns of max-severity ITSM remote code execution flaw
  - Published: 2026-12-09T10:50:25+00:00
  - Link: https://www.bleepingcomputer.com/news/security/ivanti-warns-of-max-severity-itsm-remote-code-execution-flaw/
  - Summary: ​Ivanti has patched a maximum-severity flaw in its IT Service Management (ITSM) platforms that can be exploited to gain remote code execution on unpatched systems. [...]
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Ivanti security advisory (AV26-1242)
  - Published: 2026-12-08T19:06:37+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Attackers Target Critical Ivanti ITSM Vulnerability After Disclosure
  - Published: 2026-12-09T22:02:18+00:00
  - Link: https://securityaffairs.com/205120/hacking/attackers-target-critical-ivanti-itsm-vulnerability-after-disclosure.html
  - Summary: Attackers attempt to exploit a critical Ivanti ITSM flaw (CVE-2026-126124), prompting warnings to patch and check for suspicious activity. Ivanti ‘s critical vulnerability CVE-2026-126124 is already facing exploitation attempts. Threat intelligence firm Previdian reports that its global honeypot network detected an attack targeting Ivanti IT Service Management (ITSM) shortly after the company disclosed the flaw. […]
- **Brandefense** (vendor_research_secondary)
  - Title: Ivanti December Fixes: ITSM RCE and vTM Admin Bypass
  - Published: 2026-12-09T17:19:44+00:00
  - Link: https://brandefense.io/security-news/ivanti-december-2026-security-update/
  - Summary: Ivanti fixed critical flaws in ITSM and vTM. Compare branch-specific patches with vTM 22.9R7, then verify access and running builds.
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Hackers Target Ivanti ITSM a Day After Max-Severity Flaw Comes to Light
  - Published: 2026-12-09T14:23:45+00:00
  - Link: https://www.securityweek.com/hackers-target-ivanti-itsm-a-day-after-max-severity-flaw-comes-to-light/
  - Summary: A honeypot captured an Ivanti ITSM exploit attempt a day after a CVSS 10 flaw was disclosed, but the targeted bug remains unclear. The post Hackers Target Ivanti ITSM a Day After Max-Severity Flaw Comes to Light appeared first on SecurityWeek .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Ivanti, SAP, and WatchGuard Patch Critical Flaws, Including Three CVSS 10.0 Bugs Requiring No Login
  - Published: 2026-12-09T06:22:09+00:00
  - Link: https://thehackernews.com/2026/12/ivanti-sap-and-watchguard-patch.html
  - Summary: Ivanti, SAP, and WatchGuard released patches yesterday for critical flaws in their enterprise software and firewalls, including three rated a maximum 10.0 on the CVSS scale that need no login to exploit. The most severe allows a remote attacker to run code on Ivanti IT Service Management (ITSM) servers, while the other two allow outsiders to read and change protected data in SAP Commerce Cloud

### Cluster c00d32730e — score 19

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
- cve_ids: CVE-2026-139934, CVE-2026-145693, CVE-2026-145705, CVE-2026-42897
- urgency_signals: actively_exploited, no_patch_yet, zero_day
- content_type: news_report
- confidence_tier: tier_3_analysis

#### Primary article taxonomy
- threat_categories: zero_day, active_exploitation
- affected_products: Azure, Ivanti
- cve_ids: CVE-2026-145693, CVE-2026-42897, CVE-2026-139934, CVE-2026-145705
- urgency_signals: actively_exploited, zero_day, no_patch_yet
- content_type: news_report
- confidence_tier: tier_3_analysis

#### Summary

```
Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes.
```

#### Full body

```
Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes. Shutterstock.com: @awstoys. The closing Patch Tuesday for 2026 addressed at least 1,326 vulnerabilities, including 105 Microsoft rated “critical,” meaning attackers can exploit them to seize remote control over a vulnerable system with little or no help from users. Microsoft disclosed on Sunday, December 6 that attackers are exploiting a cross-site scripting bug in Outlook Web Access ( CVE-2026-145693 ). Adam Barnett at Rapid7 said an attacker could exploit the flaw by sending an email with a malicious script to an Exchange Server, hoping that a user will then view the email using Outlook on the Web (OWA). Once the malicious email is viewed, the attacker can read or send mail as the victim. Chris Goettl , vice president of product management at Ivanti , said Microsoft has re-enabled the temporary mitigation it used for a previous Exchange zero-day in July ( CVE-2026-42897 ) and has given no date for a permanent fix. He noted that Microsoft’s mitigation has known side effects: printing calendars from Outlook Web Access stops working, inline images may not display, published calendars may return an HTTP 500 error, and the OWACalendar.Proxy health check may show as unhealthy. “The catch [is] admins were told to remove that mitigation after July’s update, and a mitigation that was blocked won’t come back on its own,” Goettl said. “The first job is checking each server’s mitigation status. Exchange Server 2016 and 2019 won’t get a fix at all, and Microsoft’s advice is to consider them permanently vulnerable.” Another catch this month is CVE-2026-139934 , an Azure API Management vulnerability that earned a 9.8 CVSS (severity) scale and was being actively exploited. Microsoft has issued a fix for the flaw, but attackers have used it to steal API credentials, and those will require rotating for affected organizations. Microsoft credits advancements in artificial intelligence for a recent spate of massive Patch Tuesdays, with what used to be a yearly record becoming the average monthly patch count. “If the rate of the last few months of this year continues (~1,269 CVEs per month), 2027 is likely to see anywhere between 12,000 to 15,000 CVEs patched,” wrote Satnam Narang , senior staff researcher engineer at Tenable, noting that the total number of known exploited vulnerabilities is comparatively low. “While we are certainly floored by the sheer number of CVEs patched each month, the actual number of CVEs that impact most organizations remains smaller by comparison.” The SANS Internet Storm Center calls attention to CVE-2026-145705 , a patch for the so-called “ iisbleed ” vulnerability that makes it simple to obtain secrets like web.config from Microsoft IIS servers. For anyone interested, SANS has a clickable list of all Microsoft updates released today, indexed by severity. As always, please don’t neglect to back up your system and or data (ideally, before installing 1,300+ patches), and please leave a note in the comments about any difficulties applying updates from December’s Patch Tuesday.
```

#### Corroborating sources (1)

- **Krebs on Security** (practitioner_analysis)
  - Title: Microsoft Patches 1,300+ Flaws, Warns of Exchange Zero-Day
  - Published: 2026-12-09T00:42:14+00:00
  - Link: https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/
  - Summary: Microsoft today released updates to plug more than 1,300 security holes in Windows and related software, the second-largest Patch Tuesday ever for Redmond. The software giant also warned that attackers are exploiting a critical, as-yet unpatched bug in Outlook Web Access to read or send email from vulnerable Exchange Server mailboxes.

### Cluster 6bcba7c697 — score 19

- Title: Hackers stockpiled hundreds of GitHub accounts for months before flooding the site with malware
- Source: Help Net Security (cyber_news_breach_reporting)
- Published: 2026-12-09T12:50:53+00:00
- Link: https://www.helpnetsecurity.com/2026/12/09/github-infostealer-campaign-mops-stealer/
- Fetch status: ok
- Member count: 14
- Corroborating source count: 10
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, credential_theft, supply_chain
- affected_industries: financial_services, government
- affected_products: Android, Anthropic/Claude, GitHub, Google/Gemini
- cve_ids: CVE-2026-85259
- urgency_signals: critical_cvss
- content_type: news_report, threat_research, vendor_announcement, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: supply_chain, credential_theft
- affected_industries: financial_services
- affected_products: GitHub
- content_type: threat_research
- confidence_tier: tier_4_news

#### Summary

```
GitHub accounts left dormant for months were used to spread Mops Stealer, a fairly recent infostealer, through fake game cheats and cracked software, software supply chain security company Socket reported. “In total we identified more than 3,500 malicious repositories across more than 350 accounts,” wrote Socket’s Brian Baskin, the author of the analysis. The company grouped the lures into 220 families and says its numbers are a minimum. “Nearly all of the accounts whose registration … More → The post Hackers stockpiled hundreds of GitHub accounts for months before flooding the site with malware appeared first on Help Net Security .
```

#### Full body

```
Sinisa Markovic , Managing Editor, Help Net Security December 9, 2026 Share Hackers stockpiled hundreds of GitHub accounts for months before flooding the site with malware GitHub accounts left dormant for months were used to spread Mops Stealer, a fairly recent infostealer, through fake game cheats and cracked software, software supply chain security company Socket reported. “In total we identified more than 3,500 malicious repositories across more than 350 accounts,” wrote Socket’s Brian Baskin, the author of the analysis. The company grouped the lures into 220 families and says its numbers are a minimum. “Nearly all of the accounts whose registration dates we could see were created in batches between June and September 2026 and then left unused for about two months,” Baskin added. A 22-hour burst The accounts came to life on November 24 and 25, when about 95% of the malicious repositories went up in a 22-hour window. A script did the forking (copying other repositories), and at one point it produced 162 forks in a single minute. Campaign accounts copied each other’s work more than 3,400 times, and some of the original lures picked up as many as 206 stars within a day. Automated commits landed every hour to give the impression of active development. Four older accounts, possibly hijacked, joined in on November 25. “The campaign relied upon scale and patience over any new exploit,” Baskin noted. A password printed next to the link Each repository uses the same template, with a README padded with meaningless technical text and a GitHub Pages site. The download link stays hidden in encrypted text until a script decodes it in the visitor’s browser. Visitors who click get a ZIP file of about 5 MB locked with the password “2026,” shown right beside the link. Socket believes the password keeps automated scanners from opening the archive. Inside is a Windows installer written in the Rust programming language. When run, it turns off some Windows protections, gains higher privileges and drops a loader. The loader then contacts the attackers’ command-and-control (C2) server and fetches extra components on demand. The malware looks for device drivers that virtual machines tend to use, and its code is obfuscated to slow down analysis. AI coding tools on the target list Besides game cheats and Roblox executors, the lures offer local AI tools, emulators and crypto trading bots, and some are translated for Turkish, Polish, German and Brazilian Portuguese users. Once installed, the stealer goes after browser data, crypto wallets, password managers, two-factor authentication extensions, Discord and Telegram data, and VPN and remote access credentials. Gamers lose their Steam data along with saved logins for Epic Games, Riot Games, Battle.net and Rockstar Games Social Club, while users of AI coding tools lose the entire Claude, Codex and Gemini folders from their user profile. Thousands of copies left after takedowns Every one of the 104 lure archives Socket downloaded held the same installer. GitHub’s counters showed at least 2,446 downloads of the archives Socket could see, a figure that doesn’t confirm any infections. GitHub was removing repositories while Socket was mapping the campaign, and by the end of the scan it had taken down 112 repositories and more than 150 accounts. Thousands of copies were still online at that point. To help defenders, Socket has also published indicators of compromise. “On GitHub, stars, forks and recent commits are not evidence that a project is real, because here all three were produced by the attacker within hours,” Baskin warned. “Mops Stealer itself keeps changing. In the last few months it has been delivered as a fake libcurl.dll, through fake AI coding skills, and now through a Rust stub behind game lures, while its C2 infrastructure has moved through several domains. We expect the operators to return with new accounts and new lures in the coming weeks and months,” he concluded . More about cybercrime Git
```

#### Corroborating sources (10)

- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Hackers stockpiled hundreds of GitHub accounts for months before flooding the site with malware
  - Published: 2026-12-09T12:50:53+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/09/github-infostealer-campaign-mops-stealer/
  - Summary: GitHub accounts left dormant for months were used to spread Mops Stealer, a fairly recent infostealer, through fake game cheats and cracked software, software supply chain security company Socket reported. “In total we identified more than 3,500 malicious repositories across more than 350 accounts,” wrote Socket’s Brian Baskin, the author of the analysis. The company grouped the lures into 220 families and says its numbers are a minimum. “Nearly all of the accounts whose registration … More → The post Hackers stockpiled hundreds of GitHub accounts for months before flooding the site with malware appeared first on Help Net Security .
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
- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Fake Windows Apps on GitHub Found Containing Infostealers
  - Published: 2026-12-08T19:41:25+00:00
  - Link: https://dev.to/alone225/214-github-accounts-39-minutes-215-fake-windows-apps-2dl4?utm_source=chatgpt.com#new_tab
  - Summary: #Infostealer #malware lurks on fake app download pages on #GitHub The post 🚩 Fake Windows Apps on GitHub Found Containing Infostealers appeared first on Security Risk Advisors .
- **Elastic Security Labs** (detection_response_operations)
  - Title: 30 new rules for GitHub attacks that start with a stolen identity
  - Published: 2026-12-07T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/github-threat-detection-identity-tokens-cicd
  - Summary: Elastic Security now ships 50 GitHub threat detection rules. They flag disabled MFA, tokens cloning repositories from unfamiliar networks, and deleted Actions runs. Each alert looks minor alone, so an ES|QL query groups them into one investigation.
- **CloudSEK** (vendor_research_secondary)
  - Title: Fake Card-Service Apps: How a GitHub- and Firebase-Controlled Android Trojan Targets Indian Bank Customers
  - Published: 2026-12-03T00:00:00+00:00
  - Link: https://www.cloudsek.com/blog/fake-card-service-android-apps-target-indian-bank-customers
  - Summary: Cybercriminals are targeting Indian bank customers with fake Android apps promising credit card upgrades, reward redemption and card protection services. CloudSEK’s research reveals how the campaign exploits GitHub and Firebase to distribute malware, steal card details, intercept OTPs and redirect bank verification calls to facilitate financial fraud. Authors : Adarsh R Nambiar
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
- **Socket** (software_supply_chain)
  - Title: Socket Zero Introduces Automated Remediation PRs
  - Published: 2026-12-04T14:43:37+00:00
  - Link: https://socket.dev/blog/automated-remediation-prs?utm_medium=feed
  - Summary: Put vulnerability remediation on autopilot with automated security patches and intelligent dependency upgrades across your GitHub repositories.

### Cluster 2f127518b9 — score 18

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

### Cluster 1872886e9a — score 18

- Title: CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0343
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-0343, Palo Alto Networks

#### Cluster taxonomy (union across members)
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0342, CVE-2026-0343
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0343
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0343 CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) Urgency MODERATE 0 4 7 9 10 Severity 6.1 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density DIFFUSE Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required HIGH Subsequent Confidentiality LOW Subsequent Integrity LOW Subsequent Availability LOW CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered externally Description A remote code execution (RCE) vulnerability in the Palo Alto Networks PAN-OS® software enables an authenticated administrator with network access to execute arbitrary code with root privileges. The security risk posed by this issue is minimized by restricting access to the management interface to only trusted internal IP addresses according to our recommended best practice deployment guidelines . This issue is applicable to PAN-OS software on PA-Series and VM-Series firewalls and on Panorama (virtual and M-Series). Cloud NGFW and Prisma® Access are not affected by this vulnerability. Product Status Versions Affected Unaffected Cloud NGFW None All PAN-OS 12.2 < 12.2.4-h5 >= 12.2.4-h5 PAN-OS 12.1 < 12.1.4-h16 < 12.1.7-h16 < 12.1.10-h7 < 12.1.11-h1 >= 12.1.4-h16 (ETA: 12/16) >= 12.1.7-h16 (ETA: 12/16) >= 12.1.10-h7 >= 12.1.11-h1 PAN-OS 11.2 < 11.2.4-h26 < 11.2.7-h26 < 11.2.10-h20 < 11.2.13-h7 < 11.2.16-h4 >= 11.2.4-h26 (ETA: 12/16) >= 11.2.7-h26 >= 11.2.10-h20 (ETA: 12/16) >= 11.2.13-h7 (ETA: 12/16) >= 11.2.16-h4 PAN-OS 11.1 < 11.1.4-h41 < 11.1.6-h43 < 11.1.7-h15 < 11.1.10-h39 < 11.1.13-h19 < 11.1.16-h8 >= 11.1.4-h41 (ETA: 12/16) >= 11.1.6-h43 (ETA: 12/16) >= 11.1.7-h15 (ETA: 12/16) >= 11.1.10-h39 (ETA: 12/16) >= 11.1.13-h19 (ETA: 12/16) >= 11.1.16-h8 PAN-OS 10.2 < 10.2.7-h42 < 10.2.10-h46 < 10.2.13-h30 < 10.2.16-h15 < 10.2.18-h16 >= 10.2.7-h42 (ETA: 12/16) >= 10.2.10-h46 >= 10.2.13-h30 (ETA: 12/16) >= 10.2.16-h15 (ETA: 12/16) >= 10.2.18-h16 Prisma Access None All Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: MODERATE The risk is highest when you allow access to the management interface from external IP addresses on the internet. Our recommendation is to remediate as soon as possible. MEDIUM - CVSS-BT: 6.1 / CVSS-B: 8.6 ( CVSS:4.0/AV:N/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) You can reduce the risk of exploitation by restricting access to a jump box that is the only system allowed to access the management interface. MEDIUM - CVSS-BT: 5.7 / CVSS-B: 8.4 ( CVSS:4.0/AV:L/AC:L/AT:N/PR:H/UI:N/VC:H/VI:H/VA:H/SC:L/SI:L/SA:L/E:U/AU:N/R:U/V:D/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-78: Improper Neutralization of Special Elements used in an OS Command CAPEC-242 Code Injection Solution Version Minor Version Suggested Solution Cloud NGFW No action needed. PAN-OS 12.2 12.2.0 through 12.2.4-h* Upgrade to 12.2.4-h5 or later. PAN-OS 12.1 12.1.11 through 12.1.11-h* Upgrade to 12.1.11-h1 or later. 12.1.8 through 12.1.10-h* Upgrade to 12.1.10-h7 or 12.1.11-h1 or later. 12.1.5 through 12.1.7-h* Upgrade to 12.1.7-h16 or 12.1.11-h1 or later. 12.1.2 through 12.1.4-h* Upgrade to 12.1.4-h16 or 12.1.11-h1 or later. PAN-OS 11.2 11.2.15 through 11.2.16-h* Upgrade to 11.2.16-h4 or later. 11.2.11 through 11.2.13-h* Upgrade to 11.2.13-h7 or 11.2.16-h4 or later. 11.2.8 through 11.2.10-h* Upgrade to 11.2.10-h20 or 11.2.16-h4 or later. 11.2.5 through 11.2.7-h* Upgrade to 11.2.7-h26 or 11.2.16-h4 or later. 11.2.0 through 11.2.4-h* Upgrade to 11.2.4-h26 or 11.2.16-h4 or later. PAN-OS 11.1 11.1.14 through 11.1.16-h* Upgrade to 11.1.16-h8 or later. 11.1.11 through 11.1.13-h* Upgrade to 11.1.13-h19 or 11.1.16-
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0343 PAN-OS: Authenticated Remote Code Execution (RCE) (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0343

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

### Cluster e310cb2c65 — score 18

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

### Cluster f141144f63 — score 18

- Title: Schneider Electric Oracle Java SE and OpenJDK
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-08T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-04
- Fetch status: ok
- Member count: 4
- Corroborating source count: 2
- Strong signals: CVE-2026-114938

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-114938
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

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
- **SANS Internet Storm Center** (government_authoritative)
  - Title: Exposing a Vulnerable Keycloak Server to the Internet, (Fri, Dec 4th)
  - Published: 2026-12-04T17:26:31+00:00
  - Link: https://isc.sans.edu/diary/rss/33576
  - Summary: About two weeks ago, the "Java4Shell" vulnerability was announced and patched (CVE-2026-114938). This memory corruption vulnerability in Java&#;x26;#;39;s BASE64 decoder can be exploited by passing specially crafted BASE64 strings to a Java application. Web applications do, of course, love to use BASE64, and are often exposed. One application specifically identified as vulnerable and exploitable was Keycloak. So I decided to expose a vulnerable Keycloak instance to the internet to see what happens. Below is the summary of the attacks we have seen.

### Cluster fdda14ed48 — score 18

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

### Cluster f6534e0ea6 — score 18

- Title: CVE-2026-146624 - Local Privilege Escalation in RES ssh_keygen PAM Module
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-09T19:50:02+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-211-aws/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 2
- Strong signals: AWS, CVE-2026-146624

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: AWS, Apple iOS/macOS
- cve_ids: CVE-2026-141517, CVE-2026-144226, CVE-2026-146623, CVE-2026-146624
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-146624
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-211-AWS Publication Date: 12/09/2026 11:30 AM PST Description: We identified CVE-2026-146624, an issue in the ssh_keygen PAM module in Research and Engineering Studio (RES) before 2026.09. The module followed symbolic links when changing ownership of a user's SSH directory, which might allow an authenticated non-admin user to gain root access on a Linux virtual desktop host via a crafted symbolic link. Impacted versions: < 2026.09 Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-146624 - Local Privilege Escalation in RES ssh_keygen PAM Module Bulletin ID: 2026-211-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/09/2026 11:30 AM PST Description: Research and Engineering Studio (RES) is an open source web portal for administrators to create and manage secure cloud-based research and engineering environments. We identified CVE-2026-146624 , an issue in the ssh_keygen PAM module in Research and Engineering Studio (RES) before 2026.09. The module followed symbolic links when changing ownership of a user's SSH directory, which might allow an authenticated non-admin user to gain root access on a Linux virtual desktop host via a crafted symbolic link. Impacted versions: < 2026.09 Resolution: This issue has been addressed in Research and Engineering Studio (RES) versions 2026.09 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the new fixes. We also recommend reviewing user home directories on shared storage for signs of prior exploitation, such as a ~/.ssh directory that is a symbolic link, unrecognized authorized_keys entries, or unexpected changes to shell startup files, and removing any inappropriate changes. Additionally, review AWS CloudTrail for unexpected activity by the virtual desktop EC2 instance role. Workarounds: There is no workaround available. References: CVE-2026-146624 GHSA-mx82-rcqp-fvv8 Acknowledgement We would like to thank Mohamed Ahmed (h0rk1p) for collaborating on this issue through the coordinated vulnerability disclosure process. Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (2)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-146624 - Local Privilege Escalation in RES ssh_keygen PAM Module
  - Published: 2026-12-09T19:50:02+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-211-aws/
  - Summary: Bulletin ID: 2026-211-AWS Publication Date: 12/09/2026 11:30 AM PST Description: We identified CVE-2026-146624, an issue in the ssh_keygen PAM module in Research and Engineering Studio (RES) before 2026.09. The module followed symbolic links when changing ownership of a user's SSH directory, which might allow an authenticated non-admin user to gain root access on a Linux virtual desktop host via a crafted symbolic link. Impacted versions: < 2026.09 Refer to the article for the most up-to-date and complete information.
- **Elastic Security Labs** (detection_response_operations)
  - Title: Four AWS containment workflows that run on one analyst approval
  - Published: 2026-12-04T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/aws-remediation-workflows-analyst-approval
  - Summary: AWS remediation runs from the alert, with no Lambda in between. Elastic Workflows signs its own AWS API calls, deactivates IAM keys, quarantines EC2 interfaces, restarts CloudTrail or blocks public S3, then checks AWS to confirm the change.

### Cluster 22c511c036 — score 18

- Title: Cisco Secure Email Gateway Code Injection Vulnerability
- Source: Cisco PSIRT (vendor_security_advisories)
- Published: 2026-12-09T16:00:00+00:00
- Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Email%20Gateway%20Code%20Injection%20Vulnerability%26vs_k=1
- Fetch status: ok
- Member count: 4
- Corroborating source count: 2
- Strong signals: Cisco

#### Cluster taxonomy (union across members)
- threat_categories: ddos, web_shell_backdoor
- affected_industries: critical_infrastructure
- affected_products: Cisco
- cve_ids: CVE-2026-131530
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_5_chatter

#### Primary article taxonomy
- affected_industries: critical_infrastructure
- affected_products: Cisco
- cve_ids: CVE-2026-131530
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
A vulnerability in the Anti-Spam engine of Cisco AsyncOS Software for Cisco Secure Email Gateway could allow an unauthenticated, remote attacker to inject arbitrary code and execute arbitrary commands with root privileges on the underlying operating system. This vulnerability is due to insufficient protections in the email headers parsing logic. An attacker could exploit this vulnerability by sending a crafted email message that contains arbitrary code hidden in certain SMTP headers through an affected device. A successful exploit could allow the attacker to inject arbitrary code, leading to command execution with root privileges on the underlying operating system. Note: Cisco has assigned this security advisory a Security Impact Rating (SIR) of Critical rather than Medium as the score indicates. The overall impact is the result of a chain of weaknesses that are individually evaluated at most as Medium and that, if combined, could result in an attacker elevating privileges to root . Th
```

#### Full body

```
Home / Cisco Security / Security Advisories Cisco Security Advisory Cisco Secure Email Gateway Code Injection Vulnerability Critical Advisory ID: cisco-sa-esa-code-inj-8zUTerfW First Published: 2026 December 9 16:00 GMT Version 1.0: Final Workarounds: No workarounds available Cisco Bug IDs: CSCwy13840 CVE-2026-131530 CWE-95 CVSS Score: Base 6.5 Click Icon to Copy Verbose Score CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:L/I:L/A:N/E:X/RL:X/RC:X CVE-2026-131530 CWE-95 Download CSAF Email Summary A vulnerability in the Anti-Spam engine of Cisco AsyncOS Software for Cisco Secure Email Gateway could allow an unauthenticated, remote attacker to inject arbitrary code and execute arbitrary commands with root privileges on the underlying operating system. This vulnerability is due to insufficient protections in the email headers parsing logic. An attacker could exploit this vulnerability by sending a crafted email message that contains arbitrary code hidden in certain SMTP headers through an affected device. A successful exploit could allow the attacker to inject arbitrary code, leading to command execution with root privileges on the underlying operating system. Note: Cisco has assigned this security advisory a Security Impact Rating (SIR) of Critical rather than Medium as the score indicates. The overall impact is the result of a chain of weaknesses that are individually evaluated at most as Medium and that, if combined, could result in an attacker elevating privileges to root . The fixed software that is mentioned in this advisory blocks the whole attack chain. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW Affected Products Vulnerable Products This vulnerability affects Cisco Secure Email Gateway, both physical and virtual, regardless of device configuration, if it is running a version of the Anti-Spam engine earlier than 3.13.3-118. For information about which Cisco software releases are vulnerable, see the Fixed Software section of this advisory. Determine the Anti-Spam Engine Version To determine which version of the Anti-Spam engine is running, use the antispamstatus command at the CLI. The command takes the name of the anti-spam engine that is in use on the device: If IronPort Anti-Spam is in use, run antispamstatus ironport If Cisco Intelligent Multi-Scan is in use, run antispamstatus multiscan The following example shows a vulnerable version of the Anti-Spam engine: cisco-esa> antispamstatus ironport Component Last Update Version CASE Core Files 02 Dec 2026 18:18 (GMT +00:00) 3.13.3-107_1 CASE Utilities 02 Dec 2026 18:18 (GMT +00:00) 3.13.3-107_1 The output of antispamstatus multiscan has the same format. Products Confirmed Not Vulnerable Only products listed in the Vulnerable Products section of this advisory are known to be affected by this vulnerability. Cisco has confirmed that this vulnerability does not affect the following Cisco products: Secure Email and Web Manager Secure Web Appliance Indicators of Compromise To confirm any attempted exploitation of this vulnerability, review the system_logs using the following command: esa-appliance> grep "System Security" system_logs If the device is part of a cluster, review the logs of each cluster device. One of the log messages in the following table may be in the output. See the corresponding Recommended Action column for the next steps. Log Message Recommended Action System Security: Suspected compromise indicator was found. Contact TAC for further recommendations. Compromise detected. Follow the instructions in the Recommendations section of this advisory. System Security: Security scan did not complete. Contact TAC for further recommendations. Contact the Cisco Technical Assistance Center (TAC) for further support. System Security: No compromise
```

#### Corroborating sources (2)

- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco Secure Email Gateway Code Injection Vulnerability
  - Published: 2026-12-09T16:00:00+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Email%20Gateway%20Code%20Injection%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the Anti-Spam engine of Cisco AsyncOS Software for Cisco Secure Email Gateway could allow an unauthenticated, remote attacker to inject arbitrary code and execute arbitrary commands with root privileges on the underlying operating system. This vulnerability is due to insufficient protections in the email headers parsing logic. An attacker could exploit this vulnerability by sending a crafted email message that contains arbitrary code hidden in certain SMTP headers through an affected device. A successful exploit could allow the attacker to inject arbitrary code, leading to command execution with root privileges on the underlying operating system. Note: Cisco has assigned this security advisory a Security Impact Rating (SIR) of Critical rather than Medium as the score indicates. The overall impact is the result of a chain of weaknesses that are individually evaluated at most as Medium and that, if combined, could result in an attacker elevating privileges to root . Th
- **JPCERT/CC Blog** (government_authoritative)
  - Title: CJDoor: A Backdoor Abusing cjdns
  - Published: 2026-12-04T04:00:00+00:00
  - Link: https://blogs.jpcert.or.jp/en/2026/12/cjdoor.html
  - Summary: In July 2026, Cisco Talos published research [1] on UAT-7810, a threat actor involved in building Operational Relay Box (ORB) networks. The report describes UAT-7810's involvement in building and expanding an ORB network known as LapDogs, along with several malware...

### Cluster 1442bc8534 — score 17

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

### Cluster 7aec457313 — score 16

- Title: CVE-2026-0336 Idira PAM Self-Hosted - Digital Vault: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0336
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-0336

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0336, CVE-2026-0337, CVE-2026-0338
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0336
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0336 CVE-2026-0336 Idira PAM Self-Hosted - Digital Vault: Sensitive Information Disclosure in Deployment Logs Urgency MODERATE 0 4 7 9 10 Severity 5.7 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery AUTOMATIC Value Density CONCENTRATED Attack Vector LOCAL Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity NONE Product Availability NONE Privileges Required LOW Subsequent Confidentiality HIGH Subsequent Integrity HIGH Subsequent Availability HIGH CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered internally Description A sensitive information disclosure vulnerability in the deployment automation for Idira PAM Self-Hosted Digital Vault enables a user with access to server logs to view sensitive information. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Digital Vault 15.2 < 15.2.6 >= 15.2.6 Idira PAM Self-Hosted - Digital Vault 15.0 All None Idira PAM Self-Hosted - Digital Vault 14.6 < 14.6.11 >= 14.6.11 Idira PAM Self-Hosted - Digital Vault 14.2 < 14.2.13 >= 14.2.13 Idira PAM Self-Hosted - Digital Vault 14.0 < 14.0.14 >= 14.0.14 Note: Upgrading prevents further exposure but does not remove the sensitive data in logs written before the upgrade. After upgrading, change the Digital Vault administrator password and delete or restrict access to logs on systems where the deployment automation ran, including Windows event logs and deployment job output. Required Configuration for Exposure Customers are only impacted if the deployment automation was used in the installation and deployment of the Digital Vault. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 5.7 / CVSS-B: 8.4 ( CVSS:4.0/AV:L/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:H/SI:H/SA:H/E:U/AU:N/R:A/V:C/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-532 Insertion of Sensitive Information into Log File CAPEC-651 Eavesdropping Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Digital Vault 15.2 15.2.0 through 15.2.5 Upgrade to 15.2.6 or later. Idira PAM Self-Hosted - Digital Vault 15.0 All Upgrade to 15.2.6 or later. Idira PAM Self-Hosted - Digital Vault 14.6 14.6.0 through 14.6.10 Upgrade to 14.6.11 or 15.2.6 or later. Idira PAM Self-Hosted - Digital Vault 14.2 14.2.0 through 14.2.12 Upgrade to 14.2.13 or 15.2.6 or later. Idira PAM Self-Hosted - Digital Vault 14.0 14.0.0 through 14.0.13 Upgrade to 14.0.14 or 15.2.6 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations No known workarounds or mitigations exist for this issue. Acknowledgments Palo Alto Networks thanks our internal security research teams for discovering and reporting this issue. CPE Applicability cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.2.0 and up to (excluding)15.2.6 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.0.0 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.6.0 and up to (excluding)14.6.11 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.2.0 and up to (excluding)14.2.13 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.0.0 and up to (excluding)14.0.14 Timeline 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0336 Idira PAM Self-Hosted - Digital Vault: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0336

### Cluster 9871f8bf33 — score 16

- Title: CVE-2026-0335 Idira PAM Self-Hosted- Digital Vault: Improper Authorization Vulnerability (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0335
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-0335

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0334, CVE-2026-0335, CVE-2026-0339
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0335
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0335 CVE-2026-0335 Idira PAM Self-Hosted- Digital Vault: Improper Authorization Vulnerability Urgency MODERATE 0 4 7 9 10 Severity 5.7 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery AUTOMATIC Value Density CONCENTRATED Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity LOW Product Availability NONE Privileges Required LOW Subsequent Confidentiality HIGH Subsequent Integrity LOW Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered internally Description An improper authorization vulnerability in the Idira PAM Self-Hosted Digital Vault enables an authenticated user with low privileges to capture the credentials of other users. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Digital Vault 15.2 < 15.2.5 >= 15.2.5 Idira PAM Self-Hosted - Digital Vault 15.0 All None Idira PAM Self-Hosted - Digital Vault 14.6 < 14.6.10 >= 14.6.10 Idira PAM Self-Hosted - Digital Vault 14.2 < 14.2.12 >= 14.2.12 Idira PAM Self-Hosted - Digital Vault 14.0 < 14.0.13 >= 14.0.13 Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 5.7 / CVSS-B: 8.4 ( CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:L/VA:N/SC:H/SI:L/SA:N/E:U/AU:N/R:A/V:C/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-285 Improper Authorization CAPEC-122 Privilege Abuse Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Digital Vault 15.2 15.2.0 through 15.2.4 Upgrade to 15.2.5 or later. Idira PAM Self-Hosted - Digital Vault 15.0 All Upgrade to 15.2.5 or later. Idira PAM Self-Hosted - Digital Vault 14.6 14.6.0 through 14.6.9 Upgrade to 14.6.10 or later. Idira PAM Self-Hosted - Digital Vault 14.2 14.2.0 through 14.2.11 Upgrade to 14.2.12 or later. Idira PAM Self-Hosted - Digital Vault 14.0 14.0.0 through 14.0.12 Upgrade to 14.0.13 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations Customers can mitigate this issue by: Restricting network access to TCP/1858 to authorized CPM and PVWA source addresses only. Restricting outbound LDAP/LDAPS connections from CPM hosts to an allow-list of approved domain controllers. Acknowledgments Palo Alto Networks thanks our internal security research teams for discovering and reporting this issue. CPE Applicability cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.2.0 and up to (excluding)15.2.5 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.0.0 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.6.0 and up to (excluding)14.6.10 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.2.0 and up to (excluding)14.2.12 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.0.0 and up to (excluding)14.0.13 Timeline 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0335 Idira PAM Self-Hosted- Digital Vault: Improper Authorization Vulnerability (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0335

### Cluster df08653316 — score 16

- Title: CVE-2026-0333 Idira Secrets Manager: Man-in-the-Middle Code Execution on Windows (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0333
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0333

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0333
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0333
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0333 CVE-2026-0333 Idira Secrets Manager: Man-in-the-Middle Code Execution on Windows Urgency MODERATE 0 4 7 9 10 Severity 5.2 · MEDIUM Exploit Maturity UNREPORTED Response Effort LOW Recovery AUTOMATIC Value Density DIFFUSE Attack Vector NETWORK Attack Complexity HIGH Attack Requirements PRESENT Automatable NO User Interaction PASSIVE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required NONE Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered externally Description An integrity check bypass vulnerability in the Idira Secrets Manager Credential Provider and Central Credential Provider installer on Windows may enable an attacker with a man-in-the-middle (MitM) position during installation to execute arbitrary code with elevated privileges. Product Status Versions Affected Unaffected Idira Secrets Manager - Credential Provider, Central Credential Provider 15.2 < 15.2.1 on Windows >= 15.2.1 on Windows Idira Secrets Manager - Credential Provider, Central Credential Provider 14.2 < 14.2.8 on Windows >= 14.2.8 on Windows Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 5.2 / CVSS-B: 7.7 ( CVSS:4.0/AV:N/AC:H/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:A/V:D/RE:L/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-494 Download of Code Without Integrity Check CAPEC-184 Software Integrity Attack Solution Version Minor Version Suggested Solution Idira Secrets Manager - Credential Provider, Central Credential Provider 15.2 on Windows 15.2.0 Upgrade to 15.2.1 or later. Idira Secrets Manager - Credential Provider, Central Credential Provider 14.2 on Windows 14.2.0 through 14.2.7 Upgrade to 14.2.8 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations Customers can mitigate this issue by only running installations from a trusted network segment. Acknowledgments Palo Alto Networks thanks a customer for discovering and reporting this issue. Timeline 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0333 Idira Secrets Manager: Man-in-the-Middle Code Execution on Windows (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0333

### Cluster 370cb37e4c — score 16

- Title: CVE-2026-0341 Idira Secrets Manager: Improper Check for Unusual or Exceptional Conditions Vulnerability (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0341
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-0341

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0341
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0341
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0341 CVE-2026-0341 Idira Secrets Manager: Improper Check for Unusual or Exceptional Conditions Vulnerability Urgency MODERATE 0 4 7 9 10 Severity 6.3 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery AUTOMATIC Value Density DIFFUSE Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required LOW Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered internally Description An improper check for unusual or exceptional conditions vulnerability in the Idira Secrets Manager Credential Provider and Central Credential Provider enables an application to continue retrieving credentials after an administrator has restricted its access. Product Status Versions Affected Unaffected Idira Secrets Manager - Central Credential Provider, Credential Provider 15.2 < 15.2.1 >= 15.2.1 Idira Secrets Manager - Central Credential Provider, Credential Provider 14.2 < 14.2.8 >= 14.2.8 Required Configuration for Exposure No special configuration is required to be affected by this issue. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 6.3 / CVSS-B: 8.7 ( CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:A/V:D/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-754 Improper Check for Unusual or Exceptional Conditions CAPEC-115 Authentication Bypass Solution Version Minor Version Suggested Solution Idira Secrets Manager - Credential Provider, Central Credential Provider 15.2 15.2.0 Upgrade to 15.2.1 or later. Idira Secrets Manager - Credential Provider, Central Credential Provider 14.2 14.2.0 through 14.2.7 Upgrade to 14.2.8 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations No known workarounds exist for this issue. Acknowledgments Palo Alto Networks thanks our internal teams for discovering and reporting this issue. CPE Applicability cpe:2.3:a:palo_alto_networks:idira_secrets_manager:*:*:*:*:*:*:*:* is vulnerable from (including)15.2.0 and up to (excluding)15.2.1 OR cpe:2.3:a:palo_alto_networks:idira_secrets_manager:*:*:*:*:*:*:*:* is vulnerable from (including)14.2.0 and up to (excluding)14.2.8 Timeline 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0341 Idira Secrets Manager: Improper Check for Unusual or Exceptional Conditions Vulnerability (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0341

### Cluster e69003c12a — score 16

- Title: CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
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
Palo Alto Networks Security Advisories / CVE-2026-0332 CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login Urgency MODERATE 0 4 7 9 10 Severity 5.2 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery AUTOMATIC Value Density CONCENTRATED Attack Vector NETWORK Attack Complexity LOW Attack Requirements PRESENT Automatable NO User Interaction PASSIVE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required NONE Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered internally Description When configured using SAML, a session fixation vulnerability in Idira PAM Self-Hosted Password Vault Web Access (PVWA) enables an unauthenticated attacker to impersonate a legitimate authorized user and perform actions as that user. This requires the legitimate user to first click on a malicious link provided by the attacker. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 15.2 < 15.2.4 >= 15.2.4 Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 15.0 All None Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 14.6 < 14.6.7 >= 14.6.7 Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 14.2 < 14.2.9 >= 14.2.9 Idira PAM Self-Hosted - Password Vault Web Access (PVWA) 14.0 < 14.0.11 >= 14.0.11 Required Configuration for Exposure Customers are only impacted if PVWA is configured to use SAML authentication. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 5.2 / CVSS-B: 7.7 ( CVSS:4.0/AV:N/AC:L/AT:P/PR:N/UI:P/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:A/V:C/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-384 Session Fixation CAPEC-115 Authentication Bypass Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Password Vault Web Access 15.2 15.2.0 through 15.2.3 Upgrade to 15.2.4 or later. Idira PAM Self-Hosted - Password Vault Web Access 15.0 All Upgrade to 15.2.4 or later. Idira PAM Self-Hosted - Password Vault Web Access 14.6 14.6.0 through 14.6.6 Upgrade to 14.6.7 or later. Idira PAM Self-Hosted - Password Vault Web Access 14.2 14.2.0 through 14.2.8 Upgrade to 14.2.9 or later. Idira PAM Self-Hosted - Password Vault Web Access 14.0 14.0.0 through 14.0.10 Upgrade to 14.0.11 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations Customers can mitigate this issue by restricting SAML authentication to the modern API assertion consumer (/PasswordVault/api/auth/saml/logon). Acknowledgments Palo Alto Networks thanks our internal security research teams for discovering and reporting this issue. Timeline 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0332 Idira PAM Self-Hosted: Session Fixation Vulnerability in SAML Login (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0332

### Cluster b517bffdd8 — score 16

- Title: CVE-2026-128173 Microsoft Exchange Online Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-128173
- Fetch status: ok
- Member count: 5
- Corroborating source count: 1
- Strong signals: CVE-2026-128173

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-128173, CVE-2026-139925, CVE-2026-144362, CVE-2026-144363, CVE-2026-145709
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

### Cluster 5e3d83d072 — score 16

- Title: CVE-2026-139922 Microsoft QUIC Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139922
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-139922

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-139922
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

### Cluster 923446d163 — score 15

- Title: Grafana security advisory (AV26-1252)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T19:29:58+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/grafana-security-advisory-av26-1252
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
Grafana security advisory (AV26-1252) Serial number: AV26-1252 Date: December 9, 2026 As of December 9, 2026, Grafana is affected by vulnerabilities in the following products: Grafana Enterprise Prior to 12.4.17 Prior to 13.0.15 Prior to 13.1.12 Prior to 13.2.8 Prior to 13.3.3 Prior to 12.3.11 Grafana OSS Prior to 12.4.17 Prior to 13.0.15 Prior to 13.1.12 Prior to 13.2.8 Prior to 13.3.3 Prior to 12.3.11 The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Privilege escalation through pending organization invitations in user signup Grafana Security Advisories Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Grafana security advisory (AV26-1252)
  - Published: 2026-12-09T19:29:58+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/grafana-security-advisory-av26-1252

### Cluster 5397224af0 — score 15

- Title: Fortra security advisory (AV26-1251)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T19:24:36+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/fortra-security-advisory-av26-1251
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
Fortra security advisory (AV26-1251) Serial number: AV26-1251 Date: December 9, 2026 As of December 8, 2026, Fortra is affected by vulnerabilities in the following product: DCS for Windows Prior to 7.1 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Fortra DCS for Windows Allows Office Macro Execution During Attachment Password Protection Processing Product Security Advisories | Fortra Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Fortra security advisory (AV26-1251)
  - Published: 2026-12-09T19:24:36+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/fortra-security-advisory-av26-1251

### Cluster d56fb99af1 — score 15

- Title: Cisco security advisory (AV26-1250)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T19:15:58+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1250
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Cisco
- cve_ids: CVE-2026-131530
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: Cisco
- cve_ids: CVE-2026-131530
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Cisco security advisory (AV26-1250) Serial number: AV26-1250 Date: December 9, 2026 As of December 9, 2026, Cisco is affected by a vulnerability in the following product: Cisco Secure Email Multiple versions On December 9, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-131530 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Cisco Secure Email Gateway Code Injection Vulnerability Cisco Security Advisories CISA KEV: CVE-2026-131530 Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Cisco security advisory (AV26-1250)
  - Published: 2026-12-09T19:15:58+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1250

### Cluster 786d60183d — score 15

- Title: F5 security advisory (AV26-1249)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T19:06:39+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/f5-security-advisory-av26-1249
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-129557, CVE-2026-144435, CVE-2026-145717
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-144435, CVE-2026-145717, CVE-2026-129557
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
F5 security advisory (AV26-1249) Serial number: AV26-1249 Date: December 9, 2026 As of December 9, 2026, F5 is affected by vulnerabilities in the following products: BIG-IP Prior to 21.1.0.4.0.48.3-EHF BIG-IP APM Multiple versions NGINX Gateway Fabric Prior to 2.9.2 F5 AI Guardrails and Red Team Prior to 10.160.5.1 F5 has indicated that CVE-2026-144435 and CVE-2026-145717 have been exploited. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. K000163948: NGINX Gateway Fabric vulnerability CVE-2026-129557 K000163963: BIG-IP APM vulnerability CVE-2026-145717 K000163962: F5 AI Guardrails and Red Team vulnerability CVE-2026-144435 MyF5 New and Updated Articles Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: F5 security advisory (AV26-1249)
  - Published: 2026-12-09T19:06:39+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/f5-security-advisory-av26-1249

### Cluster a1da64a9f7 — score 15

- Title: Adobe security advisory (AV26-1248)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T18:59:20+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/adobe-security-advisory-av26-1248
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
Adobe security advisory (AV26-1248) Serial number: AV26-1248 Date: December 9, 2026 As of December 8, 2026, Adobe is affected by vulnerabilities in the following product: Adobe ColdFusion 2025 Prior to or equal to 2025.14 Adobe ColdFusion 2023 Prior to or equal to 2023.26 Adobe Experience Manager (AEM) Cloud Service (CS) Prior to or equal to 2026.10.29023 Adobe Experience Manager (AEM) 6.5 Prior to or equal to Service Pack 26 Adobe Experience Manager (AEM) 6.5 LTS Prior to or equal to Service Pack 3 Adobe eMudhra-related certificate trust issues Multiple applications and versions Adobe Illustrator 2027 Prior to or equal to 31.0 Adobe Illustrator Prior to or equal to 29.8.11 Adobe Commerce Multiple applications and versions Adobe Bridge Prior to or equal to 17.0 Adobe Bridge (LTS) Prior to or equal to 16.0.8 Adobe Experience Manager Forms 6.5 (JEE) Prior to or equal to Service Pack 25 Adobe Experience Manager Forms 6.5 LTS (JEE) Prior to or equal to Service Pack 3 Adobe Dreamweaver Prior to or equal to 21.8.2 Adobe InCopy Prior to or equal to 22.0 Adobe InCopy (LTS) Prior to or equal to 20.5.5 Adobe Acrobat Prior to or equal to 26.003.22182 Acrobat Reader Prior to or equal to 26.003.22182 Acrobat 2024 Prior to or equal to 24.001.30429 Adobe InDesign Prior to or equal to 22.0 Adobe InDesign (LTS) Prior to or equal to 20.5.5 The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Adobe Security Bulletins and Advisories Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Adobe security advisory (AV26-1248)
  - Published: 2026-12-09T18:59:20+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/adobe-security-advisory-av26-1248

### Cluster 6c4aa1f8ae — score 15

- Title: Erlang security advisory (AV26-1247)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T18:51:24+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/erlang-security-advisory-av26-1247
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: GitHub
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: GitHub
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Erlang security advisory (AV26-1247) Serial number: AV26-1247 Date: December 9, 2026 As of December 9, 2026, Erlang is affected by vulnerabilities in the following product: OTP Multiple versions The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Security Advisories · erlang/otp · GitHub Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Erlang security advisory (AV26-1247)
  - Published: 2026-12-09T18:51:24+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/erlang-security-advisory-av26-1247

### Cluster eb4a45f4e3 — score 15

- Title: Google security advisory (AV26-1246)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T18:45:00+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1246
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
Google security advisory (AV26-1246) Serial number: AV26-1246 Date: December 9, 2026 As of December 8, 2026, Google is affected by vulnerabilities in the following product: Stable Channel Chrome for Desktop Prior to 159.0.8154.58/59 (Windows/Mac), and 159.0.8154.58 (Linux) The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Google Chrome Security Advisory Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Google security advisory (AV26-1246)
  - Published: 2026-12-09T18:45:00+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1246

### Cluster 51f7838335 — score 15

- Title: MongoDB security advisory (AV26-1245)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T18:39:48+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/mongodb-security-advisory-av26-1245
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Atlassian Jira
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: Atlassian Jira
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
MongoDB security advisory (AV26-1245) Serial number: AV26-1245 Date: December 9, 2026 As of December 8, 2026, MongoDB is affected by vulnerabilities in the following product: MongoDB Server Prior to 7.0.50 Prior to 8.0.40 Prior to 8.3.18 Prior to 9.0.9 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Enforce inherited authentication restrictions for roles embedded in X.509 certificates - MongoDB Jira Enforce inherited authentication restrictions for X.509 certificate roles on mongos (v8.0, v7.0) - MongoDB Jira MongoDB Alerts Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: MongoDB security advisory (AV26-1245)
  - Published: 2026-12-09T18:39:48+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/mongodb-security-advisory-av26-1245

### Cluster df4e7a1848 — score 15

- Title: WatchGuard security advisory (AV26-1244)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T18:32:23+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/watchguard-security-advisory-av26-1244
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
WatchGuard security advisory (AV26-1244) Serial number: AV26-1244 Date: December 9, 2026 As of December 8, 2026, WatchGuard is affected by vulnerabilities in the following products: Fireware OS Prior to 12.12.5 Prior to 12.5.23 Prior to 2026.5 WatchGuard System Manager Prior to 2026.5 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Fireware OS Server-Side Request Forgery in WebFTP Proxy Allows Connections to Internal Network Addresses Fireware OS Missing Input Validation in FTP Proxy Allows Data Channel Redirection WatchGuard System Manager Authentication Bypass in Management Server Allows Unauthenticated Privileged Actions WatchGuard System Manager Injection in Management Server Allows Administrator Account Creation Fireware OS Pre-Authentication Heap Overflow in IKEv2 EAP-MSCHAPv2 Allows Remote Code Execution WatchGuard Security Advisories Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: WatchGuard security advisory (AV26-1244)
  - Published: 2026-12-09T18:32:23+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/watchguard-security-advisory-av26-1244

### Cluster 8ba25d556e — score 15

- Title: Microsoft security advisory – December 2026 monthly rollup (AV26-1243) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-09T18:11:14+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-december-2026-monthly-rollup-av26-1243
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Azure
- cve_ids: CVE-2026-142748
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: Azure
- cve_ids: CVE-2026-142748
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Microsoft security advisory – December 2026 monthly rollup (AV26-1243) – Update 1 Serial number: AV26-1243 Date: December 8, 2026 Updated: December 9, 2026 As of December 8, 2026, Microsoft is affected by vulnerabilities in the following products: .NET 10.0 .NET 11.0 Azure API Management (APIM) Azure Center for SAP Solutions Azure CycleCloud Azure DevOps Azure Functions Azure Portal Azure SQL Database Azure Storage Blobs client library for .NET Microsoft 365 Apps for Enterprise Microsoft Authentication Library (MSAL) Microsoft Authenticator for Android Microsoft Copilot Microsoft Defender for Endpoint EDR sensor Microsoft Defender for Identity Microsoft Dynamics 365 Microsoft Entra Connect Microsoft Exchange Online Microsoft Exchange Server Subscription Edition RTM Microsoft Identity Manager Microsoft Office 2016 Microsoft Office 2019 Microsoft Office 365 Microsoft Office LTSC Microsoft Office LTSC 2021 Microsoft Office LTSC 2024 Microsoft Office for Android Microsoft SQL Server 2017 Microsoft SQL Server 2019 Microsoft SQL Server 2022 Microsoft SQL Server 2025 Microsoft SQL Server Integration Services Microsoft SharePoint Online Microsoft SharePoint Server Subscription Edition Microsoft Teams SDK Microsoft Tunnel VPN Gateway Microsoft Visual Studio 2017 Microsoft Visual Studio 2019 Microsoft Visual Studio 2022 Microsoft Visual Studio 2026 Office Online Server RD Core Linux SDK Visual Studio Code Windows 10 Version 1607 Windows 10 Version 1809 Windows 10 Version 21H2 Windows 10 Version 22H2 Windows 11 Version 23H2 Windows 11 Version 24H2 Windows 11 Version 25H2 Windows 11 Version 26H1 Windows 11 Version 26H2 Windows 11 version 26H1 Windows App Client for Windows Desktop Windows App for Mac Windows Server 2012 Windows Server 2012 R2 Windows Server 2016 Windows Server 2019 Windows Server 2022 Windows Server 2025 Windows Subsystem for Linux (WSL2) Update 1 On December 9, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-142748 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. December 2026 Security Updates CISA KEV: CVE-2026-142748 Date modified: 2026-12-09
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Microsoft security advisory – December 2026 monthly rollup (AV26-1243) – Update 1
  - Published: 2026-12-09T18:11:14+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-december-2026-monthly-rollup-av26-1243

### Cluster c71aa79247 — score 15

- Title: PAN-SA-2026-0016 Chromium: Monthly Vulnerability Update (December 2026) (Severity: HIGH)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/PAN-SA-2026-0016
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-125342, CVE-2026-125343, CVE-2026-125344, CVE-2026-125345, CVE-2026-125347
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-125342, CVE-2026-125343, CVE-2026-125344, CVE-2026-125345, CVE-2026-125347
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / PAN-SA-2026-0016 PAN-SA-2026-0016 Chromium: Monthly Vulnerability Update (December 2026) Urgency MODERATE 0 4 7 9 10 Severity 7.6 · HIGH Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density DIFFUSE Attack Vector NETWORK Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction ACTIVE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required NONE Subsequent Confidentiality HIGH Subsequent Integrity HIGH Subsequent Availability HIGH JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered externally Description Palo Alto Networks incorporated the following Chromium security fixes into our products: https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01734282054.html https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_01699533288.html https://chromereleases.googleblog.com/2026/11/stable-channel-update-for-desktop_018223192.html CVE Summary CVE-2026-125342 Uninitialized resource in GPU CVE-2026-125343 Buffer overflow in Compositing CVE-2026-125344 Type confusion in V8 CVE-2026-125345 Uninitialized resource in WebGL CVE-2026-125347 Incorrect authorization in FileSystem CVE-2026-125348 Out of bounds write in GPU CVE-2026-125349 Uninitialized resource in GPU CVE-2026-125350 Use after free in XML CVE-2026-126840 Out of bounds write in Network CVE-2026-126841 Out of bounds read in Skia CVE-2026-126842 Use after free in ANGLE CVE-2026-126843 Type confusion in Turbolev CVE-2026-126844 Uninitialized resource in Skia CVE-2026-126845 Uninitialized resource in GPU CVE-2026-126846 Use after free in Skia CVE-2026-126847 Type confusion in V8 CVE-2026-126848 Uninitialized resource in Skia CVE-2026-126849 Type confusion in V8 CVE-2026-126850 Incorrect authorization in SiteIsolation CVE-2026-126851 Use after free in Accessibility CVE-2026-126852 Use after free in MediaStream CVE-2026-126853 Uninitialized resource in Skia CVE-2026-126854 Incorrect authorization in Layout CVE-2026-126855 Missing authorization in ImageCapture CVE-2026-126856 Incomplete cleanup in Cache CVE-2026-126857 Out of bounds read in Skia CVE-2026-126858 Uninitialized resource in ANGLE CVE-2026-126859 Link following in FileSystem CVE-2026-126860 Incorrect authorization in FileSystem CVE-2026-126861 Use after free in Media CVE-2026-126862 Improper input validation in Core CVE-2026-126863 Use after free in HTML CVE-2026-126864 Use after free in V8 CVE-2026-126865 Use after free in DOM CVE-2026-126866 Incorrect authorization in Extensions CVE-2026-126867 Use after free in Browser CVE-2026-126868 Type confusion in V8 CVE-2026-126869 Use after free in Frames CVE-2026-126870 Uninitialized resource in ANGLE CVE-2026-126871 Out of bounds read in Skia CVE-2026-126872 Incorrect authorization in FileSystem CVE-2026-126873 Use after free in Extensions CVE-2026-126874 Type confusion in V8 CVE-2026-126875 Missing authorization in V8 CVE-2026-126876 Integer overflow in Skia CVE-2026-126877 Use after free in Dawn CVE-2026-126878 Information leak in Core CVE-2026-126879 Use after free in Layout CVE-2026-126880 Type confusion in V8 CVE-2026-126881 Improper initialization in Media CVE-2026-126882 Information leak in Skia CVE-2026-126883 Use after free in Core CVE-2026-126884 Out of bounds read in Skia CVE-2026-126885 Use after free in ServiceWorker CVE-2026-126886 Use after free in Frames CVE-2026-126887 Use after free in Animation CVE-2026-126888 Buffer overflow in Turbolev CVE-2026-126889 Off-by-one error in V8 CVE-2026-126890 Out of bounds read in Media CVE-2026-126891 Use after free in V8 CVE-2026-126892 Use after free in MediaStream CVE-2026-126893 Out of bounds write in V8 CVE-2026-126894 Out of bounds read in Skia CVE-2026-126895 Use after free in CSS CVE-2026-126896 Missing authorization in V8 CVE-2026-126897 Type confusion in V8 CVE-2026-126898 Uninitialized resource in Skia CVE-2026-126899 Use after
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: PAN-SA-2026-0016 Chromium: Monthly Vulnerability Update (December 2026) (Severity: HIGH)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/PAN-SA-2026-0016

### Cluster e8d2e066a5 — score 15

- Title: Path confusion vulnerability in GUI
- Source: Fortinet PSIRT (vendor_security_advisories)
- Published: 2026-12-09T07:00:00+00:00
- Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-280
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-142383
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-142383
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
CVSSv3 Score: 9.8 An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Revised on 2026-12-09 00:00:00
```

#### Full body

```
PSIRT Path confusion vulnerability in GUI Summary An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Version Affected Solution FortiWeb 8.0 8.0.2 through 8.0.5 Upgrade to 8.0.6 or above FortiWeb 7.6 7.6.5 through 7.6.9 Upgrade to 7.6.10 or above FortiWeb 7.4 7.4.10 through 7.4.12 Upgrade to 7.4.14 or above FortiWeb 7.2 7.2.12 Upgrade to 7.2.13 or above Acknowledgement Internally discovered and reported by Gwendal Guegniaud of the Fortinet Product Security team with the use of the frontier AI model: Claude Mythos. Virtual Patch No Timeline 2026-12-09: Initial publication IR Number FG-IR-26-280 Published Date Dec 9, 2026 Component GUI Severity Critical Discovered Internal Attack Type Unauthenticated Known Exploited No CVSSv3 Score 9.8 Impact Improper access control CVE ID CVE-2026-142383 Download CVRF CSAF
```

#### Corroborating sources (1)

- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Path confusion vulnerability in GUI
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-280
  - Summary: CVSSv3 Score: 9.8 An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Revised on 2026-12-09 00:00:00

### Cluster efaeb0549c — score 15

- Title: Cisco Finesse Server-Side Request Forgery Vulnerability
- Source: Cisco PSIRT (vendor_security_advisories)
- Published: 2026-12-03T13:30:20+00:00
- Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Finesse%20Server-Side%20Request%20Forgery%20Vulnerability%26vs_k=1
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-20362

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-20362
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-20362
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
A vulnerability in the web-based management interface of Cisco Finesse could allow an unauthenticated, remote attacker to conduct server-side request forgery (SSRF) attacks through an affected device. This vulnerability is due to improper input validation for specific HTTP requests. An attacker could exploit this vulnerability by sending a crafted HTTP request to an affected device. A successful exploit could allow the attacker to obtain limited sensitive information for services that are associated with the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS <br/>Security Impact Rating: High <br/>CVE: CVE-2026-20362
```

#### Full body

```
Home / Cisco Security / Security Advisories Cisco Security Advisory Cisco Finesse Server-Side Request Forgery Vulnerability High Advisory ID: cisco-sa-finesse-ssrf-mmSuyugS First Published: 2026 October 7 16:00 GMT Last Updated: 2026 December 3 13:30 GMT Version 1.2: Final Workarounds: No workarounds available Cisco Bug IDs: CSCwv36526 CVE-2026-20362 CWE-918 CVSS Score: Base 7.2 Click Icon to Copy Verbose Score CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:L/I:L/A:N/E:X/RL:X/RC:X CVE-2026-20362 CWE-918 Download CSAF Email Summary A vulnerability in the web-based management interface of Cisco Finesse could allow an unauthenticated, remote attacker to conduct server-side request forgery (SSRF) attacks through an affected device. This vulnerability is due to improper input validation for specific HTTP requests. An attacker could exploit this vulnerability by sending a crafted HTTP request to an affected device. A successful exploit could allow the attacker to obtain limited sensitive information for services that are associated with the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS Affected Products Vulnerable Products This vulnerability affects Cisco Finesse, regardless of device configuration. The following Cisco products that may be bundled with Cisco Finesse are also affected by this vulnerability: Packaged Contact Center Enterprise (Packaged CCE) Unified Contact Center Enterprise (Unified CCE) Unified Contact Center Express (Unified CCX) For information about which Cisco software releases are vulnerable, see the Fixed Software section of this advisory. Products Confirmed Not Vulnerable Only products listed in the Vulnerable Products section of this advisory are known to be affected by this vulnerability. Cisco has confirmed that this vulnerability does not affect Cisco Unified Intelligence Center. Workarounds There are no workarounds that address this vulnerability. Fixed Software Cisco considers any workarounds and mitigations (if applicable) to be temporary solutions until an upgrade to a fixed software release is available. To remediate this vulnerability and avoid future exposure as described in this advisory, Cisco strongly recommends that customers upgrade to the fixed software indicated in this advisory. Fixed Releases In the following tables, the left column lists Cisco software releases. The right column indicates whether a release is affected by the vulnerability that is described in this advisory and the first release that includes the fix for this vulnerability. Customers are advised to upgrade to an appropriate fixed software release as indicated in this section. Cisco Finesse Release First Fixed Release 12.5 and earlier Migrate to a fixed release. 12.6 12.6(2) ES09 15.0 15.0(1) SU2 ES1 Cisco Unified CCX Release First Fixed Release 12.5 and earlier Migrate to a fixed release. 15.0 15.0(1) SU1 Customers who are using Cisco Packaged CCE or Unified CCE must upgrade the Cisco Finesse component to address this vulnerability. The Cisco Product Security Incident Response Team (PSIRT) validates only the affected and fixed release information that is documented in this advisory. Exploitation and Public Announcements The Cisco PSIRT is aware that a public announcement is available for the vulnerability that is described in this advisory. The Cisco PSIRT is not aware of any malicious use of the vulnerability that is described in this advisory. Source Cisco would like to thank Noah King and Brandon Peterson of Horizon3 for reporting this vulnerability. Cisco Security Vulnerability Policy To learn about Cisco security vulnerability disclosure policies and publications, see the Security Vulnerability Policy . This document also contains instructions for obtaining fixed software and re
```

#### Corroborating sources (1)

- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco Finesse Server-Side Request Forgery Vulnerability
  - Published: 2026-12-03T13:30:20+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Finesse%20Server-Side%20Request%20Forgery%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the web-based management interface of Cisco Finesse could allow an unauthenticated, remote attacker to conduct server-side request forgery (SSRF) attacks through an affected device. This vulnerability is due to improper input validation for specific HTTP requests. An attacker could exploit this vulnerability by sending a crafted HTTP request to an affected device. A successful exploit could allow the attacker to obtain limited sensitive information for services that are associated with the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-finesse-ssrf-mmSuyugS <br/>Security Impact Rating: High <br/>CVE: CVE-2026-20362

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
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, ransomware_extortion
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
The Redwire extortion group emailed directly, while Liberty Mutual investigates a vendor that handled insurance claim photos in its app.
```

#### Full body

```
Data breaches , News Hackers claim they leaked Liberty Mutual customers’ home photos by Pieter Arntz | December 7, 2026 In this article Redwire emailed some Liberty Mutual customers claiming it leaked their insurance records and home photos You may be affected if you submitted claim photos through Liberty Mutual’s app If you get one of these emails, don’t reply, click links, or download files Extortion group Redwire is emailing Liberty Mutual customers directly, claiming it leaked their home insurance records and photos of their homes. Liberty Mutual confirmed it’s investigating a security incident involving a third-party vendor. It hasn’t confirmed what was taken or how many people are affected. Last week, we reported that the group sent similar emails to patients of mental health provider LifeStance. Liberty Mutual told BleepingComputer that the vendor handles photo uploads for homeowners’ insurance claims in its mobile app. The company says the incident is limited to customers who used that service to submit photos. Photos sent by text or email were unaffected. There was no operational impact on its systems, and it has suspended access to the vendor’s service in the app. Redwire claims the stolen records contain names, home addresses, property details and conditions, and claim information. They group also claims it stole photos of home interiors, exteriors, and roofs taken during the home-scan process. Liberty Mutual Insurance Company is a US-based diversified global insurer. It offers a wide range of insurance products around the world. Redwire is a relatively new group. It has named four organizations on its leak site, including Liberty Mutual and LifeStance. Screenshot taken at the time of writing “Today we are leaking the following data (47 GB compressed): 165,014 insurance project records with customer names, home addresses, property details, conditions, and claim information 257,063 customer home photos, interiors, exteriors, roofs, and property documentation.” An earlier listing gave Liberty Mutual 48 hours to contact the group. Redwire claims it had already contacted the insurer privately and received no response. Redwire claims companies that pay will receive deletion logs containing SHA-256 hashes and timestamps, a vulnerability report detailing how the hackers gained access, and, if needed, a copy of the stolen data. The emails seen by BleepingComputer direct customers to the leak site without demanding payment. Emailing customers directly appears to be another way to put pressure on the insurer. How to stay safe We suggest checking Liberty Mutual’s website for updates and being skeptical of messages that appear to come from the company. Look for unfamiliar sender addresses or strange links, and be especially wary of urgent requests for money or personal information. A few other things to keep in mind: Treat any email about this breach carefully. Don’t reply, click links, or download files. Go directly to Liberty Mutual’s official website or app for updates. Watch for targeted phishing. If the data was leaked as Redwire claims, scammers could use details about your home or insurance claim to make their messages more convincing. Consider setting up identity and credit monitoring. Identity monitoring can alert you if it finds your personal information online. Credit monitoring can alert you to changes on your credit report, such as a new account you don’t recognize. Let’s face it, an incognito window can only do so much. Breaches, dark web trading, credit fraud. Malwarebytes Identity Theft Protection monitors for all of it, alerts you fast, and comes with identity theft insurance. SHARE THIS ARTICLE About the author Pieter Arntz Malware Intelligence Researcher Was a Microsoft MVP in consumer security for 12 years running. Can speak four languages. Smells of rich mahogany and leather-bound books. LATEST ARTICLES Bugs Chrome update fixes six critical vulnerabilities December 9, 2026 Google’s December 8 Chrome update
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
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, ransomware_extortion
- affected_industries: financial_services
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng
- affected_industries: financial_services
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
The mental health provider confirmed a breach at one of its vendors and is urging patients to avoid links in the emails.
```

#### Full body

```
Data breaches , News Extortion gang emails LifeStance patients a link to leaked data by Pieter Arntz | December 4, 2026 In this article Hackers emailed some LifeStance patients directly with links to leaked data The leak included contact details and, in some cases, appointment dates and provider names If you get one of these emails, don’t reply, click links, or download files Some patients of LifeStance Health, a large US mental health provider, found an unwelcome email in their inboxes this week from an extortion group calling itself Redwire. The group said it had stolen about 2.1 million patient records and linked to a site where the data could be downloaded. LifeStance confirmed a breach at a vendor and is still investigating how many patients were affected. LifeStance says a third party gained unauthorized access to some LifeStance data stored on a vendor’s systems. The company says the breach appears to have been confined to a third-party patient engagement vendor, which had no access to LifeStance’s electronic health records system. LifeStance believes the data included patient names, phone numbers, and email addresses, plus “other limited data elements.” So far, it has found no indication that Social Security numbers, insurance policy numbers, financial data, or electronic health records were involved. The investigation is ongoing. LifeStance says patients can continue to receive care as usual. LifeStance Health is a US-based mental health provider. Its online platform helps therapists and other mental health providers manage their practices and collect patients’ personal and billing information. It also offers a portal where patients can check their records. LifeStance’s website says its software is used by more than 8,000 providers across the United States, so the breach potentially affects a lot of people. The Redwire hacking group claims it stole over 2 million records. It also lists 357,000 survey responses, 279,500 patient reviews, 8,700 customer tickets, and 245,000 business location records. TechCrunch saw a copy of the data and verified a portion against public records. It contained names, email addresses, phone numbers, and referral sources. Some records included the name of the patient’s mental health provider. LifeStance says it has found no indication that insurance policy numbers were involved. However, Redwire claims it obtained patients’ insurance carrier names and appointment dates. How to stay safe LifeStance runs more than 575 in-person clinics in 35 states, plus online services. Even without clinical records, a list tying someone’s name, phone number, and email address to a mental health provider is valuable to scammers. Reviews and support tickets can add context that makes a phishing message more convincing. TechCrunch reported that the emails appeared to come from compromised email accounts. In the message, Redwire claimed it had asked LifeStance for payment to keep the files private and that the company hadn’t paid. Awareness is important, because forewarned is forearmed. You may receive an email from Redwire. The emails reported so far appear to have come from hacked email accounts. LifeStance says some patients have received messages with links to download the data. It advises against clicking links or downloading anything from these messages. It also says it won’t ask for sensitive information in unsolicited calls, texts, or emails. Don’t reply to these messages. For updates, go directly to the official online notice . Watch for follow-up phishing emails that use details from the breach to make them more believable. If you’re unsure whether a message is a scam, the free Malwarebytes Scam Guard can help you assess it and decide what to do next. Let’s face it, an incognito window can only do so much. Breaches, dark web trading, credit fraud. Malwarebytes Identity Theft Protection monitors for all of it, alerts you fast, and comes with identity theft insurance. SHARE THIS ARTICLE About the author
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Extortion gang emails LifeStance patients a link to leaked data
  - Published: 2026-12-04T15:52:15+00:00
  - Link: https://www.malwarebytes.com/blog/data-breaches/2026/12/extortion-gang-emails-lifestance-patients-a-link-to-leaked-data
  - Summary: The mental health provider confirmed a breach at one of its vendors and is urging patients to avoid links in the emails.

### Cluster 049a673780 — score 14

- Title: What AI-scale vulnerability discovery means for preemptive cyber defense
- Source: Silent Push (threat_research_primary)
- Published: 2026-12-03T20:26:58+00:00
- Link: https://www.silentpush.com/blog/ai-vulnerability-discovery-preemptive-cyber-defense/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: Anthropic/Claude
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_products: Anthropic/Claude
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_primary_research

#### Summary

```
AI vulnerability discovery pushed CVE disclosures past 100,000 in 2026. Here is what Gartner, the FBI and CISA are saying, and how preemptive cyber defense finds attack infrastructure while it is still being built. The post What AI-scale vulnerability discovery means for preemptive cyber defense appeared first on Silent Push .
```

#### Full body

```
What AI-scale vulnerability discovery means for preemptive cyber defense Preemptive Cyber Defense Blog December 3, 2026 Charlotte Mackie Pawson Key takeaways CVE volume more than doubled in 2026: disclosures passed 100,000, and under 1% of them carry confirmed exploitation. Gartner has moved its position: volume-driven patching is obsolete, patch speed is a vanity metric, and security leaders should work to a maximum tolerable exposure time instead. The AI-driven intrusions used no CVEs: the activity the FBI and CISA warned about in November ran on exposed services, leaked credentials and cloud misconfigurations. Attack infrastructure is set up before a campaign: domains, hosting and command and control are put in place first, and they are visible on the public internet. Silent Push tracks AOF infrastructure during setup: dedicated AOF feeds cover ARTEX and other agentic offensive frameworks, including consoles that operators have renamed. How much did AI vulnerability discovery increase CVE volume in 2026? Frontier AI models have made vulnerability discovery cheap enough to run at scale. CVE disclosures passed 100,000 in 2026, more than double the 2025 total, yet the share with confirmed exploitation stayed under 1% . CISA added 302 vulnerabilities to its Known Exploited Vulnerabilities catalog over the same period, compared with 245 across the whole of 2025. Source: Black Kite, Vulnerabilities Hit 100,000 (November 2026) Anthropic reported in May 2026 that Claude Mythos Preview had identified more than 23,000 potential vulnerabilities across more than 1,000 open source projects, and external security firms who reviewed a sample of those findings confirmed most of what they looked at. For most teams, that adds a lot of triage work for little gain, since so few of the new findings are ever exploited. The practical questions are whether a given vulnerability affects you, and whether anyone is preparing to use it against you. Defenders are already adjusting how they prioritize. The SANS 2026 Exposure Management Survey found that 44% of organizations now put asset criticality and known exploit availability at the top of their prioritization factors, effectively level with CVSS severity at 43%. The same survey found most organizations pull findings from six or more systems, and few have centralized that data. Why don’t CVSS and EPSS scores show whether an attacker is targeting you? CVSS describes a flaw in isolation, and EPSS estimates the probability that someone exploits it. Exploit feeds and the KEV catalog add whether a vulnerability has been used somewhere. None of these show whether an actor with an interest in your sector is setting up infrastructure to use it. Most of the year’s CVEs were never scored under CVSS at all , and thousands of the ones that were scored are rated high or critical. The time available to work through them has also shortened. The 2026 Microsoft Digital Defense Report puts the disclosure-to-exploitation window at single-digit days for the vulnerabilities attackers use. Exposure management tells you which assets you own and which are reachable. Signs that an actor is preparing to target you show up elsewhere, in the domains, hosting and certificates they set up before a campaign. Tracking that infrastructure is what preemptive cyber defense does. What does Gartner recommend for CVE overload in 2026? Gartner has published several notes on this. An August 2026 note on frontier AI and vulnerability management says that frontier AI models have rendered traditional volume-driven patching obsolete, that how fast we patch is now a vanity metric, and that strategies should focus on maximum tolerable exposure time through threat-aware prioritization. An October 2026 note on exposure management for the AI era tells security leaders to move beyond dogmatic patch counts and static SLAs. In a First Take published in October , Gartner advised organizations to establish a preemptive exposure management mindset, reas
```

#### Corroborating sources (1)

- **Silent Push** (threat_research_primary)
  - Title: What AI-scale vulnerability discovery means for preemptive cyber defense
  - Published: 2026-12-03T20:26:58+00:00
  - Link: https://www.silentpush.com/blog/ai-vulnerability-discovery-preemptive-cyber-defense/
  - Summary: AI vulnerability discovery pushed CVE disclosures past 100,000 in 2026. Here is what Gartner, the FBI and CISA are saying, and how preemptive cyber defense finds attack infrastructure while it is still being built. The post What AI-scale vulnerability discovery means for preemptive cyber defense appeared first on Silent Push .

### Cluster abb4896c71 — score 14

- Title: Vulnerabilities in SDMC NME5410_MESH router software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-08T12:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-141248/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-141248, CVE-2026-141251

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-141248, CVE-2026-141249, CVE-2026-141250, CVE-2026-141251
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-141248, CVE-2026-141251, CVE-2026-141249, CVE-2026-141250
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 4 vulnerabilities (from CVE-2026-141248 to CVE-2026-141251) found in SDMC NME5410_MESH router software.
```

#### Full body

```
Vulnerabilities in SDMC NME5410_MESH router software 08 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-141248 Publication date 08 December 2026 Vendor SDMC Product NME5410_MESH Vulnerable versions All before S09.44.03.105 Vulnerability type (CWE) Weak Authentication ( CWE-1390 ) Report source Report to CERT Polska CVE ID CVE-2026-141249 Publication date 08 December 2026 Vendor SDMC Product NME5410_MESH Vulnerable versions All before S09.44.03.105 Vulnerability type (CWE) Improper neutralization of input during web page generation ('cross-site scripting') ( CWE-79 ) Report source Report to CERT Polska CVE ID CVE-2026-141250 Publication date 08 December 2026 Vendor SDMC Product NME5410_MESH Vulnerable versions All before S09.44.03.105 Vulnerability type (CWE) Improper neutralization of special elements used in an OS command ('OS command injection') ( CWE-78 ) Report source Report to CERT Polska CVE ID CVE-2026-141251 Publication date 08 December 2026 Vendor SDMC Product NME5410_MESH Vulnerable versions All before S09.44.03.105 Vulnerability type (CWE) Improper neutralization of input during web page generation ('cross-site scripting') ( CWE-79 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in SDMC NME5410_MESH router software and participated in coordination of their disclosure. The vulnerability CVE-2026-141248 : SDMC NME5410_MESH router is vulnerable to an authentication bypass in the management access control. The device accepts a null session identifier as a valid unauthenticated session with extensive permissions. An attacker on the local network can access both the management API and the web UI without providing any credentials, gaining unauthenticated access to privileged management functionality on the device. The vulnerability CVE-2026-141249 : SDMC NME5410_MESH router is vulnerable to Stored Cross-Site Scripting in the parental controls feature. An attacker with admin privileges on the local network can submit an arbitrary JSON-RPC POST request to persist JavaScript inside a parental control rule. When an administrator opens the parental control list, the injected script executes in the victim's browser, which may lead to session abuse or actions being performed as the administrator. The vulnerability CVE-2026-141250 : SDMC NME5410_MESH router is vulnerable to unauthenticated OS command injection in the diagnostic ping functionality. The user-controlled address value is passed to the system shell without proper sanitization. An attacker with admin privileges on the same local network can send a JSON-RPC request with a crafted address value containing shell metacharacters to inject arbitrary OS commands, which are executed as root. This allows the attacker to read sensitive files and fully compromise the device. The vulnerability CVE-2026-141251 : SDMC NME5410_MESH router is vulnerable to Stored Cross-Site Scripting in in the MAC access control functionality. An attacker with admin privileges on the local network can submit a MAC access control rule with a crafted deviceName value to inject persistent JavaScript into the admin interface. When an administrator opens the MAC control list in the web UI, the injected script executes in the victim's browser, which may lead to session abuse or actions being performed as the administrator. Critically, because the device accepts a null ubus session identifier as a valid session (CVE-2026-141248), no authentication is required to exploit these vulnerabilities. These issues were fixed in version S09.44.03.105. Credits We thank u0k1k for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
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
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-40554, CVE-2026-40555

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-40554, CVE-2026-40555
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-40554, CVE-2026-40555
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 2 vulnerabilities (CVE-2026-40554 and CVE-2026-40555) found in Quick.CMS software.
```

#### Full body

```
Vulnerabilities in Quick.CMS software 08 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-40554 Publication date 08 December 2026 Vendor OpenSolution Product Quick.CMS Vulnerable versions All through 6.8 Vulnerability type (CWE) Improperly Controlled Modification of Dynamically-Determined Object Attributes ( CWE-915 ) Report source Report to CERT Polska CVE ID CVE-2026-40555 Publication date 08 December 2026 Vendor OpenSolution Product Quick.CMS Vulnerable versions All through 6.8 Vulnerability type (CWE) External Control of System or Configuration Setting ( CWE-15 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in Quick.CMS software and participated in coordination of their disclosure. The vulnerability CVE-2026-40554 : Quick.CMS is vulnerable to Unrestricted Mass Assignment in the Settings module. The application processes the entire $_POST superglobal when saving settings and passes all userâsupplied key-value pairs to the configuration writer with only minimal blacklist of disallowed fields. As a result, an authenticated administrator can submit arbitrary parameter names that overwrite securityâsensitive configuration options stored in executable PHP configuration files. The vulnerability CVE-2026-40555 : Quick.CMS improperly restricts updates to executable PHP configuration files. The configuration writer blindly applies attackerâcontrolled key names to overwrite matching config entries in PHP files, without validating whether those configuration options are safe or intended to be modified. Although values are sanitized for syntax, the semantic meaning of the configuration can be altered to weaken security boundaries. When chained with CVE-2026-40554 this vulnerability allows to manipulate config variables to accept upload of dangerous filetypes (e.g. .php) which may lead to execution of arbitrary PHP code uploaded by an authenticated administrator. These issues affect all software versions. VENDOR NOTE: The vendor does not plan to implement a fix due to the very low risk of exploitation and the negative impact on system flexibility and extension compatibility. Additional protection can be achieved by disabling configuration saving through the administration panel. Credits We thank Arkadiusz Marta for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in Quick.CMS software
  - Published: 2026-12-08T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-40554/
  - Summary: CERT Polska has received a report about 2 vulnerabilities (CVE-2026-40554 and CVE-2026-40555) found in Quick.CMS software.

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

### Cluster bcd24745d5 — score 14

- Title: Vulnerabilities in Node.js and Brotli Affecting Cisco Products: October 2026
- Source: Cisco PSIRT (vendor_security_advisories)
- Published: 2026-12-09T18:24:24+00:00
- Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-oct2026-node-js-Jj3SQ19u?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20Node.js%20and%20Brotli%20Affecting%20Cisco%20Products:%20October%202026%26vs_k=1
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-105482, CVE-2026-105483, CVE-2026-106069, CVE-2026-111497

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-105482, CVE-2026-105483, CVE-2026-106069, CVE-2026-111497
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-111497, CVE-2026-105482, CVE-2026-105483, CVE-2026-106069
- content_type: news_report
- confidence_tier: tier_5_chatter

#### Summary

```
On October 21, 2026, Node.js announced the availability of fixes for multiple vulnerabilities across the following supported release lines: 22.x, 24.x, and 26.x. These vulnerabilities impact critical operations such as the Brotli decoder, DNS resolution, and TLS certificate validation. The vulnerabilities pose risks for remote code execution and traffic interception. For more information, see Node.js Security Release . The following vulnerabilities have a Security Impact Rating (SIR) of High and are addressed in this advisory: CVE-2026-111497 - Brotli decoder out-of-bounds write; potential remote code execution CVE-2026-105482 - DNS resolution truncation involving embedded NUL characters CVE-2026-105483 - TLS hostname validation bypass using fullwidth IP digits CVE-2026-106069 - TLS hostname validation bypass with noncanonical IP addresses For information about Splunk products and offerings, including AppDynamics, see Vulnerabilities in Node.js (CVE-2026-111497, CVE-2026-105482, CVE-20
```

#### Corroborating sources (1)

- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Vulnerabilities in Node.js and Brotli Affecting Cisco Products: October 2026
  - Published: 2026-12-09T18:24:24+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-oct2026-node-js-Jj3SQ19u?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20Node.js%20and%20Brotli%20Affecting%20Cisco%20Products:%20October%202026%26vs_k=1
  - Summary: On October 21, 2026, Node.js announced the availability of fixes for multiple vulnerabilities across the following supported release lines: 22.x, 24.x, and 26.x. These vulnerabilities impact critical operations such as the Brotli decoder, DNS resolution, and TLS certificate validation. The vulnerabilities pose risks for remote code execution and traffic interception. For more information, see Node.js Security Release . The following vulnerabilities have a Security Impact Rating (SIR) of High and are addressed in this advisory: CVE-2026-111497 - Brotli decoder out-of-bounds write; potential remote code execution CVE-2026-105482 - DNS resolution truncation involving embedded NUL characters CVE-2026-105483 - TLS hostname validation bypass using fullwidth IP digits CVE-2026-106069 - TLS hostname validation bypass with noncanonical IP addresses For information about Splunk products and offerings, including AppDynamics, see Vulnerabilities in Node.js (CVE-2026-111497, CVE-2026-105482, CVE-20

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

### Cluster a45d130cf3 — score 14

- Title: CVE-2026-109458 Windows Parental Controls Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109458
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-109458 Windows Parental Controls Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109458
  - Summary: Out-of-bounds read in Windows Parental Controls allows an authorized attacker to elevate privileges locally.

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

### Cluster 1cb891a4c3 — score 14

- Title: CVE-2026-125568 Microsoft Defender for Identity Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125568
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-125568 Microsoft Defender for Identity Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125568
  - Summary: Uncontrolled recursion in Microsoft Defender for Identity allows an unauthorized attacker to deny service over a network.

### Cluster 73aaefb3ea — score 14

- Title: CVE-2026-135333 Microsoft Office SharePoint Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135333 Microsoft Office SharePoint Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333
  - Summary: Improper neutralization of input during web page generation (cross-site scripting) in Microsoft Office SharePoint allows an authorized attacker to elevate privileges over a network.

### Cluster 1a386af9e0 — score 14

- Title: CVE-2026-134145 PowerShellGet Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134145
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134145 PowerShellGet Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134145
  - Summary: Improper control of generation of code ('code injection') in PowerShellGet allows an authorized attacker to elevate privileges locally.

### Cluster 8f98bfe156 — score 14

- Title: CVE-2026-134146 Windows Remote Access Connection Manager Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134146
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134146 Windows Remote Access Connection Manager Information Disclosure Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134146
  - Summary: Exposure of sensitive system information to an unauthorized control sphere in Windows Remote Access Connection Manager allows an authorized attacker to disclose information locally.

### Cluster 3c21b3ff3b — score 14

- Title: CVE-2026-134147 Windows Smart Card Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134147
- Fetch status: not_attempted
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-134147

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134147, CVE-2026-135304, CVE-2026-144367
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134147 Windows Smart Card Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134147
  - Summary: Heap-based buffer overflow in Windows Smart Card allows an authorized attacker to elevate privileges with a physical attack.

### Cluster eb64e0b1ce — score 14

- Title: CVE-2026-134150 Microsoft Local Security Authority (LSA) Server Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134150
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134150 Microsoft Local Security Authority (LSA) Server Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134150
  - Summary: Improper access control in Microsoft Local Security Authority Server (lsasrv) allows an authorized attacker to elevate privileges over a network.

### Cluster 837ce02b22 — score 14

- Title: CVE-2026-134151 Windows Secure Socket Tunneling Protocol (SSTP) Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134151
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134151 Windows Secure Socket Tunneling Protocol (SSTP) Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134151
  - Summary: Missing release of resource after effective lifetime in Windows Secure Socket Tunneling Protocol (SSTP) allows an unauthorized attacker to deny service over a network.

### Cluster 91a3f4e7a0 — score 14

- Title: CVE-2026-134152 Windows Active Directory Lightweight Directory Services Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134152
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134152 Windows Active Directory Lightweight Directory Services Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134152
  - Summary: Improper restriction of communication channel to intended endpoints in Windows Active Directory Lightweight Directory Services allows an authorized attacker to elevate privileges locally.

### Cluster 3d7222d066 — score 14

- Title: CVE-2026-134156 Windows App Client for Windows Desktop Denial of Service Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-08T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134156
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-134156 Windows App Client for Windows Desktop Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134156
  - Summary: Concurrent execution using shared resource with improper synchronization ('race condition') in Windows Remote Desktop Services allows an authorized attacker to deny service over a network.
