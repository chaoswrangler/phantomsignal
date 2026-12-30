# PHANTOMSignal Briefing Packet

- Generated: 2026-12-30T07:59:51.677410+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 161
- Total items in window: 409
- Total clusters raw: 181
- Total clusters in packet: 80
- Dropped low score: 84
- Dropped overflow: 17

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
  - In window count: 2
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
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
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
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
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
  - In window count: 0
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Forcepoint X-Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/forcepoint/YTuM
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 1
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 1
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
  - Status: ok
  - Item count: 10
  - In window count: 0
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 6
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Epic Turla - The Lost Reports** (threat_research_primary)
  - URL: https://feeds.feedburner.com/EpicTurla-TheLostReports?format=xml
  - Status: ok
  - Item count: 4
  - In window count: 0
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
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 1
- **Akamai Security Intelligence and Threat Research** (threat_research_primary)
  - URL: https://feeds.feedburner.com/akamai/sitr
  - Status: ok
  - Item count: 21
  - In window count: 0
- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - URL: https://sed-cms.broadcom.com/rss/v1/blogs/rss.xml/221
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Infoblox** (threat_research_primary)
  - URL: https://blogs.infoblox.com/feed/
  - Status: parse_error
  - Item count: 0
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
  - In window count: 1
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
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 1
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 5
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
  - In window count: 12
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **CERT-UA** (government_authoritative)
  - URL: https://cert.gov.ua/api/articles/rss
  - Status: ok
  - Item count: 9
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
  - In window count: 0
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 1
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
- **CERT Poland** (government_authoritative)
  - URL: https://www.cert.pl/en/feed/
  - Status: ok
  - Item count: 100
  - In window count: 6
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 0
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 26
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
  - In window count: 0
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Black Hills Information Security** (detection_response_operations)
  - URL: https://www.blackhillsinfosec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **TrustedSec** (detection_response_operations)
  - URL: https://www.trustedsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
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
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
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
  - In window count: 0
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 0
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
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
- **German BfV (Verfassungsschutz)** (government_authoritative)
  - URL: https://www.verfassungsschutz.de/SiteGlobals/Functions/RSSNewsFeed/AlleMeldungen.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 91
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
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
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 13
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 1
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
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
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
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
- **Cyble** (ransomware_ecrime_financial_crime)
  - URL: https://cyble.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 12
- **Cyber Security News** (cyber_news_breach_reporting)
  - URL: https://cybersecuritynews.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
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
  - In window count: 3
- **WIRED - Security** (cyber_news_breach_reporting)
  - URL: https://www.wired.com/feed/category/security/latest/rss
  - Status: ok
  - Item count: 20
  - In window count: 6
- **Deutsche Telekom** (cyber_news_breach_reporting)
  - URL: https://www.telekom.com/service/rss/1714/feed.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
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
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **United Nations News** (policy_strategy_geopolitics)
  - URL: https://news.un.org/feed/subscribe/en/news/all/rss.xml
  - Status: ok
  - Item count: 1
  - In window count: 1
- **Foreign Affairs - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.foreignaffairs.com/feeds/topic/Geopolitics/rss.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 2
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
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 7
- **Russia Decoded - Podcast** (policy_strategy_geopolitics)
  - URL: https://media.rss.com/russian-news-decoded/feed.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 3
  - In window count: 3
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 5
  - In window count: 1
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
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
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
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
- **Reddit r/blueteamsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/blueteamsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 3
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
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
  - In window count: 3
- **Socket** (software_supply_chain)
  - URL: https://socket.dev/api/blog/feed.atom
  - Status: ok
  - Item count: 10
  - In window count: 2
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
  - In window count: 2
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
  - In window count: 2
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 0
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
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 1
- **IRONSCALES** (vendor_research_secondary)
  - URL: https://ironscales.com/threat-intelligence/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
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
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0

## Affinity groups (themes)

### web shell backdoor targeting Linux kernel
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 4
- Article count: 11
- Cohesion: 0.21
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: web_shell_backdoor
  - affected_industries: financial_services
  - affected_products: Linux kernel, GitHub
  - urgency_signals: preauth_unauth, critical_cvss
- Cluster IDs: a611821409, 714ee08086, b7e79ea5ed, eaaba2c294
- Links:
  - https://gbhackers.com/confusedtcp-14-year-old-linux-kernel-flaw/
  - https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html
  - https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html
  - https://www.openwall.com/lists/oss-security/2026/12/24/12#new_tab
  - https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html
  - https://www.securityweek.com/red-hat-investigating-ansible-galaxy-hack/
  - https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure
  - https://gbhackers.com/ansible-galaxy-breach/

### CVE-2026-149118 exploitation activity
- Anchor signal: CVE-2026-149118
- Theme key: cve-2026-149118
- Cluster count: 2
- Article count: 3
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
  - https://orca.security/resources/blog/cve-2026-149118-critical-unauthenticated-rce-in-apache-activemq-via-websocket-connector/
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html

### CVE-2026-137445 exploitation activity
- Anchor signal: CVE-2026-137445
- Theme key: cve-2026-137445
- Cluster count: 2
- Article count: 3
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
  - https://orca.security/resources/blog/cve-2026-149118-critical-unauthenticated-rce-in-apache-activemq-via-websocket-connector/
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html

### CVE-2026-149146 exploitation activity
- Anchor signal: CVE-2026-149146
- Theme key: cve-2026-149146
- Cluster count: 2
- Article count: 3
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
  - https://orca.security/resources/blog/cve-2026-149118-critical-unauthenticated-rce-in-apache-activemq-via-websocket-connector/
  - https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html

### CVE-2026-107101 exploitation activity
- Anchor signal: CVE-2026-107101
- Theme key: cve-2026-107101
- Cluster count: 2
- Article count: 2
- Cohesion: 0.439
- Shared strong signals: CVE-2026-107101
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day
  - cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
  - urgency_signals: zero_day, preauth_unauth
- Cluster IDs: 714ee08086, 3edf338593
- Links:
  - https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html
  - https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/

### CVE-2026-107105 exploitation activity
- Anchor signal: CVE-2026-107105
- Theme key: cve-2026-107105
- Cluster count: 2
- Article count: 2
- Cohesion: 0.439
- Shared strong signals: CVE-2026-107105
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day
  - cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
  - urgency_signals: zero_day, preauth_unauth
- Cluster IDs: 714ee08086, 3edf338593
- Links:
  - https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html
  - https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/

### CVE-2026-13403 exploitation activity
- Anchor signal: CVE-2026-13403
- Theme key: cve-2026-13403
- Cluster count: 2
- Article count: 2
- Cohesion: 0.439
- Shared strong signals: CVE-2026-13403
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day
  - cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
  - urgency_signals: zero_day, preauth_unauth
- Cluster IDs: 714ee08086, 3edf338593
- Links:
  - https://thehackernews.com/2026/12/attackers-exploit-3-critical-trellix-hx.html
  - https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/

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
- Cluster IDs: eaaba2c294, c5ff7daea1
- Links:
  - https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html
  - https://www.securityweek.com/red-hat-investigating-ansible-galaxy-hack/
  - https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure
  - https://gbhackers.com/ansible-galaxy-breach/
  - https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure
  - https://www.helpnetsecurity.com/2026/12/28/pathbreak-audit-aws-privilege-escalation/

### Microsoft Windows vulnerability activity
- Anchor signal: Microsoft Windows
- Theme key: microsoft-windows
- Cluster count: 2
- Article count: 2
- Cohesion: 0.22
- Shared strong signals: Microsoft Windows
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Microsoft Windows
  - urgency_signals: no_patch_yet
- Cluster IDs: e90ffbb007, 7ef77852ed
- Links:
  - https://www.watchguard.com/wgrd-red-cell/blog/red-cell-alert-halo2shell
  - https://thehackernews.com/2026/12/microsoft-warns-of-unpatched-smb-flaw.html

## Forward signals

### Novelty
- Novel cves: 5
  - CVE-2026-46422 (first seen via The Hacker News at 2026-12-30T05:18:45+00:00, cluster c4e12f04bb)
  - CVE-2026-157840 (first seen via GBHackers at 2026-12-30T05:48:59+00:00, cluster a611821409)
  - CVE-2026-136270 (first seen via Brandefense at 2026-12-30T04:13:43+00:00, cluster 1803cc69b5)
  - CVE-2026-126502 (first seen via GBHackers at 2026-12-30T06:23:08+00:00, cluster 7c9afa8793)
  - CVE-2026-107891 (first seen via Brandefense at 2026-12-30T05:23:03+00:00, cluster 7005e12aaf)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (2)
- **Google says hacker stole code from 2 Gemini AI models in data breach**
  - Cluster: 3eedbe7efc
  - Sources in window: 3
  - Window hours: 1.2
  - Cohort count: 2
- **CISA Adds Three Known Exploited Vulnerabilities to Catalog**
  - Cluster: a52d8b18c0
  - Sources in window: 3
  - Window hours: 2.8
  - Cohort count: 2

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2025-66414 + GitHub (cluster 7883e0b3f5, first observation: True)
- Pair: CVE-2025-66414 + npm (cluster 7883e0b3f5, first observation: True)
- Pair: CVE-2026-77359 + GitHub (cluster 7883e0b3f5, first observation: True)
- Pair: CVE-2026-77359 + npm (cluster 7883e0b3f5, first observation: True)
- Pair: CVE-2026-81735 + GitHub (cluster 7883e0b3f5, first observation: True)
- Pair: CVE-2026-81735 + npm (cluster 7883e0b3f5, first observation: True)
- Pair: CVE-2026-95855 + GitHub (cluster 7883e0b3f5, first observation: True)
- Pair: CVE-2026-95855 + npm (cluster 7883e0b3f5, first observation: True)
- Pair: CVE-2026-125615 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-139968 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-144980 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-152654 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-155261 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-156441 + SonicWall (cluster a52d8b18c0, first observation: True)
- Pair: CVE-2026-156442 + SonicWall (cluster a52d8b18c0, first observation: True)

### Drift (0)

### Persistence (4)
- actor_attribution: Cl0p (weeks observed: 9, cluster fd0ad145de)
- actor_attribution: Lazarus (weeks observed: 4, cluster d7e33e5409)
- cve_ids: CVE-2026-142748 (weeks observed: 3, cluster 2165a5e8e2)
- cve_ids: CVE-2026-138442 (weeks observed: 3, cluster 3edf338593)

### Tier inversion (10)
- **Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages**
  - Cluster: 7883e0b3f5
  - Primary source: The Hacker News
  - Strong signals: CVE-2025-66414, CVE-2026-77359, CVE-2026-81735, CVE-2026-95855
- **CVE-2026-122505 Windows EAP-TTLS Remote Code Execution Vulnerability**
  - Cluster: 35f308f107
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-122505, CVE-2026-69266, CVE-2026-69386, CVE-2026-69510, CVE-2026-69620, CVE-2026-70127, CVE-2026-70167, CVE-2026-71336, CVE-2026-71352, CVE-2026-72940, CVE-2026-72982, CVE-2026-85809, CVE-2026-85814, CVE-2026-88115
- **CVE-2018-8256 Microsoft PowerShell Remote Code Execution Vulnerability**
  - Cluster: 2e2db55b0b
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2018-8256, CVE-2026-111294
- **CVE-2026-142748 .NET Framework Remote Code Execution Vulnerability**
  - Cluster: 2165a5e8e2
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-142748
- **CVE-2026-69577 Microsoft Azure Attestation service and Device Health Attestation Service Information Disclosure Vulnerability**
  - Cluster: 17b9ae4fe8
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-62895, CVE-2026-69577
- **CVE-2026-122560 Windows Host Guardian Service Elevation of Privilege Vulnerability**
  - Cluster: 6796e2c09c
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-108403, CVE-2026-119872, CVE-2026-122560, CVE-2026-122920, CVE-2026-50333, CVE-2026-50451, CVE-2026-54115, CVE-2026-59127, CVE-2026-61359, CVE-2026-62688, CVE-2026-62695, CVE-2026-62701, CVE-2026-62748, CVE-2026-62783, CVE-2026-69283, CVE-2026-69301, CVE-2026-69314, CVE-2026-69331, CVE-2026-69368, CVE-2026-69447, CVE-2026-69532, CVE-2026-69582, CVE-2026-69617, CVE-2026-69619, CVE-2026-69720, CVE-2026-69841, CVE-2026-69875, CVE-2026-69896, CVE-2026-69898, CVE-2026-69918, CVE-2026-70054, CVE-2026-70583, CVE-2026-70584, CVE-2026-71334, CVE-2026-72934, CVE-2026-83634, CVE-2026-83650, CVE-2026-83830, CVE-2026-83895, CVE-2026-84018, CVE-2026-85829, CVE-2026-85834, CVE-2026-87709, CVE-2026-88134, CVE-2026-96016, CVE-2026-96912
- **CVE-2026-119856 Win32k Information Disclosure Vulnerability**
  - Cluster: 49fccbb96c
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-119825, CVE-2026-119856, CVE-2026-62703, CVE-2026-69572, CVE-2026-69591, CVE-2026-69618, CVE-2026-69675, CVE-2026-70294, CVE-2026-83904, CVE-2026-96921
- **Why CVE-2026-136270 Depends on More Than a glibc Version**
  - Cluster: 1803cc69b5
  - Primary source: Brandefense
  - Strong signals: CVE-2026-136270
- **CVE-2026-70252 Virtual Hard Disk (VHD) Miniport Driver Elevation of Privilege Vulernability**
  - Cluster: 0a764470b3
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-56172, CVE-2026-70252
- **CVE-2026-85318 Servicing Stack Updates Elevation of Privilege Vulnerability**
  - Cluster: 1127655de6
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-61939, CVE-2026-65787, CVE-2026-85318, CVE-2026-85365

## Clusters

### Cluster 14fc653ab1 — score 45

