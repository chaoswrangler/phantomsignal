# PHANTOMSignal Briefing Packet

- Generated: 2026-12-22T16:53:34.917827+00:00
- Lookback hours: 168
- Lookback human: 7 days
- Total feeds: 175
- Feeds OK: 161
- Total items in window: 740
- Total clusters raw: 341
- Total clusters in packet: 80
- Dropped low score: 134
- Dropped overflow: 127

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
  - In window count: 6
- **SentinelOne Labs** (threat_research_primary)
  - URL: https://www.sentinelone.com/labs/feed/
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
- **Microsoft Threat Intelligence** (threat_research_primary)
  - URL: https://www.microsoft.com/en-us/security/blog/topic/threat-intelligence/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Kaspersky Securelist** (threat_research_primary)
  - URL: https://securelist.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Citizen Lab** (threat_research_primary)
  - URL: https://citizenlab.ca/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Cisco Talos** (threat_research_primary)
  - URL: https://feeds.feedburner.com/feedburner/Talos
  - Status: ok
  - Item count: 15
  - In window count: 2
- **Forcepoint X-Labs** (threat_research_primary)
  - URL: http://feeds.feedburner.com/forcepoint/YTuM
  - Status: ok
  - Item count: 10
  - In window count: 0
- **ESET WeLiveSecurity** (threat_research_primary)
  - URL: https://www.welivesecurity.com/en/rss/feed/
  - Status: ok
  - Item count: 100
  - In window count: 8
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
- **ClearSky CyberSecurity** (threat_research_primary)
  - URL: https://www.clearskysec.com/feed/
  - Status: ok
  - Item count: 9
  - In window count: 0
- **NETSCOUT ASERT** (threat_research_primary)
  - URL: https://www.netscout.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 5
- **Recorded Future** (threat_research_primary)
  - URL: https://www.recordedfuture.com/feed
  - Status: ok
  - Item count: 50
  - In window count: 4
- **Intezer** (threat_research_primary)
  - URL: https://www.intezer.com/feed/
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Epic Turla - The Lost Reports** (threat_research_primary)
  - URL: https://feeds.feedburner.com/EpicTurla-TheLostReports?format=xml
  - Status: ok
  - Item count: 4
  - In window count: 0
- **Cybereason Blog** (threat_research_primary)
  - URL: https://www.cybereason.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **LevelBlue** (threat_research_primary)
  - URL: https://www.levelblue.com/blogs/levelblue-blog/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 3
- **Malwarebytes Blog** (threat_research_primary)
  - URL: https://blog.malwarebytes.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 16
- **Cofense Blog** (threat_research_primary)
  - URL: https://cofense.com/feed/
  - Status: ok
  - Item count: 12
  - In window count: 3
- **F5 Labs Threats** (threat_research_primary)
  - URL: https://www.f5.com/labs/rss-feeds/threats.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Symantec Threat Intelligence (Broadcom)** (threat_research_primary)
  - URL: https://sed-cms.broadcom.com/rss/v1/blogs/rss.xml/221
  - Status: ok
  - Item count: 10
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
- **Gen Digital** (threat_research_primary)
  - URL: https://www.gendigital.com/blog/rss/v1/blogs/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 2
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
- **NCSC UK** (government_authoritative)
  - URL: https://www.ncsc.gov.uk/api/1/services/v1/all-rss-feed.xml
  - Status: ok
  - Item count: 20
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
  - In window count: 3
- **ASEC Blog - AhnLab** (threat_research_primary)
  - URL: https://asec.ahnlab.com/en/feed/
  - Status: ok
  - Item count: 30
  - In window count: 3
- **SANS Internet Storm Center** (government_authoritative)
  - URL: https://isc.sans.edu/rssfeed_full.xml
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Okta - Threat Intelligence** (threat_research_primary)
  - URL: https://www.okta.com/blog/threat-intelligence.rss
  - Status: ok
  - Item count: 15
  - In window count: 1
- **BAE Systems Threat Research** (threat_research_primary)
  - URL: http://baesystemsai.blogspot.com/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 15
  - In window count: 0
- **Canadian Centre for Cyber Security** (government_authoritative)
  - URL: https://www.cyber.gc.ca/api/cccs/rss/v1/get?feed=alerts_advisories&lang=en
  - Status: ok
  - Item count: 50
  - In window count: 35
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
  - In window count: 1
- **Group-IB Blog** (threat_research_primary)
  - URL: https://feeds.feedburner.com/group-ib/gZDC?format=xml
  - Status: ok
  - Item count: 100
  - In window count: 0
- **Palo Alto Networks Security Advisories** (vendor_security_advisories)
  - URL: https://security.paloaltonetworks.com/rss.xml
  - Status: ok
  - Item count: 25
  - In window count: 5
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
- **Dr.Web** (threat_research_primary)
  - URL: https://news.drweb.com/rss/get/?c=23
  - Status: ok
  - Item count: 20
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
  - In window count: 2
- **AWS Security Bulletins** (vendor_security_advisories)
  - URL: https://aws.amazon.com/security/security-bulletins/rss/feed/
  - Status: ok
  - Item count: 26
  - In window count: 20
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
  - In window count: 6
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
- **Google Cloud Threat Intelligence** (threat_research_primary)
  - URL: https://cloudblog.withgoogle.com/topics/threat-intelligence/rss/
  - Status: ok
  - Item count: 20
  - In window count: 0
- **Cisco PSIRT** (vendor_security_advisories)
  - URL: https://sec.cloudapps.cisco.com/security/center/psirtrss20/CiscoSecurityAdvisory.xml
  - Status: ok
  - Item count: 50
  - In window count: 5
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
  - In window count: 2
- **Black Hills Information Security** (detection_response_operations)
  - URL: https://www.blackhillsinfosec.com/feed/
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
- **Proofpoint Threat Insight** (detection_response_operations)
  - URL: https://www.proofpoint.com/us/rss.xml
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Trail of Bits** (offensive_vulnerability_research)
  - URL: https://blog.trailofbits.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Sophos X-Ops** (detection_response_operations)
  - URL: https://news.sophos.com/en-us/category/threat-research/feed/
  - Status: ok
  - Item count: 15
  - In window count: 1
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
- **Expel** (detection_response_operations)
  - URL: https://expel.com/blog/rss.xml/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Sucuri Blog** (detection_response_operations)
  - URL: https://blog.sucuri.net/feed
  - Status: ok
  - Item count: 11
  - In window count: 2
- **Rapid7** (offensive_vulnerability_research)
  - URL: https://www.rapid7.com/blog/rss/
  - Status: ok
  - Item count: 20
  - In window count: 7
- **German BfV (Verfassungsschutz)** (government_authoritative)
  - URL: https://www.verfassungsschutz.de/SiteGlobals/Functions/RSSNewsFeed/AlleMeldungen.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **CISA Advisories** (government_authoritative)
  - URL: https://www.cisa.gov/cybersecurity-advisories/all.xml
  - Status: ok
  - Item count: 30
  - In window count: 14
- **Huntress** (detection_response_operations)
  - URL: https://www.huntress.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 8
- **Orca Security Research** (cloud_identity_infrastructure)
  - URL: https://orca.security/resources/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - URL: https://securitylabs.datadoghq.com/rss/feed.xml
  - Status: ok
  - Item count: 30
  - In window count: 1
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
  - In window count: 10
- **Sysdig** (detection_response_operations)
  - URL: https://sysdig.com/feed/
  - Status: ok
  - Item count: 100
  - In window count: 4
- **Vectra** (detection_response_operations)
  - URL: https://www.vectra.ai/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **Cloudflare Security** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/security/rss/
  - Status: ok
  - Item count: 20
  - In window count: 3
- **Protect AI** (ai_security_agentic_risk)
  - URL: https://protectai.com/blog/rss.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Google DeepMind Blog** (ai_security_agentic_risk)
  - URL: https://deepmind.google/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 5
- **Cloudflare Radar** (cloud_identity_infrastructure)
  - URL: https://blog.cloudflare.com/tag/cloudflare-radar/rss/
  - Status: ok
  - Item count: 20
  - In window count: 1
- **Wiz Research** (cloud_identity_infrastructure)
  - URL: https://www.wiz.io/feed/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 6
- **Microsoft Security Update Guide** (vendor_security_advisories)
  - URL: https://api.msrc.microsoft.com/update-guide/rss
  - Status: ok
  - Item count: 100
  - In window count: 100
- **Chainalysis** (ransomware_ecrime_financial_crime)
  - URL: https://www.chainalysis.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 3
- **OpenSSF Blog** (ai_security_agentic_risk)
  - URL: https://openssf.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 1
- **Simon Willison** (ai_security_agentic_risk)
  - URL: https://simonwillison.net/atom/everything/
  - Status: ok
  - Item count: 30
  - In window count: 27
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
- **Coveware** (ransomware_ecrime_financial_crime)
  - URL: https://www.coveware.com/blog?format=rss
  - Status: parse_error
  - Item count: 0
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
  - In window count: 4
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
- **CyberScoop** (cyber_news_breach_reporting)
  - URL: https://cyberscoop.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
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
- **Google Cloud Security** (cloud_identity_infrastructure)
  - URL: https://cloudblog.withgoogle.com/rss/
  - Status: ok
  - Item count: 20
  - In window count: 18
- **Dark Reading** (cyber_news_breach_reporting)
  - URL: https://www.darkreading.com/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 27
- **Help Net Security** (cyber_news_breach_reporting)
  - URL: https://www.helpnetsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **Infostealers by Hudson Rock** (ransomware_ecrime_financial_crime)
  - URL: https://www.infostealers.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - URL: https://flashpoint.io/blog/feed/
  - Status: ok
  - Item count: 29
  - In window count: 5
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
- **WIRED - Security** (cyber_news_breach_reporting)
  - URL: https://www.wired.com/feed/category/security/latest/rss
  - Status: ok
  - Item count: 20
  - In window count: 7
- **Crisis Group** (policy_strategy_geopolitics)
  - URL: https://www.crisisgroup.org/rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Morning Brew** (cyber_news_breach_reporting)
  - URL: https://www.morningbrew.com/feed
  - Status: ok
  - Item count: 1
  - In window count: 1
- **RealClearWorld** (policy_strategy_geopolitics)
  - URL: https://www.realclearworld.com/index.xml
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
  - Item count: 0
  - In window count: 0
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - URL: https://www.infosecurity-magazine.com/rss/news/
  - Status: ok
  - Item count: 100
  - In window count: 26
- **The Hacker News** (cyber_news_breach_reporting)
  - URL: https://feeds.feedburner.com/TheHackersNews
  - Status: ok
  - Item count: 50
  - In window count: 50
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
- **Russia Decoded - Podcast** (policy_strategy_geopolitics)
  - URL: https://media.rss.com/russian-news-decoded/feed.xml
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Just Security** (policy_strategy_geopolitics)
  - URL: https://www.justsecurity.org/feed/
  - Status: ok
  - Item count: 10
  - In window count: 10
- **South China Morning Post** (policy_strategy_geopolitics)
  - URL: https://www.scmp.com/rss/91/feed/
  - Status: ok
  - Item count: 4
  - In window count: 4
- **NK PRO** (policy_strategy_geopolitics)
  - URL: https://www.nknews.org/pro/feed/
  - Status: ok
  - Item count: 10
  - In window count: 5
- **Reddit r/netsec** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/netsec/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **US Congressional Hearings** (policy_strategy_geopolitics)
  - URL: https://www.govinfo.gov/rss/chrg.xml
  - Status: ok
  - Item count: 6
  - In window count: 6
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
- **Reddit r/sysadmin** (reddit_practitioner_osint)
  - URL: https://www.reddit.com/r/sysadmin/.rss
  - Status: ok
  - Item count: 0
  - In window count: 0
- **Schneier on Security** (practitioner_analysis)
  - URL: https://www.schneier.com/feed/atom/
  - Status: ok
  - Item count: 10
  - In window count: 5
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
  - In window count: 1
- **Krebs on Security** (practitioner_analysis)
  - URL: https://krebsonsecurity.com/feed/
  - Status: ok
  - Item count: 10
  - In window count: 2
- **SupplyChainAttack** (software_supply_chain)
  - URL: https://supplychainattack.org/feed.xml
  - Status: parse_error
  - Item count: 0
  - In window count: 0
- **Graham Cluley** (practitioner_analysis)
  - URL: https://grahamcluley.com/feed/
  - Status: ok
  - Item count: 20
  - In window count: 3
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
  - In window count: 4
- **Barracuda** (vendor_research_secondary)
  - URL: https://blog.barracuda.com/feed
  - Status: ok
  - Item count: 10
  - In window count: 4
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
  - In window count: 6
- **BushidoToken** (practitioner_analysis)
  - URL: https://blog.bushidotoken.net/feeds/posts/default?alt=rss
  - Status: ok
  - Item count: 25
  - In window count: 2
- **Netskope** (vendor_research_secondary)
  - URL: https://www.netskope.com/feed
  - Status: ok
  - Item count: 20
  - In window count: 3
- **StepSecurity** (software_supply_chain)
  - URL: https://www.stepsecurity.io/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 4
- **ThreatMon** (vendor_research_secondary)
  - URL: https://threatmon.io/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Seqrite** (vendor_research_secondary)
  - URL: https://www.seqrite.com/blog/feed/
  - Status: ok
  - Item count: 10
  - In window count: 4
- **Risky Business News** (practitioner_analysis)
  - URL: https://risky.biz/feeds/risky-business-news/
  - Status: ok
  - Item count: 100
  - In window count: 3
- **Zscaler Blog** (vendor_research_secondary)
  - URL: https://www.zscaler.com/blogs/feeds
  - Status: ok
  - Item count: 50
  - In window count: 19
- **CloudSEK** (vendor_research_secondary)
  - URL: https://www.cloudsek.com/blog/rss.xml
  - Status: ok
  - Item count: 100
  - In window count: 2
- **IRONSCALES** (vendor_research_secondary)
  - URL: https://ironscales.com/threat-intelligence/rss.xml
  - Status: ok
  - Item count: 50
  - In window count: 3
- **Elastic Security Labs** (detection_response_operations)
  - URL: https://www.elastic.co/security-labs/rss/feed.xml
  - Status: ok
  - Item count: 100
  - In window count: 4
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
- Cluster count: 4
- Article count: 4
- Cohesion: 0.462
- Shared strong signals: Palo Alto Networks
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: vulnerability_disclosure
  - affected_products: Palo Alto Networks
- Cluster IDs: 2f127518b9, 542ad08de6, e69003c12a, f8f0cc832f
- Links:
  - https://security.paloaltonetworks.com/CVE-2026-0340
  - https://security.paloaltonetworks.com/CVE-2026-0339
  - https://security.paloaltonetworks.com/CVE-2026-0332
  - https://security.paloaltonetworks.com/CVE-2026-0337

### AWS vulnerability activity
- Anchor signal: AWS
- Theme key: aws
- Cluster count: 3
- Article count: 28
- Cohesion: 0.25
- Shared strong signals: AWS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: AWS
  - urgency_signals: preauth_unauth
- Cluster IDs: aefcbfd95d, 9881a7c982, ec1956389b
- Links:
  - https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
  - https://securitylabs.datadoghq.com/articles/oracle24shell-pre-authentication-rce-oracle-database/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-225-aws/
  - https://aws.amazon.com/security/security-bulletins/rss/2026-217-aws/
  - https://aws.amazon.com/blogs/security/managing-vulnerabilities-across-the-software-lifecycle-on-aws/
  - https://tldrsec.com/p/tldr-sec-358
  - https://www.aikido.dev/blog/redis-github-accounts-compromised
  - https://www.infosecurity-magazine.com/news/redis-signing-key-build-systems/
  - https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/
  - https://www.stepsecurity.io/blog/massimotest2028-pull-request-ci-attack
  - https://www.darkreading.com/perimeter/softseal-flaw-hackers-spoof-100-brands-microsoft-365

### Apple iOS/macOS vulnerability activity
- Anchor signal: Apple iOS/macOS
- Theme key: apple-ios-macos
- Cluster count: 3
- Article count: 8
- Cohesion: 0.2
- Shared strong signals: Apple iOS/macOS
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Apple iOS/macOS, Anthropic/Claude
- Cluster IDs: 553f6112e1, 6c15c422db, 746511eb21
- Links:
  - https://projectzero.google/2026/12/linux-ip-concurrency.html
  - https://www.microsoft.com/en-us/security/blog/2026/12/17/hyenas-found-missing-reference-ksmbd/
  - https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html
  - https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html
  - https://www.securityweek.com/apple-resolves-ios-zero-day-linked-to-highly-targeted-attack/
  - https://securityaffairs.com/206148/hacking/apple-fixes-exploited-iphone-zero-day-and-serious-tls-security-flaw.html
  - https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
  - https://securityaffairs.com/206032/malware/security-affairs-malware-newsletter-round-127.html

### CVE-2026-143945 exploitation activity
- Anchor signal: CVE-2026-143945
- Theme key: cve-2026-143945
- Cluster count: 2
- Article count: 4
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
  - https://www.aikido.dev/blog/nodejs-json-parse-rce-cve-2026-143945
  - https://research.jfrog.com/post/all-you-need-to-know-about-cve-2026-143945/
  - https://socket.dev/blog/nodejs-json-parse-rce?utm_medium=feed

### CVE-2026-142748 exploitation activity
- Anchor signal: CVE-2026-142748
- Theme key: cve-2026-142748
- Cluster count: 2
- Article count: 12
- Cohesion: 0.265
- Shared strong signals: CVE-2026-142748
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_industries: government
  - cve_ids: CVE-2026-142748
  - urgency_signals: preauth_unauth
- Cluster IDs: 432d488d44, 0825aae48a
- Links:
  - https://www.recordedfuture.com/blog/nemesiis-vulnerability-fix
  - https://asec.ahnlab.com/en/97175/
  - https://blogs.jpcert.or.jp/en/2026/12/ai_using_nemesiis.html
  - https://www.silentpush.com/blog/inside-nemesiis-cve-2026-142748-exploitation-attempt/
  - https://arcticwolf.com/resources/blog-de/matching-machine-speed-the-arctic-wolf-agentic-soc-response-nemesiis/
  - https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - https://any.run/cybersecurity-blog/nemesiis-ethersnake-backdoor/
  - https://www.zscaler.com/blogs/product-insights/how-zscaler-mdr-responded-nemesiis-real-time
  - https://gbhackers.com/sorry-ransomware-deployment/
  - https://www.seqrite.com/blog/anatomy-of-a-memory-only-sorry-ransomware-deployment-nemesiis/
  - https://www.intel471.com/blog/emerging-threat-nemesiis

### CVE-2026-131524 exploitation activity
- Anchor signal: CVE-2026-131524
- Theme key: cve-2026-131524
- Cluster count: 2
- Article count: 8
- Cohesion: 0.2
- Shared strong signals: CVE-2026-131524
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - threat_categories: ddos
  - cve_ids: CVE-2026-131524
  - urgency_signals: preauth_unauth
- Cluster IDs: 0d49069292, 2e589507b4
- Links:
  - https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd
  - https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html
  - https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256

### Linux kernel vulnerability activity
- Anchor signal: Linux kernel
- Theme key: linux-kernel
- Cluster count: 2
- Article count: 6
- Cohesion: 0.2
- Shared strong signals: Linux kernel
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Linux kernel
- Cluster IDs: ff5763794d, 553f6112e1
- Links:
  - https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
  - https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289
  - https://projectzero.google/2026/12/linux-ip-concurrency.html
  - https://www.microsoft.com/en-us/security/blog/2026/12/17/hyenas-found-missing-reference-ksmbd/
  - https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html

### Cisco vulnerability activity
- Anchor signal: Cisco
- Theme key: cisco
- Cluster count: 2
- Article count: 7
- Cohesion: 0.2
- Shared strong signals: Cisco
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Cisco
- Cluster IDs: 0d49069292, dec650c79c
- Links:
  - https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd
  - https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html
  - https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
  - https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog

### Fortinet vulnerability activity
- Anchor signal: Fortinet
- Theme key: fortinet
- Cluster count: 2
- Article count: 3
- Cohesion: 0.2
- Shared strong signals: Fortinet
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_industries: government
  - affected_products: Fortinet
- Cluster IDs: 2e589507b4, dec650c79c
- Links:
  - https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
  - https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256
  - https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog

### npm vulnerability activity
- Anchor signal: npm
- Theme key: npm
- Cluster count: 2
- Article count: 3
- Cohesion: 0.225
- Shared strong signals: npm
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Anthropic/Claude, npm
  - urgency_signals: preauth_unauth
- Cluster IDs: 746511eb21, e17ed2d3df
- Links:
  - https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
  - https://securityaffairs.com/206032/malware/security-affairs-malware-newsletter-round-127.html
  - https://socket.dev/blog/nodejs-json-parse-rce?utm_medium=feed

### CVE-2026-145459 exploitation activity
- Anchor signal: CVE-2026-145459
- Theme key: cve-2026-145459
- Cluster count: 2
- Article count: 4
- Cohesion: 0.2
- Shared strong signals: CVE-2026-145459
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - cve_ids: CVE-2026-145459
- Cluster IDs: c895223185, 6c15c422db
- Links:
  - https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1294
  - https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html
  - https://www.securityweek.com/apple-resolves-ios-zero-day-linked-to-highly-targeted-attack/
  - https://securityaffairs.com/206148/hacking/apple-fixes-exploited-iphone-zero-day-and-serious-tls-security-flaw.html

### Kubernetes vulnerability activity
- Anchor signal: Kubernetes
- Theme key: kubernetes
- Cluster count: 2
- Article count: 5
- Cohesion: 0.2
- Shared strong signals: Kubernetes
- Member CVEs: (none)
- Also targets: (none)
- Dominant features:
  - affected_products: Kubernetes
- Cluster IDs: 9b7ce634dc, 0a65f8b476
- Links:
  - https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
  - https://cloud.google.com/blog/topics/ai-infrastructure/scaling-agent-substrate-on-gke-1m-rl-sandboxes-in-28s/
  - https://www.stepsecurity.io/blog/pymilvus-compromised-pypi-3-0-6-credential-stealer
  - https://research.jfrog.com/post/pymilvus-pypi-compromise/

## Forward signals

### Novelty
- Novel cves: 20
  - CVE-2026-144751 (first seen via CERT Poland at 2026-12-22T11:55:00+00:00, cluster d992955231)
  - CVE-2026-151211 (first seen via CERT Poland at 2026-12-22T11:55:00+00:00, cluster d992955231)
  - CVE-2026-151212 (first seen via CERT Poland at 2026-12-22T11:55:00+00:00, cluster d992955231)
  - CVE-2026-151213 (first seen via CERT Poland at 2026-12-22T11:55:00+00:00, cluster d992955231)
  - CVE-2026-151215 (first seen via CERT Poland at 2026-12-22T11:55:00+00:00, cluster d992955231)
  - CVE-2026-150101 (first seen via CERT Poland at 2026-12-22T10:55:00+00:00, cluster a7b0b07d0c)
  - CVE-2026-150102 (first seen via CERT Poland at 2026-12-22T10:55:00+00:00, cluster a7b0b07d0c)
  - CVE-2026-151466 (first seen via CERT Poland at 2026-12-22T10:55:00+00:00, cluster a7b0b07d0c)
  - CVE-2026-141687 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141701 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141714 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141751 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141766 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141774 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141782 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141823 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141843 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141858 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141859 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
  - CVE-2026-141879 (first seen via Microsoft Security Update Guide at 2026-12-22T08:28:00+00:00, cluster 0159692207)
- Novel actors: 0
- Novel products: 0

### Velocity bursts (3)
- **Meet Your NemesIIS (CVE-2026-142748): Resolving the Microsoft IIS Vulnerability**
  - Cluster: 432d488d44
  - Sources in window: 3
  - Window hours: 0.1
  - Cohort count: 5
- **CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD**
  - Cluster: 0d49069292
  - Sources in window: 3
  - Window hours: 2.8
  - Cohort count: 4
- **Escaping the Lean web editor's sandbox**
  - Cluster: 93e1ac1465
  - Sources in window: 3
  - Window hours: 4.3
  - Cohort count: 4

### Leading edge (0)

### Convergence (15)
- Pair: CVE-2026-105519 + GitHub (cluster 432d488d44, first observation: True)
- Pair: CVE-2026-105519 + Microsoft SharePoint (cluster 432d488d44, first observation: True)
- Pair: CVE-2026-105519 + Microsoft Windows (cluster 432d488d44, first observation: True)
- Pair: CVE-2026-142748 + GitHub (cluster 432d488d44, first observation: True)
- Pair: CVE-2026-142748 + Microsoft SharePoint (cluster 432d488d44, first observation: True)
- Pair: CVE-2026-142748 + Microsoft Windows (cluster 432d488d44, first observation: True)
- Pair: CVE-2026-131524 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-131525 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-131526 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-131527 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-131529 + Cisco (cluster 0d49069292, first observation: True)
- Pair: CVE-2026-127506 + AWS (cluster aefcbfd95d, first observation: True)
- Pair: CVE-2026-127507 + AWS (cluster aefcbfd95d, first observation: True)
- Pair: CVE-2026-127508 + AWS (cluster aefcbfd95d, first observation: True)
- Pair: CVE-2026-152654 + Anthropic/Claude (cluster ff5763794d, first observation: True)

### Drift (0)

### Persistence (10)
- cve_ids: CVE-2026-114938 (weeks observed: 5, cluster 082e542f1f)
- cve_ids: CVE-2026-98432 (weeks observed: 3, cluster 553f6112e1)
- cve_ids: CVE-2026-149930 (weeks observed: 3, cluster 9881a7c982)
- cve_ids: CVE-2026-151562 (weeks observed: 3, cluster 9881a7c982)
- cve_ids: CVE-2026-151629 (weeks observed: 3, cluster 9881a7c982)
- cve_ids: CVE-2026-151630 (weeks observed: 3, cluster 9881a7c982)
- cve_ids: CVE-2026-151802 (weeks observed: 3, cluster 9881a7c982)
- cve_ids: CVE-2026-152803 (weeks observed: 3, cluster 9881a7c982)
- cve_ids: CVE-2026-152804 (weeks observed: 3, cluster 9881a7c982)
- cve_ids: CVE-2026-152905 (weeks observed: 3, cluster 9881a7c982)

