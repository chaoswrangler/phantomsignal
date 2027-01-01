# PHANTOMSignal Briefing Packet

- Generated: 2027-01-01T00:45:29.686287+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 160
- Total items in window: 401
- Total clusters raw: 181
- Total clusters in packet: 80
- Dropped low score: 87
- Dropped overflow: 14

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
  - In window count: 2
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Sekoia** (threat_research_primary)
  - URL: https://blog.sekoia.io/feed/
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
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
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Nettitude Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/NettitudeLabs
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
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
  - In window count: 2
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 1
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
  - In window count: 5
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 0
- **F5 Labs Threats** (threat_research_primary)
  - URL: https://www.f5.com/labs/rss-feeds/threats.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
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
- **Objective-See** (threat_research_primary)
  - URL: https://objective-see.com/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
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
- **Silent Push** (threat_research_primary)
  - URL: https://www.silentpush.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 0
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
  - In window count: 9
- **ANY.RUN** (threat_research_primary)
  - URL: https://any.run/cybersecurity-blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 6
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
- **Dr.Web** (threat_research_primary)
  - URL: https://news.drweb.com/rss/get/?c=23
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 0
- **Rockwell Security Advisories** (vendor_security_advisories)
  - URL: https://www.rockwellautomation.com/bin/rss/security-advisories.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **JPCERT/CC Blog** (government_authoritative)
  - URL: https://blogs.jpcert.or.jp/en/atom.xml
  - Status: ok
  - Item count: 15
  - In window count: 0
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 18
  - In window count: 3
- **CERT Poland** (government_authoritative)
  - URL: https://www.cert.pl/en/feed/
  - Status: ok
  - Item count: 100
  - In window count: 7
- **PortSwigger Research** (offensive_vulnerability_research)
  - URL: https://portswigger.net/research/rss
  - Status: ok
  - Item count: 40
  - In window count: 0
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
- **Fortinet PSIRT** (vendor_security_advisories)
  - URL: https://filestore.fortinet.com/fortiguard/rss/ir.xml
  - Status: ok
  - Item count: 50
  - In window count: 0
- **McAfee Securing Tomorrow** (threat_research_primary)
  - URL: https://www.mcafee.com/blogs/feed
  - Status: fetch_error
  - Item count: 0
  - In window count: 0
- **Google Project Zero** (offensive_vulnerability_research)
  - URL: https://googleprojectzero.blogspot.com/feeds/posts/default
  - Status: ok
  - Item count: 10
  - In window count: 0
- **Assetnote** (offensive_vulnerability_research)
  - URL: https://www.assetnote.io/resources/research/rss.xml
  - Status: ok
  - Item count: 78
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
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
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
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 0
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
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 4
- **Arctic Wolf** (detection_response_operations)
  - URL: https://arcticwolf.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Permiso Security** (cloud_identity_infrastructure)
  - URL: https://permiso.io/blog/rss.xml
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
- **Pulsedive** (detection_response_operations)
  - URL: https://blog.pulsedive.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 91
- **AWS Security Blog** (cloud_identity_infrastructure)
  - URL: https://aws.amazon.com/blogs/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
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
  - In window count: 0
- **GreyNoise** (cloud_identity_infrastructure)
  - URL: https://www.greynoise.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 0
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
- **Intel 471** (ransomware_ecrime_financial_crime)
  - URL: https://intel471.com/blog/feed
  - Status: ok
  - Item count: 50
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
- **BankInfoSecurity** (ransomware_ecrime_financial_crime)
  - URL: https://www.bankinfosecurity.com/rss-feeds
  - Status: ok
  - Item count: 20
  - In window count: 0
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
- **Cyble** (ransomware_ecrime_financial_crime)
  - URL: https://cyble.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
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
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 2
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 9
- **Cyber Security News** (cyber_news_breach_reporting)
  - URL: https://cybersecuritynews.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **GBHackers** (cyber_news_breach_reporting)
  - URL: https://gbhackers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Ars Technica - Security** (cyber_news_breach_reporting)
  - URL: https://arstechnica.com/tag/security/feed/
  - Status: ok
  - Item count: 20
  - In window count: 2
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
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
- **United Nations News** (policy_strategy_geopolitics)
  - URL: https://news.un.org/feed/subscribe/en/news/all/rss.xml
  - Status: ok
  - Item count: 1
  - In window count: 0
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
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
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Embrace the Red** (ai_security_agentic_risk)
  - URL: https://embracethered.com/blog/index.xml
  - Status: ok
  - Item count: 100
  - In window count: 1
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 2
  - In window count: 1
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
- **Al Jazeera English** (policy_strategy_geopolitics)
  - URL: https://www.aljazeera.com/xml/rss/all.xml
  - Status: ok
  - Item count: 0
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
  - In window count: 6
- **Geopolitical Futures** (policy_strategy_geopolitics)
  - URL: https://geopoliticalfutures.com/feed/
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Financial Times - Geopolitics** (policy_strategy_geopolitics)
  - URL: https://www.ft.com/geopolitics?format=rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Russia Decoded - Podcast** (policy_strategy_geopolitics)
  - URL: https://media.rss.com/russian-news-decoded/feed.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 5
  - In window count: 1
- **The Guardian - World** (policy_strategy_geopolitics)
  - URL: https://www.theguardian.com/world/rss
  - Status: ok
  - Item count: 1
  - In window count: 1
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 4
  - In window count: 4
- **ReliefWeb** (policy_strategy_geopolitics)
  - URL: https://reliefweb.int/updates/rss.xml?advanced-search=%28PC121%29
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 4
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
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 6
- **Troy Hunt** (practitioner_analysis)
  - URL: https://www.troyhunt.com/rss/
  - Status: ok
  - Item count: 15
  - In window count: 1
- **Reddit r/netsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/msp** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/msp/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Reddit r/sysadmin** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/sysadmin/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/AskNetsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/AskNetsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Reddit r/netsecstudents** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsecstudents/.rss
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
  - In window count: 1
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
  - In window count: 0
- **Barracuda** (vendor_research_secondary)
  - URL: https://blog.barracuda.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Socket** (software_supply_chain)
  - URL: https://socket.dev/api/blog/feed.atom
  - Status: ok
  - Item count: 10
  - In window count: 0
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
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 0
- **BforeAI** (vendor_research_secondary)
  - URL: https://bfore.ai/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **Aikido Security** (software_supply_chain)
  - URL: https://www.aikido.dev/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **SecurityScorecard** (vendor_research_secondary)
  - URL: https://securityscorecard.com/feed/
  - Status: ok
  - Item count: 1
  - In window count: 0
- **BushidoToken** (practitioner_analysis)
  - URL: https://blog.bushidotoken.net/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 25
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
  - In window count: 5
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

### CVE-2026-13403 exploitation activity
- Anchor signal: CVE-2026-13403
- Theme key: cve-2026-13403
- Cluster count: 3
- Article count: 6
- Cohesion: 0.258
- Shared strong signals: CVE-2026-13403
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
- Cluster IDs: c665d13763, bd68f3a357, 3edf338593
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/cisa-flags-8-actively-exploited-flaws.html
  - https://securityaffairs.com/206961/security/u-s-cisa-adds-trellix-papercut-and-vmware-vcenter-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://www.securityweek.com/third-vmware-vcenter-flaw-flagged-as-exploited-in-two-months/
  - https://cyber.gc.ca/en/alerts-advisories/trellix-security-advisory-av26-1293
  - https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/

### CVE-2026-107101 exploitation activity
- Anchor signal: CVE-2026-107101
- Theme key: cve-2026-107101
- Cluster count: 3
- Article count: 6
- Cohesion: 0.258
- Shared strong signals: CVE-2026-107101
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
- Cluster IDs: c665d13763, bd68f3a357, 3edf338593
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/cisa-flags-8-actively-exploited-flaws.html
  - https://securityaffairs.com/206961/security/u-s-cisa-adds-trellix-papercut-and-vmware-vcenter-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://www.securityweek.com/third-vmware-vcenter-flaw-flagged-as-exploited-in-two-months/
  - https://cyber.gc.ca/en/alerts-advisories/trellix-security-advisory-av26-1293
  - https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/

### CVE-2026-107105 exploitation activity
- Anchor signal: CVE-2026-107105
- Theme key: cve-2026-107105
- Cluster count: 3
- Article count: 6
- Cohesion: 0.258
- Shared strong signals: CVE-2026-107105
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
- Cluster IDs: c665d13763, bd68f3a357, 3edf338593
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/cisa-flags-8-actively-exploited-flaws.html
  - https://securityaffairs.com/206961/security/u-s-cisa-adds-trellix-papercut-and-vmware-vcenter-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://www.securityweek.com/third-vmware-vcenter-flaw-flagged-as-exploited-in-two-months/
  - https://cyber.gc.ca/en/alerts-advisories/trellix-security-advisory-av26-1293
  - https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/

### CVE-2026-160777 exploitation activity
- Anchor signal: CVE-2026-160777
- Theme key: cve-2026-160777
- Cluster count: 2
- Article count: 3
- Cohesion: 0.625
- Shared strong signals: CVE-2026-160777
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-160777
- Cluster IDs: a3fa0e60be, a0f746c9d6
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/31/cisa-adds-one-known-exploited-vulnerability-catalog
  - https://cyber.gc.ca/en/alerts-advisories/halo-security-advisory-av26-1308

### VMware exploitation (CVE-2026-149566)
- Anchor signal: VMware
- Theme key: vmware
- Cluster count: 2
- Article count: 5
- Cohesion: 0.395
- Shared strong signals: VMware
- Member CVEs: CVE-2026-149566
- Also targets: (none)
- Dominant features:
  - affected_products: VMware
  - cve_ids: CVE-2026-149566
- Cluster IDs: c665d13763, 9622b38e3a
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/cisa-flags-8-actively-exploited-flaws.html
  - https://securityaffairs.com/206961/security/u-s-cisa-adds-trellix-papercut-and-vmware-vcenter-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://www.securityweek.com/third-vmware-vcenter-flaw-flagged-as-exploited-in-two-months/
  - https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279

### CVE-2026-94182 exploitation activity
- Anchor signal: CVE-2026-94182
- Theme key: cve-2026-94182
- Cluster count: 2
- Article count: 5
- Cohesion: 0.2
- Shared strong signals: CVE-2026-94182
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-94182
- Cluster IDs: c665d13763, 348b997d30
- Links:
  - https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog
  - https://thehackernews.com/2026/12/cisa-flags-8-actively-exploited-flaws.html
  - https://securityaffairs.com/206961/security/u-s-cisa-adds-trellix-papercut-and-vmware-vcenter-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - https://www.securityweek.com/third-vmware-vcenter-flaw-flagged-as-exploited-in-two-months/
  - https://cyber.gc.ca/en/alerts-advisories/papercut-security-advisory-av26-1305

### AWS vulnerability activity
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 2
- Article count: 4
- Cohesion: 0.316
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS
- Cluster IDs: 893eef8ed4, c219cce36d
- Links:
  - https://aws.amazon.com/security/security-bulletins/rss/2026-239-aws/
  - https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure
  - https://aws.amazon.com/security/security-bulletins/rss/2026-240-aws/

### Linux kernel vulnerability activity
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 2
- Article count: 10
- Cohesion: 0.2
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Linux kernel
- Cluster IDs: eaaba2c294, 1c93c9d080
- Links:
  - https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html
  - https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure
  - https://gbhackers.com/github-actions-security-flaw/
  - https://simonwillison.net/2026/Dec/31/unkernel/
  - https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html
  - https://www.bleepingcomputer.com/news/security/new-bunkerbuster-linux-kernel-flaw-lets-attackers-bypass-firewalls/

### Ivanti vulnerability activity
- Anchor signal: Ivanti
- Theme key: ivanti
- Cluster count: 2
- Article count: 2
- Cohesion: 0.2
- Shared strong signals: Ivanti
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_industries: financial_services
  - affected_products: Ivanti
- Cluster IDs: 4a1608ed63, 050ed25cc0
- Links:
  - https://www.microsoft.com/en-us/security/blog/2026/12/30/turning-threat-intelligence-into-action-strengthening-defenses-against-emerging-ai-powered-attacks/
  - https://research.checkpoint.com/2026/28th-december-threat-intelligence-report-2/

## Forward signals

### Novelty
- Novel cves: 0
- Novel actors: 0
- Novel products: 0

### Velocity bursts (1)
- **Ubiquiti security advisory (AV26-1309)**
  - Cluster: fa7c80fc01
  - Sources in window: 3
  - Window hours: 3.4
  - Cohort count: 4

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
- Pair: CVE-2026-107101 + VMware (cluster c665d13763, first observation: True)
- Pair: CVE-2026-107105 + VMware (cluster c665d13763, first observation: True)
- Pair: CVE-2026-13403 + VMware (cluster c665d13763, first observation: True)
- Pair: CVE-2026-149566 + VMware (cluster c665d13763, first observation: True)
- Pair: CVE-2026-94182 + VMware (cluster c665d13763, first observation: True)
- Pair: CVE-2026-139968 + SonicWall (cluster a3fa0e60be, first observation: True)
- Pair: CVE-2026-152654 + SonicWall (cluster a3fa0e60be, first observation: True)

### Drift (1)
- **NoName057(16)** (cluster fabc4ef11d)
  - New industries: critical_infrastructure
  - New products: (none)
  - Prior top industries: healthcare, manufacturing_industrial, retail_ecommerce
  - Prior top products: Google/Gemini, Microsoft SharePoint, Palo Alto Networks

### Persistence (4)
- actor_attribution: Cl0p (weeks observed: 8, cluster fd0ad145de)
- actor_attribution: NoName057(16) (weeks observed: 4, cluster fabc4ef11d)
- cve_ids: CVE-2026-138442 (weeks observed: 3, cluster 3edf338593)
- cve_ids: CVE-2026-143945 (weeks observed: 3, cluster 4a1608ed63)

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
- **CVE-2026-151871 - Missing authorization in the kernel-internal supervisor calls in the Arm Cortex-R82 MPU port in FreeRTOS-Kernel**
  - Cluster: 893eef8ed4
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-151871, CVE-2026-156607
- **CVE-2026-69577 Microsoft Azure Attestation service and Device Health Attestation Service Information Disclosure Vulnerability**
  - Cluster: 17b9ae4fe8
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-62895, CVE-2026-69577
- **CVE-2026-156608 - Improper verification of a communication endpoint in web experience auto-discovery in the Amazon Q Business browser extension**
  - Cluster: c219cce36d
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2026-156608
- **CVE-2026-142746 Windows Universal Plug and Play (UPnP) Device Host Information Disclosure Vulnerability**
  - Cluster: 18a0ecbdda
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-142746
- **CVE-2026-145337 Remote Desktop Client Spoofing Vulnerability**
  - Cluster: aedb0cabd5
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-145337
- **CVE-2026-122560 Windows Host Guardian Service Elevation of Privilege Vulnerability**
  - Cluster: 6796e2c09c
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-108403, CVE-2026-119872, CVE-2026-122560, CVE-2026-122920, CVE-2026-50333, CVE-2026-50451, CVE-2026-54115, CVE-2026-59127, CVE-2026-61359, CVE-2026-62688, CVE-2026-62695, CVE-2026-62701, CVE-2026-62748, CVE-2026-62783, CVE-2026-69283, CVE-2026-69301, CVE-2026-69314, CVE-2026-69331, CVE-2026-69368, CVE-2026-69447, CVE-2026-69532, CVE-2026-69582, CVE-2026-69617, CVE-2026-69619, CVE-2026-69720, CVE-2026-69841, CVE-2026-69875, CVE-2026-69896, CVE-2026-69898, CVE-2026-69918, CVE-2026-70054, CVE-2026-70583, CVE-2026-70584, CVE-2026-71334, CVE-2026-72934, CVE-2026-83634, CVE-2026-83650, CVE-2026-83830, CVE-2026-83895, CVE-2026-84018, CVE-2026-85829, CVE-2026-85834, CVE-2026-87709, CVE-2026-88134, CVE-2026-96016, CVE-2026-96912
- **CVE-2026-119856 Win32k Information Disclosure Vulnerability**
  - Cluster: 49fccbb96c
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-119825, CVE-2026-119856, CVE-2026-62703, CVE-2026-69572, CVE-2026-69591, CVE-2026-69618, CVE-2026-69675, CVE-2026-70294, CVE-2026-83904, CVE-2026-96921