- Title: Actively Exploited SOGo Flaw in mailcow Exposes Every Mailbox on the Server (CVE-2026-160795)
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-29T22:35:28+00:00
- Link: https://orca.security/resources/blog/actively-exploited-sogo-flaw-in-mailcow-exposes-every-mailbox-on-the-server-cve-2026-160795/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-160795

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, zero_day
- cve_ids: CVE-2026-160795
- urgency_signals: actively_exploited, no_patch_yet, preauth_unauth, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: zero_day, data_breach, active_exploitation
- cve_ids: CVE-2026-160795
- urgency_signals: actively_exploited, zero_day, preauth_unauth, no_patch_yet
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
An unauthenticated arbitrary file-read vulnerability in the SOGo webmail component is being actively exploited in the wild, affecting all mailcow installations with SOGo enabled through version 2026-12a. The flaw, now tracked as CVE-2026-160795, allows attackers to read files inside the SOGo container without any authentication, exposing internal Dovecot master credentials that grant access to every […]
```

#### Full body

```
An unauthenticated arbitrary file-read vulnerability in the SOGo webmail component is being actively exploited in the wild, affecting all mailcow installations with SOGo enabled through version 2026-12a. The flaw, now tracked as CVE-2026-160795, allows attackers to read files inside the SOGo container without any authentication, exposing internal Dovecot master credentials that grant access to every mailbox on the server. Given the active exploitation and the severity of the impact, immediate patching is required. mailcow SOGo vulnerability at a glance CVE: CVE-2026-160795 Severity: High (CVSS 4.0: 8.7, CVSS 3.1: 7.5) Type: Unauthenticated arbitrary file read (path traversal) Affected: All mailcow versions through 2026-12a with SOGo enabled, which is the default Fixed in: mailcow 2026-12b, released December 28, 2026 Exploitation: Active, as reported by the mailcow maintainers Impact: Access to every mailbox on the server How does the SOGo flaw expose every mailcow mailbox? The flaw lets an unauthenticated attacker read files inside the SOGo container, including the Dovecot master password that SOGo uses to access the mail storage backend. With this credential, an attacker can authenticate as any mailbox on the server, effectively bypassing all email account authentication. The issue originates from SOPE, the framework underlying SOGo, where insufficient path and resource validation in URL decoding leads to arbitrary file reads within the container. Attackers exploit it by sending specially crafted HTTP requests to the publicly accessible web interface. Attack complexity is low. Successful exploitation can lead to complete email account compromise, data exposure, and potential further lateral movement within the organization’s infrastructure. Is CVE-2026-160795 being exploited, and how severe is it? Yes. The mailcow maintainers reported active exploitation in the 2026-12b release notes. CVE-2026-160795 is rated High, with a CVSS score of 8.7 under version 4.0 and 7.5 under version 3.1. The ease of exploitation makes it an urgent fix, especially for internet-facing mailcow deployments. The flaw was reported by a security researcher who also provided the nginx mitigation rules. Which mailcow versions and container images are affected? All mailcow versions through 2026-12a are affected when SOGo is active. SOGo is enabled by default, so any internet-facing mailcow deployment that has not turned it off is at risk. Both vulnerable and fixed builds report SOGo version 5.12.14, so version checks alone cannot distinguish patched from unpatched systems. Administrators must verify their container image tags: Component Vulnerable (through 2026-12a) Fixed (2026-12b) SOGo sogo:5.12.14-1 sogo:5.12.14-2 Dovecot dovecot:2.3.21.1-6 dovecot:2.3.21.1-7 How to patch mailcow against the SOGo vulnerability Upgrade immediately to mailcow 2026-12b: Run ./update.sh from the mailcow-dockerized directory. Confirm the running images are sogo:5.12.14-2 and dovecot:2.3.21.1-7. If DOVECOT_MASTER_PASS was set manually in mailcow.conf, rotate the master password after updating. Mitigations if you cannot update mailcow immediately Disable SOGo entirely: Set SKIP_SOGO=y in mailcow.conf. This disables webmail, CalDAV, CardDAV, and ActiveSync. Apply nginx rules: Block encoded path traversal patterns using the rules in the mailcow 2026-12b release notes. Restrict public access: Limiting access to the mail web interface is strongly recommended until patching is complete. SOPE and SOGo patch timeline December 9, 2026: The SOPE patches addressing path and resource validation were committed publicly. December 28, 2026: mailcow shipped the patches in release 2026-12b. During this 19-day window, the vulnerability was effectively a zero-day with public fix details but no released patch. SOGo upstream has still not shipped a release containing these fixes, leaving standalone SOGo deployments without an official patch. How can Orca help find vulnerable mailcow images? Orca
```

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Actively Exploited SOGo Flaw in mailcow Exposes Every Mailbox on the Server (CVE-2026-160795)
  - Published: 2026-12-29T22:35:28+00:00
  - Link: https://orca.security/resources/blog/actively-exploited-sogo-flaw-in-mailcow-exposes-every-mailbox-on-the-server-cve-2026-160795/
  - Summary: An unauthenticated arbitrary file-read vulnerability in the SOGo webmail component is being actively exploited in the wild, affecting all mailcow installations with SOGo enabled through version 2026-12a. The flaw, now tracked as CVE-2026-160795, allows attackers to read files inside the SOGo container without any authentication, exposing internal Dovecot master credentials that grant access to every […]

### Cluster 04280dec9e — score 41

- Title: Critical Apache ActiveMQ Classic vulnerability allows unauthenticated remote code execution on brokers with reachable WebSocket connectors.
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-29T02:07:34+00:00
- Link: https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html#new_tab
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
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

#### Corroborating sources (2)

- **Security Risk Advisors** (detection_response_operations)
  - Title: Critical Apache ActiveMQ Classic vulnerability allows unauthenticated remote code execution on brokers with reachable WebSocket connectors.
  - Published: 2026-12-29T02:07:34+00:00
  - Link: https://thehackernews.com/2026/12/critical-apache-activemq-flaw-allows.html#new_tab
  - Summary: A critical vulnerability in Apache ActiveMQ Classic (CVE-2026-149118) allows unauthenticated remote code execution on brokers with reachable WebSocket connectors, with patches available and no reported exploitation in the wild. The post Critical Apache ActiveMQ Classic vulnerability allows unauthenticated remote code execution on brokers with reachable WebSocket connectors. appeared first on Security Risk Advisors .
- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: CVE-2026-149118: Critical Unauthenticated RCE in Apache ActiveMQ via WebSocket Connector
  - Published: 2026-12-29T22:35:45+00:00
  - Link: https://orca.security/resources/blog/cve-2026-149118-critical-unauthenticated-rce-in-apache-activemq-via-websocket-connector/
  - Summary: A critical vulnerability (CVE-2026-149118) was disclosed affecting Apache ActiveMQ Classic, allowing attackers to achieve unauthenticated remote code execution via the WebSocket transport connector. Due to the potential for full broker compromise without any credentials, immediate patching is required. CVE-2026-149118 at a glance How does the ActiveMQ WebSocket vulnerability work? The issue originates from the WebSocket […]

### Cluster 7883e0b3f5 — score 27

- Title: Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-29T07:50:25+00:00
- Link: https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html
- Fetch status: ok
- Member count: 5
- Corroborating source count: 4
- Strong signals: CVE-2026-81735, npm

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_products: GitHub, npm
- cve_ids: CVE-2025-66414, CVE-2026-77359, CVE-2026-81735, CVE-2026-95855
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet
- content_type: incident_report, news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_products: npm, GitHub
- cve_ids: CVE-2026-81735, CVE-2025-66414, CVE-2026-95855, CVE-2026-77359
- urgency_signals: actively_exploited, no_patch_yet, critical_cvss
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A maximum-severity security flaw impacting ByteDance UI-TARS, an open-source artificial intelligence (AI) agent, has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-81735 (CVSS score: 10.0), is a case of missing authentication for a critical function that could allow arbitrary command execution as the user running the server. According to Pluto Security,
```

#### Full body

```
Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages  Ravie Lakshmanan  Dec 29, 2026 Artificial Intelligence / Vulnerability A maximum-severity security flaw impacting ByteDance UI-TARS , an open-source artificial intelligence (AI) agent, has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-81735 (CVSS score: 10.0), is a case of missing authentication for a critical function that could allow arbitrary command execution as the user running the server. According to Pluto Security, which discovered and reported the flaw in June 2026, ByteDance merged a patch for the issue on GitHub, but never ported that fix to npm. As of November 9, 2026, the open-source GitHub project has been archived. It has over 4,100 forks and 39,600 stars. "In HTTP mode, the MCP [Model Context Protocol] servers that ship with UI-TARS-desktop listen on every network interface and never ask for credentials," security researchers Yotam Perkal and Avishai Gonen said. As a result, successful exploitation of the flaw could allow an attacker to obtain a shell or access to files on the server. Given that an MCP server exposes tools like "run_command" or "run_script," an attacker could leverage this behavior, coupled with the lack of authentication, to remotely execute commands. To make matters worse, npm packages related to UI-TARS still ship a vulnerable version, as the GitHub fix only helps users who build directly from source - mcp-http-server (version 1.2.4) @agent-infra/mcp-server-commands (version 1.2.29) @agent-infra/mcp-server-filesystem (version 1.2.29) Users are also installing these packages. Between the CVEs' publication on August 27, 2026, and December 26, 2026, npm recorded 11,481 downloads of the command server and 12,721 downloads of the filesystem server. Pluto said it also discovered a second Domain Name System (DNS) rebinding vulnerability (GHSA-h392-jwjc-v348, CVSS score: 9.6) that could be exploited to run commands on a server that listens only on localhost. DNS rebinding is an attack that tricks a browser into treating an external domain and an internal IP address, such as localhost, as the same origin. In other words, the DNS rebinding vulnerability could be abused by a malicious web page to communicate with a local MCP server listening on localhost ("127.0.0[.]1") and potentially interact with the exposed tool functionality. This, in turn, is made possible owing to the fact that the server does not properly validate the HTTP Host header. While both Google Chrome and Mozilla Firefox have built-in protections against DNS rebinding, they are only enforced for requests that attempt to cross the boundary from the public internet to the private network. A web page that's already hosted inside the private network can still reach the localhost service, as can malicious browser extensions. This is not the first time DNS rebinding bugs have been flagged across the MCP ecosystem. In December 2025, the maintainers of the official MCP TypeScript software development kit (SDK) disclosed that it does not enable DNS rebinding protection by default for HTTP-based servers ( CVE-2025-66414 , CVSS score: 7.6). "The version used here has that protection, but only if the developer turns it on," Pluto Security said. "This server never does." The vulnerability remains unpatched as of writing, although ByteDance implemented host validation to address the same bug class in its Agent TARS CLI server in September 2026. Similar vulnerabilities have also been identified in CircleCI's @circleci/mcp-server-circleci ( CVE-2026-95855 , CVSS score: 9.0) and jupyter-mcp-server ( CVE-2026-77359 , CVSS score: 9.3). In a hypothetical attack scenario, an attacker could chain both vulnerabilities to move from one machine to another - Use the DNS rebinding vulnerability via a crafted web page on Firefox 152 to run a command on a target machine. The command exploits CVE-2026-81735 to run another command on the MCP ser
```

#### Corroborating sources (4)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit CVSS 10.0 ByteDance UI-TARS Flaw Still Unpatched in 3 npm Packages
  - Published: 2026-12-29T07:50:25+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-cvss-100-bytedance-ui.html
  - Summary: A maximum-severity security flaw impacting ByteDance UI-TARS, an open-source artificial intelligence (AI) agent, has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-81735 (CVSS score: 10.0), is a case of missing authentication for a critical function that could allow arbitrary command execution as the user running the server. According to Pluto Security,
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Hackers Exploit CVSS 10 ByteDance UI-TARS Vulnerability CVE-2026-81735 for Remote Code Execution
  - Published: 2026-12-29T19:11:15+00:00
  - Link: https://gbhackers.com/bytedance-ui-tars-vulnerability/
  - Summary: Attackers are exploiting a maximum-severity flaw in ByteDance’s open-source UI-TARS-desktop. It lets anyone who can reach an exposed MCP server run commands on a developer’s machine without credentials. Pluto Security researchers found the bug. VulnCheck assigned CVE-2026-81735 and added it to its Known Exploited Vulnerabilities (KEV) catalog. ByteDance UI-TARS Vulnerability UI-TARS-desktop is ByteDance’s open-source AI […] The post Hackers Exploit CVSS 10 ByteDance UI-TARS Vulnerability CVE-2026-81735 for Remote Code Execution appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **StepSecurity** (software_supply_chain)
  - Title: Open Mercato CI Incident: A Compromised Maintainer Account and a GitHub App Targeted Seven Repositories, Exposing npm and Signing Secrets
  - Published: 2026-12-28T00:30:42+00:00
  - Link: https://www.stepsecurity.io/blog/open-mercato-ci-incident-maintainer-account-ci-secrets-npm
  - Summary: A compromised maintainer account and an Open Mercato GitHub App printed CI secrets, including npm tokens and signing keys, into public GitHub Actions logs across seven repositories. Who is exposed and what to do.
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Hackers exploit critical RCE flaw in ByteDance AI agent
  - Published: 2026-12-29T19:17:32+00:00
  - Link: https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-rce-flaw-in-bytedance-ai-agent/
  - Summary: A critical vulnerability (CVE-2026-81735) in UI-TARS, ByteDance's open-source AI agent project, is being exploited in attacks to execute commands without authentication. [...]

### Cluster a52d8b18c0 — score 27

- Title: CISA Adds Three Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-28T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 6
- Corroborating source count: 5
- Strong signals: CVE-2026-139968, CVE-2026-152654, CVE-2026-155261, SonicWall

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: SonicWall
- cve_ids: CVE-2026-125615, CVE-2026-139968, CVE-2026-144980, CVE-2026-152654, CVE-2026-155261, CVE-2026-156441, CVE-2026-156442
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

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

#### Corroborating sources (5)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Three Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-28T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/28/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-139968 Six Apart Movable Type Code Injection Vulnerability CVE-2026-152654 SonicWall SMA1000 Appliances Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-155261 Rocket Software Rocket Terminal Emulator Missing Authentication for Critical Function Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) liste
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SonicWall security advisory (AV26-1289) – Update 1
  - Published: 2026-12-29T15:05:46+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: CISA confirms SonicWall auth bypass now exploited in attacks
  - Published: 2026-12-29T09:16:32+00:00
  - Link: https://www.bleepingcomputer.com/news/security/cisa-confirms-sonicwall-auth-bypass-now-exploited-in-attacks/
  - Summary: The US Cybersecurity and Infrastructure Security Agency (CISA) has confirmed that a recently patched SonicWall authentication bypass flaw is now being exploited in attacks and ordered federal agencies to secure their systems by Thursday. [...]
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds SonicWall SMA1000, Six Apart Movable Type, and Rocket flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-29T10:17:24+00:00
  - Link: https://securityaffairs.com/206828/security/u-s-cisa-adds-sonicwall-sma1000-six-apart-movable-type-and-rocket-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds SonicWall SMA1000, Six Apart Movable Type, and Rocket flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-139968 Six Apart Movable Type Code Injection Vulnerability CVE-2026-152654 SonicWall SMA1000 Appliances Authentication […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Warns of Active Attacks Exploiting SonicWall, Movable Type, and Rocket Software Flaws
  - Published: 2026-12-29T12:03:05+00:00
  - Link: https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Monday added three security flaws impacting Six Apart Movable Type, SonicWall Secure Mobile Access 1000 (SMA 1000) series appliances, and Rocket Software Rocket Terminal Emulator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below -

### Cluster c4e12f04bb — score 26