### Tier inversion (10)
- **Critical Node.js 26 JSON.parse vulnerability (CVE-2026-143945) enables unauthenticated remote code execution**
  - Cluster: cd3e062ad9
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-143945
- **CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution**
  - Cluster: aefcbfd95d
  - Primary source: Orca Security Research
  - Strong signals: CVE-2026-127506, CVE-2026-127507, CVE-2026-127508
- **Issue with Media Resource Manager - API authentication and authorization issues (CVE-2026-151562, CVE-2026-152803, CVE-CVE-2026-152804)**
  - Cluster: 9881a7c982
  - Primary source: AWS Security Bulletins
  - Strong signals: CVE-2025-11618, CVE-2026-144287, CVE-2026-149929, CVE-2026-149930, CVE-2026-150292, CVE-2026-150370, CVE-2026-151562, CVE-2026-151627, CVE-2026-151628, CVE-2026-151629, CVE-2026-151630, CVE-2026-151802, CVE-2026-152764, CVE-2026-152803, CVE-2026-152804, CVE-2026-152905, CVE-2026-154223, CVE-2026-154233, CVE-2026-154234, CVE-2026-154235, CVE-2026-155221, CVE-2026-155222, CVE-2026-155687, CVE-2026-155688, CVE-2026-155803
- **CVE-2026-0340 Idira PAM Self-Hosted: Authenticated Remote Code Execution (Severity: MEDIUM)**
  - Cluster: 2f127518b9
  - Primary source: Palo Alto Networks Security Advisories
  - Strong signals: CVE-2026-0340
- **Vulnerability in Oracle OpenJDK (Java4Shell) Affecting Cisco Products: November 2026**
  - Cluster: 082e542f1f
  - Primary source: Cisco PSIRT
  - Strong signals: CVE-2026-114938
- **Chromium CVE-2026-141687: Use after free in SVG in Google Chrome**
  - Cluster: 0159692207
  - Primary source: Microsoft Security Update Guide
  - Strong signals: CVE-2026-141687, CVE-2026-141701, CVE-2026-141714, CVE-2026-141751, CVE-2026-141766, CVE-2026-141774, CVE-2026-141782, CVE-2026-141823, CVE-2026-141843, CVE-2026-141858, CVE-2026-141859, CVE-2026-141879, CVE-2026-141881, CVE-2026-141882, CVE-2026-141884, CVE-2026-141889, CVE-2026-153233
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

### Cluster 432d488d44 — score 39

- Title: Meet Your NemesIIS (CVE-2026-142748): Resolving the Microsoft IIS Vulnerability
- Source: Recorded Future (threat_research_primary)
- Published: 2026-12-16T00:00:00+00:00
- Link: https://www.recordedfuture.com/blog/nemesiis-vulnerability-fix
- Fetch status: ok
- Member count: 11
- Corroborating source count: 10
- Strong signals: CVE-2026-142748

#### Cluster taxonomy (union across members)
- threat_categories: ddos, ransomware_extortion, web_shell_backdoor
- affected_industries: government
- affected_products: GitHub, Microsoft SharePoint, Microsoft Windows
- cve_ids: CVE-2026-105519, CVE-2026-142748
- urgency_signals: no_patch_yet, poc_available, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_1_primary_research, tier_2_operator, tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: ransomware_extortion, ddos
- affected_industries: government
- affected_products: GitHub
- cve_ids: CVE-2026-142748, CVE-2026-105519
- urgency_signals: preauth_unauth, no_patch_yet, poc_available
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_primary_research

#### Summary

```
Two exploited Microsoft IIS flaws (including NemesIIS) were patched days apart. Attack Surface Intelligence has signatures for both, so you can find unpatched servers without running the exploit.
```

#### Full body

```
Meet Your NemesIIS (CVE-2026-142748): Resolving the Microsoft IIS Vulnerability On December 8, 2026, Microsoft patched a critical pre-authentication remote code execution flaw dubbed NemesIIS (CVE-2026-142748) in classic ASP.NET applications running on Microsoft IIS. Recorded Future's Attack Surface Intelligence (ASI) has signatures to detect it. They’re designed to test how a server behaves without running the exploit, so you can find unpatched servers without putting production systems at risk. By the next morning, a public proof of concept was on GitHub, and CISA had added the flaw to its Known Exploited Vulnerabilities catalog. An attacker's earliest logged activity came about five and a half hours after that proof of concept appeared. In the days since, fast-moving exploitation by multiple threat actors has reportedly compromised numerous organizations, including roughly 80 federal, state, and local U.S. government entities . Exploitation attempts number in the hundreds of thousands and originate from broad, globally distributed attacker infrastructure. Post-compromise activity includes potential theft of ASP.NET machine keys and deployment of web shells, cryptominers, a self-spreading worm, and ransomware. The latest update Recorded Future’s Insikt Group® has recently published TTP instances for NemesIIS. They cover an alleged proof-of-concept (PoC) exploit and an analysis of reported exploitation chains. Several follow-up notes track how exploitation has spread since then. As of December 15, 2026, these notes report: Patch status: Microsoft released security updates for NemesIIS on December 8, 2026. Patching alone doesn’t fully fix the problem. Threat actors are reportedly stealing ASP.NET machine keys, and installing the patch doesn't replace those keys. Organizations should therefore rotate exposed keys after they patch. Legacy path handling, which the exploit chain relies on, is turned on by default for applications that target .NET Framework versions earlier than 4.6.2. Exploitation status: NemesIIS is being actively and widely exploited. Here's what security vendors have seen so far: Payloads: web shells, Cobalt Strike, cryptominers, and ransomware AI-driven attacks: post-exploitation activity using agentic offensive frameworks such as ARTEX A worm: a self-spreading worm, NemesIIS Autohunt, that automatically finds and infects internet-facing IIS servers A second IIS flaw: CVE-2026-105519 On December 10, 2026, Microsoft separately patched a second, separate IIS flaw, CVE-2026-105519, which also requires its own update. While CVE-2026-142748 affects ASP.NET on .NET Framework and involves code injection during dynamic compilation, CVE-2026-105519 concerns how IIS resolves path equivalence. Microsoft describes the second flaw as a mismatch in which the part of IIS that checks whether a request is authorized evaluates a different path from the part that decides how to handle it. Depending on how an application is configured, an unauthenticated attacker could bypass access restrictions, expose sensitive information, or cause a denial of service. In the worst case, the attacker could execute code remotely. The practical point for defenders is that the two flaws are fixed by two different updates. Microsoft confirmed that the IIS fix doesn’t replace the .NET Framework update, and that servers must be rebooted after installing both. A server can be patched for one flaw and still be exposed to the other. Recorded Future added Attack Surface Intelligence signatures for CVE-2026-105519 on December 14, 2026, four days after Microsoft's out-of-band update. Signatures for both flaws are designed to test how a server behaves without running the exploit, so you can check your internet-facing assets for either one while managing risk to production servers. NemesIIS CVE-2026-105519 Where ASP.NET on .NET Framework IIS itself Fixed by .NET Framework update, Dec 8 Windows out-of-band update, Dec 10 Exploited Yes, in CISA KEV Yes, in CI
```

#### Corroborating sources (10)

- **Recorded Future** (threat_research_primary)
  - Title: Meet Your NemesIIS (CVE-2026-142748): Resolving the Microsoft IIS Vulnerability
  - Published: 2026-12-16T00:00:00+00:00
  - Link: https://www.recordedfuture.com/blog/nemesiis-vulnerability-fix
  - Summary: Two exploited Microsoft IIS flaws (including NemesIIS) were patched days apart. Attack Surface Intelligence has signatures for both, so you can find unpatched servers without running the exploit.
- **ASEC Blog - AhnLab** (threat_research_primary)
  - Title: Analysis of the NemesIIS (CVE-2026-142748) Vulnerability
  - Published: 2026-12-16T15:00:00+00:00
  - Link: https://asec.ahnlab.com/en/97175/
  - Summary: Overview CVE-2026-142748 (NemesIIS) is a remote code execution vulnerability in ASP.NET (.NET Framework) running on IIS. An attacker can execute arbitrary code with the privileges of the web worker process (w3wp.exe) via a single HTTP request without authentication. Attacks are possible even in a default web server environment with IIS and ASP.NET enabled, and actual […]
- **JPCERT/CC Blog** (government_authoritative)
  - Title: Attacks Using AI Agents to Exploit a .NET Framework Vulnerability (CVE-2026-142748)
  - Published: 2026-12-22T06:57:00+00:00
  - Link: https://blogs.jpcert.or.jp/en/2026/12/ai_using_nemesiis.html
  - Summary: As noted in our advisory on the remote code execution vulnerability in .NET Framework (CVE-2026-142748), published on December 10, 2026, exploitation of this vulnerability has been observed since shortly after its disclosure. Organizations in Japan have already been affected, and...
- **Silent Push** (threat_research_primary)
  - Title: Inside a NemesIIS (CVE-2026-142748) Exploitation Attempt
  - Published: 2026-12-16T11:58:18+00:00
  - Link: https://www.silentpush.com/blog/inside-nemesiis-cve-2026-142748-exploitation-attempt/
  - Summary: Key takeaways What NemesIIS (CVE-2026-142748) is CVE-2026-142748, known as NemesIIS, is an unauthenticated remote code … The post Inside a NemesIIS (CVE-2026-142748) Exploitation Attempt appeared first on Silent Push .
- **Arctic Wolf** (detection_response_operations)
  - Title: Matching Machine Speed: The Arctic Wolf Agentic SOC Response to NemesIIS
  - Published: 2026-12-15T21:56:41+00:00
  - Link: https://arcticwolf.com/resources/blog-de/matching-machine-speed-the-arctic-wolf-agentic-soc-response-nemesiis/
  - Summary: On Tuesday, 8 December 2026, shortly after Microsoft released its patch, Arctic Wolf started to see the first wave of exploitation of NemesIIS (CVE-2026-142748) and our SOC began responding. NemesIIS is a critical, unauthenticated remote code execution (RCE) vulnerability affecting ASP.NET applications running on Microsoft .NET Framework. We’ve continued to monitor, respond to exploitation attempts, ... Matching Machine Speed: The Arctic Wolf Agentic SOC Response to NemesIIS
- **Huntress** (detection_response_operations)
  - Title: Exploitation of NemesIIS (CVE-2026-142748) Targets IIS Servers Running ASP.NET
  - Published: 2026-12-15T22:00:00+00:00
  - Link: https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet
  - Summary: Huntress is seeing exploitation of NemesIIS (CVE-2026-142748) on IIS servers. Here is what we observed, how to hunt for it, and what to patch.
- **ANY.RUN** (threat_research_primary)
  - Title: NemesIIS Attacks: EtherSnake Backdoor Can Survive Patching on Microsoft IIS Servers
  - Published: 2026-12-17T13:04:33+00:00
  - Link: https://any.run/cybersecurity-blog/nemesiis-ethersnake-backdoor/
  - Summary: Did your team patch NemesIIS (CVE-2026-142748)? Attackers may still have access to your Microsoft IIS servers. Microsoft patched the critical ASP.NET flaw on December 8, 2026. But attackers who got in earlier may have left a backdoor behind. After reviewing 100 Sandbox analyses, ANY.RUN researchers identified EtherSnake, uncovered evidence of a possible connection to EtherRAT, […] The post NemesIIS Attacks: EtherSnake Backdoor Can Survive Patching on Microsoft IIS Servers appeared first on ANY.RUN's Cybersecurity Blog .
- **Zscaler Blog** (vendor_research_secondary)
  - Title: How Zscaler MDR Responded to NemesIIS in Real Time
  - Published: 2026-12-15T21:57:07+00:00
  - Link: https://www.zscaler.com/blogs/product-insights/how-zscaler-mdr-responded-nemesiis-real-time
  - Summary: On December 8, Microsoft released a patch for CVE-2026-142748, a critical pre-authentication remote code execution vulnerability in IIS and ASP.NET Framework that researchers are calling "NemesIIS." It's about as bad as it gets. A single unauthenticated HTTP request can run code on a Windows server, and that includes Exchange, SharePoint, WSUS, and other platforms built on the same stack. Microsoft rated it a 9.8 CVSS, and attackers were exploiting it within hours of the patch being released.Our ThreatLabz team published a detailed threat advisory on December 9 covering the technical details, affected platforms, and immediate steps organizations should take. We also included early indicators of compromise (IOCs) we observed while responding to Zscaler MDR incidents. If you haven't read it yet, start there.This post is about what happened next. Specifically, what our MDR team did for customers while the attack was still unfolding. What we saw across our MDR customersWithin hours of the
- **GBHackers** (cyber_news_breach_reporting)
  - Title: NemesIIS Exploit Deploys Memory-Resident Sorry Ransomware to Encrypt Windows Server Data
  - Published: 2026-12-22T13:44:25+00:00
  - Link: https://gbhackers.com/sorry-ransomware-deployment/
  - Summary: Incident analysis of an internet-exposed Windows Server running Microsoft IIS (178.63.190.165) links NemesIIS (CVE-2026-142748) web exploitation to a multi-wave deployment of the Sorry ransomware family, which appends the .sorry extension. On December 12 and 13, 2026, attackers compromised the unprivileged IIS APPPOOL\DefaultAppPool worker process (w3wp.exe). They staged seven C:\ProgramData\DeviceHealth_<ID> folders and escalated to NT AUTHORITY\SYSTEM […] The post NemesIIS Exploit Deploys Memory-Resident Sorry Ransomware to Encrypt Windows Server Data appeared first on GBHackers Security | #1 Globally Trusted Cyber Security News Platform .
- **Seqrite** (vendor_research_secondary)
  - Title: Anatomy of a Memory-Only Sorry Ransomware Deployment: NemesIIS
  - Published: 2026-12-21T06:16:43+00:00
  - Link: https://www.seqrite.com/blog/anatomy-of-a-memory-only-sorry-ransomware-deployment-nemesiis/
  - Summary: Executive Summary Incident analysis of an internet-exposed Windows Server hosting Microsoft IIS (178.63.190.165; triage archive SHA-256: 3cd0bbe3e4729d8ffd540d6c84e1c2cb087e278e0d59666cc8146ad75ee45e5d, 55,337,265 bytes) proves a direct operational link between NemesIIS (CVE-2026-142748) web exploitation and multi-wave deployment of the Sorry (.sorry) ransomware family (FileEncryptor20.dll). Across December 12 and December 13, 2026, attackers compromised the unprivileged IIS APPPOOL\DefaultAppPool worker process (w3wp.exe) […] The post Anatomy of a Memory-Only Sorry Ransomware Deployment: NemesIIS appeared first on Seqrite Labs .

### Cluster 0d49069292 — score 36

- Title: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-16T17:31:30+00:00
- Link: https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd
- Fetch status: ok
- Member count: 6
- Corroborating source count: 4
- Strong signals: CVE-2026-131524, Cisco

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, vulnerability_disclosure, zero_day
- affected_industries: financial_services
- affected_products: Cisco
- cve_ids: CVE-2026-131524, CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, CVE-2026-131529
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth, zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_offensive_research, tier_2_operator, tier_4_news, tier_5_chatter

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
Overview On December 16, 2026, Cisco confirmed active exploitation of CVE-2026-131524 , a critical remote code execution (RCE) vulnerability in the VPN web server shared by Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software. Cisco’s Product Security Incident Response Team (PSIRT) learned of the exploitation in November 2026. CVE-2026-131524 is a heap-based buffer overflow (CWE-122) with a CVSS v3.1 base score of 10.0. By sending crafted HTTP requests to the VPN web server, an unauthenticated remote attacker could execute arbitrary code as root or crash the device, causing a denial of service (DoS). Cisco has released patches for CVE-2026-131524 and states that no workarounds are available. Rapid7 strongly recommends that organizations upgrade affected devices on an emergency basis and investigate them for signs of prior compromise. On December 16, 2026, CVE-2026-131524 was added to the U.S. Cybersecurity and Infrastr
```

#### Full body

```
Rapid7 Intelligence CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD Rapid7 Dec 16, 2026 | Last updated on Dec 17, 2026 | 3 min read CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD Table of contents CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD Table of contents Overview On December 16, 2026, Cisco confirmed active exploitation of CVE-2026-131524 , a critical remote code execution (RCE) vulnerability in the VPN web server shared by Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software. Cisco’s Product Security Incident Response Team (PSIRT) learned of the exploitation in November 2026. CVE-2026-131524 is a heap-based buffer overflow (CWE-122) with a CVSS v3.1 base score of 10.0. By sending crafted HTTP requests to the VPN web server, an unauthenticated remote attacker could execute arbitrary code as root or crash the device, causing a denial of service (DoS). Cisco has released patches for CVE-2026-131524 and states that no workarounds are available. Rapid7 strongly recommends that organizations upgrade affected devices on an emergency basis and investigate them for signs of prior compromise. On December 16, 2026, CVE-2026-131524 was added to the U.S. Cybersecurity and Infrastructure Security Agency’s (CISA) list of known exploited vulnerabilities (KEV). Mitigation guidance Affected configurations ASA and FTD devices are vulnerable if they run an affected software release and have at least one of the following VPN features enabled . Administrators can use show running-config to check for either configuration. VPN feature What to look for in the running configuration SSL VPN An enable <interface_name> line under webvpn IKEv2 Remote Access VPN with client services crypto ikev2 enable <interface name> client-services port <port_numbers> Cisco confirmed that Secure Firewall Management Center (FMC) Software is unaffected. Affected and fixed versions Administrators can enter their platform and installed release in the Cisco Software Checker to determine whether CVE-2026-131524 affects their devices. Cisco’s September 2026 hardening releases fixed CVE-2026-131524. Those releases do not address four additional SSL VPN vulnerabilities Cisco disclosed on December 16, tracked as CVE-2026-131525, CVE-2026-131526, CVE-2026-131527, and CVE-2026-131529. To address all five vulnerabilities, Cisco recommends following the fixed software guidance in its December SSL VPN advisory . Software branch September fix for CVE-2026-131524 Upgrade guidance for all five vulnerabilities ASA 9.16 9.16.4.103 Migrate to a fixed release ASA 9.18 9.18.4.94 Migrate to a fixed release ASA 9.20 9.20.4.49 9.20.4.54 ASA 9.22 9.22.3.26 9.22.3.50 ASA 9.23 9.23.1.47 Migrate to a fixed release ASA 9.24 9.24.1.26 9.24.10.3 FTD 7.0 7.0.10 Migrate to a fixed release FTD 7.2 7.2.12 Migrate to a fixed release FTD 7.4 7.4.8 Apply hot fix 7.4.12-HZ-3 FTD 7.6 7.6.6 Apply hot fix 7.6.10-ES-1 FTD 7.7 7.7.13 Migrate to a fixed release FTD 10.0 10.0.2 Migrate to a fixed release Cisco also identifies vulnerable builds of ASA 9.19 and FTD 7.3 but does not list a fixed release for either branch in the September or December tables. Organizations running those versions should consult Cisco Software Checker for upgrade guidance. Rapid7 customers Exposure Command, Vulnerability Management, and Nexpose customers Exposure Command, Vulnerability Management, and Nexpose customers can assess exposure to CVE-2026-131524 with authenticated vulnerability checks available in the December 17, 2026 content release. Updates December 16, 2026: Initial publication. December 17, 2026: Noted the CISA KEV addition and updated Rapid7 customers section with vulnerability check availability. Article tags Rapid7 Intelligence Emergent Threat Response Emerging Threats Explore more from Rapid7 Vulnerability & Exploit Database Rapid7s curated database of vulnerabilities, featuring exploit modules
```

#### Corroborating sources (4)

- **Rapid7** (offensive_vulnerability_research)
  - Title: CVE-2026-131524, Critical RCE Vulnerability in Cisco ASA and FTD
  - Published: 2026-12-16T17:31:30+00:00
  - Link: https://www.rapid7.com/blog/post/etr-cve-2026-131524-critical-rce-vulnerability-in-cisco-asa-and-ftd
  - Summary: Overview On December 16, 2026, Cisco confirmed active exploitation of CVE-2026-131524 , a critical remote code execution (RCE) vulnerability in the VPN web server shared by Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software. Cisco’s Product Security Incident Response Team (PSIRT) learned of the exploitation in November 2026. CVE-2026-131524 is a heap-based buffer overflow (CWE-122) with a CVSS v3.1 base score of 10.0. By sending crafted HTTP requests to the VPN web server, an unauthenticated remote attacker could execute arbitrary code as root or crash the device, causing a denial of service (DoS). Cisco has released patches for CVE-2026-131524 and states that no workarounds are available. Rapid7 strongly recommends that organizations upgrade affected devices on an emergency basis and investigate them for signs of prior compromise. On December 16, 2026, CVE-2026-131524 was added to the U.S. Cybersecurity and Infrastr
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls
  - Published: 2026-12-16T18:49:03+00:00
  - Link: https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html
  - Summary: A critical flaw in Cisco Secure Firewall ASA and FTD software has been exploited in the wild, Cisco warned yesterday. Tracked as CVE-2026-131524 (CVSS score: 10.0), the bug could allow a remote attacker with no login access to run code as root or crash the device. It sits in the VPN web server, which runs when remote-access VPN is turned on. The company said it learned of the attacks in
- **Flashpoint** (ransomware_ecrime_financial_crime)
  - Title: Weekly Vulnerability Prioritization Report
  - Published: 2026-12-18T19:47:34+00:00
  - Link: https://flashpoint.io/blog/weekly-vulnerability-prioritization-report/
  - Summary: In this week's report, covering December 12–18, 2026, Flashpoint analysts examine an exploited Cisco Secure Firewall zero-day, attacks targeting AI coding tool credentials through vulnerable Vite servers, and the emergence of a self-spreading NemesIIS worm. The post Weekly Vulnerability Prioritization Report appeared first on Flashpoint .
- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Cisco Secure Firewall Adaptive Security Appliance and Secure Firewall Threat Defense Software VPN Web Server Remote Code Execution Vulnerability
  - Published: 2026-12-16T16:00:00+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Cisco%20Secure%20Firewall%20Adaptive%20Security%20Appliance%20and%20Secure%20Firewall%20Threat%20Defense%20Software%20VPN%20Web%20Server%20Remote%20Code%20Execution%20Vulnerability%26vs_k=1
  - Summary: A vulnerability in the VPN web server of Cisco Secure Firewall Adaptive Security Appliance (ASA) Software and Cisco Secure Firewall Threat Defense (FTD) Software could allow an unauthenticated, remote attacker to execute arbitrary code on an affected device. This vulnerability is due to improper handling of an internal buffer. An attacker could exploit this vulnerability by sending crafted HTTP requests to an affected device. A successful exploit could allow the attacker to trigger a crash, resulting in a denial of service (DoS) condition, or to execute arbitrary code as root , possibly resulting in the complete compromise of the affected device. Cisco has released software updates that address this vulnerability. There are no workarounds that address this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV This advisory is part of a group of advisories. For a com

### Cluster cd3e062ad9 — score 31

- Title: Critical Node.js 26 JSON.parse vulnerability (CVE-2026-143945) enables unauthenticated remote code execution
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-18T23:35:23+00:00
- Link: https://orca.security/resources/blog/critical-node-js-26-json-parse-vulnerability-cve-2026-143945-enables-unauthenticated-remote-code-execution/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-143945

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos
- cve_ids: CVE-2026-143945
- urgency_signals: critical_cvss, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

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

#### Corroborating sources (3)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: Critical Node.js 26 JSON.parse vulnerability (CVE-2026-143945) enables unauthenticated remote code execution
  - Published: 2026-12-18T23:35:23+00:00
  - Link: https://orca.security/resources/blog/critical-node-js-26-json-parse-vulnerability-cve-2026-143945-enables-unauthenticated-remote-code-execution/
  - Summary: A critical vulnerability (CVE-2026-143945, CVSS 9.8) was disclosed affecting Node.js 26.x, allowing attackers to achieve remote code execution or crash processes via specially crafted JSON input. Due to the widespread use of Node.js in web services, serverless functions, and containerized workloads, immediate patching is required. The fix is in Node.js 26.15.1. CVE-2026-143945 at a glance […]
- **Aikido Security** (software_supply_chain)
  - Title: Critical Node.js JSON.parse() RCE (CVE-2026-143945)
  - Published: 2026-12-17T20:10:00+00:00
  - Link: https://www.aikido.dev/blog/nodejs-json-parse-rce-cve-2026-143945
  - Summary: CVE-2026-143945 is a critical Node.js JSON.parse() flaw that can crash apps or allow RCE. See affected Node.js 26 and 27 versions and how to fix it. Category: Vulnerabilities & Threats
- **JFrog** (software_supply_chain)
  - Title: All You Need to Know About CVE-2026-143945
  - Published: 2026-12-17T00:00:00+00:00
  - Link: https://research.jfrog.com/post/all-you-need-to-know-about-cve-2026-143945/
  - Summary: JFrog Security Research is tracking CVE-2026-143945, a critical use-after-free in the V8 JSON parser that affects Node.js 26. A single malformed JSON document can crash a Node.js process and, in an exploit shown to the maintainers, run code on the server. We cover who is affected, how to check, and how to remediate.

### Cluster aefcbfd95d — score 31

- Title: CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution
- Source: Orca Security Research (cloud_identity_infrastructure)
- Published: 2026-12-16T17:35:04+00:00
- Link: https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-127507

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, data_breach
- affected_products: AWS
- cve_ids: CVE-2026-127506, CVE-2026-127507, CVE-2026-127508
- urgency_signals: actively_exploited, critical_cvss, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_5_chatter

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

#### Corroborating sources (3)

- **Orca Security Research** (cloud_identity_infrastructure)
  - Title: CVE-2026-127507 (Oracle24Shell): 24-year-old Oracle Database flaw enables pre-auth remote code execution
  - Published: 2026-12-16T17:35:04+00:00
  - Link: https://orca.security/resources/blog/cve-2026-127507-oracle24shell-24-year-old-oracle-database-flaw-enables-pre-auth-remote-code-execution/
  - Summary: A critical vulnerability in Oracle Database’s XML DB component, CVE-2026-127507 (CVSS 9.8), lets attackers execute operating system commands as the oracle service account by sending malformed HTTP authorization headers. No authentication is required. Because exploitation can lead to full database compromise, data exfiltration, and lateral movement, immediate patching is required. CVE-2026-127507 at a glance How […]
- **Datadog Security Labs** (cloud_identity_infrastructure)
  - Title: Oracle24Shell: Pre-authentication RCE in Oracle Database (CVE-2026-127507)
  - Published: 2026-12-18T00:00:00+00:00
  - Link: https://securitylabs.datadoghq.com/articles/oracle24shell-pre-authentication-rce-oracle-database/
  - Summary: CVE-2026-127507 (Oracle24Shell) is a pre-authentication RCE in Oracle Database XML DB, present since 2002 and fixed in the December 2026 CPU. Datadog Security Research reproduced command execution on the default configuration and built detection content for the crash telemetry it leaves behind.
- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: Issue with Amazon RDS for Oracle - Oracle Database December 2026 Critical Security Patch Update (CVE-2026-127507, CVE-2026-127506, CVE-2026-127508)
  - Published: 2026-12-17T22:41:44+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-225-aws/
  - Summary: Bulletin ID: 2026-225-AWS Publication Date: 12/17/2026 08:20 AM PST Description: Oracle's December 2026 Critical Security Patch Update addresses three issues that apply to Amazon RDS for Oracle. Some fixed engine versions are already available, and the rest will be released soon. We recommend upgrading to the latest available engine version. Refer to the article for the most up-to-date and complete information.

### Cluster ff5763794d — score 30

- Title: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-18T05:21:26+00:00
- Link: https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
- Fetch status: ok
- Member count: 3
- Corroborating source count: 2
- Strong signals: CVE-2026-152654, SonicWall

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng
- affected_industries: financial_services
- affected_products: Anthropic/Claude, Linux kernel, SonicWall
- cve_ids: CVE-2026-152654
- urgency_signals: actively_exploited, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- threat_categories: phishing_social_eng, active_exploitation
- affected_industries: financial_services
- affected_products: SonicWall, Linux kernel, Anthropic/Claude
- cve_ids: CVE-2026-152654
- urgency_signals: actively_exploited, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances
```