## Clusters

### Cluster 14fc653ab1 — score 43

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
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Critical ByteDance AI Agent Vulnerability Exploited in Attacks
  - Published: 2026-12-30T08:22:42+00:00
  - Link: https://www.securityweek.com/critical-bytedance-ai-agent-vulnerability-exploited-in-attacks/
  - Summary: The max-severity flaw was fixed in UI-TARS source code, but the patch was never pushed to NPM. The post Critical ByteDance AI Agent Vulnerability Exploited in Attacks appeared first on SecurityWeek .

### Cluster c665d13763 — score 27

- Title: CISA Adds Eight Known Exploited Vulnerabilities to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-30T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403, CVE-2026-149566, CVE-2026-94182, VMware

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government
- affected_products: VMware
- cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403, CVE-2026-149566, CVE-2026-94182
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_industries: government
- affected_products: VMware
- cve_ids: CVE-2026-13403, CVE-2026-94182, CVE-2026-107101, CVE-2026-107105, CVE-2026-149566
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CISA has added eight new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-13403 Trellix HX Console Server-Side Request Forgery Vulnerability CVE-2026-94182 PaperCut NG/MF Weak Authentication Vulnerability CVE-2026-107101 Trellix HX Console Authentication Bypass by Spoofing Vulnerability CVE-2026-107105 Trellix HX Console Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-149566 Broadcom VMware vCenter OS Command Injection Vulnerability CVE-2026-160616 PaperCut NG/MF Insufficient Granularity of Access Control Vulnerability CVE-2026-160618 PaperCut MF External Control of File Name or Path Vulnerability CVE-2026-160619 PaperCut MF Deserialization of Untrusted Data Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates
```

#### Full body

```
Alert CISA Adds Eight Known Exploited Vulnerabilities to Catalog Release Date December 30, 2026 CISA has added eight new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-13403 Trellix HX Console Server-Side Request Forgery Vulnerability CVE-2026-94182 PaperCut NG/MF Weak Authentication Vulnerability CVE-2026-107101 Trellix HX Console Authentication Bypass by Spoofing Vulnerability CVE-2026-107105 Trellix HX Console Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-149566 Broadcom VMware vCenter OS Command Injection Vulnerability CVE-2026-160616 PaperCut NG/MF Insufficient Granularity of Access Control Vulnerability CVE-2026-160618 PaperCut MF External Control of File Name or Path Vulnerability CVE-2026-160619 PaperCut MF Deserialization of Untrusted Data Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (4)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Eight Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-30T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/30/cisa-adds-eight-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added eight new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-13403 Trellix HX Console Server-Side Request Forgery Vulnerability CVE-2026-94182 PaperCut NG/MF Weak Authentication Vulnerability CVE-2026-107101 Trellix HX Console Authentication Bypass by Spoofing Vulnerability CVE-2026-107105 Trellix HX Console Authentication Bypass Using an Alternate Path or Channel Vulnerability CVE-2026-149566 Broadcom VMware vCenter OS Command Injection Vulnerability CVE-2026-160616 PaperCut NG/MF Insufficient Granularity of Access Control Vulnerability CVE-2026-160618 PaperCut MF External Control of File Name or Path Vulnerability CVE-2026-160619 PaperCut MF Deserialization of Untrusted Data Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Flags 8 Actively Exploited Flaws in Trellix HX, VMware vCenter, and PaperCut
  - Published: 2026-12-31T08:48:35+00:00
  - Link: https://thehackernews.com/2026/12/cisa-flags-8-actively-exploited-flaws.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Wednesday added eight security flaws impacting Trellix HX Console, Broadcom VMware vCenter, and PaperCut NG and MF to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The Trellix HX Console flaws added to the KEV catalog are listed below - CVE-2026-107101 (CVSS score: 9.2) - An
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds Trellix, PaperCut, and VMware vCenter flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-31T14:52:02+00:00
  - Link: https://securityaffairs.com/206961/security/u-s-cisa-adds-trellix-papercut-and-vmware-vcenter-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds Trellix, PaperCut, and VMware vCenter flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2026-13403 Trellix HX Console Server-Side Request Forgery Vulnerability CVE-2026-94182 PaperCut NG/MF Weak Authentication Vulnerability CVE-2026-107101 Trellix […]
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Third VMware vCenter Flaw Flagged as Exploited in Two Months
  - Published: 2026-12-31T10:30:44+00:00
  - Link: https://www.securityweek.com/third-vmware-vcenter-flaw-flagged-as-exploited-in-two-months/
  - Summary: CVE-2026-149566 is a high-severity authenticated command injection in sendmail workflow that leads to arbitrary command execution. The post Third VMware vCenter Flaw Flagged as Exploited in Two Months appeared first on SecurityWeek .

### Cluster a3fa0e60be — score 26

- Title: CISA Adds One Known Exploited Vulnerability to Catalog
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-31T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/alerts/2026/12/31/cisa-adds-one-known-exploited-vulnerability-catalog
- Fetch status: ok
- Member count: 2
- Corroborating source count: 1
- Strong signals: CVE-2026-160777

#### Cluster taxonomy (union across members)
- affected_industries: government
- affected_products: SonicWall
- cve_ids: CVE-2026-139968, CVE-2026-152654, CVE-2026-155261, CVE-2026-160777
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: government
- cve_ids: CVE-2026-160777
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-160777 Halo Service Solutions HaloPSA Authentication Bypass Using an Alternate Path or Channel Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establish
```

#### Full body

```
Alert CISA Adds One Known Exploited Vulnerability to Catalog Release Date December 31, 2026 CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-160777 Halo Service Solutions HaloPSA Authentication Bypass Using an Alternate Path or Channel Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establishes basic expectations for when agencies must check whether threat actors compromised the system before the patch was applied. While BOD 26-04 applies only to FCEB agencies, CISA encourages all organizations to adopt risk-based vulnerability management and prioritize remediation of KEV Catalog vulnerabilities . CISA will continue to add vulnerabilities to the catalog that meet the specified criteria . Aware of an exploited vulnerability not currently listed in the KEV Catalog? Submit it for potential addition through CISA’s KEV Nomination Form . Potential KEV additions must have a CVE ID, evidence of exploitation, and clear mitigation guidance. This product is provided subject to this Notification and this Privacy & Use policy. Please share your thoughts We recently updated our anonymous product survey ; we welcome your feedback.
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds One Known Exploited Vulnerability to Catalog
  - Published: 2026-12-31T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/31/cisa-adds-one-known-exploited-vulnerability-catalog
  - Summary: CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-160777 Halo Service Solutions HaloPSA Authentication Bypass Using an Alternate Path or Channel Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. BOD 26-04 further establish

### Cluster c4e12f04bb — score 24

- Title: CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-30T05:18:45+00:00
- Link: https://thehackernews.com/2026/12/cisa-flags-4-actively-exploited-flaws.html
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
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
CISA Flags 4 Actively Exploited Flaws in GLPI, CAREL and Nu.Validator Behind W3C Breach  Ravie Lakshmanan  Dec 30, 2026 Cyber Attacks / Vulnerability The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Tuesday placed four vulnerabilities affecting Teclib GLPI, pluginsGLPI, CAREL boss supervisors, and Nu.Validator to its Known Exploited Vulnerabilities ( KEV ) catalog, citing evidence of active exploitation. Details of the flaws are below - CVE-2020-15175 (CVSS score: 7.4) - A files or directories accessible to external parties vulnerability in the pluginimage.send.php endpoint of Teclib GLPI that could allow an unauthenticated remote attacker to submit crafted parameters that remove the .htaccess file protecting GLPI's files directory, potentially exposing sensitive files, including logs and user sessions, and enabling theft of administrator session credentials. (Fixed in GLPI version 9.5.2 in October 2020) CVE-2026-52728 (CVSS score: 8.9) - An improper control of generation of code vulnerability in pluginsGLPI genericobject plugin that could allow an authenticated user with permission to update genericobject object types to inject PHP code into generated locale files, leading to arbitrary code execution in the web-server context. (Fixed in genericobject version 2.14.15 in July 2026) CVE-2026-149358 (CVSS score: 9.3) - A use of weak credentials vulnerability in CAREL boss supervisors that could allow a remote attacker with access to the web management interface to use predictable credentials for a built-in privileged account and obtain facilitate administrative access, expose supervision data, and allow changes to settings such as set points, schedules, and alarms, potentially disrupting refrigeration and HVAC supervision. (Fixed in Service Pack 1.15.0 or Service Pack 1.15.0 hotfix 20260501 in December 2026) CVE-2026-161211 (CVSS score: 9.8) - An improper control of generation of code vulnerability in Validator Nu.Validator that could allow an unauthenticated remote attacker to supply a malicious schema to an affected checker web service and result in arbitrary command execution in the context of the user running the checker service. (Fixed in nu.validator:validator version 26.12.22 and vnu-jar version 26.12.22 in December 2026) CVE-2026-52728 and CVE-2026-46422 Can Be Chained It's currently not known how CVE-2020-15175 or CVE-2026-52728 are being exploited in the wild, or who is behind them. "The vulnerability has been observed chained with a separate authorization weakness to achieve unauthenticated remote code execution," CISA said about CVE-2026-52728. Security researcher Carlos Eduardo Zambelli Aloi, who is credited with discovering CVE-2026-52728 alongside Calil Khalil, said GLPI is "still widely used in Brazilian companies - particularly in IT and service desk operations," describing CVE-2026-52728 as an authenticated remote code execution in the genericobject plugin. "Any user with 'UPDATE' permissions for 'genericobject' types can inject arbitrary code by manipulating the type name within a PHP locale file generated by the plugin," Zambelli Aloi said in a LinkedIn post. What's more, the vulnerability can also be chained with another high-severity stored cross-site scripting ( XSS ) flaw in the "formcreator" plugin ( CVE-2026-46422 , CVSS score: 7.3) that could allow a user who can edit form metadata to stage JavaScript that executes in the browser session of users who open the wizard, including Self-Service users. "Individually, each vulnerability is significant. When chained together, however, they become something else entirely: the XSS executes within the session of whoever opens the wizard," the researcher said. "If that user happens to be a Super-Admin, the attacker inherits their session, gaining the privileges required to exploit the RCE vulnerability in the 'genericobject' plugin. The attack path leads from writing data into a form all the way to code execution on the host." CAREL Warns of Ex
```

#### Corroborating sources (3)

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
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: U.S. CISA adds Validator, pluginsGLPI GenericObject, CAREL boss supervisors, and Teclib GLPI flaws to its Known Exploited Vulnerabilities catalog
  - Published: 2026-12-30T23:00:00+00:00
  - Link: https://securityaffairs.com/206939/security/u-s-cisa-adds-validator-pluginsglpi-genericobject-carel-boss-supervisors-and-teclib-glpi-flaws-to-its-known-exploited-vulnerabilities-catalog.html
  - Summary: U.S. Cybersecurity and Infrastructure Security Agency (CISA) adds Validator, pluginsGLPI GenericObject, CAREL boss supervisors, and Teclib GLPI flaws to its Known Exploited Vulnerabilities catalog. The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added the following flaws to its Known Exploited Vulnerabilities (KEV) catalog: CVE-2020-15175 Teclib GLPI Files or Directories Accessible to External Parties Vulnerability CVE-2026-52728 […]

### Cluster fa7c80fc01 — score 19

- Title: Ubiquiti security advisory (AV26-1309)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-30T15:57:08+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/ubiquiti-security-advisory-av26-1309
- Fetch status: ok
- Member count: 4
- Corroborating source count: 4
- Strong signals: Ubiquiti UniFi

#### Cluster taxonomy (union across members)
- affected_products: Ubiquiti UniFi
- cve_ids: CVE-2026-162355
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- affected_products: Ubiquiti UniFi
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Ubiquiti security advisory (AV26-1309) Serial Number: AV26-1309 Date: December 30, 2026 As of December 30, 2026, Ubiquiti is affected by vulnerabilities in the following products: Cloud Gateways Prior to 6.1.13 Cloud Keys Prior to 6.1.13 Dream Machines Prior to 6.1.13 Dream Routers Prior to 6.1.13 Dream Wall Prior to 6.1.13 Enterprise Firewalls Prior to 6.1.13 Enterprise Network Attached Storage Prior to 6.1.13 Enterprise Network Video Recorders Prior to 6.1.13 Express 7 Prior to 5.2.18 Network Attached Storage Prior to 6.1.13 Network Video Recorders Prior to 6.1.13 UniFi OS Server Prior to 6.0.27 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Ubiquiti Community Security Advisory Bulletin 075 Ubiquiti Security Releases Date modified: 2026-12-30
```

#### Corroborating sources (4)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Ubiquiti security advisory (AV26-1309)
  - Published: 2026-12-30T15:57:08+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/ubiquiti-security-advisory-av26-1309
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Ubiquiti Patches Critical Authentication Bypass Flaw in UniFi Routers, Gateways, and Firewalls
  - Published: 2026-12-30T15:07:26+00:00
  - Link: https://thehackernews.com/2026/12/ubiquiti-patches-critical.html
  - Summary: UniFi has released security updates to address 10 security flaws in UniFi OS, including critical bugs that could be exploited to expose sensitive information and bypass authentication. The list of critical- and high-severity flaws is below - CVE-2026-162355 (CVSS score: 9.6) - An external control of file name or path vulnerability that could be exploited by an attacker with access to the
- **Arctic Wolf** (detection_response_operations)
  - Title: Multiple Critical and High-Severity Vulnerabilities in Ubiquiti UniFi OS
  - Published: 2026-12-30T18:32:32+00:00
  - Link: https://arcticwolf.com/resources/blog/multiple-critical-and-high-severity-vulnerabilities-in-ubiquiti-unifi-os/
  - Summary: On December 30, 2026, Ubiquiti published a security advisory addressing ten vulnerabilities impacting UniFi OS. UniFi OS provides the core operating system and centralized management platform for Ubiquiti networking consoles, gateways, storage systems, and video recording appliances. A threat actor could exploit these vulnerabilities to bypass authentication, escalate privileges, expose sensitive data, modify external directory ... Multiple Critical and High-Severity Vulnerabilities in Ubiquiti UniFi OS