- Title: CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-30T05:18:45+00:00
- Link: https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2020-15175

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government
- cve_ids: CVE-2020-15175, CVE-2026-149358, CVE-2026-161211, CVE-2026-46422, CVE-2026-52728
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2020-15175, CVE-2026-52728, CVE-2026-149358, CVE-2026-161211, CVE-2026-46422
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday placed four vulnerabilities affecting Teclib GLPI, pluginsGLPI, CAREL boss supervisors, and Nu.Validator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. Details of the flaws are below - CVE-2020-15175 (CVSS score: 7.4) - A files or directories accessible to external
```

#### Full body

```
CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach  Ravie Lakshmanan  Dec 30, 2026 Cyber Attacks / Vulnerability The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday placed four vulnerabilities affecting Teclib GLPI, pluginsGLPI, CAREL boss supervisors, and Nu.Validator to its Known Exploited Vulnerabilities ( KEV ) catalog, citing evidence of active exploitation. Details of the flaws are below - CVE-2020-15175 (CVSS score: 7.4) - A files or directories accessible to external parties vulnerability in the pluginimage.send.php endpoint of Teclib GLPI that could allow an unauthenticated remote attacker to submit crafted parameters that remove the .htaccess file protecting GLPI's files directory, potentially exposing sensitive files, including logs and user sessions, and enabling theft of administrator session credentials. (Fixed in GLPI version 9.5.2 in October 2020) CVE-2026-52728 (CVSS score: 8.9) - An improper control of generation of code vulnerability in pluginsGLPI genericobject plugin that could allow an authenticated user with permission to update genericobject object types to inject PHP code into generated locale files, leading to arbitrary code execution in the web-server context. (Fixed in genericobject version 2.14.15 in July 2026) CVE-2026-149358 (CVSS score: 9.3) - A use of weak credentials vulnerability in CAREL boss supervisors that could allow a remote attacker with access to the web management interface to use predictable credentials for a built-in privileged account and obtain facilitate administrative access, expose supervision data, and allow changes to settings such as set points, schedules, and alarms, potentially disrupting refrigeration and HVAC supervision. (Fixed in Service Pack 1.15.0 or Service Pack 1.15.0 hotfix 20260501 in December 2026) CVE-2026-161211 (CVSS score: 9.8) - An improper control of generation of code vulnerability in Validator Nu.Validator that could allow an unauthenticated remote attacker to supply a malicious schema to an affected checker web service and result in arbitrary command execution in the context of the user running the checker service. (Fixed in nu.validator:validator version 26.12.22 and vnu-jar version 26.12.22) CVE-2026-52728 and CVE-2026-46422 Can Be Chained It's currently not known how CVE-2020-15175 or CVE-2026-52728 are being exploited in the wild, or who is behind them. "The vulnerability has been observed chained with a separate authorization weakness to achieve unauthenticated remote code execution," CISA said about CVE-2026-52728. Security researcher Carlos Eduardo Zambelli Aloi, who is credited with discovering CVE-2026-52728 alongside Calil Khalil, said GLPI is "still widely used in Brazilian companies - particularly in IT and service desk operations," describing CVE-2026-52728 as an authenticated remote code execution in the genericobject plugin. "Any user with 'UPDATE' permissions for 'genericobject' types can inject arbitrary code by manipulating the type name within a PHP locale file generated by the plugin," Zambelli Aloi said in a LinkedIn post. What's more, the vulnerability can also be chained with another high-severity stored cross-site scripting ( XSS ) flaw in the "formcreator" plugin ( CVE-2026-46422 , CVSS score: 7.3) that could allow a user who can edit form metadata to stage JavaScript that executes in the browser session of users who open the wizard, including Self-Service users. "Individually, each vulnerability is significant. When chained together, however, they become something else entirely: the XSS executes within the session of whoever opens the wizard," the researcher said. "If that user happens to be a Super-Admin, the attacker inherits their session, gaining the privileges required to exploit the RCE vulnerability in the 'genericobject' plugin. The attack path leads from writing data into a form all the way to code execution on the host." CAREL Warns of Exploitation in Nov
```

#### Corroborating sources (2)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach
  - Published: 2026-12-30T05:18:45+00:00
  - Link: https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday placed four vulnerabilities affecting Teclib GLPI, pluginsGLPI, CAREL boss supervisors, and Nu.Validator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. Details of the flaws are below - CVE-2020-15175 (CVSS score: 7.4) - A files or directories accessible to external
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Four Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-29T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/29/cisa-adds-four-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added four new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2020-15175 Teclib GLPI Files or Directories Accessible to External Parties Vulnerability CVE-2026-52728 pluginsGLPI GenericObject Improper Control of Generation of Code Vulnerability CVE-2026-149358 CAREL boss Supervisors Use of Weak Credentials Vulnerability CVE-2026-161211 Validator Nu.Validator Improper Control of Generation of Code Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identifi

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

### Cluster a781f06fb0 — score 19

- Title: Vulnerability in Public Knowledge Project products
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-29T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-139821/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-139821

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-139821
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-139821
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
Incorrect privilege assignment vulnerability (CVE-2026-139821) has been found in in Public Knowledge Project products.
```

#### Full body

```
Vulnerability in Public Knowledge Project products 29 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-139821 Publication date 29 December 2026 Vendor Public Knowledge Project Product Open Journal Systems (OJS) Open Monograph Press (OMP) Open Preprint Systems (OPS) Vulnerable versions All from 3_3_0 and before 3_3_0-24 All from 3_4_0 and before 3_4_0-12 All from 3_5_0 and before 3_5_0-6 Vulnerability type (CWE) Incorrect privilege assignment ( CWE-266 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerability in Open Journal Systems (OJS), Open Monograph Press (OMP) and Open Preprint Systems (OPS) software and participated in coordination of its disclosure. The vulnerability CVE-2026-139821 : Open Journal Systems (OJS), Open Monograph Press (OMP) and Open Preprint Systems (OPS) are vulnerable to incorrect privilege assignment in the "Create New Reviewer" functionality. The user group identifier ( userGroupId ) submitted with the request is accepted without verifying that the group has the reviewer role. An authenticated attacker with editor privileges can supply the ID of the site administrator group, creating a new account with site administrator privileges (vertical privilege escalation). All products has been fixed in versions: 3_3_0-24, 3_4_0-12 and 3_5_0-6. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerability in Public Knowledge Project products
  - Published: 2026-12-29T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-139821/
  - Summary: Incorrect privilege assignment vulnerability (CVE-2026-139821) has been found in in Public Knowledge Project products.

### Cluster 9b67ba4798 — score 18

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

### Cluster 35f308f107 — score 17

- Title: CVE-2026-122505 Windows EAP-TTLS Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-29T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122505
- Fetch status: ok
- Member count: 14
- Corroborating source count: 1
- Strong signals: CVE-2026-122505

#### Cluster taxonomy (union across members)
- affected_products: Microsoft Windows
- cve_ids: CVE-2026-122505, CVE-2026-69266, CVE-2026-69386, CVE-2026-69510, CVE-2026-69620, CVE-2026-70127, CVE-2026-70167, CVE-2026-71336, CVE-2026-71352, CVE-2026-72940, CVE-2026-72982, CVE-2026-85809, CVE-2026-85814, CVE-2026-88115
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-122505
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
  - Title: CVE-2026-122505 Windows EAP-TTLS Remote Code Execution Vulnerability
  - Published: 2026-12-29T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122505
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 2e2db55b0b — score 17

- Title: CVE-2018-8256 Microsoft PowerShell Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-29T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2018-8256
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2018-8256

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2018-8256, CVE-2026-111294
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2018-8256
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
  - Title: CVE-2018-8256 Microsoft PowerShell Remote Code Execution Vulnerability
  - Published: 2026-12-29T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2018-8256
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 2165a5e8e2 — score 16

- Title: CVE-2026-142748 .NET Framework Remote Code Execution Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-23T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-142748
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-142748
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Microsoft has corrected an issue that prevented the December 2026 security updates from being offered to Hyper-V systems by updating the update offering metadata. Customers who have already installed the December 2026 security updates do not need to take any further action. Customers who have not yet installed the December 2026 security updates should install them as part of their regular security update process.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-142748 .NET Framework Remote Code Execution Vulnerability
  - Published: 2026-12-23T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - Summary: Microsoft has corrected an issue that prevented the December 2026 security updates from being offered to Hyper-V systems by updating the update offering metadata. Customers who have already installed the December 2026 security updates do not need to take any further action. Customers who have not yet installed the December 2026 security updates should install them as part of their regular security update process.

### Cluster 17b9ae4fe8 — score 16

- Title: CVE-2026-69577 Microsoft Azure Attestation service and Device Health Attestation Service Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69577
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Azure, CVE-2026-69577

#### Cluster taxonomy (union across members)
- affected_products: Anthropic/Claude, Azure
- cve_ids: CVE-2026-62895, CVE-2026-69577
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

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

#### Corroborating sources (2)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-69577 Microsoft Azure Attestation service and Device Health Attestation Service Information Disclosure Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69577
  - Summary: Updated an acknowledgement. This is an informational change only.
- **Embrace the Red** (ai_security_agentic_risk)
  - Title: Elevation of Privilege Vulnerability in Azure Arc SQL Server (CVE-2026-62895)
  - Published: 2026-12-29T06:17:26+00:00
  - Link: https://embracethered.com/blog/posts/2026/hacking-azure-arc-sql-server-extension-with-claude/
  - Summary: Earlier this year I used Claude Code to investigate the Azure Arc SQL Server Extension. A missing signature check on the auth token led to a local elevation of privilege. A permissive CORS policy made the flaw reachable from the browser. Combined with a stored SQL injection, a website the user visits could run arbitrary T-SQL as the service account. I talked about this in my NahamCon and Prompt2Pwn keynote in November as an example of how I use AI to find issues. But I realized I had never written it up on the blog. So, here we go. I have been on the road for the last five weeks, and a post about Prompt2Pwn will follow in a day or two.

### Cluster 1762208305 — score 16

- Title: PaperCut Warns of Active Exploitation of Multiple Unpatched Flaws in Internet-Facing NG/MF Servers
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-24T16:02:30+00:00
- Link: https://thehackernews.com/2026/12/papercut-warns-of-ai-generated-attacks.html
- Fetch status: ok
- Member count: 5
- Corroborating source count: 3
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

#### Corroborating sources (3)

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

### Cluster 296e8687f5 — score 15

- Title: Vulnerabilities in Windu CMS software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-29T12:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-133670/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-133670, CVE-2026-136758

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-113586, CVE-2026-113592, CVE-2026-123821, CVE-2026-123823, CVE-2026-133670, CVE-2026-136758, CVE-2026-153756, CVE-2026-153758
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-133670, CVE-2026-136758
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 2 vulnerabilities (CVE-2026-133670 and CVE-2026-136758) found in Windu CMS software.
```

#### Full body

```
Vulnerabilities in Windu CMS software 29 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-133670 Publication date 29 December 2026 Vendor JCD Product Windu CMS Vulnerable versions All before 5.0.12 Vulnerability type (CWE) Use of Cryptographically Weak Pseudo-Random Number Generator (PRNG) ( CWE-338 ) Report source Report to CERT Polska CVE ID CVE-2026-136758 Publication date 29 December 2026 Vendor JCD Product Windu CMS Vulnerable versions All before 5.0.12 Vulnerability type (CWE) Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') ( CWE-22 ) Report source Report to CERT Polska Description CERT Polska has received reports about vulnerabilities in Windu CMS software and participated in coordination of their disclosure. The vulnerability CVE-2026-133670 : Windu CMS generates security-sensitive values using a predictable pseudo-random number generator. The generation function seeds PHP's rand() generator with the current time in whole seconds, so an unauthenticated remote attacker who knows the approximate time a value was generated can reproduce it by testing a small window of candidate seeds. This lets the attacker predict password reset tokens and take over accounts, including the administrator account, and hijack live sessions. The vulnerability CVE-2026-136758 : Windu CMS is vulnerable to path traversal in the editAjaxSuccess() function. The tpldir and tpl parameters are taken directly from the request without validation and are used to build the destination path. An authenticated attacker with administrator privileges can use ../ sequences to write files outside the themes directory to any location writable by the web server process, such as data/files/ , including PHP files that are subsequently served and executed by the web server, resulting in arbitrary file write and remote code execution with the privileges of the web server user. These issues were fixed in version 5.0.12. Credits We thank Åukasz vq4s WoÅºniak for the responsible vulnerability report of the vulnerability CVE-2026-133670. We thank Dawid Skarbowski for the responsible vulnerability report of the vulnerability CVE-2026-136758. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in Windu CMS software
  - Published: 2026-12-29T12:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-133670/
  - Summary: CERT Polska has received a report about 2 vulnerabilities (CVE-2026-133670 and CVE-2026-136758) found in Windu CMS software.

### Cluster 6796e2c09c — score 15

- Title: CVE-2026-122560 Windows Host Guardian Service Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-29T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122560
- Fetch status: ok
- Member count: 46
- Corroborating source count: 1
- Strong signals: CVE-2026-122560

#### Cluster taxonomy (union across members)
- affected_products: Microsoft BitLocker, Microsoft Windows
- cve_ids: CVE-2026-108403, CVE-2026-119872, CVE-2026-122560, CVE-2026-122920, CVE-2026-50333, CVE-2026-50451, CVE-2026-54115, CVE-2026-59127, CVE-2026-61359, CVE-2026-62688, CVE-2026-62695, CVE-2026-62701, CVE-2026-62748, CVE-2026-62783, CVE-2026-69283, CVE-2026-69301, CVE-2026-69314, CVE-2026-69331, CVE-2026-69368, CVE-2026-69447, CVE-2026-69532, CVE-2026-69582, CVE-2026-69617, CVE-2026-69619, CVE-2026-69720, CVE-2026-69841, CVE-2026-69875, CVE-2026-69896, CVE-2026-69898, CVE-2026-69918, CVE-2026-70054, CVE-2026-70583, CVE-2026-70584, CVE-2026-71334, CVE-2026-72934, CVE-2026-83634, CVE-2026-83650, CVE-2026-83830, CVE-2026-83895, CVE-2026-84018, CVE-2026-85829, CVE-2026-85834, CVE-2026-87709, CVE-2026-88134, CVE-2026-96016, CVE-2026-96912
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-122560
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
  - Title: CVE-2026-122560 Windows Host Guardian Service Elevation of Privilege Vulnerability
  - Published: 2026-12-29T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122560
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 49fccbb96c — score 15

- Title: CVE-2026-119856 Win32k Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-29T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-119856
- Fetch status: ok
- Member count: 10
- Corroborating source count: 1
- Strong signals: CVE-2026-119856

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-119825, CVE-2026-119856, CVE-2026-62703, CVE-2026-69572, CVE-2026-69591, CVE-2026-69618, CVE-2026-69675, CVE-2026-70294, CVE-2026-83904, CVE-2026-96921
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-119856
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
  - Title: CVE-2026-119856 Win32k Information Disclosure Vulnerability
  - Published: 2026-12-29T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-119856
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster a611821409 — score 15

- Title: ConfusedTCP: 14-Year-Old Linux Kernel Flaw Lets Attackers Remotely Crash Servers
- Source: GBHackers (cyber_news_breach_reporting)
- Published: 2026-12-30T05:48:59+00:00
- Link: https://gbhackers.com/confusedtcp-14-year-old-linux-kernel-flaw/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-157840, Linux kernel

#### Cluster taxonomy (union across members)
- affected_products: Linux kernel
- cve_ids: CVE-2026-157642, CVE-2026-157840
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_products: Linux kernel
- cve_ids: CVE-2026-157840
- urgency_signals: no_patch_yet
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A Linux kernel vulnerability dubbed ConfusedTCP allows remote attackers to crash unpatched servers that run both IPv4 and IPv6 and expose a TCP port. Publicly disclosed on December 29, 2026, the flaw is tracked as CVE-2026-157840 and carries a reported CVSS 3.1 score of 8.1. It affects the kernel networking stack rather than the application […] The post ConfusedTCP: 14-Year-Old Linux Kernel Flaw Lets Attackers Remotely Crash Servers appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
```

#### Corroborating sources (2)

- **GBHackers** (cyber_news_breach_reporting)
  - Title: ConfusedTCP: 14-Year-Old Linux Kernel Flaw Lets Attackers Remotely Crash Servers
  - Published: 2026-12-30T05:48:59+00:00
  - Link: https://gbhackers.com/confusedtcp-14-year-old-linux-kernel-flaw/
  - Summary: A Linux kernel vulnerability dubbed ConfusedTCP allows remote attackers to crash unpatched servers that run both IPv4 and IPv6 and expose a TCP port. Publicly disclosed on December 29, 2026, the flaw is tracked as CVE-2026-157840 and carries a reported CVSS 3.1 score of 8.1. It affects the kernel networking stack rather than the application […] The post ConfusedTCP: 14-Year-Old Linux Kernel Flaw Lets Attackers Remotely Crash Servers appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New "BunkerBuster" Linux Kernel Flaw Lets Attackers Reach Services Blocked by IPv6 Firewall Rules
  - Published: 2026-12-29T12:46:39+00:00
  - Link: https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html
  - Summary: A flaw in the Linux kernel can let traffic from the public IPv6 internet reach an SSH service that the server's own firewall blocks, researchers at Ikotas Labs, a security research firm, demonstrated yesterday. The flaw, called BunkerBuster and tracked as CVE-2026-157642, needs its own fix, separate from an earlier IPv6 firewall bypass patched this month. The demonstration stopped at SSH's