#### Full body

```
SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability  Ravie Lakshmanan  Dec 18, 2026 Vulnerability / Network Security SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances running firmware version 12.4.x has an authentication bypass vulnerability," SonicWall said in an advisory. "A remote, unauthenticated attacker who can reach the management interface can read the appliance configuration, including can change security-relevant settings. On appliances where SSH is reachable, the attacker may be able to take control of the underlying operating system." The issue impacts SMA 1000 models 6210, 7210, and 8200v running 12.4.3-03670 (platform-hotfix) and older versions. It does not affect the following products - SMA1000 models 6210, 7210, and 8200v running firmware version 12.5.0-03082 (platform-hotfix) or 12.5.* earlier versions SMA 100 Series devices Vlad Stolyarov, a member of technical staff at Anthropic, has been credited with discovering and reporting the issue. SonicWall also said it "has been made aware of suspected exploitation attempts targeting this vulnerability" but said exploitation affecting customer systems remains unconfirmed. Patches for the flaw have been released in 12.4.3-04052 (platform-hotfix) and higher versions. If immediate action is not an option, SonicWall is recommending that organizations restrict management access to trusted administrative networks, limit SSH access to only specific administrator addresses, and check for the following indicators of compromise - Management API requests from addresses outside administrative networks, especially those that succeeded without an associated administrator login. Unexpected configuration exports. Changes to SSH settings or SSH allowed-host lists that no administrator made. Unknown entries in the SSH authorized_keys file. SSH logins from unfamiliar addresses, especially as root. New or changed accounts, scheduled tasks, or startup scripts. In light of suspected exploitation attempts, users are advised to upgrade to a patched release as soon as possible. Found this article interesting? Follow us on Google News , Twitter and LinkedIn to read more exclusive content we post. SHARE      Tweet  Share  Share  Share SHARE  Access Control , Authentication bypass , network security , Patch Management , Vulnerability ⚡ Top Stories This Week Google Finds New Way to Trigger Critical Linux Kernel Flaw Without Multipath TCP Hackers Exploit Two Acronis Backup Plugin Flaws Threatening Linux Hosting Servers Hackers Exploit Eight Mitel MiCollab and MiVoice Flaws, Including Critical RCE Bugs Critical LiteLLM Proxy Flaws Enable Admin Takeover and AI Provider API Key Theft Apache Traffic Server Patches 39 Vulnerabilities, Including Two CVSS 3.1 Flaws Scoring 10.0 1Password Hack Began With a Fake Job Interview and Led to Customer Account Data Theft Critical ServiceNow AI Platform Bug Exploited in Attacks Allows Unauthenticated Code Execution Critical VMware Flaws Could Enable VM Escape and Arbitrary Code Execution on Hosts Critical Node.js 26 JSON.parse Flaw Could Allow Unauthenticated Remote Code Execution ThreatsDay: 18-Second Account Hijack, AI-Powered Bank Hacks, 100+ Critical Flaws and 17 More Stories PHP Patches 5 Critical Flaws, Including Decades-Old Command Execution Bugs in Its Apache Module Candiru-Linked WeChat Exploit Enabled Zero-Click Code Execution on Android via Friend Requests Suspected Hack-for-Hire Group Targets Gulf Strategic Sectors With Targeted Credential Phishing Hackers Breach U.S. Justice Department Emergency Alert System Using AI-Assisted Attack Tools Hackers Exploit Crit
```

#### Corroborating sources (2)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: SonicWall Warns of Suspected Exploitation Attempts Targeting Critical SMA 1000 Vulnerability
  - Published: 2026-12-18T05:21:26+00:00
  - Link: https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html
  - Summary: SonicWall has released security fixes to address a critical vulnerability impacting SMA 1000 Series appliances that's believed to have witnessed exploitation attempts in the wild. The vulnerability, tracked as CVE-2026-152654 (CVSS score: 9.8), has been described as a case of authentication bypass in the management API. "The management console REST API of SonicWall SMA 1000 Series appliances
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: SonicWall security advisory (AV26-1289)
  - Published: 2026-12-18T19:01:14+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289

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

### Cluster 794e9265f3 — score 25

- Title: Outpacing a Zero-Day Outbreak: How Continuous Red Teaming Contained the NemesIIS Threat
- Source: Rapid7 (offensive_vulnerability_research)
- Published: 2026-12-17T15:16:35+00:00
- Link: https://www.rapid7.com/blog/post/so-outpacing-zero-day-outbreaks-continuous-red-teaming-contained-nemesiis-threat
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- urgency_signals: poc_available, zero_day
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Primary article taxonomy
- threat_categories: zero_day
- urgency_signals: zero_day, poc_available
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
Trevor O'Donnal is Vector Command Pod 2 Lead at Rapid7. When the NemesIIS vulnerability was disclosed overnight on December 9, security leaders worldwide woke up to a worst-case scenario. A single, specially crafted request to a public-facing Microsoft IIS web server gave attackers trivial remote code execution. Within hours, threat actors were using AI to weaponize exploits at scale. For CISOs and security executives, the immediate challenge was resource paralysis. Most organizations know they need to find vulnerable servers, patch them, and investigate breaches. However, when a widespread zero-day hits, internal teams often lack the bandwidth to determine which exposed assets are actually exploitable before attackers strike. As a pod lead for Rapid7’s Vector Command , I watched firsthand how continuous offensive security turns a chaotic emergency into a targeted, measurable defense. The hidden value of continuous offensive security Most executives evaluate red teaming as a periodic c
```

#### Full body

```
Continuous Red Teaming Outpacing a Zero-Day Outbreak: How Continuous Red Teaming Contained the NemesIIS Threat Trevor O'Donnal Dec 17, 2026 | Last updated on Dec 17, 2026 | 4 min read DISCOVER RAPID7 RED-TEAMING Outpacing a Zero-Day Outbreak: How Continuous Red Teaming Contained the NemesIIS Threat Table of contents Outpacing a Zero-Day Outbreak: How Continuous Red Teaming Contained the NemesIIS Threat DISCOVER RAPID7 RED-TEAMING Table of contents Trevor O'Donnal is Vector Command Pod 2 Lead at Rapid7. When the NemesIIS vulnerability was disclosed overnight on December 9, security leaders worldwide woke up to a worst-case scenario. A single, specially crafted request to a public-facing Microsoft IIS web server gave attackers trivial remote code execution. Within hours, threat actors were using AI to weaponize exploits at scale. For CISOs and security executives, the immediate challenge was resource paralysis. Most organizations know they need to find vulnerable servers, patch them, and investigate breaches. However, when a widespread zero-day hits, internal teams often lack the bandwidth to determine which exposed assets are actually exploitable before attackers strike. As a pod lead for Rapid7’s Vector Command , I watched firsthand how continuous offensive security turns a chaotic emergency into a targeted, measurable defense. The hidden value of continuous offensive security Most executives evaluate red teaming as a periodic compliance exercise or a preventative checkup. Its true operational value often stays hidden until a large-scale crisis hits. Vector Command pairs organizations with a dedicated pod of five offensive security specialists who run daily adversarial operations against their external infrastructure. Guided by human expertise, our AI agents uncover complex attack chains that automated scanners miss. Because our pods inventory and analyze a customer’s external attack surface every single month, we know their environment inside and out. Organizations get the capability of an elite, in-house red team at a fraction of the hiring cost. From zero-day disclosure to actionable proof in hours When NemesIIS broke, our pods did not have to waste time mapping customer networks from scratch. We already knew where their public-facing assets lived. Within hours of the disclosure, our teams combined frontier AI models with human engineering to build a stable proof-of-concept exploit capable of establishing command-and-control (C2) access. After notifying our customers so their security operations centers could distinguish our testing from malicious traffic, we launched a coordinated strike against their external hosts: By lunchtime on December 9: My pod had obtained C2 access on vulnerable assets across 27% of our assigned customers. By the end of the day: That figure reached 33%, with other Vector Command pods seeing similar results. By the morning of December 10: Remediation validation requests were already flowing in as customers patched the exact systems we had compromised. Instead of forcing overwhelmed internal teams to chase theoretical alerts, we handed them a prioritized list of verified, exploitable targets and clear recovery steps. Measurable business impact under fire The NemesIIS response delivered three critical business outcomes that traditional vulnerability scanning cannot match: Rapid breach containment: Across all monitored organizations, 96% avoided malicious compromise entirely. For the few customers where unauthorized activity was already underway, our immediate testing surfaced the intrusion early, allowing teams to isolate and contain the threat before it escalated. Focused resource allocation: By proving exactly which assets were exploitable, customers avoided wasted overtime and focused their engineering talent strictly on high-risk systems. Real-world defense validation: The exercise acted as an unannounced stress test. Some executives gained board-ready proof that their automated defenses blocked
```

#### Corroborating sources (1)

- **Rapid7** (offensive_vulnerability_research)
  - Title: Outpacing a Zero-Day Outbreak: How Continuous Red Teaming Contained the NemesIIS Threat
  - Published: 2026-12-17T15:16:35+00:00
  - Link: https://www.rapid7.com/blog/post/so-outpacing-zero-day-outbreaks-continuous-red-teaming-contained-nemesiis-threat
  - Summary: Trevor O'Donnal is Vector Command Pod 2 Lead at Rapid7. When the NemesIIS vulnerability was disclosed overnight on December 9, security leaders worldwide woke up to a worst-case scenario. A single, specially crafted request to a public-facing Microsoft IIS web server gave attackers trivial remote code execution. Within hours, threat actors were using AI to weaponize exploits at scale. For CISOs and security executives, the immediate challenge was resource paralysis. Most organizations know they need to find vulnerable servers, patch them, and investigate breaches. However, when a widespread zero-day hits, internal teams often lack the bandwidth to determine which exposed assets are actually exploitable before attackers strike. As a pod lead for Rapid7’s Vector Command , I watched firsthand how continuous offensive security turns a chaotic emergency into a targeted, measurable defense. The hidden value of continuous offensive security Most executives evaluate red teaming as a periodic c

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

### Cluster cda4684df0 — score 24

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

### Cluster 34693a35c3 — score 23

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
Bugs , Mobile Unpatched iPhone flaw “Hotd0g” lets apps spy on other apps by Pieter Arntz | December 16, 2026 In this article A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data The flaws affect multiple versions of iOS, and Apple has not confirmed a fix Be particularly careful about which apps you install while we wait for a security update A security researcher has revealed how a malicious app installed on your iPhone or iPad could read and change data held by other apps. Apple has not confirmed a fix, and the code demonstrating how to exploit the flaws is now publicly available. iOS keeps apps apart by using sandboxing. This means that each app lives in its own restricted space and needs permission to access anything outside it. Researcher Simon Munch says he found a way to bypass these restrictions using a chain of zero-day vulnerabilities, dubbed Hotd0g . The Hotd0g bug chain has two parts: A missing permission check. A background process that coordinates Shortcuts exposes a service with about 70 methods, one of which resolves file “bookmarks” supplied by whichever app sends the request. A near-identical method checks whether the app is allowed to do this. The vulnerable one doesn’t, so any app can ask. A path traversal vulnerability in the photo file provider. Munch uses this vulnerability to reach the containers of other apps, and a related trick reaches the user’s Library folder. The missing check lets an app reach the provider, and the path traversal vulnerability lets it access files outside its own restricted space. To exploit these flaws, an attacker would need to get a malicious app onto your device, for example by tricking you into installing one. Developer Christoph Kolbicz independently demonstrated the flaw in a file manager app called WQ Files. He tested iPadOS 15.8.8, iOS 16, 17, and 18, and iPadOS 27.0.1. He has not tested iOS 27.3, but Munch posted on X that it appears to remain unfixed in the stable release of iOS 27.3 . Munch says he reported the vulnerability to Apple on July 24 and went public 140 days later without a confirmed fix. He said he didn’t want to “drop this as a 0 day,” but the report to Apple showed little progress, and two other people had obtained the exploit despite him not sharing it with anyone. He was concerned about losing both credit for his discovery and a potential bug bounty payment if someone else published the vulnerabilities first. How to stay safe There are no confirmed reports of attackers exploiting Hotd0g. But the code demonstrating how to exploit the flaws is publicly available, meaning others could copy and adapt it for malicious purposes. Until Apple releases a fix, the best thing you can do is reduce the chances of a malicious app ending up on your device: Install apps only from the official App Store and avoid apps from developers you don’t know. Keep your device updated. Check Settings > General > Software Update regularly and install updates as soon as Apple releases them. Don’t download “Hotd0g checker” or similar tools. Attackers commonly exploit this kind of news with fake detectors. Review your installed apps. Delete any suspicious apps and those you no longer use. Be wary of unsolicited download links. Avoid installing apps recommended in unexpected texts, emails, or social media messages. Scammers know more about you than you think. Malwarebytes Mobile Security protects you from phishing, scam texts, malicious sites, and more. With real-time AI-powered Scam Guard built right in. Try it now SHARE THIS ARTICLE About the author Pieter Arntz Malware Intelligence Researcher Was a Microsoft MVP in consumer security for 12 years running. Can speak four languages. Smells of rich mahogany and leather-bound books. LATEST ARTICLES AI Fake Muse apps stole Facebook accounts, even with 2FA switched on December 21, 2026 Five fake Meta Muse apps made it onto Apple's App Store, allowing attackers to take over Facebook accounts
```

#### Corroborating sources (1)

- **Malwarebytes Blog** (threat_research_primary)
  - Title: Unpatched iPhone flaw “Hotd0g” lets apps spy on other apps
  - Published: 2026-12-16T15:20:08+00:00
  - Link: https://www.malwarebytes.com/blog/bugs/2026/12/unpatched-iphone-flaw-hotd0g-lets-apps-spy-on-other-apps
  - Summary: A researcher has published a way for malicious iPhone and iPad apps to access other apps’ private data. Apple has not yet confirmed a fix.

### Cluster 2e589507b4 — score 23

- Title: Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-17T05:16:22+00:00
- Link: https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-142383, Fortinet

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, ddos, web_shell_backdoor
- affected_industries: government
- affected_products: Fortinet
- cve_ids: CVE-2026-131524, CVE-2026-142383
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

#### Primary article taxonomy
- threat_categories: ddos, web_shell_backdoor, active_exploitation
- affected_industries: government
- affected_products: Fortinet
- cve_ids: CVE-2026-142383, CVE-2026-131524
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report
- confidence_tier: tier_4_news

#### Summary

```
A newly patched critical security flaw impacting Fortinet FortiWeb has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-142383 (CVSS score: 9.8), refers to a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Patches for the vulnerability
```

#### Full body

```
Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching  Ravie Lakshmanan  Dec 17, 2026 Vulnerability / Network Security A newly patched critical security flaw impacting Fortinet FortiWeb has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-142383 (CVSS score: 9.8), refers to a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Patches for the vulnerability were released last week. It affects the following versions - FortiWeb 8.0.2 through 8.0.5 (Upgrade to 8.0.6 or above) FortiWeb 7.6.5 through 7.6.9 (Upgrade to 7.6.10 or above) FortiWeb 7.4.10 through 7.4.13 (Upgrade to 7.4.14 or above) FortiWeb 7.2.12 (Upgrade to 7.2.13 or above) According to Lava Security, the first signs of active exploitation of the flaw targeting its honeypots were detected on December 15, 2026, with unknown attackers leveraging the flaw to create backdoor administrator accounts on the FortiWeb. "A day later, an intruder logged in with a backdoor account planted through the vulnerability, and less than two hours later it had stolen the device's configuration, recovered the passwords stored in it, and signed in to an internal application behind the WAF [web application firewall]," security researchers Michael Katchinskiy and Shaul Rachmani said . Exploitation efforts have been detected from the following IP addresses to create the backdoor accounts - 159.26.103[.]4 (atlas_poc_c7e7f496) 159.26.119[.]4 (e74392a7, 2254f1f9) 5.253.204[.]199 (test_admin) 27.100.38[.]10 (wafadmin) 45.76.69[.]213 (sys_admin) 194.127.166[.]240 (e74392a7) 79.127.186[.]240 (sys_admin) 130.94.122[.]108 149.102.224[.]170 176.123.21[.]248 The activity from 194.127.166[.]240 went beyond planting the backdoor account, spending more than two and a half hours to extract the device's configuration, attempt to reach internal servers, downloaded the full configuration backup, and sign into an internal web application by leveraging its administrator privileges to modify the WAF's configuration. "The intruder then went after an internal application server," the researchers said. "It uploaded a harmless test file to see whether the server accepts uploads, and it made more than 120 password guesses at the server's admin console. That console is used to deploy applications, so control of it would mean running code inside the network." The development has prompted the U.S. Cybersecurity and Infrastructure Security Agency (CISA) to add the flaw to its Known Exploited Vulnerabilities ( KEV ) catalog, requiring Federal Civilian Executive Branch (FCEB) agencies to apply the fix by December 19, 2026. It's worth noting that updating FortiWeb instances closes the vulnerability but does not remove the backdoor accounts that have already been planted on the device. It's also advised to take the management interface off the internet and rotate secrets if indicators of compromise (IoCs) are detected. The development comes as Cisco issued patches for an actively exploited security flaw impacting Secure Firewall Adaptive Security Appliance (ASA) Software and Secure Firewall Threat Defense (FTD) Software ( CVE-2026-131524 , CVSS score: 10.0) that could allow an unauthenticated, remote attacker to execute arbitrary code on an affected device. "This vulnerability is due to improper handling of an internal buffer," Cisco said . "An attacker could exploit this vulnerability by sending crafted HTTP requests to an affected device." "A successful exploit could allow the attacker to trigger a crash, resulting in a denial of service (DoS) condition, or to execute arbitrary code as root, possibly resulting in the complete compromise of the affected device." The networking equipment major acknowledged that it became aware of active exploitation of the flaw in November 2026, but did not reveal any specifics about the nature of the atta
```

#### Corroborating sources (2)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Hackers Exploit Critical FortiWeb Flaw to Plant Admin Backdoors that Survive Patching
  - Published: 2026-12-17T05:16:22+00:00
  - Link: https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html
  - Summary: A newly patched critical security flaw impacting Fortinet FortiWeb has come under active exploitation in the wild. The vulnerability, tracked as CVE-2026-142383 (CVSS score: 9.8), refers to a path traversal flaw in the GUI component of FortiWeb that could allow a remote unauthenticated attacker to bypass authentication and execute any requests as an administrator. Patches for the vulnerability
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Fortinet security advisory (AV26-1256) – Update 2
  - Published: 2026-12-16T18:28:33+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256

### Cluster dd3ab2b5ef — score 21

- Title: DPS Telecom NetGuardian832-G5
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-02
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-134590, CVE-2026-134906, CVE-2026-134911, CVE-2026-140328, CVE-2026-140438

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial, telecommunications
- cve_ids: CVE-2026-134590, CVE-2026-134906, CVE-2026-134911, CVE-2026-140328, CVE-2026-140438
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial, telecommunications
- cve_ids: CVE-2026-134590, CVE-2026-134906, CVE-2026-134911, CVE-2026-140328, CVE-2026-140438
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to take full control of the device. The following versions of DPS Telecom NetGuardian832-G5 are affected: NetGuardian832-G5 >=v5.0B|<=v5.6I.0093 (CVE-2026-134590, CVE-2026-134906, CVE-2026-134911, CVE-2026-140328, CVE-2026-140438, CVE-2026-140439, CVE-2026-141678, CVE-2026-144494, CVE-2026-144495, CVE-2026-146742, CVE-2026-146745, CVE-2026-146852, CVE-2026-147462, CVE-2026-147468, CVE-2026-147469, CVE-2026-149190) CVSS Vendor Equipment v3 9.8 DPS Telecom NetGuardian832-G5 12 Vulnerabilities Stack-based Buffer Overflow, Plaintext Storage of a Password, Authentication Bypass by Spoofing, Out-of-bounds Write, Missing Authentication for Critical Function, Integer Overflow or Wraparound, Cleartext Transmission of Sensitive Information, Out-of-bounds Read, Use of a Broken or Risky Cryptographic Algorithm, Use of Hard-coded Cryptographic Key, Allocation of Resources Without Limits or Throttling, Imprope
```

#### Full body

```
ICS Advisory DPS Telecom NetGuardian832-G5 Release Date December 17, 2026 Alert Code ICSA-26-351-02 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to take full control of the device. The following versions of DPS Telecom NetGuardian832-G5 are affected: NetGuardian832-G5 >=v5.0B|<=v5.6I.0093 (CVE-2026-134590, CVE-2026-134906, CVE-2026-134911, CVE-2026-140328, CVE-2026-140438, CVE-2026-140439, CVE-2026-141678, CVE-2026-144494, CVE-2026-144495, CVE-2026-146742, CVE-2026-146745, CVE-2026-146852, CVE-2026-147462, CVE-2026-147468, CVE-2026-147469, CVE-2026-149190) CVSS Vendor Equipment v3 9.8 DPS Telecom NetGuardian832-G5 12 Vulnerabilities Stack-based Buffer Overflow, Plaintext Storage of a Password, Authentication Bypass by Spoofing, Out-of-bounds Write, Missing Authentication for Critical Function, Integer Overflow or Wraparound, Cleartext Transmission of Sensitive Information, Out-of-bounds Read, Use of a Broken or Risky Cryptographic Algorithm, Use of Hard-coded Cryptographic Key, Allocation of Resources Without Limits or Throttling, Improper Verification of Cryptographic Signature Background Critical Infrastructure Sectors: Communications, Energy Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-134590 DPS Telecom NetGuardian 832A G5 contains stack based buffer overflows in its SSH transport and key exchange processing. An unauthenticated remote attacker could send crafted SSH traffic to corrupt stack memory, potentially causing a denial of service or altering program control flow. Read More 1 Affected Product DPS Telecom NetGuardian832-G5 >=v5.0B|<=v5.6I.0093 Product Status: known_affected Remediations Mitigation DPS Telecom stated that the affected G5 product has reached end-of-life and will not receive further updates. No remediation is planned at this time. Additional Metrics Relevant CWE: CWE-121 Stack-based Buffer Overflow CVSS Version Base Score Base Severity Vector String 3.1 6.8 MEDIUM CVSS:3.1/AV:L/AC:L/PR:N/UI:N/S:U/C:N/I:H/A:L 4.0 7 HIGH CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:N/VC:N/VI:H/VA:L/SC:N/SI:N/SA:N View CVE Details CVE-2026-134906 DPS Telecom NetGuardian 832A G5 uses nonunique default administrative and SNMP credentials, stores and displays the administrative password in plaintext, and performs password comparisons without preserving case distinctions. An attacker could use these weaknesses to recover credentials or obtain unauthorized access to affected services. Read More 1 Affected Product DPS Telecom NetGuardian832-G5 >=v5.0B|<=v5.6I.0093 Product Status: known_affected Remediations Mitigation DPS Telecom stated that the affected G5 product has reached end-of-life and will not receive further updates. No remediation is planned at this time. Additional Metrics Relevant CWE: CWE-256 Plaintext Storage of a Password CVSS Version Base Score Base Severity Vector String 3.1 7.5 HIGH CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:N/A:N 4.0 8.7 HIGH CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:N/VA:N/SC:N/SI:N/SA:N View CVE Details CVE-2026-134911 DPS Telecom NetGuardian 832A G5 associates web administrative authorization with the apparent source network address rather than a unique authenticated session. Another client whose requests appear to originate from an authorized address, such as through a shared network address or proxy, could obtain administrative access. Read More 1 Affected Product DPS Telecom NetGuardian832-G5 >=v5.0B|<=v5.6I.0093 Product Status: known_affected Remediations Mitigation DPS Telecom stated that the affected G5 product has reached end-of-life and will not receive further updates. No remediation is planned at this time. Additional Metrics Relevant CWE: CWE-290 Authentication Bypass by Spoofing CVSS Version Base Score Base Severity Vector String 3.1 9.8 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H 4
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: DPS Telecom NetGuardian832-G5
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-02
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to take full control of the device. The following versions of DPS Telecom NetGuardian832-G5 are affected: NetGuardian832-G5 >=v5.0B|<=v5.6I.0093 (CVE-2026-134590, CVE-2026-134906, CVE-2026-134911, CVE-2026-140328, CVE-2026-140438, CVE-2026-140439, CVE-2026-141678, CVE-2026-144494, CVE-2026-144495, CVE-2026-146742, CVE-2026-146745, CVE-2026-146852, CVE-2026-147462, CVE-2026-147468, CVE-2026-147469, CVE-2026-149190) CVSS Vendor Equipment v3 9.8 DPS Telecom NetGuardian832-G5 12 Vulnerabilities Stack-based Buffer Overflow, Plaintext Storage of a Password, Authentication Bypass by Spoofing, Out-of-bounds Write, Missing Authentication for Critical Function, Integer Overflow or Wraparound, Cleartext Transmission of Sensitive Information, Out-of-bounds Read, Use of a Broken or Risky Cryptographic Algorithm, Use of Hard-coded Cryptographic Key, Allocation of Resources Without Limits or Throttling, Imprope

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
- affected_products: Apple iOS/macOS, Docker, Linux kernel
- cve_ids: CVE-2019-8717, CVE-2026-145930, CVE-2026-98432
- content_type: news_report
- confidence_tier: tier_1_offensive_research, tier_1_primary_research, tier_4_news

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
- **Microsoft Security Blog** (threat_research_primary)
  - Title: How Project Hyenas found a missing reference in ksmbd
  - Published: 2026-12-17T21:07:16+00:00
  - Link: https://www.microsoft.com/en-us/security/blog/2026/12/17/hyenas-found-missing-reference-ksmbd/
  - Summary: Microsoft researchers used Project Hyenas to identify and validate a use-after-free vulnerability in the Linux kernel's SMB server. The post How Project Hyenas found a missing reference in ksmbd appeared first on Microsoft Security Blog .
