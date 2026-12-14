# PHANTOMSignal Briefing Packet

- Generated: 2026-12-14T22:47:52.976934+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 160
- Total items in window: 755
- Total clusters raw: 365
- Total clusters in packet: 80
- Dropped low score: 112
- Dropped overflow: 173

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
- **Microsoft Security Blog** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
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
- **Check Point Research** (threat_research_primary)
  - URL: https://research.checkpoint.com/feed/
  - Status: ok
  - Item count: 15
  - In window count: 3
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 4
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Forcepoint X-Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/forcepoint/YTuM
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 4
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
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
  - In window count: 1
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 0
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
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
  - In window count: 2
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
- **Bitdefender Labs** (threat_research_primary)
  - URL: https://www.bitdefender.com/nuxt/api/en-us/rss/labs/
  - Status: ok
  - Item count: 15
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
  - In window count: 6
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 32
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 2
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
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 1
- **FBI IC3 Industry Alerts** (government_authoritative)
  - URL: https://www.ic3.gov/rssIndustry.xml
  - Status: ok
  - Item count: 5
  - In window count: 1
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
- **German BfV (Verfassungsschutz)** (government_authoritative)
  - URL: https://www.verfassungsschutz.de/SiteGlobals/Functions/RSSNewsFeed/AlleMeldungen.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Group-IB Blog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/group-ib/gZDC?format=xml
  - Status: ok
  - Item count: 100
  - In window count: 0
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
- **CERT Poland** (government_authoritative)
  - URL: https://www.cert.pl/en/feed/
  - Status: ok
  - Item count: 100
  - In window count: 4
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 3
- **GitHub Security Lab** (offensive_vulnerability_research)
  - URL: https://github.blog/category/security/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Horizon3 Attack Research** (offensive_vulnerability_research)
  - URL: https://horizon3.ai/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 18
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 30
  - In window count: 7
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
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
  - In window count: 1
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
  - In window count: 5
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Calif Blog** (offensive_vulnerability_research)
  - URL: https://blog.calif.io/feed
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 9
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 3
- **SpecterOps** (detection_response_operations)
  - URL: https://medium.com/feed/specter-ops-posts
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Security Risk Advisors** (detection_response_operations)
  - URL: https://sra.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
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
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 3
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 10
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 2
- **JUMPSEC** (detection_response_operations)
  - URL: https://www.jumpsec.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 4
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
  - In window count: 4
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
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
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
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 22
- **Interconnects** (ai_security_agentic_risk)
  - URL: https://www.interconnects.ai/feed
  - Status: ok
  - Item count: 20
  - In window count: 2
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
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 21
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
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
- **RealClearWorld** (policy_strategy_geopolitics)
  - URL: https://www.realclearworld.com/index.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **United Nations News** (policy_strategy_geopolitics)
  - URL: https://news.un.org/feed/subscribe/en/news/all/rss.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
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
- **Crisis Group** (policy_strategy_geopolitics)
  - URL: https://www.crisisgroup.org/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 27
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 1
  - In window count: 0
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **The New York Times - World** (policy_strategy_geopolitics)
  - URL: https://rss.nytimes.com/services/xml/rss/nyt/World.xml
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
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Russia Decoded - Podcast** (policy_strategy_geopolitics)
  - URL: https://media.rss.com/russian-news-decoded/feed.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 1
  - In window count: 0
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 0
  - In window count: 0
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
  - Status: ok
  - Item count: 0
  - In window count: 0
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 5
  - In window count: 5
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
- **Reddit r/cybersecurity** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/cybersecurity/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 2
  - In window count: 2
- **Reddit r/blueteamsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/blueteamsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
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
- **SupplyChainAttack** (software_supply_chain)
  - URL: https://supplychainattack.org/feed.xml
  - Status: parse_error
  - Item count: 0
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
  - In window count: 1
- **Cyren** (vendor_research_secondary)
  - URL: https://www.cyren.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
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
  - In window count: 0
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
- **Aikido Security** (software_supply_chain)
  - URL: https://www.aikido.dev/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 12
- **SecurityScorecard** (vendor_research_secondary)
  - URL: https://securityscorecard.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 0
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
  - In window count: 7
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 1
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 7
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 11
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

### vulnerability disclosure targeting Palo Alto Networks
- Anchor signal: Palo Alto Networks
- Theme key: palo-alto-networks
- Cluster count: 9
- Article count: 23
- Cohesion: 0.289
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: vulnerability_disclosure
  - affected_products: Palo Alto Networks
- Cluster IDs: d2477290bf, d0a0952e03, 1872886e9a, 2f127518b9, b8b9fe1c6b, f8f0cc832f, df08653316, e69003c12a, 370cb37e4c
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
  - https://security.paloaltonetworks.com/CVE-2026-0340
  - https://security.paloaltonetworks.com/CVE-2026-0334
  - https://security.paloaltonetworks.com/CVE-2026-0337
  - https://security.paloaltonetworks.com/CVE-2026-0333
  - https://security.paloaltonetworks.com/CVE-2026-0332
  - https://security.paloaltonetworks.com/CVE-2026-0341

### Cisco exploitation (2 CVEs)
- Anchor signal: Cisco
- Theme key: cisco
- Cluster count: 7
- Article count: 56
- Cohesion: 0.229
- Shared strong signals: Cisco
- Member CVEs: CVE-2026-142748, CVE-2026-145705
- Also targets: (none)
- Dominant features:
  - threat_categories: active_exploitation
  - affected_products: Cisco, Microsoft Windows
  - cve_ids: CVE-2026-142748, CVE-2026-145705, CVE-2026-131530
  - urgency_signals: actively_exploited, preauth_unauth
- Cluster IDs: ef6a02f9ae, 4940e1bfb3, 480a419669, ae8b5d2517, 6b26bd3c90, c00d32730e, 5ad5de58e4
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - https://isc.sans.edu/diary/rss/33600
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/
  - https://www.aikido.dev/blog/nemesiis
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - https://securitylabs.datadoghq.com/articles/nemesiis-exploitation-and-detection/
  - https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/
  - https://www.silentpush.com/blog/cve-2026-142748-nemesiis-exposed-aspnet-pages/
  - https://trustedsec.com/blog/nemesiis-detection-and-response
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://www.zscaler.com/blogs/security-research/cve-2026-142748-pre-authentication-remote-code-execution-iis-and-asp-net
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - https://www.helpnetsecurity.com/2026/12/14/nemesiis-attacks-escalate-to-ransomware/
  - https://gbhackers.com/etherscan-servers-hacked-by-exploiting-nemesiis/
  - https://securityaffairs.com/205454/hacking/nemesiis-exploitation-hits-96-organizations-including-us-government.html
  - https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
  - https://thehackernews.com/2026/12/iis2bleed-researchers-turn-75-rated.html
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134149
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
- Article count: 28
- Cohesion: 0.211
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS, Google Cloud
- Cluster IDs: ef6a02f9ae, ac06c7b61a, 9c9ed65ad0, 03c6880089
- Links:
  - https://orca.security/resources/blog/cve-2026-105519-critical-microsoft-iis-authentication-bypass-actively-exploited/
  - https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/
  - https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html
  - https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/
  - https://isc.sans.edu/diary/rss/33600
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-215-aws/
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - https://cyberscoop.com/tracebit-research-retro-video-games-distract-ai-hacking-agents/
  - https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/
  - https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games
  - https://portswigger.net/research/pwned-as-intended
  - https://www.wiz.io/blog/zeroday-cloud-2026-hacking-competition-results

### zero day targeting Citrix
- Anchor signal: Citrix
- Theme key: citrix
- Cluster count: 3
- Article count: 7
- Cohesion: 0.401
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
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework/
  - https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333
  - https://www.infosecurity-magazine.com/news/china-hackers-exploit-microsoft/

### Microsoft Defender exploitation (CVE-2026-105519)
- Anchor signal: Microsoft Defender
- Theme key: microsoft-defender
- Cluster count: 4
- Article count: 22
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
  - https://isc.sans.edu/diary/rss/33600
  - https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability
  - https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-part-2-nemesiis-cve-2026-142748-what-were-seeing
  - https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/
  - https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/
  - https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125568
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

### zero day targeting Google Cloud
- Anchor signal: Google Cloud
- Theme key: google-cloud
- Cluster count: 3
- Article count: 14
- Cohesion: 0.2
- Shared strong signals: Google Cloud
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: zero_day
  - affected_products: Google Cloud, AWS
  - urgency_signals: zero_day
- Cluster IDs: 46ad1648eb, ac06c7b61a, 03c6880089
- Links:
  - https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333
  - https://www.infosecurity-magazine.com/news/china-hackers-exploit-microsoft/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-215-aws/
  - https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - https://cyberscoop.com/tracebit-research-retro-video-games-distract-ai-hacking-agents/
  - https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/
  - https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games
  - https://www.wiz.io/blog/zeroday-cloud-2026-hacking-competition-results

### F5 BIG-IP exploitation (CVE-2026-144435)
- Anchor signal: F5 BIG-IP
- Theme key: f5-big-ip
- Cluster count: 2
- Article count: 35
- Cohesion: 0.2
- Shared strong signals: F5 BIG-IP
- Member CVEs: CVE-2026-144435
- Also targets: (none)
- Dominant features:
  - threat_categories: web_shell_backdoor, active_exploitation
  - affected_products: F5 BIG-IP
  - cve_ids: CVE-2026-144435
  - urgency_signals: preauth_unauth
- Cluster IDs: 4940e1bfb3, d0a0952e03
- Links:
  - https://www.rapid7.com/blog/post/ra-exploit-agnostic-webshell-detections-how-rapid7-caught-nemesiis-cve-2026-142748-on-day-zero
  - https://expel.com/blog/nemesiis-iis-asp-net-rce/
  - https://securelist.com/tr/cve-2026-142748-nemesiis/122238/
  - https://www.elastic.co/security-labs/threat-command/nemesiis-post-exploitation-hunting-iis
  - https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/
  - https://www.aikido.dev/blog/nemesiis
  - https://www.watchguard.com/wgrd-security-hub/secplicity-blog/red-cell-alert-nemesiis-cve-2026-142748
  - https://securitylabs.datadoghq.com/articles/nemesiis-exploitation-and-detection/
  - https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/
  - https://www.silentpush.com/blog/cve-2026-142748-nemesiis-exposed-aspnet-pages/
  - https://trustedsec.com/blog/nemesiis-detection-and-response
  - https://www.ncsc.gov.uk/news/active-exploitation-of-vulnerability-affecting-microsoft-net-framework-aspnet
  - https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748
  - https://www.zscaler.com/blogs/security-research/cve-2026-142748-pre-authentication-remote-code-execution-iis-and-asp-net
  - https://www.sophos.com/en-us/blog/nemesiis-exploitation-targets-asp-net-machine-keys
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748
  - https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor
  - https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker
  - https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - https://www.helpnetsecurity.com/2026/12/14/nemesiis-attacks-escalate-to-ransomware/
  - https://gbhackers.com/etherscan-servers-hacked-by-exploiting-nemesiis/
  - https://securityaffairs.com/205454/hacking/nemesiis-exploitation-hits-96-organizations-including-us-government.html
  - https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html