### Cluster 5239d804a4 — score 15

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

### Cluster 1803cc69b5 — score 15

- Title: Why CVE-2026-136270 Depends on More Than a glibc Version
- Source: Brandefense (vendor_research_secondary)
- Published: 2026-12-30T04:13:43+00:00
- Link: https://brandefense.io/security-news/glibc-local-root-cve-2026-136270/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-136270

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-136270
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-136270
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Wakefield demonstrated CVE-2026-136270 on several Linux distributions. Exposure depends on local execution, translations, and the vendor package build.
```

#### Full body

```
Security News Vulnerability Advisory Why CVE-2026-136270 Depends on More Than a glibc Version glibc local root research explains CVE-2026-136270 exposure, the local prerequisites, distribution backports, and package checks for defenders. By Brandefense Research Team Reviewed by Brandefense Analyst Team Published 30 December 2026 Reading time 6 min read glibc local root is the outcome Wakefield demonstrated for CVE-2026-136270 under specific Linux conditions. A local user must influence a program’s environment and run a setuid program. The GNU C Library advisory describes possible privilege escalation in glibc 2.2 through 2.44, while Wakefield tested narrower, practical combinations. The distinction matters for patch decisions. An upstream glibc version alone cannot tell an administrator whether a distribution package contains a backported fix. Check the installed package against the vendor’s CVE notice, then confirm the updated package is running. The vulnerability intelligence platform can sit alongside those vendor records during prioritization. What Does glibc Local Root Mean Here? This is a local privilege escalation, not a way to enter a host remotely. A user who already has a local execution path may be able to turn that foothold into root access. The GNU C Library advisory specifies two prerequisites: control over the target program’s environment and permission to execute a standard setuid program. A setuid program runs with its file owner’s privileges while handling a caller’s request. Linux marks that execution as secure, or AT_SECURE, and glibc normally restricts dangerous environment settings. The flaw let the OUTPUT_CHARSET setting reach translation handling inside that elevated process. That setting selects how translated messages are encoded. Wakefield’s 29 December research update explains the failure path. UTF-7 conversion transformed a message terminator into printable bytes, so output continued into neighboring memory. In the researchers’ tests, a translated error message then became an unsafe format string. Their laboratory demonstration reached root before a password prompt. Local user environment A local user can influence an environment value. Defensive owner Host administrator Setuid program The program runs with elevated privileges under AT_SECURE. Defensive owner Host administrator glibc translation handling The patched library ignores OUTPUT_CHARSET in secure execution. Defensive owner Distribution maintainer Where the flaw is The diagram summarizes the boundary, not a universal exploit recipe. Wakefield says its technique also depends on installed translations and two older parser changes. Those changes appeared upstream in glibc 2.32 and 2.33, but reached some older distribution branches through backports. An inventory limited to the upstream version number can therefore misclassify exposure. Which Hosts Were Exposed in Wakefield’s Tests? Wakefield reported root demonstrations on Debian, Ubuntu, RHEL, Fedora, Amazon Linux, Arch, and openSUSE configurations. Its table names the tested release, program, locale conditions, and result for each case. Those are research observations on particular images, not proof that every host with the same distribution name is vulnerable. The researchers say translated messages must be available to the relevant privileged program. They excluded default Ubuntu server and cloud images without a language pack from their tested technique. They also excluded Alpine and other musl systems because this CVE concerns glibc. For RHEL, they found that translations bundled with privileged utilities could satisfy the condition even without glibc’s own translations. For a host assessment, start with the actual base image and installed glibc package. Record whether local or service accounts can execute privileged programs and whether translations are present. Treat the translation check as exposure context, not a substitute for installing the vendor’s security update. A container fi
```

#### Corroborating sources (2)

- **Brandefense** (vendor_research_secondary)
  - Title: Why CVE-2026-136270 Depends on More Than a glibc Version
  - Published: 2026-12-30T04:13:43+00:00
  - Link: https://brandefense.io/security-news/glibc-local-root-cve-2026-136270/
  - Summary: Wakefield demonstrated CVE-2026-136270 on several Linux distributions. Exposure depends on local execution, translations, and the vendor package build.
- **GBHackers** (cyber_news_breach_reporting)
  - Title: 26-Year-Old Linux glibc Flaw Allows Attackers to Gain Root Privileges
  - Published: 2026-12-30T05:07:06+00:00
  - Link: https://gbhackers.com/26-year-old-linux-glibc-flaw/
  - Summary: A 26-year-old flaw in the GNU C Library lets attackers with an existing foothold on affected Linux systems gain root privileges without a password. Tracked as CVE-2026-136270, the vulnerability affects upstream glibc versions 2.2 through 2.44 and carries a CVSS 3.1 score of 7.8. The glibc project disclosed the issue on December 8, 2026, and […] The post 26-Year-Old Linux glibc Flaw Allows Attackers to Gain Root Privileges appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

### Cluster fd0ad145de — score 14

- Title: Vendor Data Breach Early Detection Guide | Recorded Future
- Source: Recorded Future (threat_research_primary)
- Published: 2026-12-29T00:00:00+00:00
- Link: https://www.recordedfuture.com/blog/vendor-data-breach
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, data_breach, ransomware_extortion, supply_chain, zero_day
- actor_attribution: Cl0p
- urgency_signals: zero_day
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, supply_chain, credential_theft, zero_day, data_breach
- actor_attribution: Cl0p
- urgency_signals: zero_day
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Discover how to spot a vendor data breach early, assess third-party risk signals, and reduce response time with threat intelligence.
```

#### Full body

```
How to Detect a Vendor Breach Before Your Vendor Tells You Many organizations learn about a vendor data breach from the vendor itself, often weeks or months after the attacker got in. By then, the stolen data may already be for sale, and the vendor's access into your environment may already have been abused. Yet the earliest evidence rarely sits inside the vendor's network. Leaked credentials, extortion posts, access-for-sale listings, and exposed infrastructure often surface first, in places security and third-party risk teams can watch. With the right threat intelligence , teams can spot those signals, confirm what they mean, and start containing exposure while the vendor is still investigating. Key takeaways Vendor breaches often surface first through external signals rather than vendor notifications. Early warning signs include leaked credentials, unusual domain activity, exposed data, and threat actor chatter. A repeatable triage process helps teams confirm risk faster and reduce response delays. Threat intelligence and open-source intelligence (OSINT) extend visibility beyond what vendors choose, or are able, to disclose. Why vendor breaches are often discovered late Vendor breaches surface late because the compromised systems aren't yours to watch. Your EDR, SIEM, and identity logs stop at your perimeter, but your data, credentials, and integrations don't. Questionnaires and SOC 2 reports show how a vendor's controls performed in the past, not whether an attacker is in its network today. That gap is widening, and it’s slow to close. Third-party involvement reached 48% of breaches in Verizon’s latest report, up from 30% the year before , and breaches that began with a supply chain compromise took 258 days on average to identify and contain . During those windows, the first warning often does not come from the vendor. In 2023, the Cl0p ransomware group exploited a MOVEit Transfer zero-day and stole data from thousands of organizations. Many weren't MOVEit customers at all. Their exposure came through vendors that were, and many had no idea they were at risk until news of the breaches surfaced. During those windows, the first public sign of trouble often comes from the attackers rather than the vendor. Every day between those first signals and a formal notice gives attackers more time to reuse stolen data and access, while your organization stays accountable for data it no longer controls. Waiting for notice means accepting the vendor's timeline. Watching for the signals attackers leave behind lets you set your own. Early warning signs that a vendor may have been breached The earliest signs of a third-party vendor data breach usually appear outside the vendor's network: on criminal forums and extortion sites, in infostealer logs and internet scan data, and in your own logs. No single signal proves a third-party vendor data breach. Yet tracking weaker signals worth logging, alongside stronger ones worth validating right away, creates a framework for faster response. Signal type Weaker form: log and watch Stronger form: validate now Leaked credentials Old vendor credentials in a recycled combo list Fresh infostealer logs with session cookies or admin credentials for vendor staff Extortion and data sales Unverified forum claim naming the vendor Vendor listed on a ransomware extortion site, or a sample that matches your data Dark web chatter General discussion of the vendor's technology An access broker selling VPN or admin access that matches the vendor Exposed infrastructure Weak TLS settings or missing security headers Internet-facing systems running a product under active exploitation Domain activity A newly registered lookalike domain A lookalike domain sending invoices, or vendor IPs talking to known command-and-control (C2) servers Vendor connections in your environment A single failed login An integration account pulling unusual data volumes from unfamiliar infrastructure Two independent weaker signals pointing to the
```

#### Corroborating sources (1)

- **Recorded Future** (threat_research_primary)
  - Title: Vendor Data Breach Early Detection Guide | Recorded Future
  - Published: 2026-12-29T00:00:00+00:00
  - Link: https://www.recordedfuture.com/blog/vendor-data-breach
  - Summary: Discover how to spot a vendor data breach early, assess third-party risk signals, and reduce response time with threat intelligence.

### Cluster d9001a0121 — score 14

- Title: [Control systems] Hitachi security advisory (AV26-1307)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-29T18:52:46+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/control-systems-hitachi-security-advisory-av26-1307
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-84726
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-84726
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
[Control systems] Hitachi security advisory (AV26-1307) Serial Number: AV26-1307 Date: December 29, 2026 As of December 25, 2026, Hitachi is affected by a vulnerability in the following product: HA Monitor Option Prior to 4.2.6 Prior to 3.2.6 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security information for Hitachi Server Products (CVE-2026-84726) Hitachi Vulnerability Information Date modified: 2026-12-29
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: [Control systems] Hitachi security advisory (AV26-1307)
  - Published: 2026-12-29T18:52:46+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/control-systems-hitachi-security-advisory-av26-1307

### Cluster 2b12f69ed8 — score 14

- Title: Dell security advisory (AV26-1306)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-29T16:14:00+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/dell-security-advisory-av26-1306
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
Dell security advisory (AV26-1306) Serial Number: AV26-1306 Date: December 29, 2026 As of December 24, 2026, Dell is affected by vulnerabilities in the following product: Dell System Update Prior to 2.3.0.2 or later The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. DSA-2026-553: Security update for Dell System Update (DSU) Vulnerabilities Security Advisories, Notices and Resources Date modified: 2026-12-29
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Dell security advisory (AV26-1306)
  - Published: 2026-12-29T16:14:00+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/dell-security-advisory-av26-1306

### Cluster 8962b862e4 — score 14

- Title: PaperCut security advisory (AV26-1305)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-29T16:07:05+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/papercut-security-advisory-av26-1305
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
PaperCut security advisory (AV26-1305) Serial Number: AV26-1305 Date: December 29, 2026 As of December 28, 2026, PaperCut is affected by vulnerabilities in the following products: PaperCut NG Prior to 26.0.8 (26.x) Prior to 25.0.15 (25.x) PaperCut MF Prior to 26.0.8 (26.x) Prior to 25.0.15 (25.x) The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. PaperCut NG/MF Security Bulletin (29 Dec 2026) PaperCut Security Bulletins Date modified: 2026-12-29
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: PaperCut security advisory (AV26-1305)
  - Published: 2026-12-29T16:07:05+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/papercut-security-advisory-av26-1305

### Cluster e83e077c5d — score 14

- Title: IBM security advisory (AV26-1304)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-29T15:53:08+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/ibm-security-advisory-av26-1304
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
IBM security advisory (AV26-1304) Serial Number: AV26-1304 Date: December 29, 2026 As of December 23, 2026, IBM is affected by vulnerabilities in the following product: IBM Cloud Pak for Data System (CPDS) Prior to or equal to 2.0.2.1-IF4 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Vulnerabilities exists in IBM Cloud Pak for Data System (Yosemite 2.0) IBM Product Security Incident Response Date modified: 2026-12-29
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: IBM security advisory (AV26-1304)
  - Published: 2026-12-29T15:53:08+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/ibm-security-advisory-av26-1304

### Cluster 6d9eb9e496 — score 14