- **Brandefense** (vendor_research_secondary)
  - Title: Ubiquiti Patches Ten UniFi OS Flaws Across Gateways and Consoles
  - Published: 2026-12-30T09:48:53+00:00
  - Link: https://brandefense.io/security-news/unifi-os-bulletin-075-ten-flaws/
  - Summary: Ubiquiti Bulletin 075 fixes ten UniFi OS vulnerabilities. Compare three Critical flaws, seven related CVEs, and the product-specific fixed versions.

### Cluster 2794d85240 — score 19

- Title: SonicWall security advisory (AV26-1289) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-29T15:05:46+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: SonicWall

#### Cluster taxonomy (union across members)
- affected_products: SonicWall
- cve_ids: CVE-2026-152654
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- affected_products: SonicWall
- cve_ids: CVE-2026-152654
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
SonicWall security advisory (AV26-1289) – Update 1 Serial Number: AV26-1289 Date: December 18, 2026 Updated: December 29, 2026 As of December 17, 2026, SonicWall is affected by vulnerabilities in the following product: SMA1000 Models (6210, 7210, 8200v) Prior to 12.4.3-04052 (platform-hotfix) Update 1 On December 28, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-152654 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. SonicWall SMA 1000 Series Management API Authentication Bypass Vulnerability SonicWall Security Advisory CISA KEV: CVE-2026-152654 Date modified: 2026-12-29
```

#### Corroborating sources (3)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SonicWall security advisory (AV26-1289) – Update 1
  - Published: 2026-12-29T15:05:46+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: CISA Urges Immediate Patching of Seven Exploited Vulnerabilities
  - Published: 2026-12-30T17:34:33+00:00
  - Link: https://www.securityweek.com/cisa-urges-immediate-patching-of-seven-exploited-vulnerabilities/
  - Summary: The cybersecurity agency added GLPI, Carel boss, Nu.Validator, Movable Type, SonicWall SMA 1000, and Rocket flaws to the KEV catalog. The post CISA Urges Immediate Patching of Seven Exploited Vulnerabilities appeared first on SecurityWeek .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: CISA Warns of Active Attacks Exploiting SonicWall, Movable Type, and Rocket Software Flaws
  - Published: 2026-12-29T12:03:05+00:00
  - Link: https://thehackernews.com/2026/12/cisa-warns-of-active-exploitation-of.html
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency (CISA) on Monday added three security flaws impacting Six Apart Movable Type, SonicWall Secure Mobile Access 1000 (SMA 1000) series appliances, and Rocket Software Rocket Terminal Emulator to its Known Exploited Vulnerabilities (KEV) catalog, citing evidence of active exploitation. The vulnerabilities are listed below -

### Cluster ebb4b1a4c8 — score 18

- Title: Vulnerability in ZKTeco DL-852Q28B-LP camera
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-30T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-156502/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-156502

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-156502
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-156502
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Summary

```
Improper Limitation of a Pathname to a Restricted Directory vulnerability (CVE-2026-156502) has been found in ZKTeco DL-852Q28B-LP camera.
```

#### Full body

```
Vulnerability in ZKTeco DL-852Q28B-LP camera 30 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-156502 Publication date 30 December 2026 Vendor ZKTeco Product DL-852Q28B-LP Vulnerable versions All before 5.0.2.1 20261216 Vulnerability type (CWE) Improper Limitation of a Pathname to a Restricted Directory ( CWE-22 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerability in ZKTeco DL-852Q28B-LP camera and participated in coordination of its disclosure. The vulnerability CVE-2026-156502 : ZKTeco DL-852Q28B-LP camera is vulnerable to Path Traversal in the file-read function. An unauthenticated attacker can use traversal sequences to bypass authentication and read arbitrary files on the server. This issue was fixed in version 5.0.2.1 20261216. Credits We thank Krzysztof KamiÅski for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerability in ZKTeco DL-852Q28B-LP camera
  - Published: 2026-12-30T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-156502/
  - Summary: Improper Limitation of a Pathname to a Restricted Directory vulnerability (CVE-2026-156502) has been found in ZKTeco DL-852Q28B-LP camera.

### Cluster a781f06fb0 — score 18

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

### Cluster 3a1a5d0f5d — score 16

- Title: CVE-2026-159651: High-Severity Vulnerability in Anacron Package
- Source: Arctic Wolf (detection_response_operations)
- Published: 2026-12-28T18:05:31+00:00
- Link: https://arcticwolf.com/resources/blog/cve-2026-159651/
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-159651

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng, ransomware_extortion, web_shell_backdoor
- affected_industries: financial_services, government, healthcare, manufacturing_industrial
- cve_ids: CVE-2026-159651
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, web_shell_backdoor
- affected_industries: healthcare, financial_services, government, manufacturing_industrial
- cve_ids: CVE-2026-159651
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator

#### Summary

```
Summary On December 24, 2026, Debian published a security advisory addressing CVE-2026-159651, a high-severity backdoor vulnerability in the anacron job scheduler package, followed by Canonical’s Ubuntu Security Notice (USN-9926-1) on December 25, 2026. Anacron is a Linux job scheduler that executes recurring tasks on systems that do not run continuously. The vulnerability stems from malicious ... CVE-2026-159651: High-Severity Vulnerability in Anacron Package
```

#### Full body

```
Experienced a Breach? Contact Us Blog EN EN-GB ( United Kingdom ) FR ( Français ) DE ( Deutsch ) Dansk ( Danish ) Nederlands ( Dutch ) Suomi ( Finnish ) 日本語 ( Japanese ) Norsk ( Norwegian ) Svenska ( Swedish ) EN-AU ( Australia ) Español ( Spanish ) EN EN-GB ( United Kingdom ) FR ( Français ) DE ( Deutsch ) Dansk ( Danish ) Nederlands ( Dutch ) Suomi ( Finnish ) 日本語 ( Japanese ) Norsk ( Norwegian ) Svenska ( Swedish ) EN-AU ( Australia ) Español ( Spanish ) Agentic SOC Agentic SOC Aurora Agentic SOC Partner with the world's largest commercial agentic SOC. Concierge Delivery Model Tailored security expertise and guided risk mitigation. Arctic Wolf Security Teams Security experts proactively protecting you 24x7. Incident Response In Action Learn how our IR team stops attacks and swiftly restores your organization to pre-incident operations. Explore the SOC EN EN-GB ( United Kingdom ) FR ( Français ) DE ( Deutsch ) Dansk ( Danish ) Nederlands ( Dutch ) Suomi ( Finnish ) 日本語 ( Japanese ) Norsk ( Norwegian ) Svenska ( Swedish ) EN-AU ( Australia ) Español ( Spanish ) Ready to get started? Request a Demo Platform Platform How It Works Delivering security operations outcomes. Aurora Superintelligence Platform Delivering AI outcomes you can trust. Aurora AI Leverage the power of scale and AI expertise. Journey Security Journey Build a resilient business by embracing Security Operations. EN EN-GB ( United Kingdom ) FR ( Français ) DE ( Deutsch ) Dansk ( Danish ) Nederlands ( Dutch ) Suomi ( Finnish ) 日本語 ( Japanese ) Norsk ( Norwegian ) Svenska ( Swedish ) EN-AU ( Australia ) Español ( Spanish ) Ready to get started? Request a Demo Solutions Reduce Attack Frequency Exposure Management Continuously discover, prioritize, and reduce exposure across your attack surface. Incident360 Retainer Receive end-to-end IR coverage for one incident, no matter the incident type. Security Awareness and Training Engage and prepare employees to recognize and neutralize social engineering attacks. Threat Intelligence Plus Curated by the world’s largest commercial SOC based on real-world attacks, emerging threats, and observed adversary behavior. Reduce Attack Severity Endpoint Security AI-driven prevention, detection, and response to stop endpoint threats before they disrupt your business. Managed Detection and Response​ Quickly detect, respond, and recover from advanced threats. Incident Response Recover quickly from cyber attacks and breaches, from threat containment to business restoration. Experienced a Breach? Transfer Risk Security Operations Warranty Stay covered at no cost with up to $3M in financial assistance for cybersecurity incidents. Cyber Insurance Increase the likelihood of insurability, and potentially lower your rates. Cyber JumpStart Access a complimentary suite of tools to reduce risk and improve insurability. Get Started View All Arctic Wolf Solutions Explore Arctic Wolf Bundles Calculate Your Security ROI EN EN-GB ( United Kingdom ) FR ( Français ) DE ( Deutsch ) Dansk ( Danish ) Nederlands ( Dutch ) Suomi ( Finnish ) 日本語 ( Japanese ) Norsk ( Norwegian ) Svenska ( Swedish ) EN-AU ( Australia ) Español ( Spanish ) Ready to get started? Request a Demo Why Arctic Wolf Why Arctic Wolf AI Defense Industry Analysis Awards & Recognition Customer Perspectives Security Operations Warranty Arctic Wolf Labs Expertise by Industry Financial Services Healthcare State & Local Government Manufacturing Legal View All Expertise by Topic Compliance Solutions Ransomware Explained EN EN-GB ( United Kingdom ) FR ( Français ) DE ( Deutsch ) Dansk ( Danish ) Nederlands ( Dutch ) Suomi ( Finnish ) 日本語 ( Japanese ) Norsk ( Norwegian ) Svenska ( Swedish ) EN-AU ( Australia ) Español ( Spanish ) Ready to get started? Request a Demo Resources Resource Center ROI Calculator Blog Case Studies Events Analyst Reports Webinars Glossary Technical Videos View All Trending Resources 2025 Arctic Wolf Threat Report The Arctic Wolf Threat Report draws upon the first-hand e
```

#### Corroborating sources (2)

- **Arctic Wolf** (detection_response_operations)
  - Title: CVE-2026-159651: High-Severity Vulnerability in Anacron Package
  - Published: 2026-12-28T18:05:31+00:00
  - Link: https://arcticwolf.com/resources/blog/cve-2026-159651/
  - Summary: Summary On December 24, 2026, Debian published a security advisory addressing CVE-2026-159651, a high-severity backdoor vulnerability in the anacron job scheduler package, followed by Canonical’s Ubuntu Security Notice (USN-9926-1) on December 25, 2026. Anacron is a Linux job scheduler that executes recurring tasks on systems that do not run continuously. The vulnerability stems from malicious ... CVE-2026-159651: High-Severity Vulnerability in Anacron Package
- **Security Risk Advisors** (detection_response_operations)
  - Title: 🚩 Year-Old Backdoor Found in Multiple Linux Versions
  - Published: 2026-12-29T02:05:38+00:00
  - Link: https://www.openwall.com/lists/oss-security/2026/12/24/12#new_tab
  - Summary: #CVE-2026-159651 found in multiple #Linux distros allowing for root access The post 🚩 Year-Old Backdoor Found in Multiple Linux Versions appeared first on Security Risk Advisors .

### Cluster 35f308f107 — score 16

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

### Cluster 2e2db55b0b — score 16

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

### Cluster cc3c3373f0 — score 16

- Title: CISA Warns of 8 Actively Exploited Vulnerabilities in VMware, Trellix, and PaperCut
- Source: GBHackers (cyber_news_breach_reporting)
- Published: 2026-12-31T11:52:14+00:00
- Link: https://gbhackers.com/cisa-warns-vulnerabilities-in-vmware-trellix-and-papercut/
- Fetch status: fetch_failed:HTTPError
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: active_exploitation
- affected_industries: government
- urgency_signals: actively_exploited
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
The U.S. Cybersecurity and Infrastructure Security Agency added eight actively exploited vulnerabilities to its Known Exploited Vulnerabilities Catalog on December 30, 2026. The update covers four PaperCut flaws, three Trellix HX Console flaws, and one Broadcom VMware vCenter flaw. Federal civilian agencies face a January 2, 2027, remediation deadline for six entries and a January […] The post CISA Warns of 8 Actively Exploited Vulnerabilities in VMware, Trellix, and PaperCut appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
```

#### Corroborating sources (1)

- **GBHackers** (cyber_news_breach_reporting)
  - Title: CISA Warns of 8 Actively Exploited Vulnerabilities in VMware, Trellix, and PaperCut
  - Published: 2026-12-31T11:52:14+00:00
  - Link: https://gbhackers.com/cisa-warns-vulnerabilities-in-vmware-trellix-and-papercut/
  - Summary: The U.S. Cybersecurity and Infrastructure Security Agency added eight actively exploited vulnerabilities to its Known Exploited Vulnerabilities Catalog on December 30, 2026. The update covers four PaperCut flaws, three Trellix HX Console flaws, and one Broadcom VMware vCenter flaw. Federal civilian agencies face a January 2, 2027, remediation deadline for six entries and a January […] The post CISA Warns of 8 Actively Exploited Vulnerabilities in VMware, Trellix, and PaperCut appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

### Cluster 893eef8ed4 — score 16

- Title: CVE-2026-151871 - Missing authorization in the kernel-internal supervisor calls in the Arm Cortex-R82 MPU port in FreeRTOS-Kernel
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-30T19:43:52+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-239-aws/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 2
- Strong signals: AWS, CVE-2026-151871

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-151871, CVE-2026-156607
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-151871
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-239-AWS Publication Date: 12/30/2026 11:30 AM PST Description: FreeRTOS-Kernel is an open-source real-time operating system kernel for microcontrollers and small microprocessors. We are aware of CVE-2026-151871, an issue in the Arm Cortex-R82 MPU port in FreeRTOS-Kernel versions V11.3.0 through V11.3.3. The port did not check that the caller of a supervisor call reserved for kernel use was privileged. On MPU-enabled builds, an unprivileged task might use this supervisor call to overwrite privileged kernel memory outside its assigned regions. Impacted versions: FreeRTOS-Kernel >=V11.3.0, <=V11.3.3 (Arm Cortex-R82 port with MPU enabled) Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-151871 - Missing authorization in the kernel-internal supervisor calls in the Arm Cortex-R82 MPU port in FreeRTOS-Kernel Bulletin ID: 2026-239-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/30/2026 11:30 AM PST Description: FreeRTOS-Kernel is an open-source real-time operating system kernel for microcontrollers and small microprocessors. We are aware of CVE-2026-151871 , an issue in the Arm Cortex-R82 MPU port in FreeRTOS-Kernel versions V11.3.0 through V11.3.3. The port did not check that the caller of a supervisor call reserved for kernel use was privileged. On MPU-enabled builds, an unprivileged task might use this supervisor call to overwrite privileged kernel memory outside its assigned regions. Impacted versions: FreeRTOS-Kernel >=V11.3.0, <=V11.3.3 (Arm Cortex-R82 port with MPU enabled) Resolution: This issue has been addressed in FreeRTOS-Kernel version V11.3.4 . We recommend upgrading to the latest version and ensuring any forked or derivative code is patched to incorporate the fix. Workarounds: Builds that do not use the Arm Cortex-R82 port, or that do not enable the MPU, are not affected. Where the Arm Cortex-R82 port and MPU feature are in use, upgrading to the fixed version is the recommended remediation. References: CVE-2026-151871 GHSA-wm26-hwj7-9264 Acknowledgement We would like to thank Myeonghun Pak and Seongmin Kim for collaborating on this issue through the coordinated vulnerability disclosure process. Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (2)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-151871 - Missing authorization in the kernel-internal supervisor calls in the Arm Cortex-R82 MPU port in FreeRTOS-Kernel
  - Published: 2026-12-30T19:43:52+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-239-aws/
  - Summary: Bulletin ID: 2026-239-AWS Publication Date: 12/30/2026 11:30 AM PST Description: FreeRTOS-Kernel is an open-source real-time operating system kernel for microcontrollers and small microprocessors. We are aware of CVE-2026-151871, an issue in the Arm Cortex-R82 MPU port in FreeRTOS-Kernel versions V11.3.0 through V11.3.3. The port did not check that the caller of a supervisor call reserved for kernel use was privileged. On MPU-enabled builds, an unprivileged task might use this supervisor call to overwrite privileged kernel memory outside its assigned regions. Impacted versions: FreeRTOS-Kernel >=V11.3.0, <=V11.3.3 (Arm Cortex-R82 port with MPU enabled) Refer to the article for the most up-to-date and complete information.
- **Elastic Security Labs** (detection_response_operations)
  - Title: How we traced an AWS intrusion to three CyberStrikeAI hosts
  - Published: 2026-12-28T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/threat-command/cyberstrikeai-aws-intrusion-infrastructure
  - Summary: One IP reported for EC2 user-data enumeration led us to three Hong Kong hosts running CyberStrikeAI, ARTEX, and PentAGI. See how SSH keys, HTML hashes, and passive DNS linked them once we set aside framework defaults.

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

### Cluster a0f746c9d6 — score 15

- Title: Halo security advisory (AV26-1308) - Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-31T18:08:10+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/halo-security-advisory-av26-1308
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-160777
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-160777
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Halo security advisory (AV26-1308) - Update 1 Serial number: AV26-1308 Date: December 30, 2026 Updated: December 31, 2026 As of December 28, 2026, Halo is affected by vulnerabilities in the following product: HaloPSA Prior to 2.250.115 Prior to 2.264.9 Halo indicates that CVE-2026-160777 is exploited in the wild. Update 1 On December 31, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-160777 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Halo Service Solutions Status Page CISA KEV: CVE-2026-160777 Date modified: 2026-12-31
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Halo security advisory (AV26-1308) - Update 1
  - Published: 2026-12-31T18:08:10+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/halo-security-advisory-av26-1308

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

### Cluster 001ca341e9 — score 14

- Title: What is a data breach? Costs, causes and how to respond
- Source: ESET WeLiveSecurity (threat_research_primary)
- Published: 2026-12-29T10:08:44+00:00
- Link: https://www.eset.com/blog/en/business-topics/identity-and-data-protection/data-breach/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng, ransomware_extortion
- affected_industries: financial_services, government, healthcare, legal_professional
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion, phishing_social_eng, data_breach
- affected_industries: healthcare, financial_services, government, legal_professional
- content_type: incident_report
- confidence_tier: tier_1_primary_research

#### Summary

```
A data breach can expose sensitive information, disrupt business operations, and undermine years of customer trust. Understanding how breaches happen, what they cost, and how to prevent and respond to them is essential to protecting your organization.
```

#### Full body

```
Key takeaways A data breach involves unauthorized parties accessing sensitive or private information. According to Verizon’s 2026 Data Breach Investigations Report (DBIR), vulnerability exploitation was the initial attack vector in 31% of data breaches , followed by phishing (16%) and credential abuse (13%). IBM’s Cost of a Data Breach Report 2026 puts the average cost of a data breach at $11.5 million in the US and $4.99 million globally. Often, what happens in the first 72 hours has a significant impact on the final cost of remediating the breach. Each US state, as well as the District of Columbia, Guam, Puerto Rico and the US Virgin Islands, has its own data breach notification laws that run alongside existing federal laws. Introduction In general, the term data breach refers to the unauthorized access to or exfiltration of sensitive information such as personally identifiable information (PII), proprietary research, or state secrets. Legally and technically, however, bodies like the European Data Protection Board (EDPB) define a breach more broadly as any incident causing the accidental or unlawful destruction, loss, alteration, or exposure of personal data. This highlights a key distinction: a data leak is an instance of unintended exposure (frequently caused by system misconfigurations), whereas a data breach encompasses security incidents affecting data confidentiality, integrity, or availability . The scale of the problem is considerable, with the Identity Theft Resource Center (ITRC) recording 3,322 U.S. data compromises in 2025 affecting nearly 279 million individuals . The number of data compromises reported by the ITRC grew by 79% between 2021 and 2025. Notably, the estimated 278.8 million victims represent total number of breach notices sent out, rather than unique individuals, as one person may receive notices for multiple compromised accounts. Regardless of this overlap, a data compromise is far more than an IT problem: theft or destruction of data can trigger severe financial losses, erosion of customer trust, and heightened legal and regulatory scrutiny. The threshold for reporting and notification can be more stringent, and there’s a big difference between a confirmed breach and a reasonable belief that a breach has taken place. These thresholds vary depending on where the data holder and their customers are; in Europe, disclosure and thresholds are covered by both GDPR and the 2009 E-Privacy Directive, but individual US States, for example, enforce their own state laws while various attempts to create and pass federal laws have struggled. Data breach vs. security incident vs. data leak Every breach stems from a security incident, but not every incident constitutes a breach. According to European data protection rules and guidance, including the GDPR and the EDPB Guidelines on Data Breach Notification , a breach occurs whenever a security failure results in the accidental or unlawful destruction, loss, alteration, unauthorized disclosure of, or access to personal data. While unauthorized access compromises data confidentiality, an incident also qualifies as a data breach if the integrity or availability of data is compromised (such as when ransomware encrypts critical files or data is permanently destroyed), even if an unauthorized third party never views or exfiltrates the information. Event What it means Security incident “An occurrence that actually or imminently jeopardizes, without lawful authority, the integrity, confidentiality, or availability of information or an information system; or constitutes a violation or imminent threat of violation of law, security policies, security procedures, or acceptable use policies.” - source: National Institute of Standards and Technology (NIST) Data breach A security incident in which unauthorized parties or individuals access, modify, steal or publish sensitive information. This can include personal data including medical information, intellectual property, and fin
```

#### Corroborating sources (1)

- **ESET WeLiveSecurity** (threat_research_primary)
  - Title: What is a data breach? Costs, causes and how to respond
  - Published: 2026-12-29T10:08:44+00:00
  - Link: https://www.eset.com/blog/en/business-topics/identity-and-data-protection/data-breach/
  - Summary: A data breach can expose sensitive information, disrupt business operations, and undermine years of customer trust. Understanding how breaches happen, what they cost, and how to prevent and respond to them is essential to protecting your organization.

### Cluster c219cce36d — score 14

- Title: CVE-2026-156608 - Improper verification of a communication endpoint in web experience auto-discovery in the Amazon Q Business browser extension
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-30T20:05:33+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-240-aws/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-156608

#### Cluster taxonomy (union across members)
- affected_products: AWS
- cve_ids: CVE-2026-156608
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_products: AWS
- cve_ids: CVE-2026-156608
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-240-AWS Publication Date: 12/30/2026 12:00 PM PST Description: The Amazon Q Business browser extension is a browser add-on for Chrome and Firefox that lets enterprise users interact with their organization's Amazon Q Business web experience from the browser sidebar. We identified CVE-2026-156608, an issue in the web experience auto-discovery feature of the Amazon Q Business browser extension for Chrome and Firefox. The extension did not verify that a discovered web experience belonged to an AWS domain, so a crafted web page could be presented to the user as a trusted Amazon Q Business web experience. If the user selected that page and signed in, an actor who controls the page might obtain the credentials issued for the user's Amazon Q Business session and access the data that user is entitled to. Impacted versions: < 1.0.2003.0 Refer to the article for the most up-to-date and complete information.
```

#### Full body

```
CVE-2026-156608 - Improper verification of a communication endpoint in web experience auto-discovery in the Amazon Q Business browser extension Bulletin ID: 2026-240-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/30/2026 12:00 PM PST Description: The Amazon Q Business browser extension is a browser add-on for Chrome and Firefox that lets enterprise users interact with their organization's Amazon Q Business web experience from the browser sidebar. We identified CVE-2026-156608 , an issue in the web experience auto-discovery feature of the Amazon Q Business browser extension for Chrome and Firefox. The extension did not verify that a discovered web experience belonged to an AWS domain, so a crafted web page could be presented to the user as a trusted Amazon Q Business web experience. If the user selected that page and signed in, an actor who controls the page might obtain the credentials issued for the user's Amazon Q Business session and access the data that user is entitled to. Impacted versions: < 1.0.2003.0 Resolution: This issue has been addressed in Amazon Q Business browser extension version 1.0.2003.0 for Chrome and Firefox . We recommend upgrading to the latest version. If you signed in through a suggested Amazon Q URL on an affected version, also reset the Amazon Q URL stored in the extension, because upgrading does not clear a previously stored URL. To reset it, sign out of the extension, and then enter your organization's Amazon Q URL on the sign-in screen. Workarounds: If you cannot upgrade immediately, do not sign in through an Amazon Q URL suggested by the extension. Enter your organization's Amazon Q URL yourself and confirm it before signing in. References: CVE-2026-156608 Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (1)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: CVE-2026-156608 - Improper verification of a communication endpoint in web experience auto-discovery in the Amazon Q Business browser extension
  - Published: 2026-12-30T20:05:33+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-240-aws/
  - Summary: Bulletin ID: 2026-240-AWS Publication Date: 12/30/2026 12:00 PM PST Description: The Amazon Q Business browser extension is a browser add-on for Chrome and Firefox that lets enterprise users interact with their organization's Amazon Q Business web experience from the browser sidebar. We identified CVE-2026-156608, an issue in the web experience auto-discovery feature of the Amazon Q Business browser extension for Chrome and Firefox. The extension did not verify that a discovered web experience belonged to an AWS domain, so a crafted web page could be presented to the user as a trusted Amazon Q Business web experience. If the user selected that page and signed in, an actor who controls the page might obtain the credentials issued for the user's Amazon Q Business session and access the data that user is entitled to. Impacted versions: < 1.0.2003.0 Refer to the article for the most up-to-date and complete information.

### Cluster 296e8687f5 — score 14

- Title: Vulnerabilities in Windu CMS software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-29T12:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-133670/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 1
- Strong signals: CVE-2026-133670, CVE-2026-136758

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-113586, CVE-2026-113592, CVE-2026-133670, CVE-2026-136758, CVE-2026-153756, CVE-2026-153758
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

### Cluster 18a0ecbdda — score 14

- Title: CVE-2026-142746 Windows Universal Plug and Play (UPnP) Device Host Information Disclosure Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-30T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142746
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-142746

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-142746
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-142746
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
  - Title: CVE-2026-142746 Windows Universal Plug and Play (UPnP) Device Host Information Disclosure Vulnerability
  - Published: 2026-12-30T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142746
  - Summary: Updated an acknowledgement. This is an informational change only.

### Cluster aedb0cabd5 — score 14

- Title: CVE-2026-145337 Remote Desktop Client Spoofing Vulnerability
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-30T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145337
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-145337

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-145337
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- cve_ids: CVE-2026-145337
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Added FAQ information. This is an informational change only.
```

#### Full body

```
You need to enable JavaScript to run this app.
```

#### Corroborating sources (1)

- **Microsoft Security Update Guide** (vendor_security_advisories)
  - Title: CVE-2026-145337 Remote Desktop Client Spoofing Vulnerability
  - Published: 2026-12-30T16:00:00+00:00
  - Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145337
  - Summary: Added FAQ information. This is an informational change only.

### Cluster 6796e2c09c — score 14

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

### Cluster 49fccbb96c — score 14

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

### Cluster 9622b38e3a — score 13

- Title: VMware security advisory (AV26-1279) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-30T16:57:36+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_products: VMware
- cve_ids: CVE-2026-149556, CVE-2026-149557, CVE-2026-149558, CVE-2026-149559, CVE-2026-149566
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_products: VMware
- cve_ids: CVE-2026-149566, CVE-2026-149556, CVE-2026-149557, CVE-2026-149558, CVE-2026-149559
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
VMware security advisory (AV26-1279) – Update 1 Serial number: AV26-1279 Date: December 17, 2026 Updated: December 30, 2026 As of December 17, 2026, VMware is affected by vulnerabilities in the following products: VMware Cloud Foundation Prior to ESXi-9.1.2.0-25946735 VMware vSphere Foundation Prior to ESXi-9.1.2.0-25946735 VMware Cloud Foundation Prior to ESXi-9.0.2.0200-25953133 VMware vSphere Foundation Prior to ESXi-9.0.2.0200-25953133 VMware ESX Prior to ESXi80U3m-25926933 VMware Workstation Prior to 26H2 VMware Fusion Prior to 26H2 VMware Remote Console Prior to 13.1.2 VMware Cloud Foundation Prior to 5.2.5 VMware Telco Cloud Platform Prior to 5.0.x Prior to 5.1.x Update 1 On December 30, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-149566 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. VMSA-2026-0012: VMware ESX, vCenter, Workstation, Fusion, and Remote Console updates address multiple vulnerabilities (CVE-2026-149556, CVE-2026-149557, CVE-2026-149558, CVE-2026-149559, CVE-2026-149560, CVE-2026-149561, CVE-2026-149562, CVE-2026-149563, CVE-2026-149564, CVE-2026-149565, CVE-2026-149566, CVE-2026-149567, CVE-2026-149568) Security Advisories - VMware Cloud Foundation CISA KEV: CVE-2026-149566 Date modified: 2026-12-30
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: VMware security advisory (AV26-1279) – Update 1
  - Published: 2026-12-30T16:57:36+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279

### Cluster bd68f3a357 — score 13

- Title: Trellix security advisory (AV26-1293) - Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-30T16:53:42+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/trellix-security-advisory-av26-1293
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- cve_ids: CVE-2026-107101, CVE-2026-107105, CVE-2026-13403
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: active_exploitation
- cve_ids: CVE-2026-107105, CVE-2026-13403, CVE-2026-107101
- urgency_signals: actively_exploited
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
Trellix security advisory (AV26-1293) - Update 1 Serial Number: AV26-1293 Date: December 22, 2026 Updated: December 30, 2026 As of December 14, 2026, Trellix is affected by vulnerabilities in the following products: Trellix HX Primary Prior to 10.0.5 Prior to 5.3.3 Trellix HX-DMZ Prior to 10.0.5 Trellix indicates that a vulnerability impacting Trellix HX is exploited in the wild. Update 1 On December 30, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-107105, CVE-2026-13403 and CVE-2026-107101 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. Security Update for Trellix HX Appliances Trellix Trust Center CISA KEV: Known Exploited Vulnerabilities Catalog Date modified: 2026-12-30
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Trellix security advisory (AV26-1293) - Update 1
  - Published: 2026-12-30T16:53:42+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/trellix-security-advisory-av26-1293

### Cluster 348b997d30 — score 13

- Title: PaperCut security advisory (AV26-1305) - Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-30T16:49:41+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/papercut-security-advisory-av26-1305
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-160616, CVE-2026-160618, CVE-2026-160619, CVE-2026-94182
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-160619, CVE-2026-160618, CVE-2026-94182, CVE-2026-160616
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government

#### Full body

```
PaperCut security advisory (AV26-1305) - Update 1 Serial Number: AV26-1305 Date: December 29, 2026 Update: December 30, 2026 As of December 28, 2026, PaperCut is affected by vulnerabilities in the following products: PaperCut NG Prior to 26.0.8 (26.x) Prior to 25.0.15 (25.x) PaperCut MF Prior to 26.0.8 (26.x) Prior to 25.0.15 (25.x) Update 1 On December 30, 2026, Cybersecurity and Infrastructure Security Agency (CISA) added CVE-2026-160619, CVE-2026-160618, CVE-2026-94182 and CVE-2026-160616 to their Known Exploited Vulnerabilities (KEV) Catalog. The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available. PaperCut NG/MF Security Bulletin (29 Dec 2026) PaperCut Security Bulletins CISA KEV: Known Exploited Vulnerabilities Catalog Date modified: 2026-12-30
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: PaperCut security advisory (AV26-1305) - Update 1
  - Published: 2026-12-30T16:49:41+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/papercut-security-advisory-av26-1305

### Cluster d9001a0121 — score 13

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

### Cluster 2b12f69ed8 — score 13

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

### Cluster e83e077c5d — score 13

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

### Cluster 6d9eb9e496 — score 13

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
Home Release Notes Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports Recent posts Your SOC Closed the Alert. Did It Close the Risk? 3074 0 Major Cyber Attacks in December 2026: AI-Assisted Attacks and Phishing in the US and EU 3289 0 Building an AI-Ready MSSP: 4 Foundations for Scalable Security Operations 3554 0 Home Release Notes Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports December expanded ANY.RUN ‘s threat detection coverage with 767 new Suricata rules, 47 behavioral signatures, and one YARA signature . The updates cover emerging phishing kits, C2 activity, malware families, and RMM tools. The new signatures help SOC and MSSP teams identify suspicious activity, validate alerts, and investigate threats using evidence gathered during real-world malware analysis. ANY.RUN also published four new Threat Intelligence Reports examining a Windows backdoor, a phishing-as-a-service platform, a Java stealer, and a ClickFix campaign, offering actionable insights into their techniques and infrastructure. Let’s take a closer look at the latest detection updates and threat research published in December. New Behavioral Signatures In December, ANY.RUN introduced 47 new behavioral signatures covering malware families and RMM tools. These signatures help analysts recognize suspicious activity based on behavior observed during Interactive Sandbox analysis. The update includes two RMM tools and a broad range of malware families, expanding visibility into different types of malicious activity. RMM Detection Coverage The new signatures extend coverage to the following remote monitoring and management tools: RGSUPERVISION PCVISIT RG Supervision sample analyzed in ANY.RUN’s Sandbox RMM software can be used for legitimate remote administration, but it can also become part of malicious operations. Behavioral detection gives analysts additional context to distinguish expected administrative activity from suspicious use of these tools. Malware Family Detection Coverage The December update also introduces behavioral signatures for the following malware families: ATOM ATOMSTEALER BADNEWS BERSERK CLOADER COBA COBRA CORTIZOL DEADWAVE DIICOT ELEV EVOLUTIONRAT EZHELP FINALNIMAGENT FLYLEGIT FMVT GBR GLOBEIMPOSTER HAVOC KALINKACRYPT LATTICE LAWFULRAT LAZYWINSTEALER MDREL MOPS MOPSSTEALER NIGHTSTRIKE OLYMPIC PENUMBRA PROTOPTERUS RANDAPP REMUS REVSTEALER RUNELURE RUSTYSTEALER SERORAT SPARROWSHELL SYS010 ULTRAMOB VANTACORE VERMOSO WHIRLCOIL XISERAT YATTARAT ZELO ZEROCRYPT ZZSTEALER ATOM detected in ANY.RUN’s Sandbox These signatures expand behavioral detection coverage across a wide range of threats, giving analysts additional indicators to classify suspicious samples and investigate their activity. Learn from real-world cyber threats. Develop hands-on investigation skills with ANY.RUN. Start Investigating New YARA Rules December’s update also includes one new YARA signature , expanding file-level detection coverage: XMRIG YARA rules help identify files and artifacts matching specific patterns. Combined with behavioral and network-based detections, they provide another source of evidence when examining suspicious samples. New Suricata Rules ANY.RUN added 767 new Suricata rules in December, extending network-level detection coverage across phishing infrastructure , emerging attack tools, and command-and-control communications. Here are three notable additions: Delx landing page URL pattern (SID: 85009321) – Detects a specific snakecase-slug request pattern associated with a phishing kit’s landing pages. DomDiffer HTTP activity (SID: 81003715) – Tracks HTTP activity associated with the emerging AitM phishing kit. VShell/Snowlight WebSocket C2 activity (SID: 81003999) – Detects command-and-control communications from a Go-based backdoor encapsulated in the WebSocket protocol. A new phishing kit uncovered in ANY.RUN’s Interactive Sandbox These rules help analysts recognize suspicious network requ
```

#### Corroborating sources (1)

- **ANY.RUN** (threat_research_primary)
  - Title: Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports
  - Published: 2026-12-29T09:17:42+00:00
  - Link: https://any.run/cybersecurity-blog/december-threat-coverage-2026/
  - Summary: December expanded ANY.RUN‘s threat detection coverage with 767 new Suricata rules, 47 behavioral signatures, and one YARA signature. The updates cover emerging phishing kits, C2 activity, malware families, and RMM tools. The new signatures help SOC and MSSP teams identify suspicious activity, validate alerts, and investigate threats using evidence gathered during real-world malware analysis. ANY.RUN […] The post Threat Coverage Digest: 800+ New Detection Rules and New In-Depth Malware Reports appeared first on ANY.RUN's Cybersecurity Blog .

### Cluster 25f6cbe200 — score 13

- Title: Proxmox VE CVE-2026-157312: Console Flaw Lets Container Users Run Commands as Root on the Host
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-30T21:14:41+00:00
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
  - Published: 2026-12-30T21:14:41+00:00
  - Link: https://www.stepsecurity.io/blog/proxmox-cve-2026-157312-spiceterm-console-root
  - Summary: spiceterm 3.4.3 fixes a Proxmox VE console flaw that lets a user with access to one container run commands as root on the host. See what we reproduced, what the fix changes, and how to find, patch and hunt for it.

### Cluster d3aa2f98c7 — score 12

- Title: Changing the economics of agentic cybersecurity with MAI Cyber 2 Flash
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-31T20:00:00+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/31/changing-the-economics-of-agentic-cybersecurity-with-mai-cyber-2-flash/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: financial_services
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- affected_industries: financial_services
- affected_products: OpenAI/ChatGPT, Anthropic/Claude
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
AI is lowering attack costs. Learn how MAI Cyber 2 Flash in MDASH helps defenders identify vulnerabilities, expand pen testing, and optimize model costs. The post Changing the economics of agentic cybersecurity with MAI Cyber 2 Flash appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Content types News Research Topics AI and agents Threat trends AI is fundamentally changing the economics of cyberattacks. Attackers can pursue more targets, discover exploitable weaknesses, and adapt their techniques at increasingly lower costs. For defenders, the challenge is not only keeping pace with these attacks but doing so economically across their entire digital estate. Recent research from CyberWarBench highlights an emerging economic asymmetry in AI-powered cyber operations. In controlled experiments, the highest-scoring open-weight attacker operated at a median inference cost of just $0.58 per run, while the highest-scoring defender, Claude Mythos 5.2, incurred a median inference cost of $13.05 per run, roughly 22 times higher in specific evaluations. Although these figures reflect different tasks and do not establish a universal attack-to-defense cost ratio, they illustrate the fundamental challenge: capable offensive AI can operate at very low marginal cost, while high-performing AI-powered defense may require substantially greater inference expenditure. Recent Microsoft Threat Intelligence research further illustrates this challenge, identifying a five-day campaign targeting 25 distinct hostnames belonging to financial institutions, with an estimated AI inference cost of approximately $30 over the entire campaign. Changing this equation requires advancing two frontiers of AI: what intelligence can accomplish and the cost of achieving those outcomes. As Microsoft CEO and Chairman Satya Nadella explores in The Two Frontiers of Intelligence , improving the economics of intelligence opens up new possibilities for what organizations can achieve. In cybersecurity, this means expanding advanced security testing across more applications, uncovering vulnerabilities earlier, and continuously strengthening defenses without a proportional increase in spending. Today, we are advancing both frontiers with MAI Cyber 2 Flash now available in MDASH in select regions, with availability in Microsoft Perception targeted for the first quarter of 2027 . In internal MDASH evaluations, MAI Cyber 2 Flash achieved an 85.14% vulnerability discovery task success rate compared with 90.70% for GPT-6 Cyber, at approximately 11% of the model inference cost. To further lower the barrier to advanced vulnerability discovery, eligible MDASH customers accessing MAI Cyber 2 Flash through Microsoft Foundry can receive a 50% discount on applicable model inference charges through May 31, 2027. Learn more about the research and innovation behind MAI Cyber 2 Flash More security outcomes at a fraction of the cost At Microsoft Ignite 2026, we introduced MAI Cyber 2 Flash , a purpose-built cybersecurity model designed to deliver advanced security reasoning at a fraction of the model cost of general-purpose frontier models. By lowering the cost of individual security tasks, we can help defenders extend protection across more of their environment. We are translating these advances into tangible security outcomes across Microsoft Security, starting with two critical areas of proactive defense: vulnerability discovery with suggested fixes and pen testing. Uncover more vulnerabilities before attackers exploit them As AI accelerates attackers’ ability to discover and exploit vulnerabilities, organizations need to identify security weaknesses earlier and across a much broader attack surface. With MAI Cyber 2 Flash now in MDASH, Microsoft’s agentic vulnerability discovery capability, we are bringing advanced, cost-efficient security intelligence directly into the vulnerability discovery process. In our internal MDASH evaluation suite, which measures how effectively models discover known vulnerabilities across complex software projects, MAI Cyber 2 Flash achieves near-comparable performance to GPT-6 Cyber at a fraction of the model cost. The evaluation measures recall, the percentage of known vulnerabilities successfully identified, a
```

#### Corroborating sources (1)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Changing the economics of agentic cybersecurity with MAI Cyber 2 Flash
  - Published: 2026-12-31T20:00:00+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/31/changing-the-economics-of-agentic-cybersecurity-with-mai-cyber-2-flash/
  - Summary: AI is lowering attack costs. Learn how MAI Cyber 2 Flash in MDASH helps defenders identify vulnerabilities, expand pen testing, and optimize model costs. The post Changing the economics of agentic cybersecurity with MAI Cyber 2 Flash appeared first on Microsoft Security Blog .

### Cluster adeb47c7d0 — score 12

- Title: Smart Contracts, Smarter Malware: Unmasking On-Chain Command-and-Control Campaigns
- Source: Unit 42 (threat_research_primary)
- Published: 2026-12-31T15:00:31+00:00
- Link: https://unit42.paloaltonetworks.com/etherhiding-blockchain-c2-threat-hunting/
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
Learn how to track, decompile, and map EtherHiding blockchain C2 smart contracts across networks to trace operator wallets and live payloads at scale. The post Smart Contracts, Smarter Malware: Unmasking On-Chain Command-and-Control Campaigns appeared first on Unit 42 .
```

#### Full body

```
Threat Research Center Threat Research Malware Malware Smart Contracts, Smarter Malware: Unmasking On-Chain Command-and-Control Campaigns 21 min read Related Products Advanced DNS Security Advanced IP Defense Advanced Threat Prevention Advanced URL Filtering Advanced WildFire Cloud-Delivered Security Services Cortex Cortex XDR Cortex XSIAM Next-Generation Firewall Unit 42 Incident Response Unit 42 Threat Intelligence Services By: Sai Sathvik Ruppa Chris Navarrete Published: December 31, 2026 Categories: Malware Threat Research Tags: Aeternum Botnet ClickFix Domain Etherhiding JSON Payload Web3 XOR Share Executive Summary Over the past year, threat actors have accelerated the migration of command-and-control (C2) operations from conventional web hosting to public blockchain networks using smart contracts. C2 techniques such as EtherHiding leverage decentralized, immutable infrastructure across networks including Polygon, BNB Smart Chain (BSC) and Ethereum. This effectively eliminates conventional disruption vectors like domain seizures, autonomous system number (ASN) blocks or server takedowns. This report builds upon our previous research into the Aeternum botnet by walking through the threat hunting process for tracking, decompiling and mapping blockchain-based C2 infrastructure at scale. Defenders can turn the blockchain into an immutable, real-time threat intelligence source by exploiting a core operational tradeoff made by attackers. Reads using eth_call are free and invisible. However, infrastructure updates require signed, timestamped public transactions. Palo Alto Networks customers are better protected from the threats discussed above through the following products and services: Advanced WildFire Next-Generation Firewall with Advanced Threat Prevention subscription Advanced URL Filtering , Advanced DNS Security and Advanced IP Defense Cortex XDR and XSIAM Unit 42 Threat Intel Services are designed to provide organizations with tailored intelligence and direct access to our analysts to help assess relevant threats, prioritize risks and determine appropriate actions. If you think you might have been compromised or have an urgent matter, contact the Unit 42 Incident Response team . Related Unit 42 Topics Blockchain , Ethereum , C2 Understanding EtherHiding: Blockchain Vs. Conventional C2 Conventional C2 operations rely heavily on centralized infrastructure, such as attacker-controlled web servers, domain names and IP addresses. While effective, this model presents significant operational vulnerabilities for threat actors. Defenders and security vendors can disrupt conventional C2 infrastructure through well-established intervention vectors, including: Domain name seizures IP/ASN blocking Border Gateway Protocol (BGP) route hijacking Coordinated server takedowns in collaboration with hosting providers Once a domain or IP address is blocklisted or taken offline, infected endpoints lose connection to the threat actor, effectively neutralizing the campaign. To bypass these disruption mechanisms, threat actors have increasingly adopted techniques like EtherHiding , migrating their command infrastructure directly onto public, decentralized blockchain networks such as Polygon, BSC and Ethereum. Instead of hosting a server to serve instructions, attackers deploy smart contracts, which are self-executing code stored on the blockchain that act as immutable, decentralized dead-drop resolvers. In a blockchain-based C2 model, malware on an infected host queries public remote procedure call (RPC) endpoints using standard JSON-RPC protocol requests (such as eth_call or eth_getStorageAt ) to read data directly from smart contract storage. Each request targets a specific smart contract address . The immutable destination host serves as the blockchain equivalent of a fixed IP address and includes a function selector , which is a 4-byte command trigger that directs the contract to execute specific code logic or return data. Figure 1 below s
```

#### Corroborating sources (1)

- **Unit 42** (threat_research_primary)
  - Title: Smart Contracts, Smarter Malware: Unmasking On-Chain Command-and-Control Campaigns
  - Published: 2026-12-31T15:00:31+00:00
  - Link: https://unit42.paloaltonetworks.com/etherhiding-blockchain-c2-threat-hunting/
  - Summary: Learn how to track, decompile, and map EtherHiding blockchain C2 smart contracts across networks to trace operator wallets and live payloads at scale. The post Smart Contracts, Smarter Malware: Unmasking On-Chain Command-and-Control Campaigns appeared first on Unit 42 .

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

### Cluster 5a2c82d6ec — score 11

- Title: Working on CTI across borders
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-31T14:00:00+00:00
- Link: https://cert.pl/en/posts/2026/12/working-on-cti-accross-borders/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- affected_industries: government
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: government
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
In this paper, CERT.PL and CIRCL describe how they built a structured collaboration on cyber threat intelligence (CTI), from technical workshops and data exchange to joint analysis. It looks at what worked, what proved difficult, the role of open source tools and how other teams can get started.
```

#### Full body

```
Working on CTI across borders 31 December 2026 | PaweÅ PawliÅski | #fetta , #collaboration , #CIRCL Working on CTI across borders Observations from developing a structured collaboration between two national-level CSIRTs Executive summary This paper describes how CERT.PL and CIRCL, two national-level CSIRTs from Poland and Luxembourg, built a structured collaboration on cyber threat intelligence (CTI), partly through the EU co-funded FETTA project (2024â2026). It covers three levels of collaboration: expertise sharing, information exchange and joint analysis. Our main observations: Technical workshops were central to the collaboration. They let our analysts exchange know-how, build personal contacts and find topics for joint work. Sharing raw or automatically processed datasets instead of finished products lets each team do its own analysis. Aligning intelligence requirements was the biggest challenge. Despite similar missions, most regular situation reports proved too different to develop jointly, and joint analysis is still only partly in place. Research into network attacks and ad hoc support in investigations were the most productive joint activities. Developing and using open source cybersecurity software is itself a form of collaboration that benefits the whole community and lets other CSIRTs replicate our approach. We recommend this kind of collaboration to other CSIRTs and similar organizations. A joint workshop to compare CTI products and ongoing research is a good, inexpensive first step. Background Cooperation between CSIRTs has a long history, with communities like TF-CSIRT and FIRST having their roots in the 1990s. In fact, such multilateral forums with institutional membership are the usual way for teams to collaborate: operational information and lessons learned can be exchanged quite easily, while baseline trust is maintained through the vetting of new members and/or internal policies. A more recent example of a group with a high level of operational collaboration is the EU CSIRTs Network . Such networks can be a very efficient mechanism for scaling information exchange and the coordination of responses to threats. Nevertheless, there is still room for a closer mode of collaboration, where two or a small number of teams can go beyond ad hoc sharing and have a more structured exchange of know-how and operational information. We focus here on the experience of collaboration between our teams â Computer Incident Response Center Luxembourg (CIRCL) and CERT.PL â which spans multiple years. Our organizations had been in operational contact for a long time. We decided to step up our work together because we realized that we have rather similar profiles. Both are national-level CSIRTs focused on the private sector and entities outside central government, both actively develop technical CTI products (such as threat reports and indicator feeds) for their constituencies, and both invest heavily in their own R&D. From 2024 to 2026, we ran an EU co-funded project called Federated European Team for Threat Analysis (FETTA), where one of the main goals was to establish a structured cross-organizational collaboration model for CTI. Our joint activities focused primarily on CTI, since this is an area where it is relatively easy to work across borders, compared to incident response, for example. Levels of collaboration We can describe our increased engagement in terms of three levels. Of course â like any such model â it is a simplification, but it conveys the overall idea well enough. Complexity increases with each level: from organizing workshops, through interconnecting our tools, to organizing joint CTI activities. However, one level is not a prerequisite for another: a successful collaboration can start from any of these levels. Level 1: expertise sharing As in many domains, the obvious way to exchange know-how is to have technical discussions between operational staff. To facilitate this, we organized a series of
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Working on CTI across borders
  - Published: 2026-12-31T14:00:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/working-on-cti-accross-borders/
  - Summary: In this paper, CERT.PL and CIRCL describe how they built a structured collaboration on cyber threat intelligence (CTI), from technical workshops and data exchange to joint analysis. It looks at what worked, what proved difficult, the role of open source tools and how other teams can get started.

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

### Cluster fabc4ef11d — score 11

- Title: Hacktivism and State-Sponsored Cyber Threats: What 2026 Revealed About 2027
- Source: Flashpoint (ransomware_ecrime_financial_crime)
- Published: 2026-12-30T15:03:21+00:00
- Link: https://flashpoint.io/blog/hacktivism-and-state-sponsored-cyber-threats-what-2026-revealed-about-2027/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, ddos
- actor_attribution: NoName057(16)
- affected_industries: critical_infrastructure, manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: ddos, apt_espionage
- actor_attribution: NoName057(16)
- affected_industries: critical_infrastructure, manufacturing_industrial
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Flashpoint intelligence reveals how geopolitical conflicts, state-backed cyber operations, and increasingly organized hacktivist groups shaped the global threat landscape in 2026. The post Hacktivism and State-Sponsored Cyber Threats: What 2026 Revealed About 2027 appeared first on Flashpoint .
```

#### Full body

```
Hacktivism and State-Sponsored Cyber Threats: What 2026 Revealed About 2027 Flashpoint intelligence reveals how geopolitical conflicts, state-backed cyber operations, and increasingly organized hacktivist groups shaped the global threat landscape in 2026. Flashpoint Intel Team December 30, 2026 Share: Geopolitical tensions continued to shape cyber threat activity in 2026, with hacktivist campaigns closely following military conflicts, diplomatic disputes, and political developments. While distributed denial-of-service (DDoS) attacks remained a staple of ideologically motivated operations, destructive intrusions attributed to state-backed actors demonstrated the potential for more consequential disruption. The year also saw increased collaboration among hacktivist groups, the continued professionalization of regional threat actor communities, and the adaptation of state-sponsored operations in response to law enforcement pressure. As part of Flashpoint’s 2026 in Review intelligence series , our analysts examine the major developments across China, Russia, Iran, North Korea, and Latin America, and assess how these threats are likely to evolve in 2027. China Prioritizes Influence Operations and State-Sponsored Intrusions Flashpoint did not observe significant self-identified pro-China hacktivist activity in 2026. Beijing continued to exert pressure on other countries through state-linked influence operations and content farms, alongside the development of more sophisticated cyber capabilities. The Chinese influence network Spamouflage impersonated US voters ahead of the 2026 midterm elections, publishing divisive content intended to undermine confidence in the electoral process. Although its personas attracted little authentic engagement, the network also leveraged an existing Philippine culture account with approximately 200,000 followers. In Taiwan, authorities warned military personnel against engaging with a Facebook page exhibiting characteristics of a Chinese overseas content farm. Taiwanese security agencies suspect the page was being used to map the social networks of current and former military personnel for potential future targeting. Meanwhile, developments in China’s offensive cyber capabilities included: Critical infrastructure attack preparation: Leaked technical documents from Chinese cybersecurity firm CyberPeace described Expedition Cloud, a cyber range designed to simulate attacks against replicas of regional adversaries’ energy and transportation infrastructure. Expansion of proxy infrastructure: China-linked threat actor UAT-7810 expanded its operational relay box (ORB) network of compromised routers, providing other China-aligned groups with infrastructure through which to disguise their operations. Much of the hacktivist activity targeting East Asia originated outside China. Third-country groups claimed attacks against organizations in Taiwan, Japan, the Philippines, and mainland China, frequently invoking Middle Eastern grievances or aligning themselves with pro-Russian campaigns. Flashpoint expects Beijing to continue favoring deniable influence operations and state-sponsored intrusions over hacktivist fronts in 2027. Pro-Russian Hacktivists Expand Collaboration and Claim Industrial Intrusions Pro-Russian hacktivists remained among the most active groups in 2026. Low-impact DDoS attacks against countries considered hostile to Moscow continued to dominate their operations, with targeting frequently tied to major political and geopolitical developments. NoName057(16) recovered from the July 2025 Europol-led Operation Eastwood takedown and maintained its retaliatory campaign throughout 2026. Alongside Z-Pentest Alliance, the group also increasingly claimed intrusions into operational technology (OT) and industrial control systems (ICS). These claims involved industrial and building control systems across Europe, the United States, and Australia, including water treatment facilities, power generation infrastru
```

#### Corroborating sources (1)

- **Flashpoint** (ransomware_ecrime_financial_crime)
  - Title: Hacktivism and State-Sponsored Cyber Threats: What 2026 Revealed About 2027
  - Published: 2026-12-30T15:03:21+00:00
  - Link: https://flashpoint.io/blog/hacktivism-and-state-sponsored-cyber-threats-what-2026-revealed-about-2027/
  - Summary: Flashpoint intelligence reveals how geopolitical conflicts, state-backed cyber operations, and increasingly organized hacktivist groups shaped the global threat landscape in 2026. The post Hacktivism and State-Sponsored Cyber Threats: What 2026 Revealed About 2027 appeared first on Flashpoint .

### Cluster 3edf338593 — score 11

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

### Cluster eaaba2c294 — score 11

- Title: Laravel Livewire Patches Critical Flaw That Could Let Unauthenticated Attackers Execute PHP Code
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-29T12:31:15+00:00
- Link: https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html
- Fetch status: ok
- Member count: 7
- Corroborating source count: 3
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng, web_shell_backdoor
- affected_industries: financial_services
- affected_products: Android, GitHub, Linux kernel
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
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

#### Corroborating sources (3)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Laravel Livewire Patches Critical Flaw That Could Let Unauthenticated Attackers Execute PHP Code
  - Published: 2026-12-29T12:31:15+00:00
  - Link: https://thehackernews.com/2026/12/laravel-livewire-patches-critical-flaw.html
  - Summary: Livewire, a full-stack framework for Laravel, has released patches for a critical security flaw that, if successfully exploited, could result in remote code execution. The vulnerability, which does not have a CVE identifier, is tracked by the GitHub Security Advisories (GHSA) identifier GHSA-cj62-77f8-5j8p. It has been described as a shortcoming arising from the use of unvalidated external
- **StepSecurity** (software_supply_chain)
  - Title: Ansible Galaxy Compromise: What We Verified Across 1,026 Collection Versions, and How to Check Your Exposure
  - Published: 2026-12-28T21:39:48+00:00
  - Link: https://www.stepsecurity.io/blog/ansible-galaxy-compromise-what-we-verified-how-to-check-exposure
  - Summary: We recovered the Ansible Galaxy attacker's uploads, found they targeted Galaxy credentials and users' GitHub OAuth tokens, and verified 1,026 collection versions. How to check your exposure.
- **GBHackers** (cyber_news_breach_reporting)
  - Title: GitHub Actions Security Flaw Triggers Temporary Service Disruption
  - Published: 2026-12-31T13:15:31+00:00
  - Link: https://gbhackers.com/github-actions-security-flaw/
  - Summary: GitHub Actions experienced reduced availability after GitHub moved to contain a potential security issue that could have allowed an attacker to compromise certain workflows. In a December 31 post on X, Vlad F said GitHub had completed patching and that Actions was operating normally. The statement did not confirm that anyone exploited the issue or […] The post GitHub Actions Security Flaw Triggers Temporary Service Disruption appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .

### Cluster 4a1608ed63 — score 10

- Title: Turning threat intelligence into action: Strengthening defenses against emerging AI-powered attacks
- Source: Microsoft Security Blog (threat_research_primary)
- Published: 2026-12-30T21:00:00+00:00
- Link: https://www.microsoft.com/en-us/security/blog/2026/12/30/turning-threat-intelligence-into-action-strengthening-defenses-against-emerging-ai-powered-attacks/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: Microsoft Defender

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: financial_services
- affected_products: Ivanti, Microsoft Defender
- cve_ids: CVE-2026-143945
- urgency_signals: poc_available
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: financial_services
- affected_products: Ivanti, Microsoft Defender
- cve_ids: CVE-2026-143945
- urgency_signals: poc_available
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
Building on our December 11 customer guidance and the new agentic defenses we introduced on December 21, this post shows how Microsoft Perception and Microsoft Defender apply to the threats Microsoft Threat Intelligence reported last week. The post Turning threat intelligence into action: Strengthening defenses against emerging AI-powered attacks appeared first on Microsoft Security Blog .
```

#### Full body

```
Share Link copied to clipboard! Tags AOF Node.js Content types News Products and services Microsoft Defender Microsoft Perception Topics Actionable threat insights AI and agents Agentic offensive frameworks (AOFs) are influencing the speed and cost of cyberattacks. Building on our December 11, 2026, customer guidance and the new agentic defenses we introduced on December 21, 2026 , this post shows how Microsoft Perception and Microsoft Defender apply to the threats Microsoft Threat Intelligence reported last week. Each section helps security teams answer three questions: Am I exposed? Have I been compromised? How do I remove the attacker and help prevent their return? Get started with the Microsoft Perception trial What we’re seeing Abuse of trusted application integrations. Since December 18, 2026, Microsoft Defender Experts have investigated a campaign in which Storm-3429 signed in to Microsoft Entra ID tenants as Ivanti IT Service Management (ITSM) integrations, using credentials stored in Ivanti ITSM. Ivanti has confirmed that a database holding those credentials was accessed. In affected tenants, the actor mapped users and applications through Microsoft Graph and, in some, searched mailboxes for credentials and added credentials to other applications. Microsoft assesses that the actor used an AOF to automate the activity. Because these integrations are registered in each organization’s own tenant, organizations can act directly to contain them. Read the Storm-3429 research and Ivanti’s advisory . A critical Node.js vulnerability. On December 17, the Node.js project disclosed CVE-2026-143945, which affects how Node.js 26 parses JSON. Public proof-of-concept code can crash a vulnerable application, and under specific conditions the flaw can allow code to run on the server. Customers who installed Node.js 26.15.0 still need to upgrade to version 26.15.1 or later. As of December 30, 2026, Microsoft has not observed exploitation or related customer compromise, and we assess denial of service as the more immediate risk. Read our Node.js research . What attackers’ own conversations reveal. Our December 23, 2026, research provided a rare look into how attackers use agentic offensive frameworks, revealing both the limitations of AI agents and the economics driving their adoption. In one case, we estimated that an attacker incurred just $30 in AI inference costs over five days while targeting financial institutions around the world. These findings suggest that relatively low operating costs could enable some attackers to operate at greater scale. Read Behind the prompts . Microsoft Perception and Microsoft Defender help security teams put this intelligence to work by assessing exposure, investigating potential compromise, prioritizing remediation, and reducing the risk of future attacks. Applying Microsoft Perception and Microsoft Defender to this week’s threats at a glance Determine organizational impact: Investigate whether Storm-3429 has impacted your organization using the Hunt for a threat playbook in Perception that runs the Threat Intelligence Agent and Threat Hunting Agent, now in preview. Accelerate investigation and containment: Enable automatic triggers for the Triage alert and Investigate attack playbooks in Perception to validate findings and scope compromise as supported alerts and incidents emerge. Use attack disruption in Defender to contain active attacks. Remediate compromised application identities: Help enable targeted, evidence-backed remediation using the Remediate incident playbook in Perception that runs the Incident Remediation Agent, starting with service principal compromise. Identify and reduce vulnerability exposure: Find and prioritize vulnerable Node.js runtimes using the Protect against a threat and Identify attack paths playbooks in Microsoft Perception, alongside vulnerability management in Defender. Putting these capabilities to work 1. Determine whether Storm-3429 reached your tenant Storm-3429 r
```

#### Corroborating sources (1)

- **Microsoft Security Blog** (threat_research_primary)
  - Title: Turning threat intelligence into action: Strengthening defenses against emerging AI-powered attacks
  - Published: 2026-12-30T21:00:00+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/30/turning-threat-intelligence-into-action-strengthening-defenses-against-emerging-ai-powered-attacks/
  - Summary: Building on our December 11 customer guidance and the new agentic defenses we introduced on December 21, this post shows how Microsoft Perception and Microsoft Defender apply to the threats Microsoft Threat Intelligence reported last week. The post Turning threat intelligence into action: Strengthening defenses against emerging AI-powered attacks appeared first on Microsoft Security Blog .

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

### Cluster 050ed25cc0 — score 10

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

### Cluster 06a43ac2d5 — score 10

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

### Cluster d0d89be32a — score 10

- Title: Why Your Mitigated DDoS Attack Still Took You Down
- Source: NETSCOUT ASERT (threat_research_primary)
- Published: 2026-12-30T14:00:00+00:00
- Link: https://www.netscout.com/blog/why-your-mitigated-ddos-attack-still-took-you-down
- Fetch status: ok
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
“Mitigated” doesn’t mean available. As direct-path DDoS attacks grow, enterprises should judge protection by whether legitimate users stay connected during an attack, not just whether the attack stopped.
```

#### Full body

```
Why Your Mitigated DDoS Attack Still Took You Down Real DDoS resilience keeps legitimate traffic flowing. Gary Sockrider December 30th, 2026 RSS Feed A distributed denial-of-service (DDoS) attack hits your organization. Your provider detects it, takes action, and reports that the attack has been mitigated. Yet your customers still can’t reach the application. Both statements can be true. A provider can contain an attack and protect the broader network while the targeted enterprise remains unavailable. If mitigation discards all traffic headed to the target, malicious traffic no longer threatens shared infrastructure, but legitimate traffic isn’t getting through either. To the network operator, the attack has been contained. To the customer, the attacker still achieved the goal. That distinction matters more as DDoS attacks shift toward methods that require defenders to separate malicious traffic from the legitimate traffic a business needs to receive. According to the latest NETSCOUT DDoS threat intelligence, direct-path attacks accounted for 64.4 percent of observed DDoS attacks in the first half of 2026, increasing their share for the third consecutive half-year period. What matters is what those attacks demand from the defense. Defenders must decide which traffic is part of the attack, and which belongs to the customers they’re trying to keep connected. That is the difference between containing an attack and preserving a service, and between protecting infrastructure and supporting business resiliency. Enterprises should stop asking, “ Was the attack mitigated?” and start asking, “Could legitimate users still reach the application while the attack was being mitigated?” The purpose of DDoS protection isn’t to make malicious traffic disappear. It’s to keep the service available while the attack is happening. Not All DDoS Traffic Presents the Same Defensive Problem Reflection and amplification attacks offer a useful comparison. In a Network Time Protocol (NTP) reflection attack, certain characteristics of the attack traffic can be represented by a small number of rules, because few customer applications depend on unsolicited inbound NTP responses from arbitrary internet sources. That can make network controls such as Border Gateway Protocol (BGP) Flowspec effective. Direct-path attacks remove that simplicity. Instead of manipulating third-party servers into reflecting traffic, attackers send malicious traffic directly from attack infrastructure to the target. That traffic can use common protocols, originate from widely distributed sources, and share characteristics with legitimate traffic. The defensive challenge shifts from “ Can we describe the unwanted traffic with a rule?” to “Can we distinguish the attack from the traffic the customer actually needs?” As direct-path attacks grow, that second question becomes the one that counts. DNS Shows Why the Distinction Matters Two attacks involving the same protocol can create very different defensive problems. In a Domain Name System (DNS) reflection/amplification attack , an attacker sends spoofed queries to abusable DNS servers, which return larger responses toward the victim. Impact generally scales with the volume of traffic delivered to the target. A direct-path DNS query flood works differently. High rates of queries are sent directly to authoritative or recursive DNS infrastructure, so the attacker targets the DNS service itself rather than using DNS servers as reflectors. The limiting resource may not be bandwidth: A DNS server can be overwhelmed by queries per second while the network connection still has capacity. A defense built mainly to recognize bandwidth saturation could miss an attack that aims to exhaust a service’s processing capacity. Direct-path DDoS isn’t simply another form of volumetric flooding; the attacker targets the resource behind the connection rather than the connection itself. Course Controls Work by Making a Trade-Off Service providers have powerful
```

#### Corroborating sources (1)

- **NETSCOUT ASERT** (threat_research_primary)
  - Title: Why Your Mitigated DDoS Attack Still Took You Down
  - Published: 2026-12-30T14:00:00+00:00
  - Link: https://www.netscout.com/blog/why-your-mitigated-ddos-attack-still-took-you-down
  - Summary: “Mitigated” doesn’t mean available. As direct-path DDoS attacks grow, enterprises should judge protection by whether legitimate users stay connected during an attack, not just whether the attack stopped.

### Cluster 9584f3c929 — score 10

- Title: Secure Behavior Management: What to Measure Beyond Training Completions
- Source: Cofense Blog (threat_research_primary)
- Published: 2026-12-29T06:00:00+00:00
- Link: https://cofense.com/blog/secure-behavior-management-what-to-measure-beyond-training-completions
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
Secure Behavior Management (SBM) shifts the focus beyond training completions and simulated phishing click rates to measurable behavior change and security readiness. By connecting training performance with real-world phishing data, organizations can identify gaps in employee competency, guide targeted reinforcement, and measure program effectiveness. Cofense’s Secure Behavior Dashboard and Cofense Score help security leaders measure readiness, prioritize improvements, and track secure behaviors over time.
```

#### Full body

```
Secure Behavior Management: What to Measure Beyond Training Completions December 29, 2026 Secure behavior management (SBM) shifts the focus from training activity to demonstrated security readiness and measurable behavior change. Training completion and simulated phishing click rates tell only part of the story. What matters is whether employees apply what they've learned when faced with actual threats. By measuring how employees respond to actual phishing attacks, security leaders can identify gaps between what employees know and how they behave. These insights help inform targeted training, reinforce secure behaviors and strengthen phishing defenses. Gartner® frames the opportunity in its December 2026 Market Overview: “The greatest and most neglected opportunity to reduce enterprise cybersecurity risk for any organization is human behavior” Gartner®, Market Overview for Secure Behavior Management Solutions , Richard Addiscott, Alex Michaels, William Candrick, and Elizabeth Davis, December 7, 2026, p. 1. Our Key Takeaways Training informed by real-world threat intelligence helps employees build competency against the threats they are likely to encounter. Real-world behavioral data provides insight into whether employees apply what they've learned when faced with actual threats. Connecting these insights helps organizations identify gaps in readiness, guide targeted reinforcement and measure improvement over time. What does secure behavior management measure? Secure behavior management focuses on building, assessing and improving the behaviors employees need to reduce cybersecurity risk. Gartner® cites “Modern SBM solutions instead measure the effect of interventions on real-world behaviors, including voluntary reporting of suspicious emails, reduced data and AI misuse, and adoption of desired security practices.” For a cybersecurity training program, this means looking beyond whether an employee clicks a simulated phish. Can they recognize suspicious activity, report it quickly and respond appropriately? More importantly, do those behaviors carry over into the real world? Understanding both demonstrated competency and actual behavior helps organizations evaluate program effectiveness and identify where employees need additional support. This shift from measuring human risk to building secure behaviors puts the emphasis on improving organizational readiness over time. W hy real-world threat data is important to secure behavior management Simulations provide valuable insight into what employees can demonstrate in a training environment. Real-world threat data adds another dimension by showing what happens when actual phishing threats reach their inboxes. As phishing tactics evolve, training must evolve with them. According to the 2026 Cofense Annual State of Email Security Report , 18% of malicious emails identified by Cofense in 2025 relied on conversational social engineering rather than links or attachments. This underscores the importance of building employee competency beyond traditional phishing indicators. Data captured by the security operations center (SOC) through Cofense Phishing Remediation reveals which threats reach employees, how employees respond, and which threats go unreported. These insights help security leaders understand whether training is translating into secure behaviors. Connecting these behavioral insights with training performance helps organizations make more informed decisions about what to teach, where to reinforce learning and how to improve secure behaviors over time. Three questions to ask at your next security program review 1. Are we preparing employees for the right threats? Evaluate whether your training program reflects the threats employees are likely to encounter. Review demonstrated competency across different phishing topics and tactics to identify strengths, weaknesses and gaps in training coverage. An organization may build a robust curriculum around credential phishing and not real
```

#### Corroborating sources (1)

- **Cofense Blog** (threat_research_primary)
  - Title: Secure Behavior Management: What to Measure Beyond Training Completions
  - Published: 2026-12-29T06:00:00+00:00
  - Link: https://cofense.com/blog/secure-behavior-management-what-to-measure-beyond-training-completions
  - Summary: Secure Behavior Management (SBM) shifts the focus beyond training completions and simulated phishing click rates to measurable behavior change and security readiness. By connecting training performance with real-world phishing data, organizations can identify gaps in employee competency, guide targeted reinforcement, and measure program effectiveness. Cofense’s Secure Behavior Dashboard and Cofense Score help security leaders measure readiness, prioritize improvements, and track secure behaviors over time.

### Cluster 99f989ab53 — score 10

- Title: LevelBlue Wrapped 2026: The Year Attackers Stopped Breaking In and Started Logging In
- Source: LevelBlue (threat_research_primary)
- Published: 2026-12-29T15:00:01+00:00
- Link: https://www.levelblue.com/blogs/levelblue-blog/levelblue-wrapped-2026-the-year-attackers-stopped-breaking-in-and-started-logging-in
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
The defining attacks of 2026 rarely needed a brand-new trick. Attackers phished, called the help desk, reused tokens, and exploited internet-facing systems. What changed was how quickly they moved, how much of their access looked legitimate, and what they did once they had it.
```

#### Corroborating sources (1)

- **LevelBlue** (threat_research_primary)
  - Title: LevelBlue Wrapped 2026: The Year Attackers Stopped Breaking In and Started Logging In
  - Published: 2026-12-29T15:00:01+00:00
  - Link: https://www.levelblue.com/blogs/levelblue-blog/levelblue-wrapped-2026-the-year-attackers-stopped-breaking-in-and-started-logging-in
  - Summary: The defining attacks of 2026 rarely needed a brand-new trick. Attackers phished, called the help desk, reused tokens, and exploited internet-facing systems. What changed was how quickly they moved, how much of their access looked legitimate, and what they did once they had it.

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

### Cluster 19d9fd39c6 — score 10

- Title: Why Even the Highly Secure iPhone Isn’t Completely Safe
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-29T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/97441/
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
The iPhone is known for its high level of security. However, as sophisticated hacking tools—once used to target specific individuals—have spread to cybercrime organizations, ordinary users have also become Attack Targets. Threat actors exploit vulnerabilities in iPhones that haven’t received security updates to steal cryptocurrency and account information. Since even external scripts loaded from legitimate […]
```

#### Corroborating sources (1)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Why Even the Highly Secure iPhone Isn’t Completely Safe
  - Published: 2026-12-29T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97441/
  - Summary: The iPhone is known for its high level of security. However, as sophisticated hacking tools—once used to target specific individuals—have spread to cybercrime organizations, ordinary users have also become Attack Targets. Threat actors exploit vulnerabilities in iPhones that haven’t received security updates to steal cryptocurrency and account information. Since even external scripts loaded from legitimate […]

### Cluster 5e591e311e — score 10

- Title: Ransom & Dark Web Issues Week 5, December 2026
- Source: ASEC Blog - AhnLab (threat_research_primary)
- Published: 2026-12-29T15:00:00+00:00
- Link: https://asec.ahnlab.com/en/97468/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: ransomware_extortion
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Primary article taxonomy
- threat_categories: ransomware_extortion
- content_type: news_report
- confidence_tier: tier_1_primary_research

#### Summary

```
ASEC Blog publishes Ransom & Dark Web Issues Week 5, December 2026 INC Ransom Claims Data Theft from a South Korean Pharmaceutical Company OBSOFT Claims Data Theft from a South Korean Educational Institution Emerging Data Extortion Group Wasp Lists 16 Organizations Worldwide Employee and Insurance Agent Data Allegedly Offered for Sale […]
```

#### Corroborating sources (1)

- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Ransom & Dark Web Issues Week 5, December 2026
  - Published: 2026-12-29T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97468/
  - Summary: ASEC Blog publishes Ransom & Dark Web Issues Week 5, December 2026 INC Ransom Claims Data Theft from a South Korean Pharmaceutical Company OBSOFT Claims Data Theft from a South Korean Educational Institution Emerging Data Extortion Group Wasp Lists 16 Organizations Worldwide Employee and Insurance Agent Data Allegedly Offered for Sale […]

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

### Cluster 70f2f9a945 — score 10

- Title: Your SOC Closed the Alert. Did It Close the Risk?
- Source: ANY.RUN (threat_research_primary)
- Published: 2026-12-30T14:09:52+00:00
- Link: https://any.run/cybersecurity-blog/beyond-alert-closure-soc-risk-reduction/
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
Your SOC meets its SLAs. Analysts investigate suspicious activity, confirm malicious behavior, and pass indicators to the relevant teams for blocking. Alerts are closed, and operational KPIs look healthy. But is the organization actually better protected? Blocking one malicious domain or file doesn’t necessarily reveal related infrastructure, other campaign activity, or gaps in existing detection […] The post Your SOC Closed the Alert. Did It Close the Risk? appeared first on ANY.RUN's Cybersecurity Blog .
```

#### Corroborating sources (1)

- **ANY.RUN** (threat_research_primary)
  - Title: Your SOC Closed the Alert. Did It Close the Risk?
  - Published: 2026-12-30T14:09:52+00:00
  - Link: https://any.run/cybersecurity-blog/beyond-alert-closure-soc-risk-reduction/
  - Summary: Your SOC meets its SLAs. Analysts investigate suspicious activity, confirm malicious behavior, and pass indicators to the relevant teams for blocking. Alerts are closed, and operational KPIs look healthy. But is the organization actually better protected? Blocking one malicious domain or file doesn’t necessarily reveal related infrastructure, other campaign activity, or gaps in existing detection […] The post Your SOC Closed the Alert. Did It Close the Risk? appeared first on ANY.RUN's Cybersecurity Blog .

### Cluster b730be3c6b — score 10

- Title: Major Cyber Attacks in December 2026: AI-Assisted Attacks and Phishing in the US and EU
- Source: ANY.RUN (threat_research_primary)
- Published: 2026-12-30T11:16:55+00:00
- Link: https://any.run/cybersecurity-blog/major-cyber-attacks-december-2026/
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
As businesses wrapped up 2026, cybercriminals were busy sending invoices, scheduling job interviews, and inviting employees to Christmas dinner. Behind these everyday activities were attempts to steal corporate credentials, hijack business accounts, and gain remote access to company networks. In December, ANY.RUN researchers reported on seven major cyber attacks. Here’s how they unfolded and what […] The post Major Cyber Attacks in December 2026: AI-Assisted Attacks and Phishing in the US and EU appeared first on ANY.RUN's Cybersecurity Blog .
```

#### Corroborating sources (1)

- **ANY.RUN** (threat_research_primary)
  - Title: Major Cyber Attacks in December 2026: AI-Assisted Attacks and Phishing in the US and EU
  - Published: 2026-12-30T11:16:55+00:00
  - Link: https://any.run/cybersecurity-blog/major-cyber-attacks-december-2026/
  - Summary: As businesses wrapped up 2026, cybercriminals were busy sending invoices, scheduling job interviews, and inviting employees to Christmas dinner. Behind these everyday activities were attempts to steal corporate credentials, hijack business accounts, and gain remote access to company networks. In December, ANY.RUN researchers reported on seven major cyber attacks. Here’s how they unfolded and what […] The post Major Cyber Attacks in December 2026: AI-Assisted Attacks and Phishing in the US and EU appeared first on ANY.RUN's Cybersecurity Blog .

### Cluster d4bbacd62e — score 10

- Title: Vail Resorts data breach exposed personal info of 8.9 million guests
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-31T15:49:47+00:00
- Link: https://www.bleepingcomputer.com/news/security/vail-resorts-data-breach-exposed-personal-info-of-89-million-guests/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, ransomware_extortion
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: ransomware_extortion, data_breach
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Nearly 9 million email addresses from Vail Resorts' systems have been leaked after the Inception extortion gang published stolen data. [...]
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Vail Resorts data breach exposed personal info of 8.9 million guests
  - Published: 2026-12-31T15:49:47+00:00
  - Link: https://www.bleepingcomputer.com/news/security/vail-resorts-data-breach-exposed-personal-info-of-89-million-guests/
  - Summary: Nearly 9 million email addresses from Vail Resorts' systems have been leaked after the Inception extortion gang published stolen data. [...]

### Cluster 37fec2d13d — score 10

- Title: Zoho confirms data breach after hackers compromise employee accounts
- Source: BleepingComputer (cyber_news_breach_reporting)
- Published: 2026-12-31T14:45:30+00:00
- Link: https://www.bleepingcomputer.com/news/security/zoho-confirms-data-breach-after-hackers-compromise-employee-accounts/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: data_breach, phishing_social_eng
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng, data_breach
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Zoho has disclosed a data breach after hackers compromised the work accounts of two employees through a social engineering attack. [...]
```

#### Corroborating sources (1)

- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: Zoho confirms data breach after hackers compromise employee accounts
  - Published: 2026-12-31T14:45:30+00:00
  - Link: https://www.bleepingcomputer.com/news/security/zoho-confirms-data-breach-after-hackers-compromise-employee-accounts/
  - Summary: Zoho has disclosed a data breach after hackers compromised the work accounts of two employees through a social engineering attack. [...]

### Cluster f7042122ff — score 10

- Title: ZeroTier Discloses Breach Linked to Suspected Zero-Day, Urges Users to Recreate Networks
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-31T15:17:26+00:00
- Link: https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html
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
ZeroTier has disclosed details of a breach that involved unauthorized access to its systems by leveraging a suspected zero-day vulnerability in its Legacy Central platform. According to the virtual networking solutions provider, the incident occurred between December 18 and 22, 2026, and targeted its internal network, databases and limited billing data, and potentially code repositories. In
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: ZeroTier Discloses Breach Linked to Suspected Zero-Day, Urges Users to Recreate Networks
  - Published: 2026-12-31T15:17:26+00:00
  - Link: https://thehackernews.com/2026/12/zerotier-discloses-breach-linked-to.html
  - Summary: ZeroTier has disclosed details of a breach that involved unauthorized access to its systems by leveraging a suspected zero-day vulnerability in its Legacy Central platform. According to the virtual networking solutions provider, the incident occurred between December 18 and 22, 2026, and targeted its internal network, databases and limited billing data, and potentially code repositories. In

### Cluster f9c69e29bb — score 10

- Title: Hacker Exploits Critical Citrix NetScaler Flaw to Obtain 94 Unauthorized Sessions in 8 Seconds
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-30T15:18:58+00:00
- Link: https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-19490, Citrix

#### Cluster taxonomy (union across members)
- affected_products: Citrix
- cve_ids: CVE-2026-19490
- content_type: news_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- affected_products: Citrix
- cve_ids: CVE-2026-19490
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A mass exploitation campaign has targeted thousands of Citrix NetScaler endpoints using a now-patched authentication bypass vulnerability, according to new findings from SOCRadar. The activity, which took place on December 24, 2026, scanned 9,337 Citrix NetScaler endpoints located in 69 countries for CVE-2026-19490 (CVSS score: 9.3), an authentication bypass vulnerability that was patched by
```

#### Corroborating sources (1)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hacker Exploits Critical Citrix NetScaler Flaw to Obtain 94 Unauthorized Sessions in 8 Seconds
  - Published: 2026-12-30T15:18:58+00:00
  - Link: https://thehackernews.com/2026/12/hacker-exploits-critical-citrix.html
  - Summary: A mass exploitation campaign has targeted thousands of Citrix NetScaler endpoints using a now-patched authentication bypass vulnerability, according to new findings from SOCRadar. The activity, which took place on December 24, 2026, scanned 9,337 Citrix NetScaler endpoints located in 69 countries for CVE-2026-19490 (CVSS score: 9.3), an authentication bypass vulnerability that was patched by

### Cluster aa6fdde477 — score 10

- Title: Multiple Vulnerabilities in PaperCut NG and PaperCut MF
- Source: Arctic Wolf (detection_response_operations)
- Published: 2026-12-30T18:54:15+00:00
- Link: https://arcticwolf.com/resources/blog/multiple-vulnerabilities-in-papercut-ng-and-papercut-mf/
- Fetch status: not_attempted
- Member count: 4
- Corroborating source count: 4
- Strong signals: Apple iOS/macOS

#### Cluster taxonomy (union across members)
- affected_industries: financial_services
- affected_products: Apple iOS/macOS
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- affected_products: Apple iOS/macOS
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
Summary On December 29, 2026, PaperCut disclosed seven vulnerabilities in its self-hosted PaperCut NG and PaperCut MF print management platforms on Windows, Linux, and macOS. Two are critical, three are high severity, and two are medium severity. PaperCut Hive, PaperCut Pocket, Mobility Print, and Print Deploy are not affected. PaperCut reported targeted exploitation against internet-facing ... Multiple Vulnerabilities in PaperCut NG and PaperCut MF
```

#### Corroborating sources (4)

- **Arctic Wolf** (detection_response_operations)
  - Title: Multiple Vulnerabilities in PaperCut NG and PaperCut MF
  - Published: 2026-12-30T18:54:15+00:00
  - Link: https://arcticwolf.com/resources/blog/multiple-vulnerabilities-in-papercut-ng-and-papercut-mf/
  - Summary: Summary On December 29, 2026, PaperCut disclosed seven vulnerabilities in its self-hosted PaperCut NG and PaperCut MF print management platforms on Windows, Linux, and macOS. Two are critical, three are high severity, and two are medium severity. PaperCut Hive, PaperCut Pocket, Mobility Print, and Print Deploy are not affected. PaperCut reported targeted exploitation against internet-facing ... Multiple Vulnerabilities in PaperCut NG and PaperCut MF
- **GBHackers** (cyber_news_breach_reporting)
  - Title: Claude Desktop Sends Private Chat Titles and Account IDs to Third-Party Fraud Tracker
  - Published: 2026-12-31T13:07:38+00:00
  - Link: https://gbhackers.com/claude-desktop-sends-private-chat-titles/
  - Summary: Anthropic’s Claude Desktop application for macOS sent a private conversation title, an account identifier, and device fingerprinting data to fraud detection provider Sift Science, according to cache evidence David Bellamy published. The captured request included a title that revealed a personal health concern, but it did not contain the conversation’s messages. Bellamy’s published cache analysis […] The post Claude Desktop Sends Private Chat Titles and Account IDs to Third-Party Fraud Tracker appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: New Vim flaw allows Linux, macOS command execution when opening files
  - Published: 2026-12-31T08:15:23+00:00
  - Link: https://www.bleepingcomputer.com/news/security/vim-flaw-lets-a-crafted-text-file-run-commands-when-opened/
  - Summary: A vulnerability in the terminal-based Vim text editor for Linux and other Unix-like systems allows attackers to execute arbitrary operating system commands when users open specially crafted text files. [...]
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New macOS RPG Stealer Poses as Chrome Update to Steal Passwords and Hijack Browser Sessions
  - Published: 2026-12-30T11:42:48+00:00
  - Link: https://thehackernews.com/2026/12/new-macos-rpg-stealer-poses-as-chrome.html
  - Summary: Cybersecurity researchers have disclosed a new macOS information stealer named RPG Stealer that masquerades as a Google Chrome updater and can harvest a wide range of data from compromised Macs. According to Jamf Threat Labs, the malware can steal browser passwords, cryptocurrency wallet data, and credentials for artificial intelligence (AI) coding tools, including Claude Code, Codex, and

### Cluster 1c93c9d080 — score 10

- Title: unkernel
- Source: Simon Willison (ai_security_agentic_risk)
- Published: 2026-12-31T23:47:39+00:00
- Link: https://simonwillison.net/2026/Dec/31/unkernel/
- Fetch status: not_attempted
- Member count: 3
- Corroborating source count: 3
- Strong signals: Linux kernel

#### Cluster taxonomy (union across members)
- affected_products: Linux kernel
- cve_ids: CVE-2026-157642
- content_type: news_report
- confidence_tier: tier_2_operator, tier_4_news

#### Primary article taxonomy
- affected_products: Linux kernel
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
unkernel unkernel describes itself as "a real Linux kernel, compiled to WebAssembly". It's a new project from Pooya Parsa , who has serious open source credentials as maintainer/creator of Nitro , H3 , and UnJS . I've previously experimented with v86 for running Linux in WebAssembly, but that project emulates an entire computer where unkernel offers a smaller and faster mechanism where syscalls are handled directly by the kernel running as native WASM. The project launched in November but is already attracting a flurry of activity. It works great in a browser, but I'm also excited about its potential application as a robust sandbox for server-side code. unkernel-rs offers a Rust and Python package for running Linux 7.x micro-VMs, using Wasmtime as the WebAssembly engine. Here's a uv one-liner to try that out: uv run --with unkernel-rs python -c ' import unkernel_rs print(unkernel_rs.Vm().shell("uname -a").stdout_text)' I get this output: Linux unkernel 7.3.4+ #603f80190af8 SMP Mon Nov
```

#### Corroborating sources (3)

- **Simon Willison** (ai_security_agentic_risk)
  - Title: unkernel
  - Published: 2026-12-31T23:47:39+00:00
  - Link: https://simonwillison.net/2026/Dec/31/unkernel/
  - Summary: unkernel unkernel describes itself as "a real Linux kernel, compiled to WebAssembly". It's a new project from Pooya Parsa , who has serious open source credentials as maintainer/creator of Nitro , H3 , and UnJS . I've previously experimented with v86 for running Linux in WebAssembly, but that project emulates an entire computer where unkernel offers a smaller and faster mechanism where syscalls are handled directly by the kernel running as native WASM. The project launched in November but is already attracting a flurry of activity. It works great in a browser, but I'm also excited about its potential application as a robust sandbox for server-side code. unkernel-rs offers a Rust and Python package for running Linux 7.x micro-VMs, using Wasmtime as the WebAssembly engine. Here's a uv one-liner to try that out: uv run --with unkernel-rs python -c ' import unkernel_rs print(unkernel_rs.Vm().shell("uname -a").stdout_text)' I get this output: Linux unkernel 7.3.4+ #603f80190af8 SMP Mon Nov
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New "BunkerBuster" Linux Kernel Flaw Lets Attackers Reach Services Blocked by IPv6 Firewall Rules
  - Published: 2026-12-29T12:46:39+00:00
  - Link: https://thehackernews.com/2026/12/new-bunkerbuster-linux-kernel-flaw-lets.html
  - Summary: A flaw in the Linux kernel can let traffic from the public IPv6 internet reach an SSH service that the server's own firewall blocks, researchers at Ikotas Labs, a security research firm, demonstrated yesterday. The flaw, called BunkerBuster and tracked as CVE-2026-157642, needs its own fix, separate from an earlier IPv6 firewall bypass patched this month. The demonstration stopped at SSH's
- **BleepingComputer** (cyber_news_breach_reporting)
  - Title: New BunkerBuster Linux kernel flaw lets attackers bypass firewalls
  - Published: 2026-12-30T08:14:11+00:00
  - Link: https://www.bleepingcomputer.com/news/security/new-bunkerbuster-linux-kernel-flaw-lets-attackers-bypass-firewalls/
  - Summary: A 12-year-old Linux kernel security flaw (dubbed BunkerBuster) can let remote attackers bypass host-based IPv6 firewall rules and reach internal or restricted network services like SSH, even when the firewall explicitly blocks external access. [...]

### Cluster e1c5544e14 — score 9

- Title: NCSC statement on algorithms requiring post-quantum cryptography migration
- Source: NCSC UK (government_authoritative)
- Published: 2026-12-30T12:00:00+00:00
- Link: https://www.ncsc.gov.uk/news/statement-on-algorithms-requiring-post-quantum-cryptography-migration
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
NCSC CEO Richard Horne reinforces the importance of urgent action on post-quantum cryptography migration following an update from US advisory.
```

#### Corroborating sources (1)

- **NCSC UK** (government_authoritative)
  - Title: NCSC statement on algorithms requiring post-quantum cryptography migration
  - Published: 2026-12-30T12:00:00+00:00
  - Link: https://www.ncsc.gov.uk/news/statement-on-algorithms-requiring-post-quantum-cryptography-migration
  - Summary: NCSC CEO Richard Horne reinforces the importance of urgent action on post-quantum cryptography migration following an update from US advisory.

### Cluster ea9db22221 — score 9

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

### Cluster 9811a2657c — score 9

- Title: Zoho Customer Data Exfiltrated in Social Engineering Attack
- Source: SecurityWeek (cyber_news_breach_reporting)
- Published: 2026-12-31T10:11:07+00:00
- Link: https://www.securityweek.com/zoho-customer-data-exfiltrated-in-social-engineering-attack/
- Fetch status: not_attempted
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- content_type: incident_report
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- content_type: incident_report
- confidence_tier: tier_4_news

#### Summary

```
Hackers compromised two employee accounts and used them to copy customer information from Zoho’s systems. The post Zoho Customer Data Exfiltrated in Social Engineering Attack appeared first on SecurityWeek .
```

#### Corroborating sources (1)

- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Zoho Customer Data Exfiltrated in Social Engineering Attack
  - Published: 2026-12-31T10:11:07+00:00
  - Link: https://www.securityweek.com/zoho-customer-data-exfiltrated-in-social-engineering-attack/
  - Summary: Hackers compromised two employee accounts and used them to copy customer information from Zoho’s systems. The post Zoho Customer Data Exfiltrated in Social Engineering Attack appeared first on SecurityWeek .

### Cluster 5e79b2cc29 — score 9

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

### Cluster c14fe43f64 — score 9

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