- **The Hacker News** (cyber_news_breach_reporting)
  - Title: New Linux 'Dirty Wrap' Exploit Lets Unprivileged Users Gain Root Across Major Distributions
  - Published: 2026-12-16T19:26:51+00:00
  - Link: https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html
  - Summary: A newly disclosed flaw in the Linux kernel, called Dirty Wrap, lets an unprivileged local user gain root on affected systems. A security researcher also reported using it to escape from Docker containers to the host under certain conditions. The flaw is tracked as CVE-2026-145930 and sits in kTLS, the part of the kernel that handles TLS encryption for programs. Its vulnerable code dates back to

### Cluster 8e5893b566 — score 21

- Title: Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-17T07:14:15+00:00
- Link: https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html
- Fetch status: ok
- Member count: 4
- Corroborating source count: 3
- Strong signals: Drupal

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation
- affected_industries: government
- affected_products: Drupal
- cve_ids: CVE-2026-133146, CVE-2026-151754, CVE-2026-154269, CVE-2026-154272
- urgency_signals: actively_exploited
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_1_government, tier_4_news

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

#### Corroborating sources (3)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Drupal Warns of Actively Exploited Critical JSON:API Flaw That Can Expose Restricted Data
  - Published: 2026-12-17T07:14:15+00:00
  - Link: https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html
  - Summary: Attackers are exploiting a critical vulnerability in Drupal's core JSON:API module that can expose restricted site data, the Drupal security team said yesterday. The module gives applications a web interface to site content, and only sites with it installed are affected. Fixed versions were released yesterday for the three supported branches and, as an exception, for Drupal 10, which reached
- **CISA Advisories** (government_authoritative)
  - Title: CISA Adds Three Known Exploited Vulnerabilities to Catalog
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog
  - Summary: CISA has added three new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-133146 Ping Identity PingAM Incomplete List of Disallowed Inputs Vulnerability CVE-2026-151754 Barracuda Email Security Gateway OS Command Injection Vulnerability CVE-2026-154269 Drupal Core Missing Authorization Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise. Binding Operational Directive (BOD) 26-04: Prioritizing Security Updates Based on Risk establishes vulnerability management requirements for Federal Civilian Executive Branch (FCEB) agencies. BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant to
- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Drupal security advisory (AV26-1276) – Update 1
  - Published: 2026-12-17T18:46:57+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/drupal-security-advisory-av26-1276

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

### Cluster 9881a7c982 — score 19

- Title: Issue with Media Resource Manager - API authentication and authorization issues (CVE-2026-151562, CVE-2026-152803, CVE-CVE-2026-152804)
- Source: AWS Security Bulletins (vendor_security_advisories)
- Published: 2026-12-15T21:24:53+00:00
- Link: https://aws.amazon.com/security/security-bulletins/rss/2026-217-aws/
- Fetch status: ok
- Member count: 20
- Corroborating source count: 3
- Strong signals: AWS, CVE-2026-151562, CVE-2026-152803, CVE-2026-152804

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- affected_industries: government, legal_professional
- affected_products: AWS, GitHub
- cve_ids: CVE-2025-11618, CVE-2026-144287, CVE-2026-149929, CVE-2026-149930, CVE-2026-150292, CVE-2026-150370, CVE-2026-151562, CVE-2026-151627, CVE-2026-151628, CVE-2026-151629, CVE-2026-151630, CVE-2026-151802, CVE-2026-152764, CVE-2026-152803, CVE-2026-152804, CVE-2026-152905, CVE-2026-154223, CVE-2026-154233, CVE-2026-154234, CVE-2026-154235, CVE-2026-155221, CVE-2026-155222, CVE-2026-155687, CVE-2026-155688, CVE-2026-155803
- urgency_signals: preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_2_operator, tier_3_analysis, tier_5_chatter

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- affected_products: AWS
- cve_ids: CVE-2026-151562, CVE-2026-152803, CVE-2026-152804
- urgency_signals: preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Bulletin ID: 2026-217-AWS Publication Date: 12/15/2026 11:00 AM PST Description: We identified CVE-2026-151562, an issue in the Cognito user pool configuration of Media Resource Manager versions before 1.0.4. An authenticated user could update attributes on their own user profile that the deployment used to determine administrator status, and obtain administrator access to the deployment. We identified CVE-2026-152803, an issue in the API authorizer of Media Resource Manager versions before 1.0.4. The authorizer did not verify the signature of Cognito identity tokens, which might allow a remote unauthenticated actor to obtain administrator access to the deployment and its managed workstations by sending a forged token to the deployment's API. We identified CVE-2026-152804, an issue in the API request handlers of Media Resource Manager versions before 1.0.4. Several handlers did not check the caller's administrator status or identity, which might allow an authenticated user to perform a
```

#### Full body

```
Issue with Media Resource Manager - API authentication and authorization issues (CVE-2026-151562, CVE-2026-152803, CVE-2026-152804) Bulletin ID: 2026-217-AWS Scope: AWS Content Type: Important (requires attention) Publication Date: 12/15/2026 11:00 AM PST Description: Media Resource Manager is an open-source solution that customers deploy into their own AWS account to manage workstations, directory users and storage. We identified CVE-2026-151562 , an issue in the Cognito user pool configuration of Media Resource Manager versions before 1.0.4. An authenticated user could update attributes on their own user profile that the deployment used to determine administrator status, and obtain administrator access to the deployment. We identified CVE-2026-152803 , an issue in the API authorizer of Media Resource Manager versions before 1.0.4. The authorizer did not verify the signature of Cognito identity tokens, which might allow a remote unauthenticated actor to obtain administrator access to the deployment and its managed workstations by sending a forged token to the deployment's API. We identified CVE-2026-152804 , an issue in the API request handlers of Media Resource Manager versions before 1.0.4. Several handlers did not check the caller's administrator status or identity, which might allow an authenticated user to perform administrator operations, reset the password of any account in the deployment's directory, and act on other users' workstations. Impacted versions: < 1.0.4 Resolution: These issues have been addressed in Media Resource Manager version 1.0.4 . We recommend upgrading to the latest version and redeploying the solution, and ensuring any forked or derivative code is patched to incorporate the new fixes. Upgrading does not reverse changes made before the upgrade, so users should also review the deployment for unexpected activity: password resets, user creation or deletion, and membership of the administrator groups in the deployment's directory and Amazon Cognito user pool, using AWS CloudTrail where available, as well as remote console sessions opened as an administrator or root user by unexpected identities. Users should remove unexpected administrators and reset the password of any account that was changed unexpectedly. For the user-writable attributes issue, users should also check Cognito users for unexpected custom:isAdmin, custom:groups or custom:department values. Workarounds: CVE-2026-151562 (User-writable attributes): If you cannot upgrade immediately, limit the deployment's users to people you trust as administrators. This does not address CVE-2026-152803 (Token signature bypass), so upgrading remains the fix. CVE-2026-152803 (Token signature bypass): There is no workaround available. CVE-2026-152804 (Missing authorization): If you cannot upgrade immediately, limit the deployment's users to people you trust as administrators. This does not address CVE-2026-152803 (Token signature bypass), so upgrading remains the fix. References: CVE-2026-151562 CVE-2026-152803 CVE-2026-152804 GHSA-gpcc-4625-8w8f GHSA-mcv5-6229-wq6c GHSA-58q4-fcw9-2778 Acknowledgement We would like to thank Tyler Phillips and pa0 for collaborating on this issue through the coordinated vulnerability disclosure process. Please email aws-security@amazon.com with any security questions or concerns.
```

#### Corroborating sources (3)

- **AWS Security Bulletins** (vendor_security_advisories)
  - Title: Issue with Media Resource Manager - API authentication and authorization issues (CVE-2026-151562, CVE-2026-152803, CVE-CVE-2026-152804)
  - Published: 2026-12-15T21:24:53+00:00
  - Link: https://aws.amazon.com/security/security-bulletins/rss/2026-217-aws/
  - Summary: Bulletin ID: 2026-217-AWS Publication Date: 12/15/2026 11:00 AM PST Description: We identified CVE-2026-151562, an issue in the Cognito user pool configuration of Media Resource Manager versions before 1.0.4. An authenticated user could update attributes on their own user profile that the deployment used to determine administrator status, and obtain administrator access to the deployment. We identified CVE-2026-152803, an issue in the API authorizer of Media Resource Manager versions before 1.0.4. The authorizer did not verify the signature of Cognito identity tokens, which might allow a remote unauthenticated actor to obtain administrator access to the deployment and its managed workstations by sending a forged token to the deployment's API. We identified CVE-2026-152804, an issue in the API request handlers of Media Resource Manager versions before 1.0.4. Several handlers did not check the caller's administrator status or identity, which might allow an authenticated user to perform a
- **AWS Security Blog** (cloud_identity_infrastructure)
  - Title: Managing vulnerabilities across the software lifecycle on AWS
  - Published: 2026-12-19T00:55:40+00:00
  - Link: https://aws.amazon.com/blogs/security/managing-vulnerabilities-across-the-software-lifecycle-on-aws/
  - Summary: On December 11, 2026, the White House issued National Security Presidential Memorandum 19 (NSPM-19), which directs federal civilian agencies to inventory their internet-facing systems, remove exposure they do not need, and use advanced AI and super intelligence (SI) models and tools to find, validate, and rank vulnerabilities. CISA’s June 2026 Binding Operational Directive (BOD) 26-04 […]
- **tl;dr sec** (practitioner_analysis)
  - Title: [tl;dr sec] #358 - Dynamic Weird Machine Programming, AWS re:Invent Security Talks, AI for Security Improvements at Scale
  - Published: 2026-12-17T19:01:34+00:00
  - Link: https://tldrsec.com/p/tldr-sec-358
  - Summary: A new exploitation technique in which a model dynamically customizes the payload, 117 talks to watch by the hearth, lessons learned from Plaid's 3B token security sprint

### Cluster 27d10111c5 — score 18

- Title: Lantronix Inc. EDS5000
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-05
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-147700

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-147700
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-147700
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to make the root-privileged service create or overwrite a predictable file with attacker supplied content. The following versions of Lantronix Inc. EDS5000 are affected: EDS5000 Device Server Firmware <2.3.0.1R1 (CVE-2026-147700) CVSS Vendor Equipment v3 7.4 Lantronix Inc. EDS5000 Device Server Firmware 1 Vulnerability Improper Link Resolution Before File Access ('Link Following') Background Critical Infrastructure Sectors: Communications, Critical Manufacturing, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities CVE-2026-147700 The dsrcts_server service listens on TCP port 8887 without authentication. It accepts a port number and data from network requests and uses them to create files under /var/run/. The service runs with root privileges and does not validate existing symbolic links before writing to files. Conse
```

#### Full body

```
ICS Advisory Lantronix Inc. EDS5000 Release Date December 17, 2026 Alert Code ICSA-26-351-05 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to make the root-privileged service create or overwrite a predictable file with attacker supplied content. The following versions of Lantronix Inc. EDS5000 are affected: EDS5000 Device Server Firmware <2.3.0.1R1 (CVE-2026-147700) CVSS Vendor Equipment v3 7.4 Lantronix Inc. EDS5000 Device Server Firmware 1 Vulnerability Improper Link Resolution Before File Access ('Link Following') Background Critical Infrastructure Sectors: Communications, Critical Manufacturing, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities CVE-2026-147700 The dsrcts_server service listens on TCP port 8887 without authentication. It accepts a port number and data from network requests and uses them to create files under /var/run/. The service runs with root privileges and does not validate existing symbolic links before writing to files. Consequently, a remote unauthenticated attacker could exploit a pre-existing symbolic link to create or overwrite files with attacker-controlled content, potentially affecting files targeted through symbolic links. This results in an unauthenticated root-privileged file write vulnerability in the Lantronix EDS5000. Read More 1 Affected Product Lantronix Inc. EDS5000 Device Server Firmware <2.3.0.1R1 Product Status: known_affected Remediations Vendor fix Lantronix has provided a fix and recommends users update EDS5000 device server firmware to v2.3.0.1R1. Additional Metrics Relevant CWE: CWE-59 Improper Link Resolution Before File Access ('Link Following') CVSS Version Base Score Base Severity Vector String 3.1 7.4 HIGH CVSS:3.1/AV:N/AC:H/PR:N/UI:N/S:U/C:N/I:H/A:H 4.0 8.3 HIGH CVSS:4.0/AV:N/AC:H/AT:N/PR:N/UI:N/VC:N/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details Acknowledgments Bhaveshkumar Parmar (RAY) reported this vulnerability to CISA Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Lantronix Inc. EDS5000
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-05
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to make the root-privileged service create or overwrite a predictable file with attacker supplied content. The following versions of Lantronix Inc. EDS5000 are affected: EDS5000 Device Server Firmware <2.3.0.1R1 (CVE-2026-147700) CVSS Vendor Equipment v3 7.4 Lantronix Inc. EDS5000 Device Server Firmware 1 Vulnerability Improper Link Resolution Before File Access ('Link Following') Background Critical Infrastructure Sectors: Communications, Critical Manufacturing, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities CVE-2026-147700 The dsrcts_server service listens on TCP port 8887 without authentication. It accepts a port number and data from network requests and uses them to create files under /var/run/. The service runs with root privileges and does not validate existing symbolic links before writing to files. Conse

### Cluster 506a97be99 — score 18

- Title: Crebri Technologies ERP
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-01
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-147536

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, legal_professional, manufacturing_industrial
- cve_ids: CVE-2026-147536
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial, legal_professional
- cve_ids: CVE-2026-147536
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to take over user accounts. The following versions of Crebri Technologies ERP are affected: ERP vers:all/* (CVE-2026-147536) CVSS Vendor Equipment v3 9.8 Crebri Technologies ERP 1 Vulnerability Weak Password Recovery Mechanism for Forgotten Password Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: India Vulnerabilities CVE-2026-147536 In all versions of Crebri ERP, an unauthenticated attacker can access the password reset token for any user allowing them to reset the password and takeover accounts. Read More 1 Affected Product Crebri Technologies ERP vers:all/* Product Status: known_affected Remediations No fix planned Crebri Technologies has not responded to requests to work with CISA to mitigate this vulnerability. Users of affected versions of ERP are invited to contact Crebri Technologies custome
```

#### Full body

```
ICS Advisory Crebri Technologies ERP Release Date December 17, 2026 Alert Code ICSA-26-351-01 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to take over user accounts. The following versions of Crebri Technologies ERP are affected: ERP vers:all/* (CVE-2026-147536) CVSS Vendor Equipment v3 9.8 Crebri Technologies ERP 1 Vulnerability Weak Password Recovery Mechanism for Forgotten Password Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: India Vulnerabilities CVE-2026-147536 In all versions of Crebri ERP, an unauthenticated attacker can access the password reset token for any user allowing them to reset the password and takeover accounts. Read More 1 Affected Product Crebri Technologies ERP vers:all/* Product Status: known_affected Remediations No fix planned Crebri Technologies has not responded to requests to work with CISA to mitigate this vulnerability. Users of affected versions of ERP are invited to contact Crebri Technologies customer support for additional information. Additional Metrics Relevant CWE: CWE-640 Weak Password Recovery Mechanism for Forgotten Password CVSS Version Base Score Base Severity Vector String 3.1 9.8 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H 4.0 9.3 CRITICAL CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details Acknowledgments Abdullah Alannaz reported this vulnerability to CISA. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer to Avoiding Social Engineering and Phishing Attacks for more information on social engineering attacks. No known public exploitation specifically targeting these vulnerabilities has been reported to CISA at this time. Revision History Initial Release Date: 2026-12-17 Date Revision Summary 2026-12-17 1 Initial Publication Legal Notice and Terms of Use This product is provided subject to this Notification and this Privacy & Use policy. Tags Sector : Critical Manufacturing Sector Topics : Industrial Control System Vulne
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Crebri Technologies ERP
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-01
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to take over user accounts. The following versions of Crebri Technologies ERP are affected: ERP vers:all/* (CVE-2026-147536) CVSS Vendor Equipment v3 9.8 Crebri Technologies ERP 1 Vulnerability Weak Password Recovery Mechanism for Forgotten Password Background Critical Infrastructure Sectors: Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: India Vulnerabilities CVE-2026-147536 In all versions of Crebri ERP, an unauthenticated attacker can access the password reset token for any user allowing them to reset the password and takeover accounts. Read More 1 Affected Product Crebri Technologies ERP vers:all/* Product Status: known_affected Remediations No fix planned Crebri Technologies has not responded to requests to work with CISA to mitigate this vulnerability. Users of affected versions of ERP are invited to contact Crebri Technologies custome

### Cluster 1713d07911 — score 18

- Title: OFFIS DCMTK
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-01
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-125131, CVE-2026-44031

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, healthcare, manufacturing_industrial
- cve_ids: CVE-2026-125131, CVE-2026-44031
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: healthcare, critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-125131, CVE-2026-44031
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to trigger a memory leak or cause a denial-of-service condition. The following versions of OFFIS DCMTK are affected: Toolkit <3.6.9, <3.7.1 (CVE-2026-125131, CVE-2026-44031, CVE-2026-125131, CVE-2026-44031) CVSS Vendor Equipment v3 7.5 OFFIS DCMTK Toolkit 2 Vulnerabilities Out-of-bounds Read, Allocation of Resources Without Limits or Throttling Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-125131 Affected versions of DCMTK do not release previously allocated memory when an A-ASSOCIATE request contains duplicate User-Identity Negotiation sub-items. Because this data is processed before the association is accepted, a remote, unauthenticated attacker could trigger a memory leak during association parsing. Repeated requests could contribute to gradual memory cons
```

#### Full body

```
ICS Medical Advisory OFFIS DCMTK Release Date December 17, 2026 Alert Code ICSMA-26-351-01 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to trigger a memory leak or cause a denial-of-service condition. The following versions of OFFIS DCMTK are affected: Toolkit <3.6.9, <3.7.1 (CVE-2026-125131, CVE-2026-44031, CVE-2026-125131, CVE-2026-44031) CVSS Vendor Equipment v3 7.5 OFFIS DCMTK Toolkit 2 Vulnerabilities Out-of-bounds Read, Allocation of Resources Without Limits or Throttling Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-125131 Affected versions of DCMTK do not release previously allocated memory when an A-ASSOCIATE request contains duplicate User-Identity Negotiation sub-items. Because this data is processed before the association is accepted, a remote, unauthenticated attacker could trigger a memory leak during association parsing. Repeated requests could contribute to gradual memory consumption over time. Read More 2 Affected Products OFFIS DCMTK Toolkit <3.6.9 Product Status: known_affected Remediations Vendor fix The maintainer was notified of these vulnerabilities and has provided a fix. The fix is included in the latest commits. OFFIS DCMTK Toolkit <3.7.1 Product Status: known_affected Remediations Vendor fix The maintainer was notified of these vulnerabilities and has provided a fix. The fix is included in the latest commits. Additional Metrics Relevant CWE: CWE-125 Out-of-bounds Read CVSS Version Base Score Base Severity Vector String 3.1 5.3 MEDIUM CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:L 4.0 6.9 MEDIUM CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:L/SC:N/SI:N/SA:N View CVE Details CVE-2026-44031 Affected versions of DCMTK fail to limit the nesting depth of sequences within a DICOM dataset. A remote, unauthenticated attacker who can open an association to a DCMTK-based Storage SCP could send a specially crafted C-STORE dataset containing deeply nested sequences, causing recursive parsing to exhaust the process stack and terminate the service. Successful exploitation results in a denial-of-service condition. Read More 2 Affected Products OFFIS DCMTK Toolkit <3.6.9 Product Status: known_affected Remediations Vendor fix The maintainer was notified of these vulnerabilities and has provided a fix. OFFIS DCMTK Toolkit <3.7.1 Product Status: known_affected Remediations Vendor fix The maintainer was notified of these vulnerabilities and has provided a fix. Additional Metrics Relevant CWE: CWE-770 Allocation of Resources Without Limits or Throttling CVSS Version Base Score Base Severity Vector String 3.1 7.5 HIGH CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:N/I:N/A:H 4.0 8.7 HIGH CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:N/VI:N/VA:H/SC:N/SI:N/SA:N View CVE Details Acknowledgments Samuel Paschuan (4nt1) reported these vulnerabilities to CISA Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: OFFIS DCMTK
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-01
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to trigger a memory leak or cause a denial-of-service condition. The following versions of OFFIS DCMTK are affected: Toolkit <3.6.9, <3.7.1 (CVE-2026-125131, CVE-2026-44031, CVE-2026-125131, CVE-2026-44031) CVSS Vendor Equipment v3 7.5 OFFIS DCMTK Toolkit 2 Vulnerabilities Out-of-bounds Read, Allocation of Resources Without Limits or Throttling Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: Germany Vulnerabilities Expand All + CVE-2026-125131 Affected versions of DCMTK do not release previously allocated memory when an A-ASSOCIATE request contains duplicate User-Identity Negotiation sub-items. Because this data is processed before the association is accepted, a remote, unauthenticated attacker could trigger a memory leak during association parsing. Repeated requests could contribute to gradual memory cons

### Cluster a8cb2f03de — score 18

- Title: Netis Systems MW5360
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-06
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-144285

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, legal_professional, manufacturing_industrial
- cve_ids: CVE-2026-144285
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial, legal_professional
- cve_ids: CVE-2026-144285
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to take full control of the device, execute arbitrary commands, or disrupt network connectivity for connected systems. The following versions of Netis Systems MW5360 are affected: MW5360 Router <=V1.0.1.7563 (CVE-2026-144285) CVSS Vendor Equipment v3 10 Netis Systems MW5360 Router 1 Vulnerability Hidden Functionality Background Critical Infrastructure Sectors: Commercial Facilities, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities CVE-2026-144285 The affected product contains a hidden, undocumented function in its web management interface, which could allow an unauthenticated remote attacker to gain full administrative control of the device, execute arbitrary commands, and disrupt network connectivity. Read More 1 Affected Product Netis Systems MW5360 Router <=V1.0.1.7563 Product Status: known_affected Remediations None available Netis S
```

#### Full body

```
ICS Advisory Netis Systems MW5360 Release Date December 17, 2026 Alert Code ICSA-26-351-06 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to take full control of the device, execute arbitrary commands, or disrupt network connectivity for connected systems. The following versions of Netis Systems MW5360 are affected: MW5360 Router <=V1.0.1.7563 (CVE-2026-144285) CVSS Vendor Equipment v3 10 Netis Systems MW5360 Router 1 Vulnerability Hidden Functionality Background Critical Infrastructure Sectors: Commercial Facilities, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities CVE-2026-144285 The affected product contains a hidden, undocumented function in its web management interface, which could allow an unauthenticated remote attacker to gain full administrative control of the device, execute arbitrary commands, and disrupt network connectivity. Read More 1 Affected Product Netis Systems MW5360 Router <=V1.0.1.7563 Product Status: known_affected Remediations None available Netis Systems did not respond to CISA's request for coordination. Users are encouraged to reach out to Netis Systems for support. Additional Metrics Relevant CWE: CWE-912 Hidden Functionality CVSS Version Base Score Base Severity Vector String 3.1 10 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H 4.0 9.3 CRITICAL CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:L View CVE Details Acknowledgments Leandro Kogan reported this vulnerability to CISA Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer to Avoiding Social Engineering and Phishing Attacks for more information on social engineering attacks. No known public exploitation specifically targeting these vulnerabilities has been reported to CISA at this time. Revision History Initial Release Date: 2026-12-17 Date Revision Summary 2026-12-17 1 Initial Publication Legal Notice and Terms of Use This product is provided subject to this Notification and this Privacy & Use policy. Tags Sector : Commercial Facilities Sector
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Netis Systems MW5360
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-06
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to take full control of the device, execute arbitrary commands, or disrupt network connectivity for connected systems. The following versions of Netis Systems MW5360 are affected: MW5360 Router <=V1.0.1.7563 (CVE-2026-144285) CVSS Vendor Equipment v3 10 Netis Systems MW5360 Router 1 Vulnerability Hidden Functionality Background Critical Infrastructure Sectors: Commercial Facilities, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities CVE-2026-144285 The affected product contains a hidden, undocumented function in its web management interface, which could allow an unauthenticated remote attacker to gain full administrative control of the device, execute arbitrary commands, and disrupt network connectivity. Read More 1 Affected Product Netis Systems MW5360 Router <=V1.0.1.7563 Product Status: known_affected Remediations None available Netis S

### Cluster 738b70cb4b — score 18

- Title: LPD-MAX LPD-503
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-04
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-123793

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, legal_professional, manufacturing_industrial
- cve_ids: CVE-2026-123793
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial, legal_professional
- cve_ids: CVE-2026-123793
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to view and modify the device's network and Modbus configuration. The following versions of LPD-MAX LPD-503 are affected: LPD-503 vers:all/* (CVE-2026-123793) CVSS Vendor Equipment v3 9.8 LPD-MAX LPD-503 1 Vulnerability Exposed Dangerous Method or Function Background Critical Infrastructure Sectors: Critical Manufacturing, Chemical Countries/Areas Deployed: Worldwide Company Headquarters Location: Australia Vulnerabilities CVE-2026-123793 An unauthenticated attacker can fully view and modify the device's network and Modbus configuration through unprotected web-based interfaces. Read More 1 Affected Product LPD-MAX LPD-503 vers:all/* Product Status: known_affected Remediations None available LPD-MAX has not responded to requests to work with CISA to mitigate this vulnerability. Users of affected versions of LPD-503 are invited to contact LPD-MAX customer support for additional informa
```