- Title: Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports
- Source: ANY.RUN (threat_research_primary)
- Published: 2026-12-29T09:17:42+00:00
- Link: https://any.run/cybersecurity-blog/december-threat-coverage-2026/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: mfa_bypass, phishing_social_eng, web_shell_backdoor
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng, web_shell_backdoor, mfa_bypass
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
December expanded ANY.RUN‘s threat detection coverage with 767 new Suricata rules, 47 behavioral signatures, and one YARA signature. The updates cover emerging phishing kits, C2 activity, malware families, and RMM tools. The new signatures help SOC and MSSP teams identify suspicious activity, validate alerts, and investigate threats using evidence gathered during real-world malware analysis. ANY.RUN […] The post Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports appeared first on ANY.RUN's Cybersecurity Blog .
```

#### Full body

```
Home Release Notes Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports Recent posts Building an AI-Ready MSSP: 4 Foundations for Scalable Security Operations 395 0 Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports 2953 0 ANY.RUN in 2026: Key Milestones in Building More Efficient SOC Workflows 13805 0 Home Release Notes Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports December expanded ANY.RUN ‘s threat detection coverage with 767 new Suricata rules, 47 behavioral signatures, and one YARA signature . The updates cover emerging phishing kits, C2 activity, malware families, and RMM tools. The new signatures help SOC and MSSP teams identify suspicious activity, validate alerts, and investigate threats using evidence gathered during real-world malware analysis. ANY.RUN also published four new Threat Intelligence Reports examining a Windows backdoor, a phishing-as-a-service platform, a Java stealer, and a ClickFix campaign, offering actionable insights into their techniques and infrastructure. Let’s take a closer look at the latest detection updates and threat research published in December. New Behavioral Signatures In December, ANY.RUN introduced 47 new behavioral signatures covering malware families and RMM tools. These signatures help analysts recognize suspicious activity based on behavior observed during Interactive Sandbox analysis. The update includes two RMM tools and a broad range of malware families, expanding visibility into different types of malicious activity. RMM Detection Coverage The new signatures extend coverage to the following remote monitoring and management tools: RGSUPERVISION PCVISIT RG Supervision sample analyzed in ANY.RUN’s Sandbox RMM software can be used for legitimate remote administration, but it can also become part of malicious operations. Behavioral detection gives analysts additional context to distinguish expected administrative activity from suspicious use of these tools. Malware Family Detection Coverage The December update also introduces behavioral signatures for the following malware families: ATOM ATOMSTEALER BADNEWS BERSERK CLOADER COBA COBRA CORTIZOL DEADWAVE DIICOT ELEV EVOLUTIONRAT EZHELP FINALNIMAGENT FLYLEGIT FMVT GBR GLOBEIMPOSTER HAVOC KALINKACRYPT LATTICE LAWFULRAT LAZYWINSTEALER MDREL MOPS MOPSSTEALER NIGHTSTRIKE OLYMPIC PENUMBRA PROTOPTERUS RANDAPP REMUS REVSTEALER RUNELURE RUSTYSTEALER SERORAT SPARROWSHELL SYS010 ULTRAMOB VANTACORE VERMOSO WHIRLCOIL XISERAT YATTARAT ZELO ZEROCRYPT ZZSTEALER ATOM detected in ANY.RUN’s Sandbox These signatures expand behavioral detection coverage across a wide range of threats, giving analysts additional indicators to classify suspicious samples and investigate their activity. Learn from real-world cyber threats. Develop hands-on investigation skills with ANY.RUN. Start Investigating New YARA Rules December’s update also includes one new YARA signature , expanding file-level detection coverage: XMRIG YARA rules help identify files and artifacts matching specific patterns. Combined with behavioral and network-based detections, they provide another source of evidence when examining suspicious samples. New Suricata Rules ANY.RUN added 767 new Suricata rules in December, extending network-level detection coverage across phishing infrastructure , emerging attack tools, and command-and-control communications. Here are three notable additions: Delx landing page URL pattern (SID: 85009321) – Detects a specific snakecase-slug request pattern associated with a phishing kit’s landing pages. DomDiffer HTTP activity (SID: 81003715) – Tracks HTTP activity associated with the emerging AitM phishing kit. VShell/Snowlight WebSocket C2 activity (SID: 81003999) – Detects command-and-control communications from a Go-based backdoor encapsulated in the WebSocket protocol. A new phishing kit uncovered in ANY.RUN’s Interactive Sandbox These rules help analysts recognize suspic
```

#### Corroborating sources (1)

- **ANY.RUN** (threat_research_primary)
  - Title: Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports
  - Published: 2026-12-29T09:17:42+00:00
  - Link: https://any.run/cybersecurity-blog/december-threat-coverage-2026/
  - Summary: December expanded ANY.RUN‘s threat detection coverage with 767 new Suricata rules, 47 behavioral signatures, and one YARA signature. The updates cover emerging phishing kits, C2 activity, malware families, and RMM tools. The new signatures help SOC and MSSP teams identify suspicious activity, validate alerts, and investigate threats using evidence gathered during real-world malware analysis. ANY.RUN […] The post Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports appeared first on ANY.RUN's Cybersecurity Blog .

### Cluster 0a764470b3 — score 14

- Title: CVE-2026-70252 Virtual Hard Disk (VHD) Miniport Driver Elevation of Privilege Vulernability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70252
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-70252

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-56172, CVE-2026-70252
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

### Cluster 1127655de6 — score 14

- Title: CVE-2026-85318 Servicing Stack Updates Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-85318
- Fetch status: ok
- Member count: 4
- Corroborating source count: 1
- Strong signals: CVE-2026-85318

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-61939, CVE-2026-65787, CVE-2026-85318, CVE-2026-85365
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-85318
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
  - Title: CVE-2026-85318 Servicing Stack Updates Elevation of Privilege Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-85318
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 929cf2117b — score 14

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

### Cluster bb2d0b0bb3 — score 14

- Title: CVE-2026-119829 Windows USB Audio Class driver (usbaudio.sys) Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-119829
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-119829

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-119829, CVE-2026-50453, CVE-2026-69270
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-119829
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
  - Title: CVE-2026-119829 Windows USB Audio Class driver (usbaudio.sys) Elevation of Privilege Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-119829
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster a2151886bf — score 14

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

### Cluster c0189ec58e — score 14

- Title: CVE-2026-69470 Connected User Experiences and Telemetry Elevation of Privilege Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-28T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69470
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-69470

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-69470, CVE-2026-69625
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-69470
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
  - Title: CVE-2026-69470 Connected User Experiences and Telemetry Elevation of Privilege Vulnerability
  - Published: 2026-12-28T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69470
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster 99008c9a3f — score 14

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

### Cluster f2e4056515 — score 14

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

### Cluster 8bce1d8482 — score 14

- Title: Halo Confirms Hackers Are Exploiting Halo2Shell on Unpatched Self-Hosted HaloPSA Servers
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-29T04:18:04+00:00
- Link: https://thehackernews.com/2026/12/halo-confirms-hackers-are-exploiting.html
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- urgency_signals: no_patch_yet, poc_available, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day
- urgency_signals: zero_day, preauth_unauth, no_patch_yet, poc_available
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Halo has disclosed that it's seeing limited exploitation associated with a newly disclosed critical security flaw in the HaloPSA Professional Services Automation (PSA) platform. "Exploitation of the zero-day vulnerability published yesterday has now been observed in some unpatched self-hosted instances," the company said in an update. "Hosted instances are all patched and show no evidence of
```

#### Full body

```
Halo Confirms Hackers Are Exploiting Halo2Shell on Unpatched Self-Hosted HaloPSA Servers  Ravie Lakshmanan  Dec 29, 2026 Zero-Day / Cyber Attacks Halo has disclosed that it's seeing limited exploitation associated with a newly disclosed critical security flaw in the HaloPSA Professional Services Automation (PSA) platform. "Exploitation of the zero-day vulnerability published yesterday has now been observed in some unpatched self-hosted instances," the company said in an update. "Hosted instances are all patched and show no evidence of compromise." At least one organization is assessed to have been impacted by the flaw as of December 28, 2026, managed security platform Huntress said . The exploitation attempts have originated from the following IP addresses - 103.77.192[.]145 69.8.133[.]250 213.218.161[.]200 The attack leverages a vulnerability known as Halo2Shell (no CVE) that grants administrator access on HaloPSA servers and gives the ability to run commands on the Windows server. Details of the flaw were made public by an independent security researcher Sean Bales, prompting the company to shut down its hosted platform on Sunday to secure customers as a precautionary measure. All hosted instances have since been patched and brought back online. "From an unauthenticated perspective, this gets you Admin API keys, resets the Admin Password (so you can login), and gets you a shell elevated up to SYSTEM after abusing SeImpersonate and the McpManagementService COM objref trick," Bales said in a post on X. According to Huntress, the published proof-of-concept (PoC) exploit can create an administrator API key, reset an administrator password, and run programs on the server. Following the attack, the threat actors are said to have requested an administrator settings page nine times. The server denied each of those requests. The cybersecurity company said the incident was contained before it could progress further, adding the affected organization had not yet applied the updates released by Halo. Halo, for its part, has released indicators of compromise (IoCs) associated with the activity starting December 27, 2026, urging customers to update to versions 2.250.115 (stable) and 2.264.9 (beta) for optimal protection - IIS logs A request whose path contains "/Attachments/SentItems/." "Halo2Shell" as the User-Agent. POST /api/EmailTemplate/preview from a client that is not a browser. POST /api/EmailStore from a client that is not a browser. Several POST /api/Tickets within seconds from one address, answered 200 or 201. bulkresponse=true in the query string. Files on the server web.config inside a SentItems folder. Text files the tool reads back over the web: t-<hex>.rxt, p-<hex>.rxt, where <hex> represents a sequence of four or more hexadecimal characters. Scripts and binaries run by the tool: w-<hex>.js, h-<hex>.exe, r-<hex>.ps1 Records in the database An API application described HALOPSA operator temporary API key. Assets with inventory numbers starting HALOPSA-OP-. A custom field named HALOPSA_OP_SQL. Stored emails, email templates and workflows with a subject or name starting RAVEN-WKHTML-. Email addresses of the form raven-<hex>@halopsa-lab.invalid. A ticket summary containing ===OUTER_PRIVESC_DONE===. Processes and network cmd.exe, powershell.exe or an unknown .exe started by w3wp.exe or by wkhtmltoimage.exe. A program or script run from a SentItems folder. An outbound connection from the web server to TCP port 4444. Local accounts, services or scheduled tasks created after the first suspect request. IP addresses (three of which match the IP address indicators shared by Huntress) 213.218.161[.]200 69.8.133[.]250 103.77.192[.]145 95.139.171[.]96 If compromise is suspected, users are advised to isolate the host, retain logs, and then contact Halo support with the matching log lines, the file list, and the query results. "We strongly recommend that all self-hosted customers carry out these checks, regardless of when they applied the
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Halo Confirms Hackers Are Exploiting Halo2Shell on Unpatched Self-Hosted HaloPSA Servers
  - Published: 2026-12-29T04:18:04+00:00
  - Link: https://thehackernews.com/2026/12/halo-confirms-hackers-are-exploiting.html
  - Summary: Halo has disclosed that it's seeing limited exploitation associated with a newly disclosed critical security flaw in the HaloPSA Professional Services Automation (PSA) platform. "Exploitation of the zero-day vulnerability published yesterday has now been observed in some unpatched self-hosted instances," the company said in an update. "Hosted instances are all patched and show no evidence of

### Cluster 28f407dc04 — score 14

- Title: AdalFlow Compromised on PyPI: Versions 1.1.5 to 1.1.13 Ship a Credential Stealer That Runs on Import
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-25T00:26:55+00:00
- Link: https://www.stepsecurity.io/blog/adalflow-pypi-supply-chain-attack
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: PyPI

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain, web_shell_backdoor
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

### Cluster 7c9afa8793 — score 13

- Title: Critical TP-Link Omada Controller Flaw Allows Unauthenticated Remote Code Execution
- Source: GBHackers (cyber_news_breach_reporting)
- Published: 2026-12-30T06:23:08+00:00
- Link: https://gbhackers.com/critical-tp-link-omada-controller-flaw/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-126502

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-126502
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- cve_ids: CVE-2026-126502
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
TP-Link disclosed six vulnerabilities in its Omada Controller on December 29, 2026, including a critical flaw that allows an unauthenticated attacker to execute arbitrary code on an affected controller. Tracked as CVE-2026-126502, the vulnerability received a CVSS v4.0 score of 9.3. The TP-Link security advisory lists fixes for Windows and Linux software deployments and for […] The post Critical TP-Link Omada Controller Flaw Allows Unauthenticated Remote Code Execution appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
```

#### Corroborating sources (1)

- **GBHackers** (cyber_news_breach_reporting)
  - Title: Critical TP-Link Omada Controller Flaw Allows Unauthenticated Remote Code Execution
  - Published: 2026-12-30T06:23:08+00:00
  - Link: https://gbhackers.com/critical-tp-link-omada-controller-flaw/
  - Summary: TP-Link disclosed six vulnerabilities in its Omada Controller on December 29, 2026, including a critical flaw that allows an unauthenticated attacker to execute arbitrary code on an affected controller. Tracked as CVE-2026-126502, the vulnerability received a CVSS v4.0 score of 9.3. The TP-Link security advisory lists fixes for Windows and Linux software deployments and for […] The post Critical TP-Link Omada Controller Flaw Allows Unauthenticated Remote Code Execution appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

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

### Cluster 7005e12aaf — score 13