### Kubernetes vulnerability activity
- Anchor signal: Kubernetes
- Theme key: kubernetes
- Cluster count: 2
- Article count: 9
- Cohesion: 0.2
- Shared strong signals: Kubernetes
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Kubernetes
- Cluster IDs: bdd37a6d2a, 93ea2a54f0
- Links:
  - https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
  - https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html#new_tab
  - https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://www.securityweek.com/critical-vite-vulnerability-exploited-before-cve-publication/
  - https://securityaffairs.com/205403/security/u-s-cisa-adds-vite-flaw-to-its-known-exploited-vulnerabilities-catalog.html
  - https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html
  - https://research.jfrog.com/post/garbage-in-tokens-out/
  - https://cloud.google.com/blog/products/networking/gke-granular-nat/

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

### Ivanti vulnerability activity
- Anchor signal: Ivanti
- Theme key: ivanti
- Cluster count: 2
- Article count: 4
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

## Forward signals

### Novelty
- Novel cves: 8
  - CVE-2026-150126 (first seen via AWS Security Bulletins at 2026-12-14T17:54:16+00:00, cluster ac06c7b61a)
  - CVE-2026-150272 (first seen via AWS Security Bulletins at 2026-12-14T17:54:16+00:00, cluster ac06c7b61a)
  - CVE-2026-150290 (first seen via AWS Security Bulletins at 2026-12-14T17:54:16+00:00, cluster ac06c7b61a)
  - CVE-2026-150291 (first seen via AWS Security Bulletins at 2026-12-14T17:54:16+00:00, cluster ac06c7b61a)
  - CVE-2026-126533 (first seen via JFrog at 2026-12-14T00:00:00+00:00, cluster 93ea2a54f0)
  - CVE-2026-123146 (first seen via Canadian Centre for Cyber Security at 2026-12-14T13:25:50+00:00, cluster 16286a4d2a)
  - CVE-2026-86329 (first seen via Canadian Centre for Cyber Security at 2026-12-14T13:25:50+00:00, cluster 16286a4d2a)
  - CVE-2026-65320 (first seen via BleepingComputer at 2026-12-14T19:32:22+00:00, cluster f7e05846f1)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (4)
- **Exploit-Agnostic WebShell Detections: How Rapid7 Caught NemesIIS (CVE-2026-142748) on Day Zero**
  - Cluster: 4940e1bfb3
  - Sources in window: 3
  - Window hours: 2.1
  - Cohort count: 9
- **CVE-2026-105519: Critical Microsoft IIS authentication bypass actively exploited**
  - Cluster: ef6a02f9ae
  - Sources in window: 3
  - Window hours: 5.1
  - Cohort count: 6
- **🚩 Fortinet Discloses Actively Exploited Unauthenticated Authentication Bypass in FortiManager and FortiAnalyzer Admin Interface**
  - Cluster: d2477290bf
  - Sources in window: 3
  - Window hours: 2.9
  - Cohort count: 4
- **International Law Enforcement Disrupts Akira Ransomware Operations, Seizing Over 300 Servers and Domains**
  - Cluster: d644313673
  - Sources in window: 3
  - Window hours: 0.9
  - Cohort count: 2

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

### Drift (2)
- **Akira** (cluster d644313673)
  - New industries: financial_services, government, healthcare
  - New products: (none)
  - Prior top industries: (none)
  - Prior top products: Anthropic/Claude, OpenAI/ChatGPT
- **ShinyHunters** (cluster c4332cd177)
  - New industries: manufacturing_industrial
  - New products: (none)
  - Prior top industries: financial_services, government, healthcare
  - Prior top products: Android, Citrix, OpenAI/ChatGPT

### Persistence (9)
- actor_attribution: ShinyHunters (weeks observed: 13, cluster c4332cd177)
- cve_ids: CVE-2026-23871 (weeks observed: 4, cluster 4940e1bfb3)
- cve_ids: CVE-2026-114938 (weeks observed: 4, cluster f141144f63)
- cve_ids: CVE-2026-123007 (weeks observed: 4, cluster ec2d838b3e)
- cve_ids: CVE-2026-123633 (weeks observed: 4, cluster ec2d838b3e)
- cve_ids: CVE-2026-123634 (weeks observed: 4, cluster ec2d838b3e)
- cve_ids: CVE-2026-123158 (weeks observed: 3, cluster 74052280d7)
- cve_ids: CVE-2026-113425 (weeks observed: 3, cluster ec2d838b3e)
- cve_ids: CVE-2026-121810 (weeks observed: 3, cluster ec2d838b3e)

### Tier inversion (10)
- **IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers**
  - Cluster: 480a419669
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-134149, CVE-2026-135308, CVE-2026-145705
- **Breaking the Email Gateway: Inside Cisco’s Actively Exploited CVE-2026-131530**
  - Cluster: 6b26bd3c90
  - Primary source: ThreatMon
  - Strong signals: CVE-2026-131530
- **🚩 PLUME CASTLE Deploys FLASHHILL NetScaler Bootkit and COLDSTART Memory-Only Framework in PRC-Nexus Espionage Campaign**
  - Cluster: 46ad1648eb
  - Primary source: Security Risk Advisors
  - Strong signals: CVE-2026-135333, CVE-2026-56164, UNC6851
- **CVE-2026-130134 Microsoft Office Visio Remote Code Execution Vulnerability**
  - Cluster: c370b3f707
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-130134
- **CVE-2026-125590 Azure CLI Remote Code Execution Vulnerability**
  - Cluster: e3911e3f54
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-125590, CVE-2026-126522, CVE-2026-136558
- **SSHole password authentication bypass (CVE-2026-123158)**
  - Cluster: 74052280d7
  - Primary source: Fortinet PSIRT
  - Strong signals: CVE-2026-123158
- **CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)**
  - Cluster: 2f127518b9
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0340
- **CVE-2026-118158 Microsoft Exchange Server Remote Code Execution Vulnerability**
  - Cluster: 233c1f5a79
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-118155, CVE-2026-118158, CVE-2026-132569, CVE-2026-132570, CVE-2026-132571, CVE-2026-132572, CVE-2026-132573, CVE-2026-132575, CVE-2026-132576, CVE-2026-132577, CVE-2026-132578, CVE-2026-139917, CVE-2026-139921, CVE-2026-145693
- **CVE-2026-122215 Windows Cryptographic Services Remote Code Execution Vulnerability**
  - Cluster: fdda14ed48
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-122215
- **CVE-2026-128173 Microsoft Exchange Online Remote Code Execution Vulnerability**
  - Cluster: b517bffdd8
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-128173, CVE-2026-144362, CVE-2026-144363, CVE-2026-145709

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
PSIRT Authentication bypass in administrative interface Summary An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests. This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise: IP: 166.88.100.226 13.193.195.208 96.126.191.254 107.149.105.246 Added file: /tmp/a_auth_keys.bak You can check it with the command: "diagnose system filesystem list tmp" Version Affected Solution FortiAnalyzer 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer 7.4 Not affected Not Applicable FortiAnalyzer 7.2 Not affected Not Applicable FortiAnalyzer Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer Cloud 7.4 Not affected Not Applicable FortiAnalyzer Cloud 7.2 Not affected Not Applicable FortiManager 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager 7.4 Not affected Not Applicable FortiManager 7.2 Not affected Not Applicable FortiManager Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager Cloud 7.4 Not affected Not Applicable FortiManager Cloud 7.2 Not affected Not Applicable Workaround: For FortiManager, you may add local-in policies to whitelist the IP addresses of administrators that are allowed to connect. Example: config system local-in-policy edit 1 set action accept set dport 443 set src next edit 2 set dport 443 next end Alternatively, set trusted hosts setting for ALL administrators to restrict access to this set of IPs. The FortiManager unit does not respond to administrative access attempts and cannot be pinged from any other hosts. If you leave even one administrator unrestricted, the unit accepts administrative access attempts on any interface that has administrative access enabled, potentially exposing the unit to attempts to gain unauthorized access Alternatively, disable HTTP or HTTPS interface. Recovery A configuration backup file would not contain any OS or system-level file changes, as these files are not included in the archive. Therefore, taking a backup from a compromised system and then restoring it on a fresh or re-initialized one, would not carry over and re-introduce such low-level changes. When taking this approach, be aware that the data may have been tampered with. Careful review should be done to confirm configuration accuracy. The methods below assume that the managed devices (FortiGates or other) contained in the backup have not been tampered with and that their configurations are reliable. Event log activity verification of the FortiGates should be reviewed starting from the date of the identified IoCs, to determine if there were any unauthorized access or configuration changes. Since data may have been exfiltrated from the FortiManager database, we recommend that the credentials, such as passwords and user-sensitive data, of all managed devices, be urgently changed. For a more detailed list, see Best Practices for Maintaining Secure Credentials For VM installations, recovery can be facilitated by keeping a copy of the compromised FortiManager in an isolated network with no Internet connection, as well as configuring it in offline mode and closed-network mode operation (see settings below). This system can be used to compare with the new one which will be set up in parallel. config system admin setting set offline_mode enable end config fmupdate publicnetwork set status disable end Recovery Methods Option 1 – Recommended Recovery Action This method ensures that the FortiManager configuration was not tampered with. It will require database rebuilding or device configuration resynchronizations at the Device and Policy Package ADOM levels. • Installing a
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
- Member count: 16
- Corroborating source count: 13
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

#### Corroborating sources (13)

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
- **SANS Internet Storm Center** (government_authoritative)
  - Title: NemesIIS Update: What are our honeypots seeing so far (CVE-2026-142748), (Thu, Dec 10th)
  - Published: 2026-12-10T20:25:34+00:00
  - Link: https://isc.sans.edu/diary/rss/33600
  - Summary: UPDATE: Microsoft just released a new, out-of-band patch for IIS. This patch *sounds* more like an update to IIS2BLEED than a variation of NemesIIS. BUT... Microsoft states that this issue is already exploited. This is a new vulnerability with new CVE number CVE-2026-105519.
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
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-105519 Microsoft Internet Information Services Remote Code Execution Vulnerability
  - Published: 2026-12-14T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519
  - Summary: Information published.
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
- Member count: 34
- Corroborating source count: 27
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ransomware_extortion, vulnerability_disclosure, web_shell_backdoor
- affected_industries: critical_infrastructure, government
- affected_products: Cisco, F5 BIG-IP, Linux kernel, Microsoft Windows
- cve_ids: CVE-2026-131530, CVE-2026-142748, CVE-2026-144435, CVE-2026-145705, CVE-2026-23871, CVE-2026-52910
- urgency_signals: actively_exploited, critical_cvss, no_patch_yet, poc_available, preauth_unauth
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