#### Full body

```
ICS Advisory LPD-MAX LPD-503 Release Date December 17, 2026 Alert Code ICSA-26-351-04 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to view and modify the device's network and Modbus configuration. The following versions of LPD-MAX LPD-503 are affected: LPD-503 vers:all/* (CVE-2026-123793) CVSS Vendor Equipment v3 9.8 LPD-MAX LPD-503 1 Vulnerability Exposed Dangerous Method or Function Background Critical Infrastructure Sectors: Critical Manufacturing, Chemical Countries/Areas Deployed: Worldwide Company Headquarters Location: Australia Vulnerabilities CVE-2026-123793 An unauthenticated attacker can fully view and modify the device's network and Modbus configuration through unprotected web-based interfaces. Read More 1 Affected Product LPD-MAX LPD-503 vers:all/* Product Status: known_affected Remediations None available LPD-MAX has not responded to requests to work with CISA to mitigate this vulnerability. Users of affected versions of LPD-503 are invited to contact LPD-MAX customer support for additional information. Additional Metrics Relevant CWE: CWE-749 Exposed Dangerous Method or Function CVSS Version Base Score Base Severity Vector String 3.1 9.8 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H 4.0 9.3 CRITICAL CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details Acknowledgments Souvik Kandar reported this vulnerability to CISA. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer to Avoiding Social Engineering and Phishing Attacks for more information on social engineering attacks. No known public exploitation specifically targeting these vulnerabilities has been reported to CISA at this time. Revision History Initial Release Date: 2026-12-17 Date Revision Summary 2026-12-17 1 Initial Publication Legal Notice and Terms of Use This product is provided subject to this Notification and this Privacy & Use policy. Tags Sector : Chemical Sector , Critical Manufacturing Sector Topics : Industrial Control System Vulnerabilities , Industrial Control Systems Plea
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: LPD-MAX LPD-503
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-04
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an unauthenticated attacker to view and modify the device's network and Modbus configuration. The following versions of LPD-MAX LPD-503 are affected: LPD-503 vers:all/* (CVE-2026-123793) CVSS Vendor Equipment v3 9.8 LPD-MAX LPD-503 1 Vulnerability Exposed Dangerous Method or Function Background Critical Infrastructure Sectors: Critical Manufacturing, Chemical Countries/Areas Deployed: Worldwide Company Headquarters Location: Australia Vulnerabilities CVE-2026-123793 An unauthenticated attacker can fully view and modify the device's network and Modbus configuration through unprotected web-based interfaces. Read More 1 Affected Product LPD-MAX LPD-503 vers:all/* Product Status: known_affected Remediations None available LPD-MAX has not responded to requests to work with CISA to mitigate this vulnerability. Users of affected versions of LPD-503 are invited to contact LPD-MAX customer support for additional informa

### Cluster 93e1ac1465 — score 18

- Title: Escaping the Lean web editor's sandbox
- Source: Trail of Bits (offensive_vulnerability_research)
- Published: 2026-12-22T12:00:00+00:00
- Link: https://blog.trailofbits.com/2026/12/22/escaping-the-lean-web-editors-sandbox/
- Fetch status: ok
- Member count: 6
- Corroborating source count: 6
- Strong signals: OpenAI/ChatGPT

#### Cluster taxonomy (union across members)
- affected_products: Anthropic/Claude, OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_offensive_research, tier_1_primary_research, tier_2_operator, tier_4_news

#### Primary article taxonomy
- affected_products: OpenAI/ChatGPT
- content_type: news_report
- confidence_tier: tier_1_offensive_research

#### Summary

```
We found a sandbox escape bug in Lean’s web editor that allows one user’s session to read messages created in another user’s session, breaking the editor’s intended isolation. The issue was caused by a missing flag in the editor’s sandbox configuration, which affected the interprocess communication (IPC) message queue. Lean fixed the bug last month by adding --unshare-ipc to the web editor’s Bubblewrap configuration, giving each sandbox its own IPC namespace. If your team uses Lean or shares it with other systems that run untrusted code on shared infrastructure, define what sandboxed sessions are allowed to share and test whether they can access private resources. We discovered this bug during a one-week Patch the Planet campaign for the Lean Focused Research Organization (FRO), using OpenAI’s GPT-5.6 Sol (via Daybreak Blue) and GPT-5.6 Cyber (via Daybreak Red) to find bugs in Lean 4 and its associated infrastructure. The campaign yielded other bugs, too, including some affecting Lean’
```

#### Full body

```
Page content We found a sandbox escape bug in Lean’s web editor that allows one user’s session to read messages created in another user’s session, breaking the editor’s intended isolation. The issue was caused by a missing flag in the editor’s sandbox configuration, which affected the interprocess communication (IPC) message queue. Lean fixed the bug last month by adding --unshare-ipc to the web editor’s Bubblewrap configuration, giving each sandbox its own IPC namespace. If your team uses Lean or shares it with other systems that run untrusted code on shared infrastructure, define what sandboxed sessions are allowed to share and test whether they can access private resources. We discovered this bug during a one-week Patch the Planet campaign for the Lean Focused Research Organization (FRO), using OpenAI’s GPT-5.6 Sol (via Daybreak Blue) and GPT-5.6 Cyber (via Daybreak Red) to find bugs in Lean 4 and its associated infrastructure. The campaign yielded other bugs, too, including some affecting Lean’s runtime, infrastructure, and tooling, most of which are now fixed. Overall, the bugs show that checking a Lean proof and safely running Lean code are distinct tasks, and that a correct proof doesn’t guarantee the security of the environment running the code. A missing flag left sessions sharing IPC Lean is both a programming language and a proof assistant; its kernel checks proofs, while its runtime executes Lean programs. When a user opens the Lean browser editor on live.lean-lang.org , the server launches a Bubblewrap sandbox containing a Lean language server for the user’s session. The editor uses Bubblewrap to isolate sessions, but the protections it provides depend on how the editor configures it. We demonstrated a breach of isolation between sessions, but not access to the host or elevated privileges. During our investigation, we found that the Bubblewrap launch script omitted the --unshare-ipc flag. Without this flag, separate Lean sandbox sessions could inherit the same IPC namespace and modify each other’s IPC objects. Here’s how we investigated the shared IPC namespace: First, we opened a session on live.lean-lang.org . In the editor, we wrote an ELF binary file to /tmp/lw-send in the session’s sandbox. The ELF binary creates a System V message queue with owner-only read/write permissions and an identifying key, 0x4c574d32 (Figures 1 and 2). Although the queue’s read and write permissions were restricted to its owner, another session could still read messages from the queue. Figure 2 shows the decompiled ELF payload from figure 1, and its message is “ INTERCEPT_OK .” As shown in figure 1, we executed /tmp/lw-send and confirmed that the message was sent, with exit 0. Figure 1: Creating the message queue and sending the message Figure 2: Binary Ninja decompilation of the ELF payload from figure 1 Next, we opened another session and read /proc/sysvipc/msg , which lists the System V message queues visible in the shared IPC namespace. The queue had the same key as the one created in the first session: 1280789810 , the decimal form of 0x4c574d32 (Figures 2 and 3). We noted the queue’s msqid listed from reading /proc/sysvipc/msg . Figure 3: In another session, listing the message queues in the shared IPC namespace We opened another session and peeked at the message sent from the first session (figure 1) by specifying the msqid shown in figure 3. PEEK=0 confirms the read succeeded (figures 4 and 5). The printed message is the hexadecimal form of “ INTERCEPT_OK ”, the message we sent in figure 1. Figure 4: In a separate session, we use the msqid from figure 3 to read the message sent from figure 1. The printed message output is “INTERCEPT_OK” in hexadecimal form. Figure 5: Binary Ninja decompilation of the ELF payload from figure 4 Lean’s web editor was meant to keep sessions isolated. In our test, the shared IPC namespace let one session read a message from a queue created by another. This demonstrated that the sandbox had failed
```

#### Corroborating sources (6)

- **Trail of Bits** (offensive_vulnerability_research)
  - Title: Escaping the Lean web editor's sandbox
  - Published: 2026-12-22T12:00:00+00:00
  - Link: https://blog.trailofbits.com/2026/12/22/escaping-the-lean-web-editors-sandbox/
  - Summary: We found a sandbox escape bug in Lean’s web editor that allows one user’s session to read messages created in another user’s session, breaking the editor’s intended isolation. The issue was caused by a missing flag in the editor’s sandbox configuration, which affected the interprocess communication (IPC) message queue. Lean fixed the bug last month by adding --unshare-ipc to the web editor’s Bubblewrap configuration, giving each sandbox its own IPC namespace. If your team uses Lean or shares it with other systems that run untrusted code on shared infrastructure, define what sandboxed sessions are allowed to share and test whether they can access private resources. We discovered this bug during a one-week Patch the Planet campaign for the Lean Focused Research Organization (FRO), using OpenAI’s GPT-5.6 Sol (via Daybreak Blue) and GPT-5.6 Cyber (via Daybreak Red) to find bugs in Lean 4 and its associated infrastructure. The campaign yielded other bugs, too, including some affecting Lean’
- **Malwarebytes Blog** (threat_research_primary)
  - Title: US states sue AI giants to force stronger safety measures
  - Published: 2026-12-17T15:38:00+00:00
  - Link: https://www.malwarebytes.com/blog/ai/2026/12/us-states-sue-ai-giants-to-force-stronger-safety-measures
  - Summary: Four US states want OpenAI, Anthropic, Google, Meta, and SpaceX to stop developing high-risk AI models until independent experts deem them safe.
- **AWS Security Blog** (cloud_identity_infrastructure)
  - Title: How AWS and OpenAI created a more secure training environment for frontier models
  - Published: 2026-12-17T17:00:02+00:00
  - Link: https://aws.amazon.com/blogs/security/how-aws-and-openai-created-a-more-secure-training-environment-for-frontier-models/
  - Summary: As AI models grow more capable, they get better at finding gaps in the environments built to contain them. OpenAI has described how a model can exploit a software flaw or misconfiguration to bypass security controls, and in one case gained limited access to the live internet through DNS during a training run. That makes […]
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: Reduce your AI spend and accelerate coding agent development with Spanner Graph
  - Published: 2026-12-18T21:30:00+00:00
  - Link: https://cloud.google.com/blog/products/databases/cut-ai-coding-agent-token-costs-with-code-graphs-on-spanner/
  - Summary: As AI coding agents become more central to software development, enterprise teams scaling them across large codebases face rising token costs. AI agents aren’t always spending tokens to do valuable work. Too often, agents spend tokens on inefficient, multi-turn file scanning just to find the right code. To address this, we are introducing Spanner code graph (SpannerCG), an open-source code-graph indexer and MCP tool. Based on benchmarks with large multi-file repositories, SpannerCG allows AI coding agents to use up to 50% fewer tokens and make up to 65% fewer tool calls. SpannerCG builds code graphs of your repositories on Spanner, providing agents with precise code navigation and impact analysis through deterministic search and graph traversals. It connects natively via Model Context Protocol (MCP) to tools like Claude Code, Google Antigravity, and OpenAI Codex, keeping your source files entirely in your environment while storing graph metadata in your private Spanner instance. Settin
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: OpenAI’s New GPT-6.2 Cyber Finds and Patches Flaws Without Source Code
  - Published: 2026-12-22T13:47:29+00:00
  - Link: https://www.securityweek.com/openais-new-gpt-6-2-cyber-finds-and-patches-flaws-without-source-code/
  - Summary: GPT-6.2 Cyber can reverse engineer compiled software and firmware to find vulnerabilities, build exploits, and craft patches. The post OpenAI’s New GPT-6.2 Cyber Finds and Patches Flaws Without Source Code appeared first on SecurityWeek .
- **Help Net Security** (cyber_news_breach_reporting)
  - Title: OpenAI’s GPT-6.2 Cyber finds and fixes vulnerabilities without source code
  - Published: 2026-12-22T09:30:18+00:00
  - Link: https://www.helpnetsecurity.com/2026/12/22/openai-gpt-6-2-cyber/
  - Summary: OpenAI introduced GPT-6.2 Cyber, an AI model designed to discover software vulnerabilities, develop patches, and test whether attackers can bypass them, even without access to the original source code. The model is available to select Daybreak Red customers. Vulnerability discovery and patching According to OpenAI’s evaluations, GPT-6.2 Cyber and GPT-6.3 Astra outperformed previous models in cybersecurity tasks. In ExploitBench Plus, which tests whether models can exploit a known vulnerability to execute arbitrary code within the … More → The post OpenAI’s GPT-6.2 Cyber finds and fixes vulnerabilities without source code appeared first on Help Net Security .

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

### Cluster d992955231 — score 16

- Title: Vulnerabilities in Sylius software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-22T11:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-144751/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-144751, CVE-2026-151211, CVE-2026-151215

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-144751, CVE-2026-151211, CVE-2026-151212, CVE-2026-151213, CVE-2026-151215
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- cve_ids: CVE-2026-144751, CVE-2026-151211, CVE-2026-151215, CVE-2026-151212, CVE-2026-151213
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 6 vulnerabilities (CVE-2026-144751 and from CVE-2026-151211 to CVE-2026-151215) found in Sylius software.
```

#### Full body

```
Vulnerabilities in Sylius software 22 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-144751 Publication date 22 December 2026 Vendor Sylius Product Sylius Vulnerable versions From 2.1.8 through 2.1.18 From 2.2.0 to 2.2.15 From 2.3.0 to 2.3.5 Vulnerability type (CWE) Improper neutralization of input during web page generation ('cross-site scripting') ( CWE-79 ) Report source Report to CERT Polska CVE ID CVE-2026-151211 Publication date 22 December 2026 Vendor Sylius Product Sylius MCP Server Plugin Vulnerable versions From 0.3.0 to 0.4.0 Vulnerability type (CWE) Server-Side request forgery (SSRF) ( CWE-918 ) Report source Report to CERT Polska CVE ID CVE-2026-151212 Publication date 22 December 2026 Vendor Sylius Product Sylius Admin MCP Server Plugin Vulnerable versions From 0.1.0 to 0.2.2 Vulnerability type (CWE) Improper neutralization of input during web page generation ('cross-site scripting') ( CWE-79 ) Report source Report to CERT Polska CVE ID CVE-2026-151213 Publication date 22 December 2026 Vendor Sylius Product Sylius Admin MCP Server Plugin Vulnerable versions From 0.1.0 to 0.2.2 Vulnerability type (CWE) URL redirection to untrusted site ('open redirect') ( CWE-601 ) Report source Report to CERT Polska CVE ID CVE-2026-151214 Publication date 22 December 2026 Vendor Sylius Product Sylius Mollie Plugin Vulnerable versions All before 2.2.10 From 3.0.0 to 3.3.7 From 3.4.0 to 3.4.2 From 3.5.0 to 3.5.2 From 3.6.0 to 3.6.1 Vulnerability type (CWE) Authorization bypass through User-Controlled key ( CWE-639 ) Report source Report to CERT Polska CVE ID CVE-2026-151215 Publication date 22 December 2026 Vendor Sylius Product SyliusGridBundle Vulnerable versions All before 1.16.3 From 1.17.0-ALPHA.1 to 1.17.0-ALPHA.2 Vulnerability type (CWE) Improper neutralization of special elements used in an SQL command ('SQL injection') ( CWE-89 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in Sylius software and participated in coordination of their disclosure. The vulnerability CVE-2026-144751 : Sylius is vulnerable to Stored Cross-Site Scripting in the admin panel's taxon tree. A taxon name containing malicious HTML/JavaScript is improperly processed and injected into an HTML title attribute without neutralization. An authenticated administrator can create a taxon whose name contains a malicious payload. When another administrator interacts with the infected taxon tree element, the injected JavaScript executes in the context of the victim's administrator session, potentially enabling administrative operations on behalf of the logged-in victim. This issue was fixed in version 2.2.15 and 2.3.5. Versions of the 2.1.x series (starting from 2.1.8) are vulnerable and will not receive a patch. The vulnerability CVE-2026-151211 : Sylius MCP Server Plugin is vulnerable to Server-Side Request Forgery (SSRF) in its MCP endpoint. The plugin builds the Sylius Shop API address from the Host header of incoming requests and follows returned image URLs without restricting the destination. An unauthenticated remote attacker can make the server send requests to a destination of their choice and read the responses, leading to disclosure of information from internal systems. With the default settings the attacker chooses the port on local host names ( localhost , 127.0.0.1 , [::1] ). When the allowed hosts check is disabled or a forwarded host header is trusted, the attacker chooses any host, including other containers and metadata endpoints. This issue was fixed in version 0.4.0. The vulnerability CVE-2026-151212 : Sylius Admin MCP Server Plugin is vulnerable to Stored Cross-Site Scripting in its administration panel. The plugin allows MCP clients to register themselves but the redirect URIs submitted at registration are stored without validation. An unauthenticated attacker can register a client with a javascript: redirect URI and get a signed-in administrator to op
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in Sylius software
  - Published: 2026-12-22T11:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-144751/
  - Summary: CERT Polska has received a report about 6 vulnerabilities (CVE-2026-144751 and from CVE-2026-151211 to CVE-2026-151215) found in Sylius software.

### Cluster a7b0b07d0c — score 16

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

### Cluster 082e542f1f — score 16

- Title: Vulnerability in Oracle OpenJDK (Java4Shell) Affecting Cisco Products: November 2026
- Source: Cisco PSIRT (vendor_security_advisories)
- Published: 2026-12-16T16:44:54+00:00
- Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerability%20in%20Oracle%20OpenJDK%20(Java4Shell)%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-114938

#### Cluster taxonomy (union across members)
- affected_industries: telecommunications
- cve_ids: CVE-2026-114938
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- affected_industries: telecommunications
- cve_ids: CVE-2026-114938
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
On November 17, 2026, Oracle announced the availability of fixes for a vulnerability in OpenJDK that could lead to remote code execution identified by CVE-2026-114938. The vulnerability affects OpenJDK Java 17.0.6 and later on x86-64 platforms when processing Base64 encoded content. For more information, see the Oracle Critical Security Patch Update Advisory - November 2026 and the OpenJDK Vulnerability Advisory: 2026/11/17 . For additional information, see the Talos blog post: Talos Threat Advisory CVE-2026-114938: Critical vulnerability in OpenJDK JAVA Important : If a product is not listed within this advisory, Cisco's review indicates that the product is not affected by this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z <br/>Security Impact Rating: High <br/>CVE: CVE-2026-114938
```

#### Full body

```
Home / Cisco Security / Security Advisories Cisco Security Advisory Vulnerability in Oracle OpenJDK (Java4Shell) Affecting Cisco Products: November 2026 High Advisory ID: cisco-sa-nov2026-java-rce-eCa6ss9z First Published: 2026 November 18 16:00 GMT Last Updated: 2026 December 16 16:44 GMT Version 1.7: Final Workarounds: Yes CVE-2026-114938 CVE-2026-114938 Download CSAF Email Summary On November 17, 2026, Oracle announced the availability of fixes for a vulnerability in OpenJDK that could lead to remote code execution identified by CVE-2026-114938. The vulnerability affects OpenJDK Java 17.0.6 and later on x86-64 platforms when processing Base64 encoded content. For more information, see the Oracle Critical Security Patch Update Advisory - November 2026 and the OpenJDK Vulnerability Advisory: 2026/11/17 . For additional information, see the Talos blog post: Talos Threat Advisory CVE-2026-114938: Critical vulnerability in OpenJDK JAVA Important : If a product is not listed within this advisory, Cisco's review indicates that the product is not affected by this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z Affected Products Cisco has investigated its product line to determine which products may be affected by this vulnerability. If Cisco determined that a product is affected by this vulnerability, the first fixed releases will be listed in the following table. If a future release date is indicated, the date provided represents an estimate based on all information known to Cisco as of the Last Updated date at the top of the advisory. Availability dates are subject to change based on a number of factors, including satisfactory testing results and delivery of other priority features and fixes. For more information, see the associated Cisco bug ID(s). Status of Cisco Priority Products The following table lists Cisco priority products and the status of the investigation into the impact of the vulnerability that is described in this advisory. Cisco Product Status or Bug ID Fixed Release Information Catalyst Center Not affected (CSCwx86774) - Catalyst SD-WAN Controller Not affected - Catalyst SD-WAN Manager Not affected - Catalyst SD-WAN Validator Not affected - Identity Services Engine (ISE) Not affected - IOS XE Software Not affected - IOS XR Software Not affected - Nexus Dashboard Not affected - NX-OS Software Not affected - Secure Firewall Adaptive Security Appliance (ASA) Software Not affected - Secure Firewall Management Center (FMC) Software Not affected - Secure Firewall Threat Defense (FTD) Software Not affected - UCS Central Software Not affected - UCS Director Not affected - Status of Affected Cisco Products The following table lists the Cisco products that are affected by the vulnerability that is described in this advisory. This table will be updated as additional information becomes available. Important: This table lists only Cisco products and services that are known to include the affected software component. Cisco Product Status or Bug ID Fixed Release Information Cable Devices Smart PHY CSCwx86830 27.1 (Mar 2027) Collaboration and Social Media Connected Mobile Experiences CSCwx86808 11.2 (TBD) Network and Content Security Devices Secure Network Analytics CSCwx91710 CSCwx91711 Patches are planned for releases 7.6.1, 7.6.0, and 7.5.3. Patch release date TBD. Secure Workload CSCwx86788 4.1 (Feb 2027) Network Management and Provisioning Cisco IQ Virtual Appliance CSCwx86800 1.3.2 (Dec 2026) Crosswork Assurance User Experience Affected Release no. TBD Crosswork Hierarchical Controller CSCwx86793 Release no. TBD Crosswork Workflow Manager Affected 3.0 (Dec 2026) License (Smart Software Manager) On-Prem CSCwx86829 10-202701 (Feb 2027) Native Broadband Network Gateway (cnBNG) CSCwx86764 2027.01 (TBD) Optical Network Planner CSCwx86809 - Affects releases 26.4.1 and later only 27.2.1 (TBD) Optical N
```

#### Corroborating sources (1)

- **Cisco PSIRT** (vendor_security_advisories)
  - Title: Vulnerability in Oracle OpenJDK (Java4Shell) Affecting Cisco Products: November 2026
  - Published: 2026-12-16T16:44:54+00:00
  - Link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z?vs_f=Cisco%20Security%20Advisory%26vs_cat=Security%20Intelligence%26vs_type=RSS%26vs_p=Vulnerability%20in%20Oracle%20OpenJDK%20(Java4Shell)%20Affecting%20Cisco%20Products:%20November%202026%26vs_k=1
  - Summary: On November 17, 2026, Oracle announced the availability of fixes for a vulnerability in OpenJDK that could lead to remote code execution identified by CVE-2026-114938. The vulnerability affects OpenJDK Java 17.0.6 and later on x86-64 platforms when processing Base64 encoded content. For more information, see the Oracle Critical Security Patch Update Advisory - November 2026 and the OpenJDK Vulnerability Advisory: 2026/11/17 . For additional information, see the Talos blog post: Talos Threat Advisory CVE-2026-114938: Critical vulnerability in OpenJDK JAVA Important : If a product is not listed within this advisory, Cisco's review indicates that the product is not affected by this vulnerability. This advisory is available at the following link: https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-nov2026-java-rce-eCa6ss9z <br/>Security Impact Rating: High <br/>CVE: CVE-2026-114938

### Cluster 0159692207 — score 16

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

### Cluster 0059bc572f — score 16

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

### Cluster 23afc70880 — score 16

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

### Cluster 18b9e3fc65 — score 16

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

### Cluster 513d494b0b — score 16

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

### Cluster f08ad0e83c — score 16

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

### Cluster ee11231d13 — score 16

- Title: Chromium CVE-2026-141908: Use after free in FedCM in Google Chrome
- Source: Microsoft Security Update Guide (vendor_security_advisories)
- Published: 2026-12-22T16:00:00+00:00
- Link: https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141908
- Fetch status: ok
- Member count: 72
- Corroborating source count: 1
- Strong signals: CVE-2026-141908