- Title: musl CVE-2026-107891 Fix Needs a Second regcomp Patch
- Source: Brandefense (vendor_research_secondary)
- Published: 2026-12-30T05:23:03+00:00
- Link: https://brandefense.io/security-news/cve-2026-107891-incomplete-fix/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-107891

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-107891
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-107891
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
musl's maintainer says the original CVE-2026-107891 regcomp fix left overflow paths open. Teams should verify both patches in affected builds and backports.
```

#### Full body

```
Security News Vulnerability Advisory musl CVE-2026-107891 Fix Needs a Second regcomp Patch CVE-2026-107891 incomplete fix: musl says to apply a second regcomp patch. Check affected versions, backports, and the running build. By Brandefense Research Team Reviewed by Brandefense Analyst Team Published 30 December 2026 Reading time 3 min read The CVE-2026-107891 incomplete fix needs a second patch, musl maintainer Rich Felker said on 29 December 2026. Deployments using musl 0.5.0 through 1.2.6 should verify that both regcomp patches are present, including in backported packages. The first patch alone does not close all the integer-overflow paths Felker identified. Felker’s follow-up message says the additional patch must be applied on top of the original. The musl release history now links both patches and tells users of affected releases to patch. Its latest listed stable release is 1.2.6, so a future 1.2.7 upgrade is not an immediate substitute for checking today’s package. CVE-2026-107891 Incomplete Fix: Who Needs the Second Patch? Felker’s original advisory places the vulnerable code in musl 0.5.0 through 1.2.6. An application is exposed when it passes an untrusted regular expression to the libc regcomp function. The expression’s size and complexity trigger the overflow conditions; the data being matched is not the trigger. Those overflows can produce wrongly sized allocations and possibly out-of-bounds heap writes, according to the advisory. A predictable crash is possible, while arbitrary code execution depends on the application’s heap use and concurrent execution. This is a conditional impact, not a confirmed account of compromise. Deployment to check Remediation evidence to obtain musl 0.5.0 through 1.2.6, including a locally patched build Confirm the original regcomp fix and the later supplemental patch are both included. A distribution package carrying a backport Check its package advisory or patch manifest for both changes, then verify the installed package. The first row follows musl’s stated affected range and two-patch guidance. The second row is our verification step for packaged deployments, whose version string alone may not prove which changes were backported. Track the result in your patch management process . How Should Teams Verify the regcomp Remediation? Start with applications that accept user-supplied regex patterns and call musl’s regcomp. Inventory the musl build or package they actually execute, including embedded or statically linked copies. The vulnerability intelligence platform can help organize the source-backed decision alongside that inventory. Verify both musl fixes Scope Identify services that compile regular expressions supplied by an untrusted party. Confirm Check the package or build record for the original regcomp patch and the supplemental patch. Deploy Apply both patches together, or install a vendor package that explicitly includes both. Verify Confirm the running application uses the remediated musl build after deployment. Reduce exposure Until remediation, prevent untrusted regular expressions from reaching regcomp. The supplemental patch description identifies a missed overflow check in the transition counter and adds checks during compilation. Teams should compare patch manifests or vendor advisories, not rely on the first fix’s presence as proof of completion. Review the vulnerability intelligence source hierarchy when reconciling upstream and package records. What Does the Current Evidence Establish? The NVD record lists CVSS 3.1 at 8.1 High and does not provide a CVSS 4.0 score. CISA’s KEV catalog version dated 29 December 2026 did not list this CVE. Those catalog facts do not change the maintainer’s instruction to add the second patch. Brandefense Blackhole counted 1 dark-chat post matching CVE-2026-107891 from 1 October through 30 December 2026. That measures posts in one source category, not incidents, targets, or active exploitation. Felker’s message establishes an incomplet
```

#### Corroborating sources (1)

- **Brandefense** (vendor_research_secondary)
  - Title: musl CVE-2026-107891 Fix Needs a Second regcomp Patch
  - Published: 2026-12-30T05:23:03+00:00
  - Link: https://brandefense.io/security-news/cve-2026-107891-incomplete-fix/
  - Summary: musl's maintainer says the original CVE-2026-107891 regcomp fix left overflow paths open. Teams should verify both patches in affected builds and backports.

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

### Cluster 3eedbe7efc — score 13

- Title: Google says hacker stole code from 2 Gemini AI models in data breach
- Source: South China Morning Post (policy_strategy_geopolitics)
- Published: 2026-12-29T20:56:01+00:00
- Link: https://www.scmp.com/news/world/united-states-canada/article/3379731/google-says-hacker-stole-code-two-gemini-ai-models-data-breach
- Fetch status: ok
- Member count: 8
- Corroborating source count: 8
- Strong signals: Google/Gemini

#### Cluster taxonomy (union across members)
- threat_categories: data_breach
- affected_products: Google/Gemini
- content_type: incident_report, news_report
- confidence_tier: tier_3_analysis, tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach
- affected_products: Google/Gemini
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Summary

```
A hacker stole software code from two of Google’s recently released AI models, Gemini 4 Hydrogen and Gemini 4 Carbon, the Alphabet-owned company said on Tuesday, in what experts said was the first disclosed theft of AI technology from a major Silicon Valley firm. In a blog post, Google said the rogue actor exploited a vulnerability “involving an employee credential” to break into a cloud testing environment hosting its Gemini models and obtain the code on Thursday and Friday. The company did not...
```

#### Full body

```
Advertisement United States World United States & Canada Google says hacker stole code from 2 Gemini AI models in data breach An intruder used a compromised credential to steal Gemini code in the first disclosed theft of Silicon Valley AI technology, Google said 3 -MIN READ 3 -MIN Listen Reuters Published: 4:56am, 30 Dec 2026 Updated: 5:11am, 30 Dec 2026 A hacker stole software code from two of Google’s recently released AI models, Gemini 4 Hydrogen and Gemini 4 Carbon, the Alphabet-owned company said on Tuesday, in what experts said was the first disclosed theft of AI technology from a major Silicon Valley firm. In a blog post, Google said the rogue actor exploited a vulnerability “involving an employee credential” to break into a cloud testing environment hosting its Gemini models and obtain the code on Thursday and Friday. The company did not detail the scope ‌of the theft, and it did not respond to requests for comment about the breach. Alphabet shares were down nearly 2 per cent, falling more than the S&P 500 and Nasdaq, before paring their losses by early afternoon.
```

#### Corroborating sources (8)

- **South China Morning Post** (policy_strategy_geopolitics)
  - Title: Google says hacker stole code from 2 Gemini AI models in data breach
  - Published: 2026-12-29T20:56:01+00:00
  - Link: https://www.scmp.com/news/world/united-states-canada/article/3379731/google-says-hacker-stole-code-two-gemini-ai-models-data-breach
  - Summary: A hacker stole software code from two of Google’s recently released AI models, Gemini 4 Hydrogen and Gemini 4 Carbon, the Alphabet-owned company said on Tuesday, in what experts said was the first disclosed theft of AI technology from a major Silicon Valley firm. In a blog post, Google said the rogue actor exploited a vulnerability “involving an employee credential” to break into a cloud testing environment hosting its Gemini models and obtain the code on Thursday and Friday. The company did not...
- **Al Jazeera English** (policy_strategy_geopolitics)
  - Title: Google says hackers stole code from Gemini AI models
  - Published: 2026-12-30T06:03:52+00:00
  - Link: https://www.aljazeera.com/economy/2026/12/30/google-says-hackers-stole-code-from-gemini-ai-models?traffic_source=rss
  - Summary: Tech giant's announcement prompts calls for greater clarity about nature of the breach.
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Hackers Breach Google Testing Environment and Steal Gemini Code
  - Published: 2026-12-29T21:11:23+00:00
  - Link: https://securityaffairs.com/206852/ai/hackers-breach-google-testing-environment-and-steal-gemini-code.html
  - Summary: Hackers breached Google’s cloud testing environment and stole code from two Gemini models, raising concerns about AI industry security. Google has confirmed that hackers breached a cloud testing environment and stole code from five Gemini AI models. The intrusion happened over a single weekend, raising concerns about the growing risk of attacks targeting valuable AI […]
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Google confirms hackers stole Gemini 4 AI model code in breach
  - Published: 2026-12-29T15:00:16+00:00
  - Link: https://www.bleepingcomputer.com/news/security/google-confirms-hackers-stole-gemini-4-ai-model-code-in-breach/
  - Summary: Google has disclosed a cybersecurity incident where a threat actor breached a cloud testing environment and stole code from two of its Gemini artificial intelligence models. [...]
- **The Record** (cyber_news_breach_reporting)
  - Title: Testing environment for two AI models penetrated by attacker, Google says
  - Published: 2026-12-29T15:45:00+00:00
  - Link: https://therecord.media/google-gemini-cyberattack-ai
  - Summary: A cyber intruder was able to exploit a vulnerability involving a Google employee credential to steal copies of the Gemini 4 Hydrogen and Gemini 4 Carbon AI models from a testing environment, the company said.
- **CyberScoop** (cyber_news_breach_reporting)
  - Title: Hackers made off with Google’s AI code, company says in SEC disclosure
  - Published: 2026-12-29T17:37:06+00:00
  - Link: https://cyberscoop.com/google-sec-disclosure-gemini-4-carbon-hydrogen-code-theft-breach/
  - Summary: Attackers in the holiday heist made off with copies of Gemini 4 Hydrogen and Gemini 4 Carbon, Google said. The post Hackers made off with Google’s AI code, company says in SEC disclosure appeared first on CyberScoop .
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Hacker Breaches Google Gemini to Steal Two Gemini 4 AI Model Codes
  - Published: 2026-12-29T16:55:12+00:00
  - Link: https://gbhackers.com/hacker-breaches-google-gemini-to-steal-two-gemini-4-ai-model-codes/
  - Summary: A hacker abused an employee credential to enter a Google testing environment on December 24 and 25, then copied code from two Gemini 4 AI models. Google confirmed the theft on December 29, 2026. The affected models are Gemini 4 Hydrogen and Gemini 4 Carbon. Both are live products, not experimental builds. Google has since […] The post Hacker Breaches Google Gemini to Steal Two Gemini 4 AI Model Codes appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Google Confirms Hackers Stole Gemini 4 AI Model Code in Christmas Cyberattack
  - Published: 2026-12-29T16:11:48+00:00
  - Link: https://thehackernews.com/2026/12/google-confirms-hackers-stole-gemini-4.html
  - Summary: Google on Tuesday disclosed that an unknown attacker exploited a flaw involving an employee credential to breach a testing environment and steal copies of Gemini 4 Hydrogen and Carbon code. The cyber intrusion, which took place on December 24 and 25, 2026, targeted a standalone cloud testing environment hosting Gemini models. "The attacker exploited a vulnerability involving an employee

### Cluster b7e79ea5ed — score 12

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

### Cluster 315924d12e — score 12

- Title: 90+ Data Breach Statistics for 2027 (+ What They Mean)
- Source: Huntress (detection_response_operations)
- Published: 2026-12-28T17:00:00+00:00
- Link: https://www.huntress.com/blog/data-breach-statistics
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng, ransomware_extortion
- affected_industries: financial_services
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- urgency_signals: no_patch_yet
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, data_breach
- affected_industries: financial_services
- affected_products: OpenAI/ChatGPT, Anthropic/Claude
- urgency_signals: no_patch_yet
- content_type: incident_report
- confidence_tier: tier_2_operator

#### Summary

```
Wondering what attackers target most? Explore key data breach statistics, real cleanup costs, and practical steps you can take to keep your business safe.
```

#### Full body

```
Home Blog 90+ Data Breach Statistics: Trends, Common Causes, & How to Protect Your Business Last Updated: December 28, 2026 90+ Data Breach Statistics: Trends, Common Causes, & How to Protect Your Business By: Brenda Buckman On This Page Table of Contents Contents Top data breach statistics Summarize with AI Summarize ChatGPT Claude Perplexity Google AI The big one is coming. And no, we don’t mean an earthquake. Most security leaders in regulated industries think a cyberattack is coming. In a recent Huntress survey, 93% said they expect one in the next 12 months , and nearly half have already had a major attack, like ransomware or a data breach. The data breach statistics below back those concerns up. Breach notices in the first half of 2026 already topped the total for all of 2025, and the average breach now costs a record $4.99 million . Threat actors are putting AI to work, too. More than one in four organizations hit by a malicious attack say AI played a role, and those breaches cost about $1 million more on average. We’ve pulled together the latest numbers on what’s causing breaches, which industries get hit hardest, what breaches cost, and what you can do to lower your risk. The top data breach statistics businesses should know The Identity Theft Resource Center (ITRC) defines a data breach as “when unauthorized individuals access and/or remove personal information from the place where it is stored.” In other words, it’s any time someone gets into data they shouldn’t have access to, usually with malicious intentions. Recent data breaches show threat actors still rely on familiar ways in, like phishing and stolen logins. They’re also moving faster on unpatched systems and using AI to scale up their attacks. Below are key cybersecurity statistics that show where data breaches stand heading into 2027. Nearly half (49%) of organizations in regulated industries don’t have a dedicated internal cybersecurity team. That includes 47% of organizations with budgets of $10 million or more. ( Huntress ) Half of security leaders in regulated industries say a breach or cyber incident disrupted their organization, and about a third (34%) report a direct financial loss. ( Huntress ) US organizations reported 1,803 data compromises in the first half of 2026, putting the year on pace for about 3,600. That would beat 2025’s total of 3,321 and set a new record. ( ITRC ) Victim notices reached about 471.2 million in the first half of 2026, more than the 297.5 million sent in all of 2025. ( ITRC ) The global average cost of a data breach hit a record $4.99 million in 2026, up 12% from the year before. ( IBM ) Exploiting software vulnerabilities is now the most common way attackers get in, at 31% of breaches. That’s ahead of stolen credentials for the first time. ( Verizon ) More than one in four organizations hit by a malicious attack say AI played a role, up 56% from the year before. ( IBM ) The impact and cost of a data breach Data breaches hurt organizations long after the initial attack. Downtime and lost data cost money right away. Lost contracts, stretched security teams, and compliance pressure keep costing long after systems are back up. Here’s what breaches are costing organizations right now, from lost revenue and contracts to ransom payments. Compliance demands come with their own costs. Over the past year, 37% of IT leaders saw security team burnout or turnover, and 21% lost a contract or business opportunity due to compliance work. ( Huntress ) For 27% of organizations, cyberattacks cost between $100,001 and $500,000 per year. ( Huntress ) Cyber insurance policies most commonly cover data recovery (81%), data breaches (80%), and ransomware (63%). ( Huntress ) In the US, the average cost of a data breach reached $11.5 million in 2026. ( IBM ) Breaches involving AI-driven attacks cost about $1 million more than average, pushing them past $6 million. ( IBM ) Slow response is expensive. Breaches that took more than 200 days to identif
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: 90+ Data Breach Statistics for 2027 (+ What They Mean)
  - Published: 2026-12-28T17:00:00+00:00
  - Link: https://www.huntress.com/blog/data-breach-statistics
  - Summary: Wondering what attackers target most? Explore key data breach statistics, real cleanup costs, and practical steps you can take to keep your business safe.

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

### Cluster 3edf338593 — score 12

- Title: Weekly Vulnerability Prioritization Report
- Source: Flashpoint (ransomware_ecrime_financial_crime)
- Published: 2026-12-29T18:42:59+00:00
- Link: https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Fortinet

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: Fortinet, cPanel
- cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403, CVE-2026-138442, CVE-2026-146868
- urgency_signals: preauth_unauth, zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: zero_day
- affected_products: Fortinet, cPanel
- cve_ids: CVE-2026-138442, CVE-2026-13403, CVE-2026-107105, CVE-2026-107101, CVE-2026-146868
- urgency_signals: zero_day, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
In this week's report, covering December 19–24, 2026, Flashpoint analysts examine exploitation of ServiceNow AI Platform and Trellix HX, eight exploited Mitel vulnerabilities, and continued threat actor interest in Fortinet FortiWeb. The post Weekly Vulnerability Prioritization Report appeared first on Flashpoint .
```

#### Full body

```
Weekly Vulnerability Prioritization Report In this week's report, covering December 19–24, 2026, Flashpoint analysts examine exploitation of ServiceNow AI Platform and Trellix HX, eight exploited Mitel vulnerabilities, and continued threat actor interest in Fortinet FortiWeb. Flashpoint Intel Team December 29, 2026 Share: Between December 19 and December 24, 2026, the National Vulnerability Database (NVD) published 3,840 new CVEs, the US Cybersecurity and Infrastructure Security Agency (CISA) added 16 vulnerabilities to its Known Exploited Vulnerabilities (KEV) catalog, and Flashpoint added 34 vulnerabilities to its own catalog of known exploited vulnerabilities (FP KEV). Drawing on Flashpoint’s vulnerability intelligence and continuous monitoring of illicit communities, this weekly report examines confirmed exploitation, emerging threat activity, and significant vendor security updates to help organizations prioritize remediation. Top Vulnerabilities to Prioritize This Week Flashpoint analysts identify priority vulnerabilities based on evidence of real-world exploitation, zero-day activity, and potential impact, drawing on intelligence from FP KEV and VulnDB. For the December 19–24 reporting period, analysts identified the following remediation priorities: ServiceNow AI Platform Sandbox Escape (CVE-2026-138442) CISA added CVE-2026-138442 to its KEV catalog on December 22. The vulnerability allows unauthenticated attackers to bypass script sandbox restrictions and execute code on affected ServiceNow AI Platform instances. According to reporting from The Hacker News, ServiceNow detected limited exploitation before remediation was available. A fix is available. Organizations should verify that affected instances have been remediated and investigated for evidence of compromise. Trellix HX Console Zero-Day Exploitation (CVE-2026-13403, CVE-2026-107105, and CVE-2026-107101) Trellix confirmed zero-day exploitation affecting its HX appliances and released patches for three Critical vulnerabilities that require no authentication. CVE-2026-13403 carries a maximum CVSS score of 10.0 and involves a server-side request forgery vulnerability leading to remote command execution. The remaining vulnerabilities involve unrestricted file upload (CVE-2026-107105) and authentication bypass through host header injection (CVE-2026-107101). Flashpoint’s VulnDB classifies all three vulnerabilities as zero-days and includes them in FP KEV, with evidence of exploitation of CVE-2026-13403 recorded on December 17. Although Trellix has not specified which vulnerability was exploited, warnings issued by the Dutch National Cyber Security Centre and the European Union Agency for Cybersecurity (ENISA) on December 22 and 23 indicate exploitation of all three. Patches have been available since early December. Organizations should verify that affected appliances are running fixed releases and investigate systems that may have been exposed before patching. Mitel MiCollab and MiVoice Business SVI Exploitation Last week’s report highlighted active exploitation affecting Mitel MiCollab and MiVoice Business SVI systems while patches were still in development. Mitel has since confirmed exploitation of eight vulnerabilities, all of which CISA added to its KEV catalog on December 18. These include CVE-2026-146868, a file upload vulnerability allowing code execution that carries a CVSS score of 9.9 in VulnDB. Flashpoint also classifies CVE-2026-146879, a hardcoded credentials vulnerability, as a zero-day. Mitel released fixes on December 17. Organizations running MiCollab 10.3 (10.3.0.18) or earlier should upgrade to MiCollab 10.3 HF1 (10.3.0.105) or later. MiVoice Business SVI deployments running R2.1.0.9-5 or earlier should upgrade to R2.1.0.9-6 or later. Acronis Backup Plugin Zero-Days (CVE-2026-152079 and CVE-2026-152070) Both vulnerabilities affect the Acronis Backup plugin for cPanel & WHM and were added to CISA KEV on December 18. The vulnerabilities allow low-pri
```

#### Corroborating sources (1)

- **Flashpoint** (ransomware_ecrime_financial_crime)
  - Title: Weekly Vulnerability Prioritization Report
  - Published: 2026-12-29T18:42:59+00:00
  - Link: https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
  - Summary: In this week's report, covering December 19–24, 2026, Flashpoint analysts examine exploitation of ServiceNow AI Platform and Trellix HX, eight exploited Mitel vulnerabilities, and continued threat actor interest in Fortinet FortiWeb. The post Weekly Vulnerability Prioritization Report appeared first on Flashpoint .

### Cluster eaaba2c294 — score 12

- Title: Laravel Livewire Patches Critical Flaw That Could Let Unauthenticated Attackers Execute PHP Code
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-29T12:31:15+00:00
- Link: https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html
- Fetch status: ok
- Member count: 7
- Corroborating source count: 4
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng, web_shell_backdoor, zero_day
- affected_industries: financial_services
- affected_products: AWS, Android, GitHub, Linux kernel
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: phishing_social_eng, web_shell_backdoor, active_exploitation
- affected_industries: financial_services
- affected_products: GitHub, Android, Linux kernel
- urgency_signals: actively_exploited, preauth_unauth, critical_cvss
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
Livewire, a full-stack framework for Laravel, has released patches for a critical security flaw that, if successfully exploited, could result in remote code execution. The vulnerability, which does not have a CVE identifier, is tracked by the GitHub Security Advisories (GHSA) identifier GHSA-cj62-77f8-5j8p. It has been described as a shortcoming arising from the use of unvalidated external
```