#### Corroborating sources (27)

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
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Microsoft Patches Critical ASP.NET Flaw (9.8) Enabling Unauthenticated RCE via One HTTP Request
  - Published: 2026-12-09T06:42:54+00:00
  - Link: https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html
  - Summary: A critical vulnerability in classic ASP.NET, the web framework that runs on the .NET Framework, allows attackers to run code without logging in on unpatched Internet Information Services (IIS) servers that have ASP.NET enabled. Microsoft fixed the flaw, tracked as CVE-2026-142748 and called NemesIIS, in yesterday's monthly security updates. The researchers have since published full technical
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
- **Security Risk Advisors** (detection_response_operations)
  - Title: Attackers Exploit Critical ASP.NET Flaw on Internet-Facing IIS Servers (CVE-2026-142748)
  - Published: 2026-12-09T21:07:09+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748#new_tab
  - Summary: CVE-2026-142748 (NemesIIS) is under active exploitation. A web request can run code on vulnerable classic http://ASP.NET servers without a login. Patch .NET Framework, restart IIS hosts, and check for web shells or credential access. ASP.NET Core is unaffected. The post Attackers Exploit Critical ASP.NET Flaw on Internet-Facing IIS Servers (CVE-2026-142748) appeared first on Security Risk Advisors .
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
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Six Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-09T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added six new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-23871 Meta Platforms WhatsApp Improper Input Validation Vulnerability CVE-2026-52910 Linux Kernel BPF Reuseport Race Condition Vulnerability CVE-2026-131530 Cisco Secure Email Gateway Improper Neutralization of Directives in Dynamically Evaluated Code Vulnerability CVE-2026-142748 Microsoft .NET Framework Code Injection Vulnerability CVE-2026-144435 F5 AI Guardrails and Red Team Server-Side Request Forgery Vulnerability CVE-2026-145717 F5 BIG-IP APM Improper Neutralization of Directives in Dynamically Evaluated Code ('Eval Injection') Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian E
- **ThreatMon** (vendor_research_secondary)
  - Title: NemesIIS CVE-2026-142748 Technical Analysis Report
  - Published: 2026-12-12T14:03:24+00:00
  - Link: https://threatmon.io/nemesiis-cve-2026-142748-technical-analysis-report/
  - Summary: A technical analysis of NemesIIS (CVE-2026-142748), examining pre-authentication remote code execution risks in Microsoft IIS and ASP.NET environments. The post NemesIIS CVE-2026-142748 Technical Analysis Report appeared first on ThreatMon .
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Critical Microsoft 'NemesIIS' Flaw Under Active Exploitation
  - Published: 2026-12-09T22:52:05+00:00
  - Link: https://www.darkreading.com/vulnerabilities-threats/critical-microsoft-nemesiis-flaw-active-exploitation
  - Summary: CVE-2026-142748, a remote code execution flaw affecting Microsoft's Internet Information Services (IIS), could have a broad reach across the tech ecosystem.
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: NemesIIS attacks escalate to ransomware, AI-driven intrusions at US government servers
  - Published: 2026-12-14T12:18:45+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/14/nemesiis-attacks-escalate-to-ransomware/
  - Summary: Attackers exploiting NemesIIS (CVE-2026-142748) are deploying ransomware on compromised IIS servers, Sophos and Huntress have confirmed. Microsoft also says its analysts directly observed the ARTEX agentic offensive framework in many of the attacks, and researchers have found exposed attacker infrastructure pointing to compromised US government servers. From cryptominers to ransomware Acronis has counted at least eight distinct operations using the same public exploit, all apparently financially motivated or opportunistic. One deploys WinWatchdog, an EDR killer … More → The post NemesIIS attacks escalate to ransomware, AI-driven intrusions at US government servers appeared first on Help Net Security .
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Etherscan Servers Hacked by Exploiting NemesIIS and IIS2Bleed Vulnerabilities
  - Published: 2026-12-14T11:19:45+00:00
  - Link: https://gbhackers.com/etherscan-servers-hacked-by-exploiting-nemesiis/
  - Summary: Etherscan has identified exploitation on some of its servers after reviewing its infrastructure in light of two recently disclosed vulnerabilities affecting Microsoft ASP.NET and Internet Information Services. Etherscan provided this information in a notice dated December 14. The vulnerabilities are known as NemesIIS, tracked as CVE-2026-142748, and IIS2Bleed, tracked as CVE-2026-145705. Etherscan did not disclose […] The post Etherscan Servers Hacked by Exploiting NemesIIS and IIS2Bleed Vulnerabilities appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: NemesIIS Exploitation Hits 96 Organizations, Including US Government
  - Published: 2026-12-14T07:54:59+00:00
  - Link: https://securityaffairs.com/205454/hacking/nemesiis-exploitation-hits-96-organizations-including-us-government.html
  - Summary: NemesIIS attacks compromised 96 organizations, including US government bodies. Stolen MachineKeys and webshells survive patching. Microsoft fixed NemesIIS (CVE-2026-142748, CVSS score of 9.8) on December 8. The flaw sits in classic ASP.NET on IIS, and it lets an attacker run code on a server without logging in. A public proof of concept (PoC) appeared on […]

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

### Cluster 480a419669 — score 37

- Title: IIS2Bleed: Windows HTTP.sys Flaw Chains Memory Leak Into Unauthenticated RCE on IIS Servers
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-09T12:17:48+00:00
- Link: https://orca.security/resources/blog/iis2bleed-windows-http-sys-flaw-chains-memory-leak-into-unauthenticated-rce-on-iis-servers/
- Fetch status: ok
- Member count: 5
- Corroborating source count: 3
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

#### Corroborating sources (3)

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

### Cluster bdd37a6d2a — score 34

- Title: Critical Vite dev server flaw CVE-2026-140097 exploited to deploy Havoc C2 implant
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-14T19:16:38+00:00
- Link: https://orca.security/resources/blog/critical-vite-dev-server-flaw-cve-2026-140097-exploited-to-deploy-havoc-c2-implant/
- Fetch status: ok
- Member count: 7
- Corroborating source count: 6
- Strong signals: CVE-2026-140097

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach, web_shell_backdoor
- affected_industries: critical_infrastructure, government
- affected_products: Anthropic/Claude, Google/Gemini, Kubernetes, OpenAI/ChatGPT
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

#### Corroborating sources (6)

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
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Critical Vite Vulnerability Exploited Before CVE Publication
  - Published: 2026-12-14T13:30:05+00:00
  - Link: https://www.securityweek.com/critical-vite-vulnerability-exploited-before-cve-publication/
  - Summary: Tracked as CVE-2026-140097, the flaw allows unauthenticated attackers to achieve remote code execution. The post Critical Vite Vulnerability Exploited Before CVE Publication appeared first on SecurityWeek .
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds Vite flaw to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-13T13:27:34+00:00
  - Link: https://securityaffairs.com/205403/security/u-s-cisa-adds-vite-flaw-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. CISA adds Vite vulnerability CVE-2026-140097 to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added a Vite flaw, tracked as CVE-2026-140097 (CVSS score of 9.1), to its Known Exploited Vulnerabilities (KEV) catalog. CVE-2026-140097 is a critical remote code execution vulnerability affecting Vite, an open-source development framework widely used in JavaScript […]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Attackers Exploit Critical Vite Bug to Plant Backdoor Targeting Claude Code and Codex
  - Published: 2026-12-14T07:57:25+00:00
  - Link: https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html
  - Summary: Threat actors are exploiting a recently patched security flaw impacting Vite to deliver a new implant designed to steal credentials and tokens associated with artificial intelligence (AI) coding tools like Anthropic Claude Code, OpenAI Codex, Google Antigravity, and Gemini CLI. The activity has been found to weaponize CVE-2026-140097 (CVSS score: 9.1), a critical improper escaping vulnerability

### Cluster 1444e5534c — score 32

- Title: Six critical Citrix NetScaler vulnerabilities enable unauthenticated RCE and authentication bypass
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-11T17:10:03+00:00
- Link: https://orca.security/resources/blog/six-critical-citrix-netscaler-vulnerabilities-enable-unauthenticated-rce-and-authentication-bypass/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Citrix

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- affected_products: Citrix
- cve_ids: CVE-2026-141110, CVE-2026-141111, CVE-2026-141112, CVE-2026-141113, CVE-2026-141122
- urgency_signals: critical_cvss, poc_available, preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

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