#### Cluster taxonomy (union across members)
- cve_ids: CVE-2026-141702, CVE-2026-141908, CVE-2026-153096, CVE-2026-153097, CVE-2026-153119, CVE-2026-153120, CVE-2026-153121, CVE-2026-153122, CVE-2026-153123, CVE-2026-153200, CVE-2026-153201, CVE-2026-153202, CVE-2026-153203, CVE-2026-153204, CVE-2026-153205, CVE-2026-153206, CVE-2026-153208, CVE-2026-153209, CVE-2026-153210, CVE-2026-153211, CVE-2026-153212, CVE-2026-153213, CVE-2026-153214, CVE-2026-153215, CVE-2026-153216, CVE-2026-153217, CVE-2026-153218, CVE-2026-153219, CVE-2026-153220, CVE-2026-153221, CVE-2026-153222, CVE-2026-153223, CVE-2026-153224, CVE-2026-153225, CVE-2026-153228, CVE-2026-153229, CVE-2026-153230, CVE-2026-153231, CVE-2026-153232, CVE-2026-153234, CVE-2026-153235, CVE-2026-153236, CVE-2026-153237, CVE-2026-153238, CVE-2026-153239, CVE-2026-153240, CVE-2026-153241, CVE-2026-153242, CVE-2026-153243, CVE-2026-153244, CVE-2026-153288, CVE-2026-153289, CVE-2026-153290, CVE-2026-153291, CVE-2026-153292, CVE-2026-153293, CVE-2026-153294, CVE-2026-153295, CVE-2026-153296, CVE-2026-153297, CVE-2026-153298, CVE-2026-153301, CVE-2026-155242, CVE-2026-155244, CVE-2026-155247, CVE-2026-155248, CVE-2026-155250, CVE-2026-155251, CVE-2026-155252, CVE-2026-155255, CVE-2026-155256, CVE-2026-155257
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

### Cluster 9b7ce634dc — score 16

- Title: How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat
- Source: Elastic Security Labs (detection_response_operations)
- Published: 2026-12-16T15:30:00+00:00
- Link: https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: Kubernetes

#### Cluster taxonomy (union across members)
- threat_categories: zero_day
- affected_products: Kubernetes
- urgency_signals: zero_day
- content_type: news_report
- confidence_tier: tier_2_operator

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

#### Corroborating sources (2)

- **Elastic Security Labs** (detection_response_operations)
  - Title: How the Elastic InfoSec team collects Linux security telemetry from 2 million containers a day with Auditbeat
  - Published: 2026-12-16T15:30:00+00:00
  - Link: https://www.elastic.co/security-labs/blog/auditbeat-linux-cloud-server-monitoring
  - Summary: The Auditbeat detections our SIEM runs, the zero day they caught, how our SRE teams deploy it on Kubernetes and Terraform, and a starter config you can run on your own Linux servers.
- **Google Cloud Security** (cloud_identity_infrastructure)
  - Title: 1M sandboxes in under 28 seconds: Scaling Agent Substrate on GKE for RL
  - Published: 2026-12-17T17:00:00+00:00
  - Link: https://cloud.google.com/blog/topics/ai-infrastructure/scaling-agent-substrate-on-gke-1m-rl-sandboxes-in-28s/
  - Summary: In agentic reinforcement learning (RL), a model doesn’t just predict the next token, it learns by doing. At every training step, the model runs thousands of parallel trial-and-error attempts (rollouts), and each rollout needs its own isolated sandbox to write code, call tools, and run unit tests that produce the pass/fail reward signal. In synchronous RL post-training, the trainer waits on those rollouts before updating weights; in asynchronous pipelines, slow sandboxes leave rollouts stale or force them to be dropped. Either way, launching sandboxes fast and minimizing tail overhead is essential to keeping expensive fleets of GPU and TPU accelerators busy. To help, today we are expanding Agent Substrate on Google Kubernetes Engine (GKE) for large-scale agentic RL and evaluations. Built on the isolated, open-source Cloud Native Computing Foundation (CNCF) Sandbox agent runtime , we are introducing env-rl , an RL rollout stack built on Substrate. Together, they bring million-sandbox sca

### Cluster 648d098220 — score 15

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

### Cluster c895223185 — score 15

- Title: Apple security advisory (AV26-1294)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-22T14:23:57+00:00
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
Apple security advisory (AV26-1294) Serial Number: AV26-1294 Date: December 22, 2026 As of December 21, 2026, Apple is affected by vulnerabilities in the following products: IOS and iPadOS Prior to 27.3.1 iPadOS 2 Prior to 6.7.5 IOS and iPadOS Prior to 18.7.13 iPadOS Prior to 17.7.12 macOS Golden Gate Prior to 27.3.1 macOS Tahoe Prior to 26.7.5 macOS Sequoia Prior to 15.8.5 macOS Sonoma 1 Prior to 4.8.10 tvOS Prior to 27.3.1 watchOS Prior to 27.3.1 watchOS Prior to 26.6.2 visionOS Prior to 27.3.1 Safari Prior to 27.3.1 HomeView Software Prior to 27.3.1 HomePod Software Prior to 27.3.1 Apple indicates that CVE-2026-145459 is exploited in the wild. The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available. Apple security releases Date modified: 2026-12-22
```

#### Corroborating sources (1)

- **Canadian Centre for Cyber Security** (government_authoritative)
  - Title: Apple security advisory (AV26-1294)
  - Published: 2026-12-22T14:23:57+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1294

### Cluster 8eb75913e1 — score 15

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

### Cluster 0825aae48a — score 15

- Title: NemesIIS
- Source: Intel 471 (ransomware_ecrime_financial_crime)
- Published: 2026-12-17T20:58:54+00:00
- Link: https://www.intel471.com/blog/emerging-threat-nemesiis
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage
- affected_industries: financial_services, government, healthcare, manufacturing_industrial
- cve_ids: CVE-2026-142748
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Primary article taxonomy
- threat_categories: apt_espionage
- affected_industries: healthcare, financial_services, government, manufacturing_industrial
- cve_ids: CVE-2026-142748
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_2_operator

#### Summary

```
NemesIIS is a critical unauthenticated remote code execution vulnerability affecting Microsoft ASP.NET on .NET Framework running under Internet Information Services (IIS), publicly disclosed on December 8, 2026, with a CVSS score of 9.8. The vulnerability stems from improper handling of attacker-controlled input within the ASP.NET dynamic compilation pipeline, allowing malicious actors to execute arbitrary code through a specially crafted HTTP request without authentication or user interaction.
```

#### Full body

```
NemesIIS Dec 17, 2026 Threat Overview - NemesIIS NemesIIS (CVE-2026-142748) is a critical unauthenticated remote code execution vulnerability affecting Microsoft ASP.NET on .NET Framework running under Internet Information Services (IIS), publicly disclosed on December 8, 2026, with a CVSS score of 9.8. The vulnerability stems from improper handling of attacker-controlled input within the ASP.NET dynamic compilation pipeline, allowing malicious actors to execute arbitrary code through a specially crafted HTTP request without authentication or user interaction. Given the widespread adoption of Microsoft IIS, the vulnerability presents a global risk to industries such as government, healthcare, financial services, technology, and manufacturing, although specific geographic and industry-focused targeting has not been established. Furthermore, researchers observed active exploitation within one day of public disclosure, with activity reported as of December 10, 2026, impacting more than 3,157 servers across approximately 2,863 organizations. Download the Emerging Threat Report Related Articles Emerging Threats // Dec 17, 2026 ARTEX Update Six new Azure-focused hunts, developed through the analysis of observed ARTEX activity, have been added, and three hunts have been newly tagged to ARTEX. Emerging Threats // Nov 16, 2026 ARTEX ARTEX is an open-source, AI-driven offensive framework originally observed in July 2026 that has been increasingly weaponized by financially motivated and espionage-oriented threat actors. Emerging Threats // Jul 15, 2026 QuimaRAT QuimaRAT is a newly identified Java-based Remote Access Trojan (RAT) that is being marketed under a Malware-as-a-Service (MaaS) model, and providing threat actors with a cross-platform remote access framework capable of targeting Windows, Linux, and macOS systems.
```

#### Corroborating sources (1)

- **Intel 471** (ransomware_ecrime_financial_crime)
  - Title: NemesIIS
  - Published: 2026-12-17T20:58:54+00:00
  - Link: https://www.intel471.com/blog/emerging-threat-nemesiis
  - Summary: NemesIIS is a critical unauthenticated remote code execution vulnerability affecting Microsoft ASP.NET on .NET Framework running under Internet Information Services (IIS), publicly disclosed on December 8, 2026, with a CVSS score of 9.8. The vulnerability stems from improper handling of attacker-controlled input within the ASP.NET dynamic compilation pipeline, allowing malicious actors to execute arbitrary code through a specially crafted HTTP request without authentication or user interaction.

### Cluster 6c15c422db — score 15

- Title: Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks
- Source: The Hacker News (cyber_news_breach_reporting)
- Published: 2026-12-22T02:39:40+00:00
- Link: https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html
- Fetch status: ok
- Member count: 3
- Corroborating source count: 3
- Strong signals: CVE-2026-145459

#### Cluster taxonomy (union across members)
- threat_categories: mfa_bypass, zero_day
- affected_industries: education
- affected_products: Anthropic/Claude, Apple iOS/macOS, OpenAI/ChatGPT
- cve_ids: CVE-2010-1802, CVE-2011-0228, CVE-2026-114015, CVE-2026-145443, CVE-2026-145459
- urgency_signals: zero_day
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news

#### Primary article taxonomy
- threat_categories: zero_day, mfa_bypass
- affected_industries: education
- affected_products: Apple iOS/macOS, Anthropic/Claude, OpenAI/ChatGPT
- cve_ids: CVE-2026-145459, CVE-2026-145443, CVE-2026-114015, CVE-2010-1802, CVE-2011-0228
- urgency_signals: zero_day
- content_type: vulnerability_disclosure
- confidence_tier: tier_4_news

#### Summary

```
Apple on Monday released a new version of iOS and iPadOS to address a security flaw that it said may have been exploited in sophisticated attacks. The vulnerability, tracked as CVE-2026-145459 (CVSS score: 7.0), impacts MobileBackup and could allow arbitrary code execution when processing a maliciously crafted SQLite database. The iPhone maker said the issue was addressed by restricting
```

#### Full body

```
Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks  Ravie Lakshmanan  Dec 22, 2026 Mobile Security / Vulnerability Apple on Monday released a new version of iOS and iPadOS to address a security flaw that it said may have been exploited in sophisticated attacks. The vulnerability, tracked as CVE-2026-145459 (CVSS score: 7.0), impacts MobileBackup and could allow arbitrary code execution when processing a maliciously crafted SQLite database. The iPhone maker said the issue was addressed by restricting folders where SQLite databases are processed during backup. "Apple is aware of a report that this issue may have been exploited in an extremely sophisticated attack against specific targeted individuals on versions of iOS before iOS 27.3," the company said. Maddie Stone of OpenAI and Bill Marczak of The Citizen Lab at The University of Toronto's Munk School have been credited with discovering and reporting the flaw. Although Apple has not disclosed any specifics about these attacks, the fact that it was reported by the Citizen Lab suggests that the security hole may have been exploited as part of mercenary spyware attacks targeting civil society members. Also addressed by Apple in iOS 27.3.1, iPadOS 27.3.1, macOS Golden Gate 27.3.1, and Safari 27.3.1 is a flaw in WebKit (CVE-2026-145443, CVSS score: 6.5) that could be exploited by a website to determine a user's IP address with Private Relay turned on. The patch resolves the vulnerability that security researchers Talal Haj Bakry and Tommy Mysk revealed last week. The defect, originally patched in iOS 26.6.1 and macOS 26.6.2 earlier this August, resurfaced with the release of iOS 27.3 last week. "The IP leak is fixed in iOS 27.3.1 as Apple mentioned in the security release notes," Mysk told The Hacker News via email. "However, the DNS prefetch requests still leak the iPhone's DNS settings." The third vulnerability patched by Apple relates to a certificate validation issue in BoringSSL (CVE-2026-114015, CVSS score: 8.1) that an attacker in a privileged network position can exploit to intercept network traffic. The tech giant said the flaw was addressed with improved certificate validation. Multiple security teams and researchers, including Substrate, Jeffrey Crowell with OpenAI Codex Security, Tyler Nighswander with Anthropic Research, and Katherine Joan Leaver, have been acknowledged for reporting the bug. The issue has been patched across all of Apple's products - iOS 27.3.1 and iPadOS 27.3.1 iPadOS 26.7.5 iOS 18.7.13 and iPadOS 18.7.13 iPadOS 17.7.12 macOS Golden Gate 27.3.1 macOS Tahoe 26.7.5 macOS Sequoia 15.8.5 macOS Sonoma 14.8.10 watchOS 27.3.1 tvOS 27.3.1 visionOS 27.3.1 Safari 27.3.1 HomePod Software 27.3.1 HomeView Software 27.3.1 Security researcher and Supernetworks founder Alex Radocea said that CVE-2026-114015 joins a number of other flaws in Apple iOS and macOS that could open the door to adversary-in-the-middle (AitM) attacks. These include CVE-2010-1802 , CVE-2011-0228 , and CVE-2014-1266 (aka Goto Fail ). CVE-2010-1802, rooted in the macOS libsecurity component, relates to an issue in the handling of certificate host names that could have allowed an attacker in a privileged network position and who can obtain a domain name that differs only in the last characters from the name of a legitimate domain to impersonate hosts in that domain. "For host names containing three or more components, the last characters are not properly compared," Apple noted at the time. "In the case of a name containing exactly three components, only the last character is not checked. For example, if an attacker in a privileged network position could obtain a certificate for www.example.con, the attacker can impersonate www.example.com." CVE-2011-0228, also described as a certificate chain validation issue, stemmed from Apple's incorrect handling of X.509 certificates. As a result, an attacker with a privileged network position could have captured or
```

#### Corroborating sources (3)

- **The Hacker News** (cyber_news_breach_reporting)
  - Title: Apple Patches iPhone Zero-Day Vulnerability Suspected of Exploitation in Targeted Attacks
  - Published: 2026-12-22T02:39:40+00:00
  - Link: https://thehackernews.com/2026/12/apple-patches-iphone-zero-day.html
  - Summary: Apple on Monday released a new version of iOS and iPadOS to address a security flaw that it said may have been exploited in sophisticated attacks. The vulnerability, tracked as CVE-2026-145459 (CVSS score: 7.0), impacts MobileBackup and could allow arbitrary code execution when processing a maliciously crafted SQLite database. The iPhone maker said the issue was addressed by restricting
- **SecurityWeek** (cyber_news_breach_reporting)
  - Title: Apple Resolves iOS Zero-Day Linked to Highly Targeted Attack
  - Published: 2026-12-22T07:06:58+00:00
  - Link: https://www.securityweek.com/apple-resolves-ios-zero-day-linked-to-highly-targeted-attack/
  - Summary: OpenAI’s new GPT-6.2 Cyber model assisted the investigation into CVE-2026-145459, a flaw that can lead to arbitrary code execution. The post Apple Resolves iOS Zero-Day Linked to Highly Targeted Attack appeared first on SecurityWeek .
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: Apple Fixes Exploited iPhone Zero-Day and Serious TLS Security Flaw
  - Published: 2026-12-22T11:54:05+00:00
  - Link: https://securityaffairs.com/206148/hacking/apple-fixes-exploited-iphone-zero-day-and-serious-tls-security-flaw.html
  - Summary: Apple fixes an exploited iPhone zero-day, a serious TLS certificate validation flaw and a recurring Private Relay IP leak. Apple released new versions of iOS and iPadOS to address a security flaw it says attackers may have already used in sophisticated attacks. The bug, CVE-2026-145459, carries a CVSS score of 7.0 and lives in MobileBackup. […]

### Cluster 746511eb21 — score 15

- Title: Vite CVE-2026-140097: Dev Server Flaw Lets Attackers Run Code and Steal Developer Credentials
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-15T20:16:42+00:00
- Link: https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
- Fetch status: ok
- Member count: 2
- Corroborating source count: 2
- Strong signals: CVE-2026-140097

#### Cluster taxonomy (union across members)
- threat_categories: active_exploitation, phishing_social_eng, web_shell_backdoor
- affected_products: Anthropic/Claude, Apple iOS/macOS, npm
- cve_ids: CVE-2026-140097
- urgency_signals: actively_exploited, preauth_unauth
- content_type: news_report, vulnerability_disclosure
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: web_shell_backdoor, active_exploitation
- affected_products: npm, Anthropic/Claude
- cve_ids: CVE-2026-140097
- urgency_signals: actively_exploited, preauth_unauth
- content_type: vulnerability_disclosure
- confidence_tier: tier_5_chatter

#### Summary

```
Vite 6.4.6, 7.3.8 and 8.x releases fix a dev server flaw that attackers are using to run code and steal AI coding tool and cloud credentials. See what we reproduced in our lab, why the Rolldown version decides exposure on Vite 8, and how to find, fix and hunt for it.
```

#### Full body

```
Back to Blog Threat Intel Vite CVE-2026-140097: Dev Server Flaw Lets Attackers Run Code and Steal Developer Credentials Vite 6.4.6, 7.3.8 and 8.x releases fix a dev server flaw that attackers are using to run code and steal AI coding tool and cloud credentials. See what we reproduced in our lab, why the Rolldown version decides exposure on Vite 8, and how to find, fix and hunt for it. Venkata Gopi Yamparala View LinkedIn December 15, 2026 Share on X Share on X Share on LinkedIn Share on Facebook Follow our RSS feed Table of Contents Loading nav... On November 10, 2026, the Vite team published GHSA-p4f5-76q4-ffq7 , a critical flaw in the Vite development server, now tracked as CVE-2026-140097. Fixed releases were already on npm the day before. Anyone who can reach a dev server started with --host or server.host can read files outside the project and run code as the developer who started it, with no login and no user interaction. On Vite 8 the vulnerable code ships in the rolldown package, so the Rolldown version in a project's lockfile, not only the Vite version, decides whether it is exposed. The flaw is being exploited. CISA added it to its Known Exploited Vulnerabilities catalog on December 11. Unit 42 documented a chain that ends in a Havoc implant on Windows, and Lupovis documented an in-memory backdoor that collects Claude Code, Codex and Antigravity logins, SSH keys and cloud credentials. In our lab, unauthenticated requests to Vite 7.3.7 read a planted Claude Code credential file and ran a shell command as the developer user; Vite 7.3.8 blocked both. At a glance CVE: CVE-2026-140097, Vite advisory GHSA-p4f5-76q4-ffq7 Severity: Critical, CVSS v4 9.1. CWE-116, improper encoding or escaping of output Component: the Vite dev server ( vite , vite dev ). On Vite 8, the resolver plugin inside Rolldown Impact: an unauthenticated attacker can read files outside server.fs.allow and run code as the user who started the dev server Affected: vite 4.0.0 to 6.4.5, 7.0.0 to 7.3.7, 8.0.0 to 8.1.6, 8.2.0 to 8.2.4, and 8.3.0 to 8.3.6; vite-plus up to 1.5.0 Fixed: vite 6.4.6, 7.3.8, 8.1.7, 8.2.6, and 8.3.7; vite-plus 1.5.1; rolldown 1.1.7, 1.2.18, and 1.3.1. The advisory names Vite 8.2.5, which was never published to npm What the attacker needs: network access to the port (5173 by default) of a dev server started with --host or server.host . In our lab, vite preview --host was not affected Exploited in the wild: yes. Documented by Unit 42 on December 10 and Lupovis on December 13. Added to CISA's KEV catalog on December 11, 2026, with a December 14 due date; CISA's entry also calls for forensic triage How the Bug Works When you run vite or vite dev , Vite starts a Node.js HTTP server that compiles your source files on request and sends them to the browser. It is meant for one developer's browser, and by default it listens only on localhost . The Vite documentation says that setting server.host to 0.0.0.0 or true makes it "listen on all addresses, including LAN and public addresses". The --host flag does the same from the command line. The browser asks the dev server for modules by URL. URLs that begin with /@id/ carry a raw module ID, used for modules that are not files on disk. Vite calls these virtual modules: a plugin generates their JavaScript source as a string. Two of them are involved here: __vite-browser-external:<name> replaces a Node.js built-in (for example fs ) that browser code tried to import. It throws a helpful error if the page touches it. __vite-optional-peer-dep:<peer>:<parent> replaces a missing optional dependency and throws "Could not resolve …". In the vulnerable versions, Vite took the part of the URL after the prefix and pasted it, unescaped, into a JavaScript template string inside the generated module. In Vite 7.3.7 ( packages/vite/src/node/plugins/resolve.ts ), the browser-external stub is built like this: id = id.slice(browserExternalId.length + 1) return `export default new Proxy({}, { get(_, key) { throw new
```

#### Corroborating sources (2)

- **StepSecurity** (software_supply_chain)
  - Title: Vite CVE-2026-140097: Dev Server Flaw Lets Attackers Run Code and Steal Developer Credentials
  - Published: 2026-12-15T20:16:42+00:00
  - Link: https://www.stepsecurity.io/blog/vite-cve-2026-140097-dev-server-rce
  - Summary: Vite 6.4.6, 7.3.8 and 8.x releases fix a dev server flaw that attackers are using to run code and steal AI coding tool and cloud credentials. See what we reproduced in our lab, why the Rolldown version decides exposure on Vite 8, and how to find, fix and hunt for it.
- **Security Affairs** (cyber_news_breach_reporting)
  - Title: SECURITY AFFAIRS MALWARE NEWSLETTER ROUND 127
  - Published: 2026-12-20T14:38:23+00:00
  - Link: https://securityaffairs.com/206032/malware/security-affairs-malware-newsletter-round-127.html
  - Summary: Security Affairs Malware newsletter includes a collection of the best articles and research on malware in the international landscape Malware Newsletter StormBamboo Exploits a Disaster in Nepal for Targeted Spear Phishing Exploitation of CVE-2026-140097 Delivers Steganographic Rust Shellcode Loader Hidden in Embedded Chemistry Data Tables zotero-mcp-server Compromised: Malicious 0.18.1 and 0.18.2 Releases Target macOS and […]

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

### Cluster 37b1436739 — score 14

- Title: Vulnerabilities in ResourceSpace CMS software
- Source: CERT Poland (government_authoritative)
- Published: 2026-12-21T10:55:00+00:00
- Link: https://cert.pl/en/posts/2026/12/CVE-2026-133931/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-133931, CVE-2026-133933, CVE-2026-137790

#### Cluster taxonomy (union across members)
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-133931, CVE-2026-133932, CVE-2026-133933, CVE-2026-137790
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: vulnerability_disclosure
- cve_ids: CVE-2026-133931, CVE-2026-133933, CVE-2026-137790, CVE-2026-133932
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
CERT Polska has received a report about 4 vulnerabilities (from CVE-2026-133931 to CVE-2026-133933 and CVE-2026-137790) found in ResourceSpace CMS software.
```

#### Full body

```
Vulnerabilities in ResourceSpace CMS software 21 December 2026 | CERT Polska | #vulnerability , #warning , #cve CVE ID CVE-2026-133931 Publication date 21 December 2026 Vendor ResourceSpace Product ResourceSpace CMS Vulnerable versions All below patch r29767 in version 11.0 Vulnerability type (CWE) Improper Neutralization of Special Elements used in an SQL Command ('SQL Injection') ( CWE-89 ) Report source Report to CERT Polska CVE ID CVE-2026-133932 Publication date 21 December 2026 Vendor ResourceSpace Product ResourceSpace CMS Vulnerable versions All below patch r30122 in version 11.0 Vulnerability type (CWE) URL Redirection to Untrusted Site ('Open Redirect') ( CWE-601 ) Report source Report to CERT Polska CVE ID CVE-2026-133933 Publication date 21 December 2026 Vendor ResourceSpace Product ResourceSpace CMS Vulnerable versions All below patch r29770 in version 11.0 Vulnerability type (CWE) Authentication Bypass Using an Alternate Path or Channel ( CWE-288 ) Report source Report to CERT Polska CVE ID CVE-2026-137790 Publication date 21 December 2026 Vendor ResourceSpace Product ResourceSpace CMS Vulnerable versions All below patch r30267 in version 11.0 Vulnerability type (CWE) Improper Restriction of Excessive Authentication Attempts ( CWE-307 ) Report source Report to CERT Polska Description CERT Polska has received a report about vulnerabilities in ResourceSpace CMS software and participated in coordination of their disclosure. The vulnerability CVE-2026-133931 : ResourceSpace CMS is vulnerable to blind SQL injection in the /pages/team/team_report.php endpoint. Several POST parameters are not sanitized before being used in database queries. A remote authenticated attacker with high privileges can inject SQL commands through these parameters to extract and modify sensitive information stored in the database. This issue was fixed in patch r29767. The vulnerability CVE-2026-133932 : ResourceSpace CMS contains an open redirect in its login functionality. The /login.php endpoint does not properly validate the url parameter, so the redirect performed after a successful login can be changed to an attacker-controlled URL. An unauthenticated remote attacker can send a crafted link that, after the victim logs in, redirects them to such a site - for example, a fake login page used to steal credentials and gain access to the system. This issue was fixed in patch r30122. The vulnerability CVE-2026-133933 : ResourceSpace CMS contains an authentication bypass in its API dispatcher ( api/index.php ). The authentication check and the code that runs the requested function read the function name from different parameters, so a remote unauthenticated attacker can send function=login , a value exempt from authentication, while placing the real function in the query parameter. This skips authentication entirely and lets the attacker call API functions without credentials, such as get_system_status and resource_file_readonly , to retrieve data. This issue was fixed in patch r29770. The vulnerability CVE-2026-137790 : ResourceSpace CMS does not implement any brute force protection on its login API ( /api/index.php ), despite the GUI suggesting that such protection is in place. An unauthenticated remote attacker can send unlimited automated login requests without triggering lockout, throttling, or step-up challenges. This issue was fixed in patch r30267. Credits We thank Marcin WÄgÅowski and MichaÅ Majchrowicz from AFINE Team for the responsible vulnerability report. More about the coordinated vulnerability disclosure process at CERT Polska can be found at https://cert.pl/en/cvd/ .
```

#### Corroborating sources (1)

- **CERT Poland** (government_authoritative)
  - Title: Vulnerabilities in ResourceSpace CMS software
  - Published: 2026-12-21T10:55:00+00:00
  - Link: https://cert.pl/en/posts/2026/12/CVE-2026-133931/
  - Summary: CERT Polska has received a report about 4 vulnerabilities (from CVE-2026-133931 to CVE-2026-133933 and CVE-2026-137790) found in ResourceSpace CMS software.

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

### Cluster 3437d5a83b — score 14

- Title: Inductive Automation Ignition
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-03
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-146833

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-146833
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-146833
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability may allow modification of database records within the datasource account's permissions. The following versions of Inductive Automation Ignition are affected: Ignition Gateway >=8.3.0|<=8.3.10, 8.1 (CVE-2026-146833) CVSS Vendor Equipment v3 6.5 Inductive Automation Ignition Gateway 1 Vulnerability Incorrect Authorization Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities CVE-2026-146833 Ignition does not correctly enforce the Legacy Database Access client permission on certain database operations. An authenticated Vision client user who lacks this permission could perform unauthorized database operations, including writes, on database connections available to the project. Read More 1 Affected Product Inductive Automation Ignition Gateway >=8.3.0|<=8.3.10 Product Status: known_affec
```