#### Full body

```
Laravel Livewire Patches Critical Flaw That Could Let Unauthenticated Attackers Execute PHP Code  Ravie Lakshmanan  Dec 29, 2026 Vulnerability / Web Security Livewire , a full-stack framework for Laravel, has released patches for a critical security flaw that, if successfully exploited, could result in remote code execution. The vulnerability, which does not have a CVE identifier, is tracked by the GitHub Security Advisories (GHSA) identifier GHSA-cj62-77f8-5j8p . It has been described as a shortcoming arising from the use of unvalidated external input to dynamically load or invoke classes, methods, or code via reflection, which, in turn, can allow an attacker to execute code or modify critical system state. "Livewire 4.3.2 through 4.4.13 allowed an unauthenticated attacker to get the server to sign crafted data that Livewire later trusted as type information during a component update, letting the attacker instantiate objects of arbitrary classes," Livewire said in an advisory. "Using classes that ship with Laravel, this can expose the application's APP_KEY and configuration, read database records, and execute arbitrary PHP code on the server." An application is impacted if an attacker can reach any Livewire component that uses the WithPagination trait , including components behind open registration. The WithPagination trait enables pagination without full-page reloads in Laravel Livewire. Livewire noted that no other special configuration is required, adding applications running in production mode are affected. The flaw affects the following versions - >= 4.3.2 < 4.4.14 It has been addressed in version 4.4.14 of the PHP package ("livewire/livewire"). Livewire has credited @lukmanazri and @vicevirus with discovering and reporting the flaw. There are no workarounds that address the vulnerability other than updating to the latest version. While Livewire makes no mention of the flaw being exploited in the wild, users who suspect they may have been targeted prior to the upgrade are recommended to rotate their APP_KEY and other credentials stored in the configuration. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Laravel , Patch Management , PHP , remote code execution , Vulnerability , Web Application Security ⚡ Top Stories This Week Google Finds New Way to Trigger Critical Linux Kernel Flaw Without Multipath TCP Hackers Exploit Two Acronis Backup Plugin Flaws Threatening Linux Hosting Servers Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0 1Password Hack Began With a Fake Job Interview and Led to Customer Account Data Theft Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution Critical VMware Flaws Could Enable VM Escape and Arbitrary Code Execution on Hosts Critical Node.js 26 JSON.parse Flaw Could Allow Unauthenticated Remote Code Execution ThreatsDay: 18-Second Account Hijack, AI-Powered Bank Hacks, 100+ Critical Flaws and 17 More Stories PHP Patches 5 Critical Flaws, Including Decades-Old Command Execution Bugs in Its Apache Module Candiru-Linked WeChat Exploit Enabled Zero-Click Code Execution on Android via Friend Requests Suspected Hack-for-Hire Group Targets Gulf Strategic Sectors With Targeted Credential Phishing Hackers Breach U.S. Justice Department Emergency Alert System Using AI-Assisted Attack Tools Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching New Linux 'Dirty Wrap' Exploit Lets Unprivileged Users Gain Root Across Major Distributions Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls Germany Sends Security Alerts to Keenadu-Infected Android Devices Using the Backdoor Itse
```

#### Corroborating sources (4)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Laravel Livewire Patches Critical Flaw That Could Let Unauthenticated Attackers Execute PHP Code
  - Published: 2026-12-29T12:31:15+00:00
  - Link: https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html
  - Summary: Livewire, a full-stack framework for Laravel, has released patches for a critical security flaw that, if successfully exploited, could result in remote code execution. The vulnerability, which does not have a CVE identifier, is tracked by the GitHub Security Advisories (GHSA) identifier GHSA-cj62-77f8-5j8p. It has been described as a shortcoming arising from the use of unvalidated external
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Red Hat Investigating Ansible Galaxy Hack
  - Published: 2026-12-29T13:00:19+00:00
  - Link: https://www.securityweek.com/red-hat-investigating-ansible-galaxy-hack/
  - Summary: A zero-day flaw let an attacker run code during collection imports and expose API tokens, GitHub tokens, and admin credentials in public logs. The post Red Hat Investigating Ansible Galaxy Hack appeared first on SecurityWeek .
- **StepSecurity** (software_supply_chain)
  - Title: Ansible Galaxy Compromise: What We Verified Across 1,026 Collection Versions, and How to Check Your Exposure
  - Published: 2026-12-28T21:39:48+00:00
  - Link: https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure
  - Summary: We recovered the Ansible Galaxy attacker's uploads, found they targeted Galaxy credentials and users' GitHub OAuth tokens, and verified 1,026 collection versions. How to check your exposure.
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Hackers Breach Ansible Galaxy, Putting Cloud Credentials and GitHub Tokens at Risk
  - Published: 2026-12-29T05:52:22+00:00
  - Link: https://gbhackers.com/ansible-galaxy-breach/
  - Summary: The Ansible community confirmed on 28 December 2026 that attackers compromised Ansible Galaxy (galaxy.ansible.com), the public registry most teams use to download Ansible collections and roles. The site has been offline since 26 December. Public reporting says the attacker obtained AWS access keys and administrative credentials. Red Hat has not said whether any published collection […] The post Hackers Breach Ansible Galaxy, Putting Cloud Credentials and GitHub Tokens at Risk appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

### Cluster 99f989ab53 — score 11

- Title: LevelBlue Wrapped 2026: The Year Attackers Stopped Breaking In and Started Logging In
- Source: LevelBlue (threat_research_primary)
- Published: 2026-12-29T15:00:01+00:00
- Link: https://www.levelblue.com/blogs/levelblue-blog/levelblue-wrapped-2026-the-year-attackers-stopped-breaking-in-and-started-logging-in
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: mfa_bypass, phishing_social_eng
- affected_industries: manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: phishing_social_eng, mfa_bypass
- affected_industries: manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
The defining attacks of 2026 rarely needed a brand-new trick. Attackers phished, called the help desk, reused tokens, and exploited internet-facing systems. What changed was how quickly they moved, how much of their access looked legitimate, and what they did once they had it.
```

#### Full body

```
Home LevelBlue Blog LevelBlue Wrapped 2026: The Year Attackers Stopped Breaking In and Started Logging In December 29, 2026 5 Minute Read The defining attacks of 2026 rarely needed a brand-new trick. Attackers phished, called the help desk, reused tokens, and exploited internet-facing systems. What changed was how quickly they moved, how much of their access looked legitimate, and what they did once they had it. Over the year, our incident response teams and LevelBlue SpiderLabs tracked those changes through quarterly threat briefings , business email compromise (BEC) research , and a study of cyberwarfare . A few stand-out stats from 2026: 5x year-over-year increase in requests for emergency response from our teams 60% more incident response engagements in October 2026 than October 2025, earning it the nickname " Black October " By Q3 , 56% engagements began within 10 days of compromise (up from 49% in Q2 ) 79-100% of tracked BEC cases where MFA was deployed but bypassed by attackers 83% of attack cases involved data exfiltration by Q3 40% of monthly BEC samples tried to pull victims off corporate email and onto personal email, text, or chat apps Let's dig into the stories – and findings – behind the stats to prepare your team for what to keep an eye on in 2027. Attackers got faster and October proved it Intrusions that used to unfold over weeks now play out in days, and sometimes hours. The clock that matters shrank all year: by Q3, more than half of our engagements started within ten days of the initial compromise. Then came Black October . A surge of high-profile vulnerabilities, exploited at record speed, pushed our incident response engagements 60% higher than in October 2025, which was 35% above the normal monthly rate we had seen thus far in 2026. It fits a wider pattern: requests for emergency response from our team have increased fivefold year over year - a pattern we expect to continue. Our recommendation for 2027: Use quieter months to prepare for the next surge. Keep a current inventory of internet-facing systems, patch by what attackers can actually reach, and decide in advance who can revoke a session, isolate a host, or suspend an account. Anticipate threats and protect your business with LevelBlue. Explore Services Identity became the perimeter and trust became the way in Attackers stopped hacking systems and started logging into them. They used stolen credentials, hijacked OAuth tokens, exposed API keys, and machine identities nobody was watching. A valid login doesn't trip the alarms that malware does. Getting that login still starts with people. Social engineering was the #1 way in all year , and the playbook kept evolving: Teams impersonation, help desk scams, ClickFix campaigns that get victims to run the malicious command themselves, and vishing that talks users through an MFA bypass. MFA is now nearly universal, and it was bypassed in almost every BEC case where we saw it deployed . Deploying MFA isn't the finish line anymore. Deploying phishing-resistant MFA is. BEC data showed the same craft at scale. Six trends defined our 2026 BEC research , and we expect all six to stick around in 2027: Off the grid: victims get moved from work email to personal email, text, or chat apps, where security tools can't see. Tailored files: industry-specific attachments make the ask feel like routine business. Name in the subject line: impersonated executive names dodge filters that only inspect the "From" field. Pressure by repetition: follow-up emails manufacture urgency. Fake paper trails: invoice threads between "vendors" and "executives" make a fraudulent request look already approved. Bilingual bait: mixing English with an executive's native language adds believability and slips past detection. Our recommendation for 2027: Watch what happens after login, such as new device enrollments and unusual token use. Inventory OAuth grants, API keys, and service accounts, then shrink their permissions. Require callback veri
```

#### Corroborating sources (1)

- **LevelBlue** (threat_research_primary)
  - Title: LevelBlue Wrapped 2026: The Year Attackers Stopped Breaking In and Started Logging In
  - Published: 2026-12-29T15:00:01+00:00
  - Link: https://www.levelblue.com/blogs/levelblue-blog/levelblue-wrapped-2026-the-year-attackers-stopped-breaking-in-and-started-logging-in
  - Summary: The defining attacks of 2026 rarely needed a brand-new trick. Attackers phished, called the help desk, reused tokens, and exploited internet-facing systems. What changed was how quickly they moved, how much of their access looked legitimate, and what they did once they had it.

### Cluster d2ca49aa7e — score 11

- Title: Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers
- Source: Huntress (detection_response_operations)
- Published: 2026-12-28T00:00:00+00:00
- Link: https://www.huntress.com/blog/halo2shell-halopsa
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: GitHub
- urgency_signals: poc_available, preauth_unauth, zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: zero_day
- affected_products: GitHub
- urgency_signals: zero_day, preauth_unauth, poc_available
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Public exploit code lets an unauthenticated attacker take full control of a self-hosted HaloPSA server, then use the credentials it stores to reach the MSP's clients. On-premises customers should take HaloPSA offline now.
```

#### Full body

```
Home Blog Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers Published: December 27, 2026 Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers By: Ben Bernstein On This Page Table of Contents Contents Background Summarize with AI Summarize ChatGPT Claude Perplexity Google AI Key Takeaways On December 27, 2026, at about 20:35 UTC, an independent researcher released a working, unauthenticated exploit chain for HaloPSA, dubbed "Halo2Shell." The researcher rates it 9.8 (critical) against HaloPSA 2.250.112; no CVE has been assigned yet. Why it matters: HaloPSA stores sensitive client information, billing details, and credentials for the tools it connects to, such as Microsoft 365, payment systems, and remote monitoring and management (RMM) platforms. The platform can also send emails to every client from a trusted address. One compromised server in a managed service provider (MSP) could give an attacker a path into downstream client environments. After taking down all clients as precaution, Halo announced on December 28, 2026 at 00:03 UTC that the original vulnerability has been patched with a validated fix. On December 28 at 6:25 UTC, Halo said it had patched all hosted instances (including trials and non-production instances) and brought all instances back online; files are available for self-hosted customers that include the fixes. As of December 28, Huntress started to observe limited exploitation stemming from this vulnerability targeting one organization. We have identified about 56 likely HaloPSA servers running the Huntress agent and notified potentially affected partners. Acknowledgements : Special thanks to Rich Mozeleski, Sharon Martin , Josh Springthorpe, Jamie Levy , and Susannah Matt for their contributions to this investigation and write-up. Background On December 27, 2026, an independent researcher publicly disclosed an exploit chain for HaloPSA, dubbed "Halo2Shell," and published working proof-of-concept (POC) code on GitHub. HaloPSA is a ticketing and professional services automation (PSA) platform that managed service providers (MSPs) and internal IT teams use to run their service desks, billing, and client communications. Unlike a remote monitoring and management (RMM) tool, it doesn't push scripts to endpoints directly, but it integrates with nearly everything an IT team runs and stores the credentials those integrations need. At 21:39 UTC, Halo posted an incident notice confirming a "zero day vulnerability" in the /api/tickets endpoint. It applied Web Application Firewall (WAF) rules across its hosted platform and offered on-premises customers four WAF rules of their own (see mitigation guidance below). In a later comment on r/msp , a Halo representative went further, stating that on-premises customers should take HaloPSA down until further notice while a fix is developed. At 22:37 UTC, Halo announced that they had taken all clients offline as a precaution, stating they were working on a patch. An additional update at 23:56 UTC stated that they are investigating additional findings published by the researcher regarding potential vulnerabilities. On December 28 at 00:03 UTC, Halo announced they had found and patched the original vulnerability with a validated fix, though they were keeping clients offline as they continued to assess the impact. This exploit was publicized by the same researcher who disclosed the "Able2Shell" exploit chains for N-able N-central in November 2026, which led N-able to take its hosted N-central environment offline and ship several hotfixes. Two public, unauthenticated exploit chains for core MSP platforms in two months are a reminder that the tools MSPs use to manage their clients are high-value targets in their own right. We will update this post as we learn more. Update #2: 12/28 @ 11:20am ET On December 28 at 08:47 UTC, the Huntress SOC started seeing active exploitation of this vulnerability across
```

#### Corroborating sources (1)

- **Huntress** (detection_response_operations)
  - Title: Public "Halo2Shell" Exploit Gives Unauthenticated Attackers SYSTEM Access on HaloPSA Servers
  - Published: 2026-12-28T00:00:00+00:00
  - Link: https://www.huntress.com/blog/halo2shell-halopsa
  - Summary: Public exploit code lets an unauthenticated attacker take full control of a self-hosted HaloPSA server, then use the credentials it stores to reach the MSP's clients. On-premises customers should take HaloPSA offline now.