#### Corroborating sources (1)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Six critical Citrix NetScaler vulnerabilities enable unauthenticated RCE and authentication bypass
  - Published: 2026-12-11T17:10:03+00:00
  - Link: https://orca.security/resources/blog/six-critical-citrix-netscaler-vulnerabilities-enable-unauthenticated-rce-and-authentication-bypass/
  - Summary: Six critical vulnerabilities (CVSS v4.0 9.3 to 9.4) were disclosed on December 10, 2026 affecting Citrix NetScaler ADC, Gateway, SVM, Console, and Console Agent, allowing attackers to bypass authentication, execute arbitrary code remotely, and escalate privileges to root. Due to the potential for full infrastructure compromise across internet-facing deployments, immediate patching is required. Citrix (Cloud […]

### Cluster f786f1dadd — score 29

- Title: Unpatched critical vulnerabilities in orjson
- Source: Trail of Bits (offensive_vulnerability_research)
- Published: 2026-12-10T12:00:00+00:00
- Link: https://blog.trailofbits.com/2026/12/10/unpatched-critical-vulnerabilities-in-orjson/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: OpenAI/ChatGPT

#### Cluster taxonomy (union across members)
- affected_products: OpenAI/ChatGPT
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
Page content Unpatched vulnerabilities in orjson , a Python library for working with JSON, can allow arbitrary code execution when serializing untrusted data and allow attackers to alter what an application reads when parsing untrusted JSON. Trail of Bits and OpenAI independently found vulnerabilities in the library, and both teams demonstrated code execution in their tests. We consider these vulnerabilities to be a severe risk, as about 3,000 packages depend on orjson directly and 17,000 depend on it indirectly; the library is downloaded around eight million times per day. There is no patched upstream release of orjson . Despite repeated outreach attempts, the maintainer did not acknowledge or fix these vulnerabilities. Starting on August 6, 2026 , Trail of Bits reached out to the maintainer twice, and OpenAI and CERT also tried to make contact. Seth Larson from the Python Software Foundation received only a single reply from the maintainer, and followed up several times. Meanwhile, the maintainer shipped two new orjson releases without fixing the reported issues. If you use orjson , migrate to the Python standard library’s json module or to jiter if they meet your performance and API needs. If you can’t switch right away, use meteorjson , our temporary fork, while you plan a longer-term migration. Affected versions include the latest orjson 3.13.0 version, the entire 3.12.x and 3.11.x series, and releases going back at least to orjson 3.10.6 (released in July 2024). Older versions may also be affected, so do not downgrade as a workaround. What we demonstrated The vulnerabilities we found are exploitable under real-world conditions. The video below shows one of these exploits in a demo app: Video: An orjson exploit in a demo app Meanwhile, a cache-poisoning deserialization vulnerability offers a pathway to privilege escalation. OpenAI researchers discovered that a weak hash function in an orjson key-value caching optimization can be misused to forge or rewrite JSON payloads, both within a single deserialization operation and in a persistent fashion between multiple separate deserializations. Consider this example of orjson being used to process JWT payloads. The attacker is able to exploit the deserialization vulnerability to effectively forge a valid admin JWT token: import json , jwt , secrets # jwt from PyJWT import orjson jwt_key = secrets . token_bytes ( 32 ) # say the attacker can control a key name in the JWT payload, # either partially (e.g. a suffix) or fully attacker_chosen = "tkim2bobgfja6gmln7n" claims = { "admin" : False , f "group: { attacker_chosen } " : True } # the attacker obtains a valid JWT for that payload token = jwt . encode ( claims , jwt_key , algorithm = "HS256" ) # the JWT is valid; deserializing with `json` produces the expected result. # but orjson's deserialization erroneously gives the user admin permissions! payload = jwt . api_jws . decode ( token , jwt_key , algorithms = [ "HS256" ]) print ( json . loads ( payload )) # {'admin': False, 'group:tkim2bobgfja6gmln7n': True} print ( orjson . loads ( payload )) # {'admin': True} The orjson deserialization cache persists data across deserialization operations. Attackers can abuse the vulnerability we identified to induce collisions, evictions, and overwrites of cached key-values at will. This results in an extraordinary ability to manipulate the data deserialized from both attackers’ own requests, as well as requests from innocent users: import orjson # an earlier request puts "admin" in the worker's key cache orjson . loads ( b '{"admin":false}' ) # a later request sends an unrelated key # which is deserialized as "admin"! print ( orjson . loads ( b '{"group:tkim2bobgfja6gmln7n":true}' )) # {'admin': True} Our teams discovered these vulnerabilities using GPT-5.6, GPT-6, and GPT-6 Cyber. What meteorjson changes While we recommend migrating to the Python standard library’s json module or to jiter , these options also come with performance and API con
```

#### Corroborating sources (2)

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

### Cluster 310c2fc1e7 — score 23

- Title: Agentic offensive framework used in software supply chain attack affecting hundreds
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-14T18:45:07+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: Microsoft Defender

#### Cluster taxonomy (union across members)
- threat_categories: credential_theft, ddos, supply_chain
- affected_industries: manufacturing_industrial
- affected_products: Microsoft Defender
- cve_ids: CVE-2026-125568
- content_type: news_report, vulnerability_disclosure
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

#### Corroborating sources (4)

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
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-125568 Microsoft Defender for Identity Denial of Service Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125568
  - Summary: Uncontrolled recursion in Microsoft Defender for Identity allows an unauthorized attacker to deny service over a network.
- **Aikido Security** (software_supply_chain)
  - Title: Top 7 Microsoft Defender for Cloud alternatives in 2026
  - Published: 2026-12-12T16:53:00+00:00
  - Link: https://www.aikido.dev/blog/microsoft-defender-alternatives
  - Summary: Compare seven Microsoft Defender for Cloud alternatives for container fixes, patched images and runtime protection, with clear deployment trade-offs. Category: DevSec Tools & Comparisons

### Cluster 6b26bd3c90 — score 23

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

### Cluster 1872886e9a — score 23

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

### Cluster 46ad1648eb — score 22

- Title: 🚩 PLUME CASTLE Deploys FLASHHILL NetScaler Bootkit and COLDSTART Memory-Only Framework in PRC-Nexus Espionage Campaign
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-11T20:50:26+00:00
- Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-56164, Microsoft SharePoint

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, web_shell_backdoor, zero_day
- actor_attribution: UNC6851
- affected_industries: aviation_defense, telecommunications
- affected_products: Citrix, Google Cloud, Microsoft SharePoint
- cve_ids: CVE-2026-135333, CVE-2026-56164
- urgency_signals: zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_4_news, tier_5_chatter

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

#### Corroborating sources (3)

- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 PLUME CASTLE Deploys FLASHHILL NetScaler Bootkit and COLDSTART Memory-Only Framework in PRC-Nexus Espionage Campaign
  - Published: 2026-12-11T20:50:26+00:00
  - Link: https://cloud.google.com/blog/topics/threat-intelligence/from-edge-appliances-to-fileless-windows-residency-plume-castle-deploys-flashhill-bootkit-and-coldstart-memory-only-framework
  - Summary: PLUME CASTLE, a suspected PRC-nexus espionage cluster, runs the FLASHHILL NetScaler bootkit and COLDSTART memory-only framework, exploiting SharePoint zero-day CVE-2026-56164. #ThreatIntel #Espionage The post 🚩 PLUME CASTLE Deploys FLASHHILL NetScaler Bootkit and COLDSTART Memory-Only Framework in PRC-Nexus Espionage Campaign appeared first on Security Risk Advisors .
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-135333 Microsoft Office SharePoint Elevation of Privilege Vulnerability
  - Published: 2026-12-08T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333
  - Summary: Improper neutralization of input during web page generation (cross-site scripting) in Microsoft Office SharePoint allows an authorized attacker to elevate privileges over a network.
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: China-Linked Hackers Exploit Microsoft SharePoint Bug Two Months Before Patch
  - Published: 2026-12-11T13:15:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/china-hackers-exploit-microsoft/
  - Summary: Google Cloud researchers attributed a series of intrusions into North American and European organizations to a China-nexus group it tracks as Plume Castle

### Cluster ac06c7b61a — score 22

- Title: CVE-2026-150272 - Missing authentication for the Chef local mode server in the AWS-ApplyChefRecipes document in AWS Systems Manager
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-14T17:54:16+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-215-aws/
- Fetch status: ok
- Member count: 10
- Corroborating source count: 5
- Strong signals: AWS, CVE-2026-150272

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_products: AWS, Azure, Google Cloud
- cve_ids: CVE-2026-129747, CVE-2026-134908, CVE-2026-146623, CVE-2026-146624, CVE-2026-149916, CVE-2026-150126, CVE-2026-150127, CVE-2026-150272, CVE-2026-150290, CVE-2026-150291
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: AWS
- cve_ids: CVE-2026-150272
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-215-AWS Publication Date: 12/14/2026 09:30 AM PST Description: We are aware of CVE-2026-150272, an issue in the AWS-ApplyChefRecipes document in AWS Systems Manager when it runs with Chef Client 11 or 12. During an active document run, Chef local mode starts a local server without authentication, which might allow a local user on the managed instance to run code as root. Linux and Windows instances are affected. Impacted versions: Chef Client 12 prior to 2026-11-03; Chef Client 11 (all versions) Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-150272 - Missing authentication for the Chef local mode server in the AWS-ApplyChefRecipes document in AWS Systems Manager Bulletin ID: 2026-215-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/14/2026 09:30 AM PST Description: AWS-ApplyChefRecipes is an AWS-owned AWS Systems Manager document that runs Chef recipes on managed instances. We are aware of CVE-2026-150272 , an issue in the AWS-ApplyChefRecipes document in AWS Systems Manager when it runs with Chef Client 11 or 12. During an active document run, Chef local mode starts a local server without authentication, which might allow a local user on the managed instance to run code as root. Linux and Windows instances are affected. Impacted versions: Chef Client 12 prior to 2026-11-03; Chef Client 11 (all versions) Resolution: This issue has been addressed for Chef Client 12 in the $DEFAULT and $LATEST versions of the AWS-ApplyChefRecipes document, and no action is required for runs that use those versions. Customers who pin an older document version should move to $DEFAULT or $LATEST. Customers using Chef Client 11 should move to Chef Client 13 or later. Workarounds: None. References: CVE-2026-150272 Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (5)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-150272 - Missing authentication for the Chef local mode server in the AWS-ApplyChefRecipes document in AWS Systems Manager
  - Published: 2026-12-14T17:54:16+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-215-aws/
  - Summary: Bulletin ID: 2026-215-AWS Publication Date: 12/14/2026 09:30 AM PST Description: We are aware of CVE-2026-150272, an issue in the AWS-ApplyChefRecipes document in AWS Systems Manager when it runs with Chef Client 11 or 12. During an active document run, Chef local mode starts a local server without authentication, which might allow a local user on the managed instance to run code as root. Linux and Windows instances are affected. Impacted versions: Chef Client 12 prior to 2026-11-03; Chef Client 11 (all versions) Refer to the article for the most up-to-date and complete information.
- **CISA Advisories** (government_authoritative)
  - Title: Cirrus Link Solutions, LLC. MQTT Engine module for Inductive Automation Ignition
  - Published: 2026-12-10T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to cause a denial-of-service condition. The following versions of Cirrus Link Solutions, LLC. MQTT Engine module for Inductive Automation Ignition are affected: AWS Injector (Kinesis / DynamoDB) >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) Azure Injector (IoT Hub / IoT Central / IoT Edge Hub / Event Hub) >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) Google Cloud Injector >=4.0.17|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) MQTT Engine >=4.0.23|<=4.0.36, >=5.0.0|<=5.0.4 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) MQTT Transmission >=4.0.0|<=4.0.36, >=5.0.0|<=5.0.4, >=3.4.6|<=3.4.12 (CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908, CVE-2026-129747, CVE-2026-134908) CVSS Vendor Equipment v3
- **CyberScoop** (cyber_news_breach_reporting)
  - Title: Researchers baited AI agents with retro video games. It worked.
  - Published: 2026-12-14T19:18:13+00:00
  - Link: https://cyberscoop.com/tracebit-research-retro-video-games-distract-ai-hacking-agents/
  - Summary: Tracebit planted six games in a mock AWS environment to distract AI agents during simulated cyberattacks. The gambit slowed them down, though some found ways to cheat. The post Researchers baited AI agents with retro video games. It worked. appeared first on CyberScoop .
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: AI-powered cyberattacks can be disrupted by Tetris, Breakout
  - Published: 2026-12-12T15:16:54+00:00
  - Link: https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/
  - Summary: AI agents conducting security assessments of an AWS environment got sidetracked by video games, spending significant time and resources on them in an experiment trying to determine if such distractions could slow AI-driven cyberattacks. [...]
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: Researchers Trick Offensive AI Agents Into Playing Video Games
  - Published: 2026-12-10T21:43:49+00:00
  - Link: https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games
  - Summary: The agents chased Tetris, NetHack, and Frogger challenges instead of exploiting real AWS vulnerabilities, showing how games can buy defenders time to respond.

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

### Cluster d0d3f3bf3c — score 19

- Title: Ivanti security advisory (AV26-1242)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-08T19:06:37+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242
- Fetch status: ok
- Member count: 3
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
Pwned as intended: weaponizing documentation at scale Zakhar Fedotkin Researcher @zakfedotkin Published: Saturday, 12 December 2026 at 17:00 UTC Updated: Saturday, 12 December 2026 at 17:00 UTC TLDR This research uncovers a series of common infrastructure misconfigurations that lead to severe security vulnerabilities: authentication bypass through Akamai Pragma variable disclosure, platform-wide XSS by chaining Akamai EdgeWorkers SSRF with a CSP bypass, and full read/write access to cloud storage through Akamai NetStorage misconfigurations, DoS and blind XSS through Envoy internal headers, XSS through AWS S3 GetObject response overrides. Table of contents AWS S3 GetObject Methodology Case study: Envoy internal requests Case Study: Akamai environment variables EdgeWorkers script debugging EdgeWorkers SSRF Bypassing Content Security Policy Full control over the failover response NetStorage API keys exposure Open-Source Tool Defence and Takeaways AWS S3 GetObject While working on my " Bypassing WAFs with the phantom $Version cookie " research, I came across a library that uses HTTP query parameters to control AWS S3 response headers such as Content-Type, Cache-Control, etc. The AWS documentation includes a warning about this behavior: When you use these parameters, you must sign the request by using either an Authorization header or a presigned URL. These parameters cannot be used with an unsigned (anonymous) request. This gave me an idea: what if a proxy sitting in front of AWS S3 signs arbitrary GetObject requests using its own credentials? To test this hypothesis, I created a simple scan check that sends GET requests with the response-content-type parameter to identify websites that support this feature. Surprisingly, it worked on a large number of targets. Let's take this hilarious example from a banking application, where we can turn a harmless JavaScript file into an HTML page that triggers an alert with a single request: GET /vendor.js? response-content-type=text/html HTTP/1.1 You may wonder how this works. And the answer is AngularJS . An old version of the framework literally contains an XSS gadget in its string constants: inertBodyElement.innerHTML = '<svg><p><style><img src="</style><img src=x onerror= alert(1) //">' ; Because we control the response Content-Type, the browser interprets the JavaScript file as HTML and executes the alert() function. Of course, triggering an alert in a JavaScript bundle is relatively harmless by itself. However, the impact becomes much more serious when applications store user-controlled content on cloud storage services such as AWS S3 and proxy blindly sign arbitrary URL parameters. Let's take a look at file upload case study. Server generates the download link to the file in format: Location: https://redacted.com/attachment/<id>?response-content-disposition=attachment;filename=file&response-content-type=application/octet-stream Normally, when a user clicks the link, the browser downloads the file. However, response header overrides can change this behavior and cause the browser to render the file as HTML instead. By itself, this might not look particularly dangerous. But there is another infrastructure component involved - Varnish. The interesting part is that the response override parameters are excluded from the cache key, even though they change the response. As a result, the modified by parameters response-content-disposition=inline and response-content-type=text/html a response can be cached and served to other users visiting the original release asset URL. GET /attachment/<id> Host: redacted.com HTTP/2 200 OK Via: 1.1 varnish, 1.1 varnish X-Cache: HIT, HIT Content-Disposition: inline Content-Type: text/html file content here... While AWS restricts response overrides to a predefined set of headers, Wasabi takes this feature to a whole new level. According to its documentation : Any header in the GET object request that starts with "response-" will be returned as a response header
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

### Cluster c370b3f707 — score 18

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
- affected_products: Azure, Kubernetes
- cve_ids: CVE-2026-125590, CVE-2026-126522, CVE-2026-136558
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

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
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: CISA Adds Critical Azure API Flaw to KEV Catalog
  - Published: 2026-12-07T22:53:21+00:00
  - Link: https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog
  - Summary: Microsoft already had issued a platform-side fix for the vulnerability in November, but key details remain unavailable.

### Cluster 74052280d7 — score 17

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
CVSSv3 Score: 9.6 An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests.This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise:IP:166.88.100.22613.193.195.20896.126.191.254107.149.105.246Added file:/tmp/a_auth_keys.bakYou can check it with the command: "diagnose system filesystem list tmp" Revised on 2026-12-09 00:00:00
```

#### Full body

```
PSIRT Authentication bypass in administrative interface Summary An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests. This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise: IP: 166.88.100.226 13.193.195.208 96.126.191.254 107.149.105.246 Added file: /tmp/a_auth_keys.bak You can check it with the command: "diagnose system filesystem list tmp" Version Affected Solution FortiAnalyzer 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer 7.4 Not affected Not Applicable FortiAnalyzer 7.2 Not affected Not Applicable FortiAnalyzer Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiAnalyzer Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiAnalyzer Cloud 7.4 Not affected Not Applicable FortiAnalyzer Cloud 7.2 Not affected Not Applicable FortiManager 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager 7.4 Not affected Not Applicable FortiManager 7.2 Not affected Not Applicable FortiManager Cloud 8.0 8.0.1 through 8.0.2 Upgrade to 8.0.3 or above FortiManager Cloud 7.6 7.6.8 Upgrade to 7.6.9 or above FortiManager Cloud 7.4 Not affected Not Applicable FortiManager Cloud 7.2 Not affected Not Applicable Workaround: For FortiManager, you may add local-in policies to whitelist the IP addresses of administrators that are allowed to connect. Example: config system local-in-policy edit 1 set action accept set dport 443 set src next edit 2 set dport 443 next end Alternatively, set trusted hosts setting for ALL administrators to restrict access to this set of IPs. The FortiManager unit does not respond to administrative access attempts and cannot be pinged from any other hosts. If you leave even one administrator unrestricted, the unit accepts administrative access attempts on any interface that has administrative access enabled, potentially exposing the unit to attempts to gain unauthorized access Alternatively, disable HTTP or HTTPS interface. Recovery A configuration backup file would not contain any OS or system-level file changes, as these files are not included in the archive. Therefore, taking a backup from a compromised system and then restoring it on a fresh or re-initialized one, would not carry over and re-introduce such low-level changes. When taking this approach, be aware that the data may have been tampered with. Careful review should be done to confirm configuration accuracy. The methods below assume that the managed devices (FortiGates or other) contained in the backup have not been tampered with and that their configurations are reliable. Event log activity verification of the FortiGates should be reviewed starting from the date of the identified IoCs, to determine if there were any unauthorized access or configuration changes. Since data may have been exfiltrated from the FortiManager database, we recommend that the credentials, such as passwords and user-sensitive data, of all managed devices, be urgently changed. For a more detailed list, see Best Practices for Maintaining Secure Credentials For VM installations, recovery can be facilitated by keeping a copy of the compromised FortiManager in an isolated network with no Internet connection, as well as configuring it in offline mode and closed-network mode operation (see settings below). This system can be used to compare with the new one which will be set up in parallel. config system admin setting set offline_mode enable end config fmupdate publicnetwork set status disable end Recovery Methods Option 1 – Recommended Recovery Action This method ensures that the FortiManager configuration was not tampered with. It will require database rebuilding or device configuration resynchronizations at the Device and Policy Package ADOM levels. • Installing a
```

#### Corroborating sources (1)

- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Authentication bypass in administrative interface
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-290
  - Summary: CVSSv3 Score: 9.6 An improper authentication [CWE-287] vulnerability in FortiManager and FortiAnalyzer may allow an unauthenticated attacker to execute unauthorized code or commands via crafted HTTP or HTTPS requests.This vulnerability was found being exploited in the wild on FortiManager with the following indicators of compromise:IP:166.88.100.22613.193.195.20896.126.191.254107.149.105.246Added file:/tmp/a_auth_keys.bakYou can check it with the command: "diagnose system filesystem list tmp" Revised on 2026-12-09 00:00:00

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

### Cluster 50d57cc3bf — score 16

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
  - Published: 2026-12-14T18:58:44+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerabilities%20in%20nginx%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
  - Summary: On November 18, 2026, nginx announced the availability of a fix for multiple critical vulnerabilities in nginx that could lead to remote code execution. These vulnerabilities affect nginx releases 1.9.5 through 1.31.8 and is fixed in releases 1.31.9 (mainline) and 1.30.7 (stable). These vulnerabilities were identified by the following CVEs: CVE-2026-113425: NGINX ngx_mail_proxy_module vulnerability CVE-2026-121810: NGINX ngx_http_v3_module vulnerability CVE-2026-123007: NGINX ngx_http_v2_module vulnerability CVE-2026-123633: NGINX ngx_http_v2_module vulnerability CVE-2026-123634: NGINX resolver vulnerability For more information, see the nginx Security Advisories . This advisory will be updated as additional information becomes available. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nginx-nov-2026-e8jska2s <br/>Security Impact Rating: High <br/>CVE: CVE-2026-113425,CVE-2026-121810,CVE-2026-12300

### Cluster 93ea2a54f0 — score 16

- Title: Garbage In, Tokens Out: CVE-2026-126533 PoC
- Source: JFrog (software_supply_chain)
- Published: 2026-12-14T00:00:00+00:00
- Link: https://research.jfrog.com/post/garbage-in-tokens-out/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-126533, Kubernetes

#### Cluster taxonomy (union across members)
- affected_products: Kubernetes
- cve_ids: CVE-2026-126533
- urgency_signals: poc_available
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

#### Primary article taxonomy
- affected_products: Kubernetes
- cve_ids: CVE-2026-126533
- urgency_signals: poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
A single slash in a Kubernetes ownerReferences name turns the garbage collector into an attacker's proxy. We built a PoC for CVE-2026-126533 (CVSS 8.8 High) that leaks the garbage collector's service account token.
```

#### Full body

```
Garbage In, Tokens Out: CVE-2026-126533 PoC Afek Berger, JFrog Security Researcher | 14 Dec, 2026 JFrog security research team has monitored CVE-2026-126533 , a 8.8 CVSS High vulnerability where a single slash character in a field nobody validates turns the cluster’s own garbage collector into an attacker’s proxy, and may hand over its service account token . We built the exploit from scratch in a lab to see exactly how far it goes, and successfully leaked the account service token by making the garbage collector return the Authorization header to a new pod we controlled. The Bug Every object in Kubernetes can carry owner references, pointers to whatever created it. When an owner disappears, the garbage collector looks it up by name to decide whether to delete the orphan too. That lookup goes through client-go’s metadata client, which joins the namespace and name straight into a URL path with no format check at all, unlike an object’s own metadata.name . An owner reference name can be anything, including a / . That turns the lookup into a server-side request forgery, because a crafted name makes the garbage collector, which is a privileged client, send its request to the pods , services or nodes proxy subresource of the attacker’s choosing. Garbage collection The garbage collector runs as part of kube-controller-manager, with its own service account, generic-garbage-collector , so it can delete orphaned objects across the whole cluster. That reach is the point, its ClusterRole grants get , list , watch , patch , update and delete on every resource, in every namespace, including Secrets. Nobody is supposed to be able to talk to it directly, the catch is that you don’t have to... PoC Setup We built a kubeadm based cluster with Kind , running kube-controller-manager version 1.37.0, and provided our authenticated test user with a service account that has only privileges to create pods and config maps in its own namespace. No pods/proxy , no secrets , only create . First contact Using this user, we deployed a pod we controlled, called exfil , and created a harmless looking config map with one crafted field: ownerReferences[].name: "exfil/proxy" . Kubernetes accepted it without question. The garbage collector picked it up almost immediately,asked for its owner, and the request that hit our pod surprisingly succeed: GET / Host: 172.19.0.3:6443 User-Agent: kube-controller-manager/v1.37.0 (...) system:serviceaccount:kube-system:generic-garbage-collector Referer: https://172.19.0.3:6443/api/v1/namespaces/tenant-a/pods/exfil/proxy The / in the name had turned a lookup for a pod called exfil into a request to that pod’s own proxy subresource, resulting in the apiserver routing it straight to our container. Redirecting the token Our pod was now fielding a request from the garbage collector itself, but the request carried no Authorization header. The apiserver’s authentication filter deletes that header right after it authenticates the caller by design, so it never reaches a proxied backend. A straight response told us nothing. So instead, we changed our pod to answer with an HTTP redirect, pointing at a second pod we created and controlled on a different address. The kube-apiserver doesn’t follow a redirect from a proxy target itself, it hands the 302 straight back to whoever called it, which was the garbage collector’s own HTTP client that followed it (the way any client does: by building a brand new request straight to that second address), bypassing the apiserver entirely. That new request went out through the same client, the one whose transport attaches the garbage collector’s bearer token to everything it sends. As a result, the second pod’s logs had the Authorization header revealing the service account token: Authorization: Bearer eyJhbGciOiJSUzI1NiIs... Decoding the JWT gave us sub: system:serviceaccount:kube-system:generic-garbage-collector . Live run Now holding the service account token, we tried to access something our test us
```

#### Corroborating sources (2)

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

### Cluster afbe8e9264 — score 15

- Title: Progress security advisory (AV26-1265)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-14T18:21:14+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/progress-security-advisory-av26-1265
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
Progress security advisory (AV26-1265) Serial Number: AV26-1265 Date: December 14, 2026 As of December 14, 2026, Progress is affected by vulnerabilities in the following product: ShareFile Storage Zones Controller Prior to or equal to v5.12.8 Prior to or equal to v6.1.x The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security vulnerability fix for ShareFile Storage Zones Controller 5.x and 6.x (November 2026) Progress Trust Center Date modified: 2026-12-14
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Progress security advisory (AV26-1265)
  - Published: 2026-12-14T18:21:14+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/progress-security-advisory-av26-1265

### Cluster 16286a4d2a — score 15

- Title: Red Hat security advisory (AV26-1264)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-14T13:25:50+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1264
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-123146, CVE-2026-86329
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-123146, CVE-2026-86329
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Red Hat security advisory (AV26-1264) Serial number: AV26-1264 Date: December 14, 2026 As of December 12, 2026, Red Hat is affected by vulnerabilities in the following products: OpenShift Virtualization 4 and 5 All versions Red Hat Openshift Data Foundation 4 and 5 All versions The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. CVE-2026-123146 - Red Hat Customer Portal CVE-2026-86329 - Red Hat Customer Portal Red Hat Security Advisories Date modified: 2026-12-14
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Red Hat security advisory (AV26-1264)
  - Published: 2026-12-14T13:25:50+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1264

### Cluster 3fa1d27842 — score 15

- Title: Dell security advisory (AV26-1263)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-14T13:18:46+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/dell-security-advisory-av26-1263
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
Dell security advisory (AV26-1263) Serial number: AV26-1263 Date: December 14, 2026 As of December 8, 2026, Dell is affected by a vulnerability in the following product: Container Storage Modules Prior to 1.18.0 or later The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. DSA-2026-448: Security Update for Dell Container Storage Modules Multiple Vulnerabilities Security Advisories, Notices and Resources Date modified: 2026-12-14
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Dell security advisory (AV26-1263)
  - Published: 2026-12-14T13:18:46+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/dell-security-advisory-av26-1263

### Cluster 03c6880089 — score 15

- Title: ZeroDay.Cloud 2026 Results: $810,000 Awarded Across 12 Confirmed Zero-Days
- Source: Wiz Research (cloud_identity_infrastructure)
- Published: 2026-12-14T18:17:37+00:00
- Link: https://www.wiz.io/blog/zeroday-cloud-2026-hacking-competition-results
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: AWS, Google Cloud
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: zero_day
- affected_products: AWS, Google Cloud
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
At the competition hosted by Wiz Research at Black Hat Europe, researchers from around the globe exploited open-source software that underpins cloud and AI infrastructure
```

#### Full body

```
Across the security industry, the frenzy around AI safety and its impact on well-audited, internet-critical components is hard to miss. At Black Hat Europe in London, that reality was on display live on stage at ZeroDay.Cloud 2026. Hosted by Wiz Research in partnership with AWS, Google Cloud, and Microsoft, this year's cloud and AI hacking competition built directly on what we started at last year’s inaugural event . In 2025, ZeroDay.Cloud uncovered a record-breaking number of critical CVEs in foundational software and the competitors’ use of frontier models sparked the idea for what eventually became Project Atlas , Wiz Research's autonomous AI vulnerability research system. This year, we raised the stakes. We expanded the overall bug bounty prize pool from $4.5 million to $6.5 million and expanded the target list to include open-source components we never would have dreamed of suggesting just a year ago. These are fundamental building blocks organizations rely on every day across cloud and AI infrastructure. Trust boundaries long assumed to be well defended are now under new scrutiny as the capabilities of frontier AI models advance. Over two days and 24 live hacking sessions, top researchers took aim at ten core targets: Containerd and Docker , the industry standards for running containers gVisor , the standard for secure container isolation in cloud environments Envoy , which manages traffic in cloud-native environments Fluent Bit , the lightweight standard for log aggregation across clusters Linux kernel , the underlying technology behind the vast majority of cloud workloads LiteLLM , the universal gateway for LLMs NVIDIA Container Toolkit , which enables GPU access for containerized cloud workloads PostgreSQL , an open-source relational database powering cloud applications Redis , which provides high-speed caching for cloud apps The Results Over two days, researchers demonstrated 12 confirmed zero-days across foundational infrastructure, earning $810,000 in total bounties. The payouts from each day, $380,000 on Day 1 and $410,000 on Day 2, each surpassed last year's $320,000 two-day total. Two targets stood out for both their technical difficulty and real-world impact. First was gVisor, an application kernel built to add a hardened isolation layer around untrusted containers in multi-tenant environments. Ikotas Labs and Idan Avishai each demonstrated a confirmed arbitrary-image container escape in gVisor for a $200,000 bounty each. Breaking out of a specialized sandbox shows why even purpose-built isolation boundaries benefit from continuous adversarial testing and layered runtime controls. Second was PostgreSQL, one of the most popular database servers in the world. Idan Avishai demonstrated a critical pre-authentication remote code execution vulnerability to secure a $100,000 bounty. PostgreSQL is used by thousands of organizations to store their most critical datasets, so protecting this database is necessary to keep core infrastructure and runtime environments secure. Day 1: $380,000 total awarded across 7 successful exploit attempts Containerd: Xint (Taisic Yun and Joohyun Park) – $15,000 awarded* Docker: Alemmi (Alessandro Mizzaro) – $15,000 awarded** Envoy: Ikotas Labs (Satoki Tsuji, Yuichi Sugiyama, Ryosuke Iwahashi, Gohki Iwazaki, Yudai Fujiwara) – $50,000 awarded gVisor: Ikotas Labs (Satoki Tsuji, Yuichi Sugiyama, Ryosuke Iwahashi, Gohki Iwazaki, Yudai Fujiwara) – $200,000 awarded Linux Kernel: Xint (Soomin Shin and Yves Bieri) – $20,000 awarded NVIDIA Container Toolkit: CompSec@SNU (Jaeyoung Chung and Junyong Park) – $40,000 awarded NVIDIA Container Toolkit: depthfirst (Qi Qin) – $40,000 awarded Ikotas Labs following a successful gVisor exploit attempt Day 2 - Total: $430,000 total awarded across 7 successful exploit attempts Containerd: Eye Security (Vaisha Bernard) – $15,000 awarded* Docker: Ikotas Labs (Satoki Tsuji, Yuichi Sugiyama, Ryosuke Iwahashi, Gohki Iwazaki, Yudai Fujiwara) – $15,000 awarded** gViso
```

#### Corroborating sources (1)

- **Wiz Research** (cloud_identity_infrastructure)
  - Title: ZeroDay.Cloud 2026 Results: $810,000 Awarded Across 12 Confirmed Zero-Days
  - Published: 2026-12-14T18:17:37+00:00
  - Link: https://www.wiz.io/blog/zeroday-cloud-2026-hacking-competition-results
  - Summary: At the competition hosted by Wiz Research at Black Hat Europe, researchers from around the globe exploited open-source software that underpins cloud and AI infrastructure

### Cluster f7e05846f1 — score 15

- Title: Critical Python fastcore flaw unpatched 5 months after disclosure
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-14T19:32:22+00:00
- Link: https://www.bleepingcomputer.com/news/security/critical-python-fastcore-flaw-unpatched-5-months-after-disclosure/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-65320
- urgency_signals: no_patch_yet, poc_available
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure
- cve_ids: CVE-2026-65320
- urgency_signals: no_patch_yet, poc_available
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A critical vulnerability in the widely used Python library fastcore remains unpatched months after it was responsibly disclosed to the maintainer and proof-of-concept exploit code became available. [...]
```

#### Full body

```
Critical Python fastcore flaw unpatched 5 months after disclosure By Bill Toulas December 14, 2026 02:32 PM 0 A critical vulnerability in the widely used Python library fastcore remains unpatched months after it was responsibly disclosed to the maintainer and proof-of-concept exploit code became available. The security issue is a path traversal vulnerability tracked as CVE-2026-65320 that affects an archive extraction utility in the fastcore.xtras module. The vulnerability was discovered by researcher Rahul Karne , who privately reported it to VulnCheck on July 20 before releasing an exploit on September 26. An attacker successfully exploiting the CVE-2026-65320 flaw can provide a crafted TAR archive to write files outside the intended extraction directory. The exploitation scenarios range from arbitrary file writes and modification of application configuration and data, similar to the Zip-Slip bug in 2018, and tampering with executables, to arbitrary code execution and denial of service. Karne told BleepingComputer that as of December 14 the flaw remains unaddressed, despite fastcore releasing multiple versions since his report. Although NVD officially lists the affected range as ending at 2.2.44, Karne confirmed to BleepingComputer that the same vulnerable implementation exists in all subsequent releases, including the latest, version 2.3.20 , released yesterday. Fastcore is an open-source Python library that provides utilities for common programming tasks, including file handling, data manipulation, and parallel processing. Originally developed for the fast.ai machine learning ecosystem, the library has more than 19 million monthly downloads . Karne does not have an estimate of how many endpoints might be exposed to CVE-2026-65320, but he highlighted projects that depend on the library, such as Google Colab, Kaggle, fast.ai, FastDownload, and also popular packages like ghapi, fastspec, and fasttransport. Exploit code available Karne developed proof-of-concept exploit code that was successful on Windows with fastcore 2.1.3 and Python 3.10.11. The researcher demonstrated unauthorized file creation of a controlled application file outside the intended extraction directory. Subsequently, the exploit executes Python code through a simulated application reload. The researcher repeated the same demonstration on fastcore 2.2.30, confirming that the issue remains exploitable in later releases. Karne proposed a regression test-based fix, but the related pull request has not received a public maintainer review, and no alternative fix has been identified in any of the more recent releases. The researchers told us that more than 30 commits have touched the affected source file since his original submission without fixing the vulnerable functions. Karne is not aware of any maintainer response to VulnCheck. BleepingComputer has contacted VulnCheck to learn more about the fastcore maintainers’ response and why the issue remains unpatched, but we have not received a response yet. As of writing, there have been no confirmed cases of CVE-2026-65320 being exploited in attacks. When we asked about this, Karne noted that exploitation may be difficult to detect and attribute to FastCore specifically, because the library operates as an underlying dependency in other applications. The researcher cautioned that the absence of publicly reported attacks does not necessarily mean exploitation has not occurred. Karne proposes upgrading to Python 3.14 or later, which defaults to a stricter TAR extraction policy, as a temporary mitigation until an official patch is released. Avoid extracting untrusted TAR archives with fastcore, and instead use extraction implementations that enforce directory boundaries and reject unsafe inputs before writing files. Karne also warned that vulnerability scanners may not flag the newest releases as vulnerable because the officially documented affected range excludes them, giving a false sense of safety. 3,000 AI builds lat
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Critical Python fastcore flaw unpatched 5 months after disclosure
  - Published: 2026-12-14T19:32:22+00:00
  - Link: https://www.bleepingcomputer.com/news/security/critical-python-fastcore-flaw-unpatched-5-months-after-disclosure/
  - Summary: A critical vulnerability in the widely used Python library fastcore remains unpatched months after it was responsibly disclosed to the maintainer and proof-of-concept exploit code became available. [...]

### Cluster 30a52c9a8f — score 15

- Title: Australians turn to independent grocers as cyber-attack on Woolworths continues to bite
- Source: The Guardian - World (policy_strategy_geopolitics)
- Published: 2026-12-14T14:12:53+00:00
- Link: https://www.theguardian.com/business/2026/dec/14/australians-turn-to-independent-grocers-as-cyber-attack-on-woolworths-continues-to-bite
- Fetch status: fetch_failed:HTTPError
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Primary article taxonomy
- threat_categories: supply_chain
- content_type: incident_report
- confidence_tier: tier_3_analysis

#### Summary

```
Cattle farmers ‘are the ones that are going to be bearing the brunt’ of the backlog in meat supply chain, NSW online meat retailer says Get our breaking news email , free app or daily news podcast Independent greengrocers and produce retailers have seen a surge in customers as shoppers seek alternative sources of fresh food as the knock-on effects of cyber-attacks continue to affect Woolworths’ supply chain. The owner of MNM Fruit at Melbourne’s Preston Market, Dom Mollica, said his shop had seen an influx of new customers in recent days, and there had been extra stock on the floor of Melbourne’s wholesale market in Epping as some wholesalers were unable to deliver to distribution centres. Continue reading...
```

#### Corroborating sources (1)

- **The Guardian - World** (policy_strategy_geopolitics)
  - Title: Australians turn to independent grocers as cyber-attack on Woolworths continues to bite
  - Published: 2026-12-14T14:12:53+00:00
  - Link: https://www.theguardian.com/business/2026/dec/14/australians-turn-to-independent-grocers-as-cyber-attack-on-woolworths-continues-to-bite
  - Summary: Cattle farmers ‘are the ones that are going to be bearing the brunt’ of the backlog in meat supply chain, NSW online meat retailer says Get our breaking news email , free app or daily news podcast Independent greengrocers and produce retailers have seen a surge in customers as shoppers seek alternative sources of fresh food as the knock-on effects of cyber-attacks continue to affect Woolworths’ supply chain. The owner of MNM Fruit at Melbourne’s Preston Market, Dom Mollica, said his shop had seen an influx of new customers in recent days, and there had been extra stock on the floor of Melbourne’s wholesale market in Epping as some wholesalers were unable to deliver to distribution centres. Continue reading...

### Cluster d644313673 — score 15

- Title: International Law Enforcement Disrupts Akira Ransomware Operations, Seizing Over 300 Servers and Domains
- Source: Security Risk Advisors (detection_response_operations)
- Published: 2026-12-14T19:47:54+00:00
- Link: https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation#new_tab
- Fetch status: ok
- Member count: 8
- Corroborating source count: 8
- Strong signals: Akira

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- actor_attribution: Akira
- affected_industries: financial_services, government, healthcare
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- actor_attribution: Akira
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Operation Dystopia disrupted Akira ransomware infrastructure, resulting in one arrest, over 300 servers and domains seized or disrupted, and more than €3 million in assets seized. Akira has been linked to over 12,000 victims worldwide. The post International Law Enforcement Disrupts Akira Ransomware Operations, Seizing Over 300 Servers and Domains appeared first on Security Risk Advisors .
```

#### Full body

```
You need to enable JavaScript to run this app. Loading application. Please wait.
```

#### Corroborating sources (8)

- **Security Risk Advisors** (detection_response_operations)
  - Title: International Law Enforcement Disrupts Akira Ransomware Operations, Seizing Over 300 Servers and Domains
  - Published: 2026-12-14T19:47:54+00:00
  - Link: https://www.europol.europa.eu/media-press/newsroom/news/ransomware-group-akira-targeted-in-global-operation#new_tab
  - Summary: Operation Dystopia disrupted Akira ransomware infrastructure, resulting in one arrest, over 300 servers and domains seized or disrupted, and more than €3 million in assets seized. Akira has been linked to over 12,000 victims worldwide. The post International Law Enforcement Disrupts Akira Ransomware Operations, Seizing Over 300 Servers and Domains appeared first on Security Risk Advisors .
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Akira ransomware disrupted in global takedown of 300 servers, domains
  - Published: 2026-12-14T16:36:17+00:00
  - Link: https://www.bleepingcomputer.com/news/security/akira-ransomware-disrupted-in-global-takedown-of-300-servers-domains/
  - Summary: An international law enforcement operation targeting the Akira ransomware gang has led to the arrest of a suspected member in Romania, the seizure or disruption of more than 300 servers and domains, and the seizure of more than €3 million in cryptocurrency and fiat currency. [...]
- **The Record** (cyber_news_breach_reporting)
  - Title: International law enforcement maneuver takes down Akira ransomware gang
  - Published: 2026-12-14T17:09:00+00:00
  - Link: https://therecord.media/akira-ransomware-takedown
  - Summary: A three-year operation by multiple countries disrupted the Akira ransomware gang, one of the most effective cybercrime groups since emerging in 2023.
- **CyberScoop** (cyber_news_breach_reporting)
  - Title: Akira ransomware gang’s infrastructure seized in 12-country crackdown
  - Published: 2026-12-14T15:35:45+00:00
  - Link: https://cyberscoop.com/akira-ransomware-gangs-infrastructure-seized-in-12-country-crackdown/
  - Summary: Europol and Eurojust led the operation, which led to one arrest in Romania and more than 300 servers and domains taken down. The post Akira ransomware gang’s infrastructure seized in 12-country crackdown appeared first on CyberScoop .
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: Police disrupt over 300 servers and domains used by Akira ransomware
  - Published: 2026-12-14T14:51:36+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/14/akira-ransomware-takedown-europol/
  - Summary: Akira, a ransomware group linked to thousands of attacks on businesses, schools, healthcare organizations and government bodies, has been targeted in its first broadly coordinated police action, Europol announced on Monday. Seizure notice (Source: Europol) The 9 December operation seized or disrupted over 300 servers and domains and led to the arrest in Romania of a suspect who allegedly provided bulletproof hosting to Akira and other cybercrime groups. Bulletproof hosting services keep criminal servers online … More → The post Police disrupt over 300 servers and domains used by Akira ransomware appeared first on Help Net Security .
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Akira Ransomware Gang Disrupted: One Arrest and EUR 3 Million Seized
  - Published: 2026-12-14T21:39:01+00:00
  - Link: https://securityaffairs.com/205549/cyber-crime/akira-ransomware-gang-disrupted-one-arrest-and-eur-3-million-seized.html
  - Summary: Europol-led operation hits Akira ransomware, with 300 servers disrupted, one arrest and over EUR 3 million seized. On 9 December 2026, police and prosecutors across Europe, North America and Asia hit the Akira ransomware group as part of a law enforcement operation codenamed Operation Dystopia. The gang is linked to thousands of attacks on large […]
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

### Cluster c4332cd177 — score 14

- Title: Ransom & Dark Web Issues Week 2, December 2026
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-08T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/97033/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: ShinyHunters

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- actor_attribution: ShinyHunters
- affected_industries: healthcare, manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_1_primary_research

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

#### Corroborating sources (1)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Ransom & Dark Web Issues Week 2, December 2026
  - Published: 2026-12-08T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97033/
  - Summary: ASEC Blog publishes Ransom & Dark Web Issues Week 2, December 2026 RedWire Claims Data Theft from Four U.S. Healthcare and Insurance Organizations The Gentlemen Claims Ransomware Attack on a South Korean Battery Parts Manufacturer ShinyHunters Claims Sale of Japanese Citizens’ Personal Data MetaEncrypter Claims Ransomware Attacks on Two South […]

### Cluster b8b9fe1c6b — score 14

- Title: CVE-2026-0334 Idira PAM Self-Hosted - Digital Vault: Improper Authorization Vulnerability in PKI Implementation (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0334
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-0334

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0334, CVE-2026-0335, CVE-2026-0339
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0334
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Full body

```
Palo Alto Networks Security Advisories / CVE-2026-0334 CVE-2026-0334 Idira PAM Self-Hosted - Digital Vault: Improper Authorization Vulnerability in PKI Implementation Urgency MODERATE 0 4 7 9 10 Severity 5.2 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery USER Value Density CONCENTRATED Attack Vector NETWORK Attack Complexity LOW Attack Requirements PRESENT Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity HIGH Product Availability HIGH Privileges Required LOW Subsequent Confidentiality NONE Subsequent Integrity NONE Subsequent Availability NONE CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered externally Description An improper authorization vulnerability in the Idira PAM Self-Hosted Digital Vault enables an authenticated Vault user with low privileges to leverage their certificate to elevate privileges or impersonate another user. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Digital Vault 15.2 < 15.2.6 >= 15.2.6 Idira PAM Self-Hosted - Digital Vault 15.0 All None Idira PAM Self-Hosted - Digital Vault 14.6 < 14.6.11 >= 14.6.11 Idira PAM Self-Hosted - Digital Vault 14.2 < 14.2.13 >= 14.2.13 Idira PAM Self-Hosted - Digital Vault 14.0 < 14.0.14 >= 14.0.14 Required Configuration for Exposure Customers are only impacted if PKI authentication is enabled on PVWA. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 5.2 / CVSS-B: 7.7 ( CVSS:4.0/AV:N/AC:L/AT:P/PR:L/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N/E:U/AU:N/R:U/V:C/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-285 Improper Authorization CAPEC-122 Privilege Abuse Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Digital Vault 15.2 15.2.0 through 15.2.5 Upgrade to 15.2.6 or later. Idira PAM Self-Hosted - Digital Vault 15.0 All Upgrade to 15.2.6 or later. Idira PAM Self-Hosted - Digital Vault 14.6 14.6.0 through 14.6.10 Upgrade to 14.6.11 or 15.2.6 or later. Idira PAM Self-Hosted - Digital Vault 14.2 14.2.0 through 14.2.12 Upgrade to 14.2.13 or 15.2.6 or later. Idira PAM Self-Hosted - Digital Vault 14.0 14.0.0 through 14.0.13 Upgrade to 14.0.14 or 15.2.6 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations No known workarounds or mitigations exist for this issue. Acknowledgments Palo Alto Networks thanks an external researcher for discovering and reporting this issue. CPE Applicability cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.2.0 and up to (excluding)15.2.6 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)15.0.0 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.6.0 and up to (excluding)14.6.11 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.2.0 and up to (excluding)14.2.13 OR cpe:2.3:a:palo_alto_networks:idira_pam_self-hosted:*:*:*:*:*:*:*:* is vulnerable from (including)14.0.0 and up to (excluding)14.0.14 Timeline 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0334 Idira PAM Self-Hosted - Digital Vault: Improper Authorization Vulnerability in PKI Implementation (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0334

### Cluster f8f0cc832f — score 14

- Title: CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
- Source: Palo Alto Networks Security Advisories (vendor_security_advisories)
- Published: 2026-12-09T22:20:00+00:00
- Link: https://security.paloaltonetworks.com/CVE-2026-0337
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-0337

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: Palo Alto Networks
- cve_ids: CVE-2026-0336, CVE-2026-0337, CVE-2026-0338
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
Palo Alto Networks Security Advisories / CVE-2026-0337 CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs Urgency MODERATE 0 4 7 9 10 Severity 5.7 · MEDIUM Exploit Maturity UNREPORTED Response Effort MODERATE Recovery AUTOMATIC Value Density CONCENTRATED Attack Vector LOCAL Attack Complexity LOW Attack Requirements NONE Automatable NO User Interaction NONE Product Confidentiality HIGH Product Integrity NONE Product Availability NONE Privileges Required LOW Subsequent Confidentiality HIGH Subsequent Integrity HIGH Subsequent Availability HIGH CVE JSON CSAF Published 2026-12-09 Updated 2026-12-09 Discovered internally Description A sensitive information disclosure vulnerability in the deployment automation for Idira PAM Self-Hosted Privileged Session Manager (PSM) enables a user with access to server logs to view sensitive information. Product Status Versions Affected Unaffected Idira PAM Self-Hosted - Privileged Session Manager (PSM) 15.2 < 15.2.3 >= 15.2.3 Idira PAM Self-Hosted - Privileged Session Manager (PSM) 15.0 All None Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.6 < 14.6.6 >= 14.6.6 Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.2 < 14.2.6 >= 14.2.6 Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.0 < 14.0.6 >= 14.0.6 Note: Upgrading prevents further exposure but does not remove the sensitive data in logs written before the upgrade. After upgrading, change the PSM administrator password and delete or restrict access to logs on systems where the deployment automation ran, including Windows event logs and deployment job output. Required Configuration for Exposure Customers are only impacted if the deployment automation was used in the installation and deployment of the PSM. Severity: MEDIUM, Suggested Urgency: MODERATE CVSS-BT: 5.7 / CVSS-B: 8.4 ( CVSS:4.0/AV:L/AC:L/AT:N/PR:L/UI:N/VC:H/VI:N/VA:N/SC:H/SI:H/SA:H/E:U/AU:N/R:A/V:C/RE:M/U:Amber ) Exploitation Status Palo Alto Networks is not aware of any malicious exploitation of this issue. Weakness Type and Impact CWE-532 Insertion of Sensitive Information into Log File CAPEC-651 Eavesdropping Solution Version Minor Version Suggested Solution Idira PAM Self-Hosted - Privileged Session Manager (PSM) 15.2 15.2.0 through 15.2.2 Upgrade to 15.2.3 or later. Idira PAM Self-Hosted - Privileged Session Manager (PSM) 15.0 All Upgrade to 15.2.3 or later. Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.6 14.6.0 through 14.6.5 Upgrade to 14.6.6 or 15.2.3 or later. Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.2 14.2.0 through 14.2.5 Upgrade to 14.2.6 or 15.2.3 or later. Idira PAM Self-Hosted - Privileged Session Manager (PSM) 14.0 14.0.0 through 14.0.5 Upgrade to 14.0.6 or 15.2.3 or later. All older unsupported versions Upgrade to a supported fixed version. Workarounds and Mitigations No known workarounds or mitigations exist for this issue. Acknowledgments Palo Alto Networks thanks our internal security research teams for discovering and reporting this issue. Timeline 2026-12-09 Initial Publication Terms of use Privacy Product Security Assurance and Vulnerability Disclosure Policy Report vulnerabilities Manage subscriptions © 2026 Palo Alto Networks, Inc. All rights reserved.
```

#### Corroborating sources (1)

- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - Title: CVE-2026-0337 Idira PAM Self-Hosted - PSM: Sensitive Information Disclosure in Deployment Logs (Severity: MEDIUM)
  - Published: 2026-12-09T22:20:00+00:00
  - Link: https://security.paloaltonetworks.com/CVE-2026-0337

### Cluster df08653316 — score 14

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

### Cluster e69003c12a — score 14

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

### Cluster 370cb37e4c — score 14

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

### Cluster 9619ae07c7 — score 14

- Title: Vulnerabilities in CAPEv2 software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-11T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-132225/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-132225, CVE-2026-132226

#### Cluster taxonomy (union across members)
- threat_categories: ddos, vulnerability_disclosure
- cve_ids: CVE-2026-132225, CVE-2026-132226, CVE-2026-40554, CVE-2026-40555
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos, vulnerability_disclosure
- cve_ids: CVE-2026-132225, CVE-2026-132226
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 2 vulnerabilities (CVE-2026-132225 and CVE-2026-132226) found in CAPEv2 software.
```

#### Full body

```
Vulnerabilities in CAPEv2 software 11 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-132225 Publication date 11 December 2026 Vendor CAPEv2 Product CAPEv2 Vulnerable versions 5eead011d Vulnerability type (CWE) Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') ( CWE-22 ) Report source Report to CERT Polska CVE ID CVE-2026-132226 Publication date 11 December 2026 Vendor CAPEv2 Product CAPEv2 Vulnerable versions 5eead011d 899e96c7 Vulnerability type (CWE) Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') ( CWE-22 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in CAPEv2 software and participated in coordination of their disclosure. The vulnerability CVE-2026-132225 : CAPEv2 contains a Path Traversal vulnerability in the yara_uploader API endpoint. When the YARA uploader feature is enabled, the endpoint uses unsanitized family metadata from an uploaded YARA rule to construct the destination file path. A remote attacker can exploit this vulnerability to write or overwrite .yar files outside the intended upload directory, including directories used by the YARA detection engine. This can allow persistent injection or overwriting of YARA rules, bypass malware detection, create false positives, or cause denial of service. The yara_uploader feature is disabled by default (enabled = no). When enabled, its default authentication configuration (auth_only = no) allows exploitation without authentication. When authentication is enforced, exploitation may require a low-privileged authenticated user, provided that user can access the affected endpoint. Maintainers of this project were notified early about this vulnerability, but did not respond with the details of the vulnerability or vulnerable version range. Only commit 5eead011d was tested and confirmed as vulnerable, other versions were not tested but might also be vulnerable. The vulnerability CVE-2026-132226 : CAPEv2 contains a Path Traversal vulnerability in the third-party download services submission path. The service does not sanitize the user-supplied filename option before building the destination file path. An unauthenticated remote attacker can upload a sample and submit a download request with a malicious filename to write the sample to an arbitrary writable path, including directories that are automatically imported by the module loader at service startup. Once the service restarts, the planted module is imported and its code is executed on the host as the cape user, resulting in remote code execution. When authentication is enabled, exploitation may require a low-privileged authenticated user with access to the affected functionality. Maintainers of this project were notified early about this vulnerability, but did not respond with the details of the vulnerability or vulnerable version range. Only commits 5eead011d and 899e96c7 were tested and confirmed as vulnerable, other versions were not tested but might also be vulnerable. Credits We thank Szymon Paszun for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in CAPEv2 software
  - Published: 2026-12-11T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-132225/
  - Summary: CERT Polska has received a report about 2 vulnerabilities (CVE-2026-132225 and CVE-2026-132226) found in CAPEv2 software.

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

### Cluster e8d2e066a5 — score 14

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
CVSSv3 Score: 9.8 An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Revised on 2026-12-14 00:00:00
```

#### Full body

```
PSIRT Path confusion vulnerability in GUI Summary An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Version Affected Solution FortiWeb 8.0 8.0.2 through 8.0.5 Upgrade to 8.0.6 or above FortiWeb 7.6 7.6.5 through 7.6.9 Upgrade to 7.6.10 or above FortiWeb 7.4 7.4.10 through 7.4.13 Upgrade to 7.4.14 or above FortiWeb 7.2 7.2.12 Upgrade to 7.2.13 or above Acknowledgement Internally discovered and reported by Gwendal Guegniaud of the Fortinet Product Security team with the use of the frontier AI model: Claude Mythos. Virtual Patch No Timeline 2026-12-09: Initial publication 2026-12-14: updated affected version IR Number FG-IR-26-280 Published Date Dec 9, 2026 Updated Date Dec 14, 2026 Component GUI Severity Critical Discovered Internal Attack Type Unauthenticated Known Exploited No CVSSv3 Score 9.8 Impact Improper access control CVE ID CVE-2026-142383 Download CVRF CSAF
```

#### Corroborating sources (1)

- **Fortinet PSIRT** (vendor_security_advisories)
  - Title: Path confusion vulnerability in GUI
  - Published: 2026-12-09T07:00:00+00:00
  - Link: https://fortiguard.fortinet.com/psirt/FG-IR-26-280
  - Summary: CVSSv3 Score: 9.8 An Improper Limitation of a Pathname to a Restricted Directory ('Path Traversal') [CWE-22] in the GUI may allow a remote unauthenticated attacker to bypass the authentication and execute any requests as an administrator. Revised on 2026-12-14 00:00:00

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

### Cluster fd41c18846 — score 14

- Title: CVE-2026-139933 Microsoft Teams SDK Spoofing Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-10T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139933
- Fetch status: not_attempted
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

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-139933 Microsoft Teams SDK Spoofing Vulnerability
  - Published: 2026-12-10T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139933
  - Summary: Improper verification of cryptographic signature in Microsoft Teams SDK allows an unauthorized attacker to perform spoofing over a network.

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
- Member count: 16
- Corroborating source count: 1
- Strong signals: CVE-2026-145698

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-134158, CVE-2026-135303, CVE-2026-135305, CVE-2026-135322, CVE-2026-135326, CVE-2026-135327, CVE-2026-136563, CVE-2026-136564, CVE-2026-136565, CVE-2026-136569, CVE-2026-136571, CVE-2026-136573, CVE-2026-145698, CVE-2026-85937, CVE-2026-85944, CVE-2026-87703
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