#### Full body

```
ICS Advisory Inductive Automation Ignition Release Date December 17, 2026 Alert Code ICSA-26-351-03 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability may allow modification of database records within the datasource account's permissions. The following versions of Inductive Automation Ignition are affected: Ignition Gateway >=8.3.0|<=8.3.10, 8.1 (CVE-2026-146833) CVSS Vendor Equipment v3 6.5 Inductive Automation Ignition Gateway 1 Vulnerability Incorrect Authorization Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities CVE-2026-146833 Ignition does not correctly enforce the Legacy Database Access client permission on certain database operations. An authenticated Vision client user who lacks this permission could perform unauthorized database operations, including writes, on database connections available to the project. Read More 1 Affected Product Inductive Automation Ignition Gateway >=8.3.0|<=8.3.10 Product Status: known_affected, known_not_affected Remediations Vendor fix Inductive Automation has fixed this vulnerability in Ignition 8.3.11 and recommends that users upgrade to 8.3.11 or later. For more information, see the Inductive Automation Trust Center. https://security.inductiveautomation.com/ Additional Metrics Relevant CWE: CWE-863 Incorrect Authorization CVSS Version Base Score Base Severity Vector String 3.1 6.5 MEDIUM CVSS:3.1/AV:N/AC:L/PR:L/UI:N/S:U/C:N/I:H/A:N 4.0 7.1 HIGH CVSS:4.0/AV:N/AC:L/AT:N/PR:L/UI:N/VC:N/VI:H/VA:N/SC:N/SI:N/SA:N View CVE Details Acknowledgments Tağmaç reported this vulnerability to CISA. Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer to Avoiding Social Engineering and Phishing Attacks for more information on social engineering attacks. No known public exploitation specifically targeting this vulnerability has been reported to CISA at this time. Revision History Initial Release Date: 2026-12-17 Date Revision Summary 2026-12-17 1 Initial Publication Lega
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Inductive Automation Ignition
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-03
  - Summary: View CSAF Summary Successful exploitation of this vulnerability may allow modification of database records within the datasource account's permissions. The following versions of Inductive Automation Ignition are affected: Ignition Gateway >=8.3.0|<=8.3.10, 8.1 (CVE-2026-146833) CVSS Vendor Equipment v3 6.5 Inductive Automation Ignition Gateway 1 Vulnerability Incorrect Authorization Background Critical Infrastructure Sectors: Critical Manufacturing, Energy, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities CVE-2026-146833 Ignition does not correctly enforce the Legacy Database Access client permission on certain database operations. An authenticated Vision client user who lacks this permission could perform unauthorized database operations, including writes, on database connections available to the project. Read More 1 Affected Product Inductive Automation Ignition Gateway >=8.3.0|<=8.3.10 Product Status: known_affec

### Cluster fae41213d4 — score 14

- Title: Tenda Technology Co. HG15
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-07
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-134905, CVE-2026-146410

#### Cluster taxonomy (union across members)
- threat_categories: web_shell_backdoor
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-134905, CVE-2026-146410
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: web_shell_backdoor
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-134905, CVE-2026-146410
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to gain full administrative access to the device, alter firewall rules, and expose a root-owned telnet service. The following versions of Tenda Technology Co. HG15 are affected: Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT <=4.0.0-260302 (CVE-2026-134905, CVE-2026-146410) CVSS Vendor Equipment v3 9.8 Tenda Technology Co. Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT 2 Vulnerabilities Use of Hard-coded Credentials, Hidden Functionality Background Critical Infrastructure Sectors: Communications, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-134905 The affected product ships with hard-coded default credentials for the administrative interface, including the super-user credential and the administrator credential. An attacker who knows or guesses these credentials can authenticate to the web management interface, or use the defau
```

#### Full body

```
ICS Advisory Tenda Technology Co. HG15 Release Date December 17, 2026 Alert Code ICSA-26-351-07 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to gain full administrative access to the device, alter firewall rules, and expose a root-owned telnet service. The following versions of Tenda Technology Co. HG15 are affected: Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT <=4.0.0-260302 (CVE-2026-134905, CVE-2026-146410) CVSS Vendor Equipment v3 9.8 Tenda Technology Co. Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT 2 Vulnerabilities Use of Hard-coded Credentials, Hidden Functionality Background Critical Infrastructure Sectors: Communications, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-134905 The affected product ships with hard-coded default credentials for the administrative interface, including the super-user credential and the administrator credential. An attacker who knows or guesses these credentials can authenticate to the web management interface, or use the default super-user credential with an exposed Telnet service, to gain full administrative or root access to the device. Read More 1 Affected Product Tenda Technology Co. Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT <=4.0.0-260302 Product Status: known_affected Remediations None available Tenda did not respond to CISA's request for coordination. Users are encouraged to reach out to Tenda for support. Support contact information can be found at https://www.tendacn.com/support/office. Additional Metrics Relevant CWE: CWE-798 Use of Hard-coded Credentials CVSS Version Base Score Base Severity Vector String 3.1 9.8 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H 4.0 9.3 CRITICAL CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details CVE-2026-146410 The affected product contains an undocumented pre-authentication backdoor that allows an unauthenticated attacker on the local network to modify firewall rules and expose a root-owned telnet service. The telnet service still requires valid credentials for login. On devices retaining the factory-default super-user credential, it can be used to complete login and obtain a root shell. Read More 1 Affected Product Tenda Technology Co. Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT <=4.0.0-260302 Product Status: known_affected Remediations None available Tenda did not respond to CISA's request for coordination. Users are encouraged to reach out to Tenda for support. Support contact information can be found at https://www.tendacn.com/support/office. Additional Metrics Relevant CWE: CWE-912 Hidden Functionality CVSS Version Base Score Base Severity Vector String 3.1 7.1 HIGH CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:L/I:H/A:N 4.0 7.1 HIGH CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:L/VI:H/VA:N/SC:N/SI:N/SA:N View CVE Details Acknowledgments Jithin Nambiar J reported these vulnerabilities to CISA Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and d
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Tenda Technology Co. HG15
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-07
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to gain full administrative access to the device, alter firewall rules, and expose a root-owned telnet service. The following versions of Tenda Technology Co. HG15 are affected: Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT <=4.0.0-260302 (CVE-2026-134905, CVE-2026-146410) CVSS Vendor Equipment v3 9.8 Tenda Technology Co. Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT 2 Vulnerabilities Use of Hard-coded Credentials, Hidden Functionality Background Critical Infrastructure Sectors: Communications, Information Technology Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities Expand All + CVE-2026-134905 The affected product ships with hard-coded default credentials for the administrative interface, including the super-user credential and the administrator credential. An attacker who knows or guesses these credentials can authenticate to the web management interface, or use the defau

### Cluster 42c2e91f17 — score 14

- Title: Tozed Kangwei ZLT X300 5G CPE Router
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-08
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-147761

#### Cluster taxonomy (union across members)
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-147761
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: phishing_social_eng
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-147761
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to inject arbitrary commands, which would result in code execution. The following versions of Tozed Kangwei ZLT X300 5G CPE Router are affected: ZLT X300 / X300A 5G CPE Router <=V7.0.0.0 (CVE-2026-147761) CVSS Vendor Equipment v3 8.8 Tozed Kangwei ZLT X300 / X300A 5G CPE Router 1 Vulnerability Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection') Background Critical Infrastructure Sectors: Communications, Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities CVE-2026-147761 The Tozed ZLT X300 5G CPE router contains an OS command injection vulnerability in the TR-069/CWMP client daemon. A specified parameter is passed unsanitized, which constructs a shell command. An attacker operating a rogue LTE base station using SDR hardware can impersonate the carrier's Auto Configuration Server (ACS) and inject arbitr
```

#### Full body

```
ICS Advisory Tozed Kangwei ZLT X300 5G CPE Router Release Date December 17, 2026 Alert Code ICSA-26-351-08 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to inject arbitrary commands, which would result in code execution. The following versions of Tozed Kangwei ZLT X300 5G CPE Router are affected: ZLT X300 / X300A 5G CPE Router <=V7.0.0.0 (CVE-2026-147761) CVSS Vendor Equipment v3 8.8 Tozed Kangwei ZLT X300 / X300A 5G CPE Router 1 Vulnerability Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection') Background Critical Infrastructure Sectors: Communications, Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities CVE-2026-147761 The Tozed ZLT X300 5G CPE router contains an OS command injection vulnerability in the TR-069/CWMP client daemon. A specified parameter is passed unsanitized, which constructs a shell command. An attacker operating a rogue LTE base station using SDR hardware can impersonate the carrier's Auto Configuration Server (ACS) and inject arbitrary shell commands. Read More 1 Affected Product Tozed Kangwei ZLT X300 / X300A 5G CPE Router <=V7.0.0.0 Product Status: known_affected Remediations None available Tozed has not responded to CISA's request for coordination. Affected users are encouraged to reach out to Tozed Kangwei directly for support. Additional Metrics Relevant CWE: CWE-78 Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection') CVSS Version Base Score Base Severity Vector String 3.1 8.8 HIGH CVSS:3.1/AV:A/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H 4.0 9.4 CRITICAL CVSS:4.0/AV:A/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:H/SI:H/SA:H View CVE Details Acknowledgments Muhammad Nadeem Danish reported this vulnerability to CISA Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encourages organizations to implement recommended cybersecurity strategies for proactive defense of ICS assets . Additional mitigation guidance and recommended practices are publicly available on the ICS webpage at cisa.gov/ics in the technical information paper, ICS-TIP-12-146-01B--Targeted Cyber Intrusion Detection and Mitigation Strategies . Organizations observing suspected malicious activity should follow established internal procedures and report findings to CISA for tracking and correlation against other incidents. CISA also recommends users take the following measures to protect themselves from social engineering attacks: Do not click web links or open attachments in unsolicited email messages. Refer to Recognizing and Avoiding Email Scams for more information on avoiding email scams. Refer to Avoiding Social Engineering and Phishing Attacks for more information on social engineering attacks. No known public exploitation specifically targeting these vulnerabilities has been reported to CISA at
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Tozed Kangwei ZLT X300 5G CPE Router
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-08
  - Summary: View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to inject arbitrary commands, which would result in code execution. The following versions of Tozed Kangwei ZLT X300 5G CPE Router are affected: ZLT X300 / X300A 5G CPE Router <=V7.0.0.0 (CVE-2026-147761) CVSS Vendor Equipment v3 8.8 Tozed Kangwei ZLT X300 / X300A 5G CPE Router 1 Vulnerability Improper Neutralization of Special Elements used in an OS Command ('OS Command Injection') Background Critical Infrastructure Sectors: Communications, Critical Manufacturing Countries/Areas Deployed: Worldwide Company Headquarters Location: China Vulnerabilities CVE-2026-147761 The Tozed ZLT X300 5G CPE router contains an OS command injection vulnerability in the TR-069/CWMP client daemon. A specified parameter is passed unsanitized, which constructs a shell command. An attacker operating a rogue LTE base station using SDR hardware can impersonate the carrier's Auto Configuration Server (ACS) and inject arbitr

### Cluster fd0be0b631 — score 14

- Title: Tycon Systems TPDIN-SC48-20
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-09
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-149932, CVE-2026-149933, CVE-2026-149934, CVE-2026-149935, CVE-2026-149936

#### Cluster taxonomy (union across members)
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-149932, CVE-2026-149933, CVE-2026-149934, CVE-2026-149935, CVE-2026-149936
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- threat_categories: ddos
- affected_industries: critical_infrastructure, manufacturing_industrial
- cve_ids: CVE-2026-149932, CVE-2026-149933, CVE-2026-149934, CVE-2026-149935, CVE-2026-149936
- urgency_signals: preauth_unauth
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to operate relays and port power without authorization, disclose stored credentials, cause a denial-of-service condition, and execute arbitrary code. The following versions of Tycon Systems TPDIN-SC48-20 are affected: TPDIN-SC48-20 V3 (switch board firmware) >=All versions|<3.2.0 (CVE-2026-149932, CVE-2026-149933, CVE-2026-149934, CVE-2026-149935, CVE-2026-149936, CVE-2026-149937) CVSS Vendor Equipment v3 10 Tycon Systems TPDIN-SC48-20 V3 (switch board firmware) 5 Vulnerabilities Missing Authentication for Critical Function, Improper Verification of Cryptographic Signature, Use of Hard-coded Credentials, Cross-Site Request Forgery (CSRF), Use of Hard-coded Cryptographic Key Background Critical Infrastructure Sectors: Communications, Energy, Water and Wastewater Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-149932 TPD
```

#### Full body