### Cluster 533b59a821 — score 11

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
John Brown II • December 29, 2026 6:57 AM This vulnerability is quite bad as it is, but there is a silver lining. It requires the ability to write to /tmp on the target machine, which I expect would be difficult to achieve on machines that don’t serve anything over the internet and, one would hope, the ones where compromise would be nothing short of catastrophic (like the debian ftp servers). What worries me is whether this was paired with an as-yet-undiscovered backdoor that allows for just that kind of operation. About your note on LLMs, it seems to me that, for all the supposed breakthroughs they’ve achieved, they still seem very bad at handling the finer details , particularly where compensating with sheer brute force is less effective. This would also mean that they’ll probably be much better at finding accidental security vulnerabilities than backdoors like this one, which can be made quite a bit more sneaky. Exactly how sneaky is an open question, and the organisations that devote the most resources to answering it are unlikely to tell the rest of us. This one is pretty good in that regard, but it is meant to execute a program in /tmp as root, which seems likely to trip up things like SELinux or an IDS. Also, some actors will very likely check if their backdoors can be detected by the more advanced models before they even use them, and they may be able to do so on much larger scale than many of their targets.
```

#### Corroborating sources (1)

- **Schneier on Security** (practitioner_analysis)
  - Title: Backdoor in Debian Linux
  - Published: 2026-12-28T12:03:41+00:00
  - Link: https://www.schneier.com/blog/archives/2026/12/backdoor-in-debian-linux.html
  - Summary: Google just discovered a backdoor in Debian Linux: During an audit of Debian packages, we discovered a backdoor in anacron affecting versions 2.3-46 through 2.3-53. This backdoor allows an attacker to run a 4KB payload matching a specific sha256 hash as root. The specific payload is unknown, but presumably is a stager that runs additional code. This backdoor was added in https://salsa.debian.org/debian/anacron/-/commit/2ae4c0027845700e4ac8a9031c1804a0b318c8eb to fix https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1120956 , a bug reported by the author of the commit. The bug fix adds support for checking the hashes of anacron files, but hides a backdoor in the new code...

### Cluster e90ffbb007 — score 11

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

### Cluster dbc68855af — score 10

- Title: Abuse With RMMs: The Needle in a Haystack
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-28T15:00:14+00:00
- Link: https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: ScreenConnect

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage
- affected_industries: government
- affected_products: Palo Alto Networks, ScreenConnect
- content_type: news_report
- confidence_tier: tier_1_primary_research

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

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Abuse With RMMs: The Needle in a Haystack
  - Published: 2026-12-28T15:00:14+00:00
  - Link: https://unit42.paloaltonetworks.com/rmm-abuse-threat-hunting/
  - Summary: Discover how attackers exploit legitimate RMM tools like ScreenConnect and AnyDesk to deploy malware, and how defenders can hunt malicious RMM abuse. The post Abuse With RMMs: The Needle in a Haystack appeared first on Unit 42 .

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

### Cluster 050ed25cc0 — score 10

- Title: 28th December– Threat Intelligence Report
- Source: Check Point Research (threat_research_primary)
- Published: 2026-12-28T14:50:18+00:00
- Link: https://research.checkpoint.com/2026/28th-december-threat-intelligence-report-2/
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
For the latest discoveries in cyber research for the week of 28th December, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES Cryptocurrency exchange Coinbase confirmed that attackers exploited a platform bug to steal corporate funds. The theft was estimated at $85.6 million across 40 wallets. Coinbase did not confirm that figure but said […] The post 28th December– Threat Intelligence Report appeared first on Check Point Research .
```

#### Corroborating sources (1)

- **Check Point Research** (threat_research_primary)
  - Title: 28th December– Threat Intelligence Report
  - Published: 2026-12-28T14:50:18+00:00
  - Link: https://research.checkpoint.com/2026/28th-december-threat-intelligence-report-2/
  - Summary: For the latest discoveries in cyber research for the week of 28th December, please download our Threat Intelligence Bulletin. TOP ATTACKS AND BREACHES Cryptocurrency exchange Coinbase confirmed that attackers exploited a platform bug to steal corporate funds. The theft was estimated at $85.6 million across 40 wallets. Coinbase did not confirm that figure but said […] The post 28th December– Threat Intelligence Report appeared first on Check Point Research .

### Cluster 06a43ac2d5 — score 10

- Title: What happens after infection? A look at common C2 communication methods
- Source: Kaspersky Securelist (threat_research_primary)
- Published: 2026-12-28T11:00:16+00:00
- Link: https://securelist.com/tr/how-malware-communicates-with-c2-servers/122579/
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
Kaspersky experts looked at how malware talks to C2 servers, from common methods to rare ones: proxies, beaconing, LOLC2, and dead drop resolvers. We explain how these methods are used in real attacks and how to detect them with KATA.
```

#### Corroborating sources (1)

- **Kaspersky Securelist** (threat_research_primary)
  - Title: What happens after infection? A look at common C2 communication methods
  - Published: 2026-12-28T11:00:16+00:00
  - Link: https://securelist.com/tr/how-malware-communicates-with-c2-servers/122579/
  - Summary: Kaspersky experts looked at how malware talks to C2 servers, from common methods to rare ones: proxies, beaconing, LOLC2, and dead drop resolvers. We explain how these methods are used in real attacks and how to detect them with KATA.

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

### Cluster 27a269f369 — score 10

- Title: 2026: The year cybercriminals hired an AI workforce
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-28T11:46:11+00:00
- Link: https://www.malwarebytes.com/blog/ai/2026/12/2026-the-year-cybercriminals-hired-an-ai-workforce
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
AI agents can now carry out complex cyberattacks with little human help. Here's how the new speed and scale of attacks will impact you.
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: 2026: The year cybercriminals hired an AI workforce
  - Published: 2026-12-28T11:46:11+00:00
  - Link: https://www.malwarebytes.com/blog/ai/2026/12/2026-the-year-cybercriminals-hired-an-ai-workforce
  - Summary: AI agents can now carry out complex cyberattacks with little human help. Here's how the new speed and scale of attacks will impact you.

### Cluster 96ecfebf2a — score 10

- Title: A week in security (December 21 – December 27)
- Source: Malwarebytes Blog (threat_research_primary)
- Published: 2026-12-28T08:01:00+00:00
- Link: https://www.malwarebytes.com/blog/news/2026/12/a-week-in-security-december-21-december-27-2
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
  - Title: A week in security (December 21 – December 27)
  - Published: 2026-12-28T08:01:00+00:00
  - Link: https://www.malwarebytes.com/blog/news/2026/12/a-week-in-security-december-21-december-27-2
  - Summary: Last week on Malwarebytes Labs: Stay safe!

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

### Cluster 9584f3c929 — score 10

- Title: Secure Behavior Management: What to Measure Beyond Training Completions
- Source: Cofense Blog (threat_research_primary)
- Published: 2026-12-29T06:00:00+00:00
- Link: https://cofense.com/blog/secure-behavior-management-what-to-measure-beyond-training-completions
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
Secure Behavior Management (SBM) shifts the focus beyond training completions and simulated phishing click rates to measurable behavior change and security readiness. By connecting training performance with real-world phishing data, organizations can identify gaps in employee competency, guide targeted reinforcement, and measure program effectiveness. Cofense’s Secure Behavior Dashboard and Cofense Score help security leaders measure readiness, prioritize improvements, and track secure behaviors over time.
```

#### Corroborating sources (1)

- **Cofense Blog** (threat_research_primary)
  - Title: Secure Behavior Management: What to Measure Beyond Training Completions
  - Published: 2026-12-29T06:00:00+00:00
  - Link: https://cofense.com/blog/secure-behavior-management-what-to-measure-beyond-training-completions
  - Summary: Secure Behavior Management (SBM) shifts the focus beyond training completions and simulated phishing click rates to measurable behavior change and security readiness. By connecting training performance with real-world phishing data, organizations can identify gaps in employee competency, guide targeted reinforcement, and measure program effectiveness. Cofense’s Secure Behavior Dashboard and Cofense Score help security leaders measure readiness, prioritize improvements, and track secure behaviors over time.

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

### Cluster ea9db22221 — score 10

- Title: Scan or Attack? 51 ToolShell Requests Hit My Honeypot [Guest Diary], (Tue, Dec 29th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-12-29T11:22:43+00:00
- Link: https://isc.sans.edu/diary/rss/33658
- Fetch status: not_attempted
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
[This is a Guest Diary by Trevor Baumann, an ISC intern as part of the SANS.edu BACS program]
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: Scan or Attack? 51 ToolShell Requests Hit My Honeypot [Guest Diary], (Tue, Dec 29th)
  - Published: 2026-12-29T11:22:43+00:00
  - Link: https://isc.sans.edu/diary/rss/33658
  - Summary: [This is a Guest Diary by Trevor Baumann, an ISC intern as part of the SANS.edu BACS program]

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

### Cluster 69397f715e — score 10

- Title: PaperCut patches seven flaws exploited in zero-day attacks
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-29T20:36:45+00:00
- Link: https://www.bleepingcomputer.com/news/security/papercut-patches-seven-flaws-exploited-in-zero-day-attacks/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
PaperCut has released emergency security updates for its NG and MF print management software, addressing seven flaws, some of them exploited in attacks against internet-exposed servers. [...]
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: PaperCut patches seven flaws exploited in zero-day attacks
  - Published: 2026-12-29T20:36:45+00:00
  - Link: https://www.bleepingcomputer.com/news/security/papercut-patches-seven-flaws-exploited-in-zero-day-attacks/
  - Summary: PaperCut has released emergency security updates for its NG and MF print management software, addressing seven flaws, some of them exploited in attacks against internet-exposed servers. [...]

### Cluster 5fc8e4bc27 — score 10

- Title: ezTaxReturn Data Breach Impacts 2.6 Million People
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-30T07:23:20+00:00
- Link: https://www.securityweek.com/eztaxreturn-data-breach-impacts-2-6-million-people/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach
- affected_industries: government
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: data_breach
- affected_industries: government
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
ezTaxReturn provides online services for preparing and filing federal and state tax returns. The post ezTaxReturn Data Breach Impacts 2.6 Million People appeared first on SecurityWeek .
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: ezTaxReturn Data Breach Impacts 2.6 Million People
  - Published: 2026-12-30T07:23:20+00:00
  - Link: https://www.securityweek.com/eztaxreturn-data-breach-impacts-2-6-million-people/
  - Summary: ezTaxReturn provides online services for preparing and filing federal and state tax returns. The post ezTaxReturn Data Breach Impacts 2.6 Million People appeared first on SecurityWeek .

### Cluster 7ef77852ed — score 10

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

### Cluster c14fe43f64 — score 10

- Title: US attack on Cuba gives Kim Jong Un another reason to cling to his nukes
- Source: NK PRO (policy_strategy_geopolitics)
- Published: 2026-12-29T08:19:24+00:00
- Link: https://www.nknews.org/pro/us-attack-on-cuba-gives-kim-jong-un-another-reason-to-cling-to-his-nukes/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Primary article taxonomy
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Summary

```
The U.S. airstrikes on Cuba this week have once again demonstrated the Trump administration’s willingness to use military force against adversaries, and could shape how North Korea approaches Washington in the years to come. For Pyongyang, the attack on Cuba’s alleged drone program carries particular significance given its decadeslong ideological ties with Havana and its […] The post US attack on Cuba gives Kim Jong Un another reason to cling to his nukes appeared first on NK PRO .
```

#### Corroborating sources (1)

- **NK PRO** (policy_strategy_geopolitics)
  - Title: US attack on Cuba gives Kim Jong Un another reason to cling to his nukes
  - Published: 2026-12-29T08:19:24+00:00
  - Link: https://www.nknews.org/pro/us-attack-on-cuba-gives-kim-jong-un-another-reason-to-cling-to-his-nukes/
  - Summary: The U.S. airstrikes on Cuba this week have once again demonstrated the Trump administration’s willingness to use military force against adversaries, and could shape how North Korea approaches Washington in the years to come. For Pyongyang, the attack on Cuba’s alleged drone program carries particular significance given its decadeslong ideological ties with Havana and its […] The post US attack on Cuba gives Kim Jong Un another reason to cling to his nukes appeared first on NK PRO .

### Cluster 5e79b2cc29 — score 10

- Title: Over 100 U.S.-Based International Law Experts: The Attack on Cuba is Manifestly Unlawful
- Source: Just Security (policy_strategy_geopolitics)
- Published: 2026-12-29T12:21:47+00:00
- Link: https://www.justsecurity.org/180712/100-internatonal-law-experts-cuba/?utm_source=rss&utm_medium=rss&utm_campaign=100-internatonal-law-experts-cuba
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Primary article taxonomy
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Summary

```
Over 100 US-based international law experts sign a letter calling U.S. attack on Cuba manifestly unlawful. The post Over 100 U.S.-Based International Law Experts: The Attack on Cuba is Manifestly Unlawful appeared first on Just Security .
```

#### Corroborating sources (1)

- **Just Security** (policy_strategy_geopolitics)
  - Title: Over 100 U.S.-Based International Law Experts: The Attack on Cuba is Manifestly Unlawful
  - Published: 2026-12-29T12:21:47+00:00
  - Link: https://www.justsecurity.org/180712/100-internatonal-law-experts-cuba/?utm_source=rss&utm_medium=rss&utm_campaign=100-internatonal-law-experts-cuba
  - Summary: Over 100 US-based international law experts sign a letter calling U.S. attack on Cuba manifestly unlawful. The post Over 100 U.S.-Based International Law Experts: The Attack on Cuba is Manifestly Unlawful appeared first on Just Security .

### Cluster c5ff7daea1 — score 10

- Title: How we traced an AWS intrusion to three CyberStrikeAI hosts
- Source: Elastic Security Labs (detection_response_operations)
- Published: 2026-12-28T15:30:00+00:00
- Link: https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 2
- Strong signals: AWS

#### Cluster taxonomy (union across members)
- affected_products: AWS
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- affected_products: AWS
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
One IP reported for EC2 user-data enumeration led us to three Hong Kong hosts running CyberStrikeAI, ARTEX, and PentAGI. See how SSH keys, HTML hashes, and passive DNS linked them once we set aside framework defaults.
```

#### Corroborating sources (2)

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

### Cluster a1e0e45e23 — score 9

- Title: Wireshark 5.0.1 Released, (Sun, Dec 27th)
- Source: SANS Internet Storm Center (government_authoritative)
- Published: 2026-12-27T09:37:43+00:00
- Link: https://isc.sans.edu/diary/rss/33656
- Fetch status: not_attempted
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
Wireshark release 5.0.1 fixes 17 vulnerabilities and 8 bugs.
```

#### Corroborating sources (1)

- **SANS Internet Storm Center** (government_authoritative)
  - Title: Wireshark 5.0.1 Released, (Sun, Dec 27th)
  - Published: 2026-12-27T09:37:43+00:00
  - Link: https://isc.sans.edu/diary/rss/33656
  - Summary: Wireshark release 5.0.1 fixes 17 vulnerabilities and 8 bugs.

### Cluster e184f7220f — score 9

- Title: 6 Things That Help Stop Today’s Fastest Attacks, Our New Year’s Gift to You
- Source: Arctic Wolf (detection_response_operations)
- Published: 2026-12-29T19:13:21+00:00
- Link: https://arcticwolf.com/resources/blog-uk/6-things-that-help-stop-todays-fastest-attacks-our-new-years-gift-to-you-2/
- Fetch status: not_attempted
- Member count: 2
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: financial_services
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- affected_industries: financial_services
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
The recent rise in cyberattacks is hard to ignore. In December, the Financial Times reported that Marsh, the world’s largest insurance broker, received 141 U.S. cyber insurance claims in a single week, compared with a weekly average of just 13 last year. That’s a staggering increase, and it raises an important question: What separates organisations ... 6 Things That Help Stop Today’s Fastest Attacks, Our New Year’s Gift to You
```

#### Corroborating sources (1)

- **Arctic Wolf** (detection_response_operations)
  - Title: 6 Things That Help Stop Today’s Fastest Attacks, Our New Year’s Gift to You
  - Published: 2026-12-29T19:13:21+00:00
  - Link: https://arcticwolf.com/resources/blog-uk/6-things-that-help-stop-todays-fastest-attacks-our-new-years-gift-to-you-2/
  - Summary: The recent rise in cyberattacks is hard to ignore. In December, the Financial Times reported that Marsh, the world’s largest insurance broker, received 141 U.S. cyber insurance claims in a single week, compared with a weekly average of just 13 last year. That’s a staggering increase, and it raises an important question: What separates organisations ... 6 Things That Help Stop Today’s Fastest Attacks, Our New Year’s Gift to You