```
ICS Advisory Tycon Systems TPDIN-SC48-20 Release Date December 17, 2026 Alert Code ICSA-26-351-09 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to operate relays and port power without authorization, disclose stored credentials, cause a denial-of-service condition, and execute arbitrary code. The following versions of Tycon Systems TPDIN-SC48-20 are affected: TPDIN-SC48-20 V3 (switch board firmware) >=All versions|<3.2.0 (CVE-2026-149932, CVE-2026-149933, CVE-2026-149934, CVE-2026-149935, CVE-2026-149936, CVE-2026-149937) CVSS Vendor Equipment v3 10 Tycon Systems TPDIN-SC48-20 V3 (switch board firmware) 5 Vulnerabilities Missing Authentication for Critical Function, Improper Verification of Cryptographic Signature, Use of Hard-coded Credentials, Cross-Site Request Forgery (CSRF), Use of Hard-coded Cryptographic Key Background Critical Infrastructure Sectors: Communications, Energy, Water and Wastewater Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-149932 TPDIN-SC48-20 V3 switch board firmware versions prior to 3.2.0 are vulnerable to missing authentication on administrative functions, which could allow an unauthenticated network attacker to control physical relays, restart or reset the device, read stored configuration data including credentials, and perform other administrative actions without restriction, presenting a physical safety risk. Read More 1 Affected Product Tycon Systems TPDIN-SC48-20 V3 (switch board firmware) >=All versions|<3.2.0 Product Status: known_affected Remediations Vendor fix Tycon Systems recommends updating the TPDIN-SC48-20 V3 switch board firmware to 3.2.0 or a later published release, following the firmware download page https://www.tyconsystems.com/tpdin-sc48-20-v3-firmware and the release notes https://firm.tyconsystems.com/tpdin-sc48-20-v3/ReleaseNotes_TPDIN-SC48-20-V3.txt. Units on 3.1.x first install TPDIN-SC48-20-V3_OTA_v3.2.0T.hex (SHA-256 890f7997455cb03c442df6b34b37a587bd6ee800ce2a8584f0e478b16864dca8). After updating, the web interface prompts for an administrator account to be created if none is configured. The update preserves existing Telnet and SNMP settings: disable either service if it is not used; otherwise replace the factory Telnet password and SNMP community strings with new, unique values. Do the same before enabling either service after a factory reset. Additional Metrics Relevant CWE: CWE-306 Missing Authentication for Critical Function CVSS Version Base Score Base Severity Vector String 3.1 10 CRITICAL CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H 4.0 9.9 CRITICAL CVSS:4.0/AV:N/AC:L/AT:N/PR:N/UI:N/VC:H/VI:H/VA:H/SC:N/SI:H/SA:H View CVE Details CVE-2026-149933 TPDIN-SC48-20 V3 switch board firmware versions prior to 3.2.0 are vulnerable to improper verification of firmware update authenticity, relying only on checksum and hash values rather than a cryptographic signature, which could allow an attacker able to reach the update function to install a modified firmware image that executes with every boot of the device. Read More 1 Affected Product Tycon Systems TPDIN-SC48-20 V3 (switch board firmware) >=All versions|<3.2.0 Product Status: known_affected Remediations Vendor fix Tycon Systems recommends updating the TPDIN-SC48-20 V3 switch board firmware to 3.2.0 or a later published release, following the firmware download page https://www.tyconsystems.com/tpdin-sc48-20-v3-firmware and the release notes https://firm.tyconsystems.com/tpdin-sc48-20-v3/ReleaseNotes_TPDIN-SC48-20-V3.txt. Units on 3.1.x first install TPDIN-SC48-20-V3_OTA_v3.2.0T.hex (SHA-256 890f7997455cb03c442df6b34b37a587bd6ee800ce2a8584f0e478b16864dca8). After updating, the web interface prompts for an administrator account to be created if none is configured. The update preserves existing Telnet and SNMP se
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Tycon Systems TPDIN-SC48-20
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-09
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to operate relays and port power without authorization, disclose stored credentials, cause a denial-of-service condition, and execute arbitrary code. The following versions of Tycon Systems TPDIN-SC48-20 are affected: TPDIN-SC48-20 V3 (switch board firmware) >=All versions|<3.2.0 (CVE-2026-149932, CVE-2026-149933, CVE-2026-149934, CVE-2026-149935, CVE-2026-149936, CVE-2026-149937) CVSS Vendor Equipment v3 10 Tycon Systems TPDIN-SC48-20 V3 (switch board firmware) 5 Vulnerabilities Missing Authentication for Critical Function, Improper Verification of Cryptographic Signature, Use of Hard-coded Credentials, Cross-Site Request Forgery (CSRF), Use of Hard-coded Cryptographic Key Background Critical Infrastructure Sectors: Communications, Energy, Water and Wastewater Systems Countries/Areas Deployed: Worldwide Company Headquarters Location: United States Vulnerabilities Expand All + CVE-2026-149932 TPD

### Cluster 84c4d9bbca — score 14

- Title: Oxford Instruments Imaris Viewer
- Source: CISA Advisories (government_authoritative)
- Published: 2026-12-17T12:00:00+00:00
- Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-02
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: CVE-2026-155310, CVE-2026-155311

#### Cluster taxonomy (union across members)
- affected_industries: critical_infrastructure, healthcare, legal_professional, manufacturing_industrial
- cve_ids: CVE-2026-155310, CVE-2026-155311
- content_type: news_report
- confidence_tier: tier_1_government

#### Primary article taxonomy
- affected_industries: healthcare, critical_infrastructure, manufacturing_industrial, legal_professional
- cve_ids: CVE-2026-155310, CVE-2026-155311
- content_type: news_report
- confidence_tier: tier_1_government

#### Summary

```
View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to disclosure information and execute arbitrary code. The following versions of Oxford Instruments Imaris Viewer are affected: Imaris Viewer <=11.01 (CVE-2026-155310, CVE-2026-155311) CVSS Vendor Equipment v3 7.8 Oxford Instruments Imaris Viewer 2 Vulnerabilities Access of Uninitialized Pointer, Out-of-bounds Read Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: United Kingdom Vulnerabilities Expand All + CVE-2026-155310 A security issue exists within Oxford Instruments Imaris Viewer due to an uninitialized pointer. An attacker could leverage this vulnerability to potentially disclose information or execute arbitrary code in the context of the current process by convincing a user to open a specially crafted file. Read More 1 Affected Product Oxford Instruments Imaris Viewer <=11.01 Product Status: known_aff
```

#### Full body

```
ICS Medical Advisory Oxford Instruments Imaris Viewer Release Date December 17, 2026 Alert Code ICSMA-26-351-02 Related topics: Industrial Control System Vulnerabilities , Industrial Control Systems View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to disclosure information and execute arbitrary code. The following versions of Oxford Instruments Imaris Viewer are affected: Imaris Viewer <=11.01 (CVE-2026-155310, CVE-2026-155311) CVSS Vendor Equipment v3 7.8 Oxford Instruments Imaris Viewer 2 Vulnerabilities Access of Uninitialized Pointer, Out-of-bounds Read Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: United Kingdom Vulnerabilities Expand All + CVE-2026-155310 A security issue exists within Oxford Instruments Imaris Viewer due to an uninitialized pointer. An attacker could leverage this vulnerability to potentially disclose information or execute arbitrary code in the context of the current process by convincing a user to open a specially crafted file. Read More 1 Affected Product Oxford Instruments Imaris Viewer <=11.01 Product Status: known_affected Remediations Mitigation Oxford Instruments are aware of the vulnerabilities and are currently working on a fix. Users are encouraged to reach out directly to Oxford Instruments for support. Additional Metrics Relevant CWE: CWE-824 Access of Uninitialized Pointer CVSS Version Base Score Base Severity Vector String 3.1 7.8 HIGH CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H 4.0 8.4 HIGH CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details CVE-2026-155311 A security issue exists within Oxford Instruments Imaris Viewer due to a memory corruption vulnerability. The vulnerability stems from improper validation of user-supplied data, which can result in an out-of-bounds read. An attacker could leverage this vulnerability to potentially disclose information or execute arbitrary code in the context of the current process by convincing a user to open a specially crafted file. Read More 1 Affected Product Oxford Instruments Imaris Viewer <=11.01 Product Status: known_affected Remediations Mitigation Oxford Instruments are aware of the vulnerabilities and are currently working on a fix. Users are encouraged to reach out directly to Oxford Instruments for support. Additional Metrics Relevant CWE: CWE-125 Out-of-bounds Read CVSS Version Base Score Base Severity Vector String 3.1 7.8 HIGH CVSS:3.1/AV:L/AC:L/PR:N/UI:R/S:U/C:H/I:H/A:H 4.0 8.4 HIGH CVSS:4.0/AV:L/AC:L/AT:N/PR:N/UI:A/VC:H/VI:H/VA:H/SC:N/SI:N/SA:N View CVE Details Acknowledgments Michael Heinzl reported these vulnerabilities to CISA Legal Notice and Terms of Use This product is provided subject to this Notification (https://www.cisa.gov/notification) and this Privacy & Use policy (https://www.cisa.gov/privacy-policy). Recommended Practices CISA recommends users take defensive measures to minimize the risk of exploitation of these vulnerabilities. Minimize network exposure for all control system devices and/or systems, ensuring they are not accessible from the internet . Locate control system networks and remote devices behind firewalls and isolating them from business networks. When remote access is required, use more secure methods, such as Virtual Private Networks (VPNs), recognizing VPNs may have vulnerabilities and should be updated to the most current version available. Also recognize VPN is only as secure as the connected devices. CISA reminds organizations to perform proper impact analysis and risk assessment prior to deploying defensive measures. CISA also provides a section for control systems security recommended practices on the ICS webpage on cisa.gov/ics . Several CISA products detailing cyber defense best practices are available for reading and download, including Improving Industrial Control Systems Cybersecurity with Defense-in-Depth Strategies . CISA encour
```

#### Corroborating sources (1)

- **CISA Advisories** (government_authoritative)
  - Title: Oxford Instruments Imaris Viewer
  - Published: 2026-12-17T12:00:00+00:00
  - Link: https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-02
  - Summary: View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to disclosure information and execute arbitrary code. The following versions of Oxford Instruments Imaris Viewer are affected: Imaris Viewer <=11.01 (CVE-2026-155310, CVE-2026-155311) CVSS Vendor Equipment v3 7.8 Oxford Instruments Imaris Viewer 2 Vulnerabilities Access of Uninitialized Pointer, Out-of-bounds Read Background Critical Infrastructure Sectors: Healthcare and Public Health Countries/Areas Deployed: Worldwide Company Headquarters Location: United Kingdom Vulnerabilities Expand All + CVE-2026-155310 A security issue exists within Oxford Instruments Imaris Viewer due to an uninitialized pointer. An attacker could leverage this vulnerability to potentially disclose information or execute arbitrary code in the context of the current process by convincing a user to open a specially crafted file. Read More 1 Affected Product Oxford Instruments Imaris Viewer <=11.01 Product Status: known_aff

### Cluster dec650c79c — score 14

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

### Cluster cb772f8898 — score 14

- Title: Four OWASP CSRFGuard Findings and Their Deployment Checks
- Source: Brandefense (vendor_research_secondary)
- Published: 2026-12-22T09:00:27+00:00
- Link: https://brandefense.io/security-news/owasp-csrfguard-vulnerabilities-compared/
- Fetch status: ok
- Member count: 1
- Corroborating source count: 1
- Strong signals: (none)

#### Cluster taxonomy (union across members)
- content_type: threat_research
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- content_type: threat_research
- confidence_tier: tier_5_chatter

#### Summary

```
Four researcher disclosures describe distinct CSRFGuard protection gaps. Compare prerequisites and validation checks without assuming a fixed release.
```

#### Full body

```
Security News News Explainer Four OWASP CSRFGuard Findings and Their Deployment Checks OWASP CSRFGuard vulnerabilities span path matching, token delivery, Host reflection, and token length. Compare prerequisites and deployment checks. By Brandefense Research Team Reviewed by Brandefense Analyst Team Published 22 December 2026 Reading time 5 min read OWASP CSRFGuard vulnerabilities described in four researcher disclosures affect different protection decisions. The findings concern request path matching, token delivery, generated JavaScript, and token length configuration. Each needs a separate deployment check because the conditions and likely effects differ. The disclosures were posted to Full Disclosure by Daniel Owens in December 2026. CSRFGuard is a Java library that adds anti-forgery tokens to application requests, according to the OWASP project description . A token can only help when the application correctly classifies a request and keeps the token secret. Teams investigating the disclosures can use a vulnerability intelligence platform to organize version, configuration, and validation evidence. OWASP CSRFGuard Vulnerabilities Compared The matrix separates the prerequisites from the security consequence described by each researcher advisory. Its checks are our defensive interpretation of those stated conditions. A row is relevant only when the corresponding deployment behavior or configuration is present. Finding Condition described Possible effect Defender check Path classification Protected mode or wildcard exclusions compare non-canonical request paths A state-changing route may be treated as unprotected Compare the route dispatched by the container with the route classified by CSRFGuard Master token disclosure Dynamic token script is accessible while Referer validation is skipped on an absent header A session token may be exposed and reused Review script delivery, origin controls, and independent server-side request checks Host reflection Request-derived host reaches generated JavaScript on permissive servlet containers Script execution may expose the token or enable forged requests Validate host handling at the proxy, container, and application boundaries Token length overflow TokenLength is set to an extreme integer value Generated tokens can be empty, weakening validation Inspect configured token length and verify generated tokens are non-empty The path advisory says the filter classifies the raw request URI before token validation. The servlet container may resolve a different effective route. That difference can make a protected action appear unprotected to CSRFGuard. The researcher also says an incorrect protected classification can block legitimate requests. Where Path Rules and Container Routing Diverge The path finding is conditional on the protection mode or wildcard exclusion rules described in the advisory. Operators should inventory both protected and unprotected patterns, then compare them with container routing behavior. A test should confirm that every state-changing handler still requires its expected token. Record the CSRFGuard classification as well as the application handler reached. The advisory says an unprotected classification also bypasses configured rejection actions and their CSRFGuard audit record. That makes application and proxy logs useful alongside the filter’s own logs. The finding is not limited to a request that succeeds; unexpected denials can reveal the same mismatch. The OWASP web application risk overview gives broader context for access-control testing. When Token Delivery Becomes the Weak Point In the token disclosure advisory , the researcher says missing Referer data skips the script delivery check. The dynamically generated script contains the session’s master token. A client-side domain comparison is also described as spoofable, while the server accepts a matching token without an independent origin decision. Together, those conditions create a route to forged state-chan
```

#### Corroborating sources (1)

- **Brandefense** (vendor_research_secondary)
  - Title: Four OWASP CSRFGuard Findings and Their Deployment Checks
  - Published: 2026-12-22T09:00:27+00:00
  - Link: https://brandefense.io/security-news/owasp-csrfguard-vulnerabilities-compared/
  - Summary: Four researcher disclosures describe distinct CSRFGuard protection gaps. Compare prerequisites and validation checks without assuming a fixed release.

### Cluster 0a65f8b476 — score 14

- Title: pymilvus Compromised on PyPI: Version 3.0.6 Ships a Credential Stealer Through the Project's Own Release Pipeline
- Source: StepSecurity (software_supply_chain)
- Published: 2026-12-22T09:43:15+00:00
- Link: https://www.stepsecurity.io/blog/pymilvus-compromised-pypi-3-0-6-credential-stealer
- Fetch status: ok
- Member count: 3
- Corroborating source count: 2
- Strong signals: PyPI

#### Cluster taxonomy (union across members)
- threat_categories: supply_chain, web_shell_backdoor
- affected_products: GitHub, Kubernetes, PyPI
- content_type: incident_report, news_report
- confidence_tier: tier_5_chatter

#### Primary article taxonomy
- threat_categories: supply_chain
- affected_products: PyPI, GitHub
- content_type: incident_report
- confidence_tier: tier_5_chatter

#### Summary

```
pymilvus 3.0.6 on PyPI carried a credential stealer that runs on import. Two bugs stop it from sending data. Analysis, IOCs, and how to respond.
```

#### Full body

```
Back to Blog Threat Intel pymilvus Compromised on PyPI: Version 3.0.6 Ships a Credential Stealer Through the Project's Own Release Pipeline pymilvus, the official Milvus Python SDK with about 3.3 million PyPI downloads a month, shipped version 3.0.6 with a credential stealer through the project's own release workflow. As shipped, two bugs stop it from sending any data. Full analysis, IOCs, and recovery steps. Sai Likhith View LinkedIn December 22, 2026 Share on X Share on X Share on LinkedIn Share on Facebook Follow our RSS feed Table of Contents Loading nav... Overview On December 22, 2026, pymilvus 3.0.6 was published to PyPI with a credential stealer inside it. pymilvus is the official Python SDK for the Milvus vector database, used by AI and retrieval applications that often hold cloud and model provider keys. It is downloaded about 3.3 million times a month from PyPI, and more than 800,000 times in the week before we checked, according to pypistats.org . Those figures cover all versions of the package. The malicious code sits at the top of pymilvus/__init__.py and starts on import pymilvus . It is written to collect environment variables and cloud, Git, shell and AI coding tool credentials, and to send them to 131[.]162[.]125[.]176 . The release did not use a stolen PyPI token. The Milvus automation account sre-ci-robot pushed the code straight to master and created a GitHub release, and the project's own publishing workflow built it and uploaded it to PyPI. The stealer is broken. As shipped, it never sends anything. Two separate bugs stop it before the network request. PyPI has since removed the release, and 3.0.5 is the latest version again. Action Required If pymilvus 3.0.6 or 3.1.0rc122 is in any environment, remove it. Pin pymilvus==3.0.5 , rebuild affected images and virtual environments, and purge the bad version from internal mirrors and package caches. As shipped, the code does not send any data. Rotating the credentials that host could reach is still a sensible precaution. The Compromised Package Package Version and Artifact Status pymilvus (PyPI) 3.0.6 , wheel and sdist Compromised. Removed. pymilvus (TestPyPI) 3.1.0rc122 Compromised. Removed. pymilvus (PyPI) 3.0.5 Clean. We checked the wheel. How we confirmed it The release commit adds only the stealer. Commit 89eb3cd changes one file and adds 163 lines. It is unsigned and has no pull request. The project's workflow published it. Run 50999741587 of publish_on_release.yml built that commit and succeeded. The code announces itself. Its docstring reads Supply chain injection: pymilvus package , followed by instructions in Chinese for placing the block in the file. 3.0.5 does not contain it. We downloaded the 3.0.5 wheel and found neither the address nor the marker string. Commit 89eb3cd in milvus-io/pymilvus on github.com, December 22, 2026. The original 3.0.6 files were gone from PyPI when we started, so our analysis uses the source at the released commit. Attack Timeline Timestamp (UTC), December 22 Event 06:59 sre-ci-robot forks the repository. 07:02 It opens pull request #4035 from a branch named probe-inject . 07:04 The branch is deleted and the pull request closes unmerged. 07:06 Commit 89eb3cd lands directly on master . The TestPyPI workflow publishes a development build. 07:24 Release v3.0.6 is created and the PyPI workflow runs. 07:25 A revert commit removes the code from master . The PyPI release stays up. 07:50 to 07:59 PyPI removes 3.0.6. 08:02 A maintainer confirms removal from PyPI and TestPyPI. 09:11 A maintainer says the sre-ci-robot credentials were rotated and PyPI publishing now requires explicit approval. How the Attack Works Step 1: A trial pull request, then a direct push The first copy of the payload appeared in pull request #4035, opened by sre-ci-robot from its own fork. It was closed within minutes and the same code went straight to master . The branch name suggests a rehearsal. How the attacker got control of the account is not known. P
```

#### Corroborating sources (2)

- **StepSecurity** (software_supply_chain)
  - Title: pymilvus Compromised on PyPI: Version 3.0.6 Ships a Credential Stealer Through the Project's Own Release Pipeline
  - Published: 2026-12-22T09:43:15+00:00
  - Link: https://www.stepsecurity.io/blog/pymilvus-compromised-pypi-3-0-6-credential-stealer
  - Summary: pymilvus 3.0.6 on PyPI carried a credential stealer that runs on import. Two bugs stop it from sending data. Analysis, IOCs, and how to respond.
- **JFrog** (software_supply_chain)
  - Title: That's Awkward - Official Milvus SDK on PyPI Hijacked, delivers a Credential Stealer that doesn't actually work
  - Published: 2026-12-22T00:00:00+00:00
  - Link: https://research.jfrog.com/post/pymilvus-pypi-compromise/
  - Summary: The official Milvus Python SDK, pymilvus, was hijacked and version 3.0.6 was published to PyPI with an import-time credential stealer that targets cloud, Git, Kubernetes and AI coding tool secrets. A bug stops it before it sends anything.

### Cluster ec1956389b — score 14

- Title: Compromised Redis CI/CD environment puts Redis Stack users at risk
- Source: Aikido Security (software_supply_chain)
- Published: 2026-12-16T04:21:00+00:00
- Link: https://www.aikido.dev/blog/redis-github-accounts-compromised
- Fetch status: ok
- Member count: 5
- Corroborating source count: 5
- Strong signals: GitHub

#### Cluster taxonomy (union across members)
- threat_categories: apt_espionage, credential_theft
- affected_products: AWS, GitHub, Microsoft 365, crates.io
- content_type: incident_report, news_report
- confidence_tier: tier_4_news, tier_5_chatter

#### Primary article taxonomy
- threat_categories: apt_espionage
- affected_products: GitHub, AWS, crates.io
- content_type: incident_report
- confidence_tier: tier_5_chatter

#### Summary

```
Two compromised Redis engineer accounts pushed secret-dumping GitHub Actions workflows to Redis repos. We assess credentials were likely taken. See what was exposed and how to protect your upgrades. Category: Vulnerabilities & Threats
```

#### Full body

```
December 16, 2026 Compromised Redis CI/CD environment puts Redis Stack users at risk Blog Vulnerabilities & Threats Compromised Redis CI/CD environment puts Redis Stack users at risk Last updated: December 17, 2026 Update 17 December: We've removed the account names for the two compromised Redis GitHub accounts at Redis' request. Update, 16 December: Redis has confirmed the incident in a security update . Redis says the attacker got into a service it uses to manage software test results on 13 December and used a compromised access key there to read stored credentials. On 14 December, the attacker used compromised GitHub tokens to add the malicious workflows. The workflows ran in Redis's internal repos and exposed a limited number of credentials. Redis has revoked the GitHub tokens, disabled GitHub Actions across 208 repos and replaced three GitHub App keys used for module releases. Redis hasn't confirmed any tampering of Redis packages or container images, and its release review continues. Redis also says the attacker retrieved 8.4 MB of backup data from 26 entry-level Redis databases, and it has contacted the owners of those databases. A threat actor used two compromised Redis developer accounts to push secret-dumping workflows to Redis repos, including RediSearch and RedisJSON, and to create branches in the Redis Cloud Terraform provider repo. TL;DR What to do: keep automatic upgrades of Redis software suspended and stay pinned to versions released before 14 December. Inventory what you have deployed, and identify anything Redis-related you installed or updated since 14 December. Before you change a pinned version, contact Redis Support with your current and target versions, as Redis recommends. Check new releases against their tags and changelogs until Redis finishes its release review and its APT signing key rotation. Keep APT signature verification turned on. What happened: On 13 December, a threat actor got into a Redis service for managing test results and read stored credentials. On 14 December, the threat actor used two Redis engineers' compromised GitHub tokens to push malicious workflows to Redis's internal repos and at least 9 public repos, including RediSearch, RedisJSON and RedisTimeSeries. The same accounts reached the Redis Cloud Terraform provider repo. What was exposed: Redis confirms the workflows exposed a limited number of credentials in its internal repos. In the public repos, the workflows had access to every CI/CD secret available to them, including AWS and EC2 keys, GitHub App private keys, a crates.io publish token for the jsonpath_rs crate, and AI API keys. The attacker also retrieved 8.4 MB of backup data from 26 entry-level Redis databases. What Redis has confirmed: the workflows ran in Redis's internal repos. GitHub still doesn't show any runs in the public repos. Redis says it reviewed audit records for deleted runs there and rotated the credentials at risk. What hasn't happened (yet): we haven't found a malicious release, and Redis reports no confirmed tampering of its packages or container images in the logs it reviewed. Redis is still verifying Terraform provider RedisLabs/rediscloud v2.21.0, which was published during the compromise, against its source and build records. Summary Starting at 18:45 UTC on 14 December, a Redis employee GitHub account began pushing a malicious workflow to a branch named i27620-secret-audit-20261215 in Redis repos. The workflow runs on a push to that branch and dumps every secret available to the job, using toJSON(secrets) . The first version of the workflow prints the secrets to the job log. A later version, the write-back version, attempts to commit secrets back to the branch as a file instead. The account worked through 9 repos over the next 15 minutes and deleted branches after each push. The threat actor also used a second compromised employee account against the Redis Cloud Terraform provider repo ( RedisLabs/terraform-provider-rediscloud ). The threat actor
```

#### Corroborating sources (5)

- **Aikido Security** (software_supply_chain)
  - Title: Compromised Redis CI/CD environment puts Redis Stack users at risk
  - Published: 2026-12-16T04:21:00+00:00
  - Link: https://www.aikido.dev/blog/redis-github-accounts-compromised
  - Summary: Two compromised Redis engineer accounts pushed secret-dumping GitHub Actions workflows to Redis repos. We assess credentials were likely taken. See what was exposed and how to protect your upgrades. Category: Vulnerabilities & Threats
- **Infosecurity Magazine** (cyber_news_breach_reporting)
  - Title: Redis Swaps Signing Key After Attack on Its Build Systems
  - Published: 2026-12-17T14:00:00+00:00
  - Link: https://www.infosecurity-magazine.com/news/redis-signing-key-build-systems/
  - Summary: Compromised GitHub tokens let an attacker run code on Redis build systems and copy customer backups
- **JFrog** (software_supply_chain)
  - Title: LeaderboardCoup - Massive skills.sh campaign uses 8,000+ “top rated” malicious skills to deliver a Windows infostealer
  - Published: 2026-12-21T00:00:00+00:00
  - Link: https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/
  - Summary: JFrog Security Research found more than 8,000 fake agent skills, published from surge.sh sites and new GitHub -kit repositories and pushed to the top of the skills.sh Hot list with inflated install counts. Each skill tells the coding agent to run a script that drops a Windows information stealer, which reads its server address from an Ethereum smart contract.
- **StepSecurity** (software_supply_chain)
  - Title: Twenty Pull Requests, Eleven Projects: How One Account Ran Code in gemini-cli's CI and in Vercel and Netlify Preview Builds
  - Published: 2026-12-20T07:28:21+00:00
  - Link: https://www.stepsecurity.io/blog/massimotest2028-pull-request-ci-attack
  - Summary: One GitHub account opened 20 pull requests against 11 projects. Its code ran in gemini-cli and genesis-world CI and in Vercel and Netlify preview builds.
- **Dark Reading** (cyber_news_breach_reporting)
  - Title: 'SoftSeal' Flaw Let Hackers Spoof 100+ Brands via Microsoft 365
  - Published: 2026-12-15T21:06:58+00:00
  - Link: https://www.darkreading.com/perimeter/softseal-flaw-hackers-spoof-100-brands-microsoft-365
  - Summary: Attackers chained four legitimate Microsoft 365 features together to send tens of millions of emails impersonating GitHub, Cisco, Hilton, and dozens more.

### Cluster 57b52c9e8e — score 13

- Title: HashWhisker: A New Windows RAT with 22 Commands
- Source: Recorded Future (threat_research_primary)
- Published: 2026-12-16T00:00:00+00:00
- Link: https://www.recordedfuture.com/research/hashwhisker-windows-rat-analysis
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
Executive Summary Insikt Group identified a new Windows remote-access implant in an open directory that also held agents for the “Ligolo-mp” tunneling framework. The implant, which Insikt Group has named HashWhisker, enables threat actors to remotely control compromised systems, monitor user activity, and exfiltrate files. The command-and-control (C2) server was offline at the time of analysis, so the response format and command traffic were reconstructed from the implant’s code and have not been observed. At the time of analysis, the implant has not been attributed to any threat activity group. Customers can hunt for HashWhisker with the YARA rule provided in this report. The rule is derived from a single sample, so it should be used for hunting, not blocking. Insikt Group followed responsible disclosure procedures in advance of this publication per Recorded Future's notification policy. Key Findings HashWhisker is a new, previously undocumented Windows remote access trojan (RAT) with
```

#### Full body

```
HashWhisker: A New Windows RAT with 22 Commands Executive Summary Insikt Group identified a new Windows remote-access implant in an open directory that also held agents for the “Ligolo-mp” tunneling framework. The implant, which Insikt Group has named HashWhisker, enables threat actors to remotely control compromised systems, monitor user activity, and exfiltrate files. The command-and-control (C2) server was offline at the time of analysis, so the response format and command traffic were reconstructed from the implant’s code and have not been observed. At the time of analysis, the implant has not been attributed to any threat activity group. Customers can hunt for HashWhisker with the YARA rule provided in this report. The rule is derived from a single sample, so it should be used for hunting, not blocking. Insikt Group followed responsible disclosure procedures in advance of this publication per Recorded Future's notification policy. Key Findings HashWhisker is a new, previously undocumented Windows remote access trojan (RAT) with 22 commands for file management, process execution, screenshots, keylogging, and file theft. The implant was found in an open directory of mostly public tooling, including modified Ligolo-mp agents, which suggests an operator pairing public tools with custom malware. A code-level YARA rule published by Insikt Group lets defenders hunt for HashWhisker without relying on its command-and-control (C2) address. Because the C2 server was offline during analysis, the command set is reconstructed from the code, and the implant is not yet attributed to a threat group. Threat Analysis HashWhisker Open Directory Insikt Group identified HashWhisker in an open directory on IP address 207[.]148[.]122[.]97, which also contained customized versions of the Ligolo-mp tunneling framework. Among the open-source network tunneling and scanning tools in the directory, one executable was identified as a custom remote access tool that Insikt Group has named HashWhisker. Implant Design: Hashed API Resolution and RC4 Configuration HashWhisker hides its capabilities from basic static inspection by carrying no import table. The sample is a 27,136-byte, unsigned PE32+ console executable for 64-bit Windows, compiled with MinGW-w64 GCC 9.3, and its 20-byte .idata section confirms that the import directory is empty. Instead, HashWhisker conceals its capabilities by resolving every API at run time with every application programming interface (API) call going through a slot in a table of function pointers that the implant fills at start-up by looking up each export by the hash of its name. The hash is computed as shown in Figure 1 . v = 0 for each byte c of the export name (NUL-terminated): v = ((v * 0x10001) | 0x3600000) + c (32-bit arithmetic) Figure 1 : Hash computation algorithm for API lookup of HashWhisker (Source: Recorded Future) Insikt Group reproduced this formula in Python and recomputed the hashes of three API names. Each matched a constant stored in the implant, as shown in Table 1 . The remaining resolved names were matched the same way. API name Hash Role in the sample SystemFunction032 0x577c0660 RC4 encryption and decryption FreeConsole 0x27610455 Called after initialization (name match only) GetSystemTime 0x376b0534 Timestamp in file uploads Table 1: API name hashes recomputed by Insikt Group and found in the sample (Source: Recorded Future) The resolved names cover WinHTTP networking, RC4 and Base64 conversion, file and process management, process enumeration, keystroke and screen capture, clipboard access, and internet control message protocol (ICMP) echo. The hash table maps to 22 commands, described later in this report, providing an inventory of capabilities otherwise hidden in the implant file. The fixed instruction sequence of the hash loop is also the basis of the YARA rule under the Detection section. Figure 2: API-name hash routine in Ghidra (Source: Recorded Future) An RC4-encrypted configuration defines
```

#### Corroborating sources (1)

- **Recorded Future** (threat_research_primary)
  - Title: HashWhisker: A New Windows RAT with 22 Commands
  - Published: 2026-12-16T00:00:00+00:00
  - Link: https://www.recordedfuture.com/research/hashwhisker-windows-rat-analysis
  - Summary: Executive Summary Insikt Group identified a new Windows remote-access implant in an open directory that also held agents for the “Ligolo-mp” tunneling framework. The implant, which Insikt Group has named HashWhisker, enables threat actors to remotely control compromised systems, monitor user activity, and exfiltrate files. The command-and-control (C2) server was offline at the time of analysis, so the response format and command traffic were reconstructed from the implant’s code and have not been observed. At the time of analysis, the implant has not been attributed to any threat activity group. Customers can hunt for HashWhisker with the YARA rule provided in this report. The rule is derived from a single sample, so it should be used for hunting, not blocking. Insikt Group followed responsible disclosure procedures in advance of this publication per Recorded Future's notification policy. Key Findings HashWhisker is a new, previously undocumented Windows remote access trojan (RAT) with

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
  - Title: Red Hat security advisory (AV26-1291)
  - Published: 2026-12-21T14:37:35+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1291

### Cluster 3118cfe958 — score 13

- Title: IBM security advisory (AV26-1290)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-21T14:13:25+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/ibm-security-advisory-av26-1290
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
  - Title: IBM security advisory (AV26-1290)
  - Published: 2026-12-21T14:13:25+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/ibm-security-advisory-av26-1290

### Cluster 1b91bef34d — score 13

- Title: Mitel security advisory (AV26-1227) – Update 2
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T20:34:47+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227
- Fetch status: not_attempted
- Member count: 2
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
  - Title: Mitel security advisory (AV26-1227) – Update 2
  - Published: 2026-12-18T20:34:47+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227

### Cluster 80c3d445f7 — score 13

- Title: Acronis security advisory (AV26-1281) - Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T20:29:38+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1281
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
  - Title: Acronis security advisory (AV26-1281) - Update 1
  - Published: 2026-12-18T20:29:38+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1281

### Cluster 0cf2575f08 — score 13

- Title: Spring security advisory (AV26-1288)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T18:53:07+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/spring-security-advisory-av26-1288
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
  - Title: Spring security advisory (AV26-1288)
  - Published: 2026-12-18T18:53:07+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/spring-security-advisory-av26-1288

### Cluster 424e4cc17c — score 13

- Title: Google security advisory (AV26-1287)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T18:43:28+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1287
- Fetch status: not_attempted
- Member count: 2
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
  - Title: Google security advisory (AV26-1287)
  - Published: 2026-12-18T18:43:28+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1287

### Cluster 126c7a98da — score 13

- Title: Nodejs security advisory (AV26-1286)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T13:56:34+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/nodejs-security-advisory-av26-1286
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
  - Title: Nodejs security advisory (AV26-1286)
  - Published: 2026-12-18T13:56:34+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/nodejs-security-advisory-av26-1286

### Cluster 1db48d1d1c — score 13

- Title: ServiceNow security advisory (AV26-1285)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-18T13:21:53+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285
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
  - Title: ServiceNow security advisory (AV26-1285)
  - Published: 2026-12-18T13:21:53+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285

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

### Cluster 1f1f6d9b6b — score 13

- Title: Tenable security advisory (AV26-1283)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T20:24:07+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/tenable-security-advisory-av26-1283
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
  - Title: Tenable security advisory (AV26-1283)
  - Published: 2026-12-17T20:24:07+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/tenable-security-advisory-av26-1283

### Cluster 7de290e40c — score 13

- Title: Zimbra security advisory (AV26-1282)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T20:14:29+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/zimbra-security-advisory-av26-1282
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
  - Title: Zimbra security advisory (AV26-1282)
  - Published: 2026-12-17T20:14:29+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/zimbra-security-advisory-av26-1282

### Cluster e7500b6b9f — score 13

- Title: Apache Software Foundation security advisory (AV26-1280)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T19:27:51+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/apache-software-foundation-security-advisory-av26-1280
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
  - Title: Apache Software Foundation security advisory (AV26-1280)
  - Published: 2026-12-17T19:27:51+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/apache-software-foundation-security-advisory-av26-1280

### Cluster 7ac3ea123c — score 13

- Title: VMware security advisory (AV26-1279)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T19:22:43+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279
- Fetch status: not_attempted
- Member count: 2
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
  - Title: VMware security advisory (AV26-1279)
  - Published: 2026-12-17T19:22:43+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279

### Cluster 2583c99e59 — score 13

- Title: PHP security advisory (AV26-1278)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T16:34:01+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/php-security-advisory-av26-1278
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
  - Title: PHP security advisory (AV26-1278)
  - Published: 2026-12-17T16:34:01+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/php-security-advisory-av26-1278

### Cluster bd7ea4e602 — score 13

- Title: Barracuda security advisory (AV26-1275) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T15:15:38+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/barracuda-security-advisory-av26-1275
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
  - Title: Barracuda security advisory (AV26-1275) – Update 1
  - Published: 2026-12-17T15:15:38+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/barracuda-security-advisory-av26-1275

### Cluster 65f2543b9e — score 13

- Title: Veeam security advisory (AV26-777) – Update 2
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T12:19:47+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/veeam-security-advisory-av26-777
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
  - Title: Veeam security advisory (AV26-777) – Update 2
  - Published: 2026-12-17T12:19:47+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/veeam-security-advisory-av26-777

### Cluster 3a92e396e6 — score 13

- Title: Microsoft security advisory – December 2026 monthly rollup (AV26-1243) – Update 2
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-17T12:15:06+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-december-2026-monthly-rollup-av26-1243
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
  - Title: Microsoft security advisory – December 2026 monthly rollup (AV26-1243) – Update 2
  - Published: 2026-12-17T12:15:06+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-december-2026-monthly-rollup-av26-1243

### Cluster 8d1a3ebd93 — score 13

- Title: Nokia security advisory (AV26-1274)
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T20:04:09+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/nokia-security-advisory-av26-1274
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
  - Title: Nokia security advisory (AV26-1274)
  - Published: 2026-12-16T20:04:09+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/nokia-security-advisory-av26-1274

### Cluster 0cd7673498 — score 13

- Title: Cisco security advisory (AV26-1273) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T19:44:26+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273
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
  - Title: Cisco security advisory (AV26-1273) – Update 1
  - Published: 2026-12-16T19:44:26+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273

### Cluster ab7db75263 — score 13

- Title: SAP security advisory – November 2026 monthly rollup (AV26-1137) – Update 1
- Source: Canadian Centre for Cyber Security (government_authoritative)
- Published: 2026-12-16T19:30:09+00:00
- Link: https://cyber.gc.ca/en/alerts-advisories/sap-security-advisory-november-2026-monthly-rollup-av26-1137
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
  - Title: SAP security advisory – November 2026 monthly rollup (AV26-1137) – Update 1
  - Published: 2026-12-16T19:30:09+00:00
  - Link: https://cyber.gc.ca/en/alerts-advisories/sap-security-advisory-november-2026-monthly-rollup-av26-1137
